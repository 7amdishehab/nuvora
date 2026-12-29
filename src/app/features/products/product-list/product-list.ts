import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductSummary } from '../../../core/models/product.model';
import {
  ProductQuery,
  ProductService,
  ProductSortOrder,
} from '../../../core/services/product.service';
import {
  categoryName,
  categoryQuery,
  departmentOf,
  toDepartments,
} from '../../../core/utils/departments.utils';
import { ProductGrid } from '../../../shared/components/product-grid/product-grid';
import { StatePanel } from '../../../shared/components/state-panel/state-panel';

const PAGE_SIZE = 12;

const sorts = [
  { value: '', label: 'Shop order' },
  { value: 'rating-desc', label: 'Highest rated' },
  { value: 'price-asc', label: 'Lowest price' },
  { value: 'price-desc', label: 'Highest price' },
  { value: 'discountPercentage-desc', label: 'Reduced the most' },
  { value: 'title-asc', label: 'Name, A to Z' },
];

@Component({
  selector: 'app-product-list',
  imports: [ProductGrid, RouterLink, StatePanel],
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  protected readonly pageSize = PAGE_SIZE;
  protected readonly sorts = sorts;
  private readonly catalogue = this.productService.catalogue;
  private readonly categories = this.productService.getCategories();
  private readonly departments = computed(() =>
    this.categories.hasValue() ? toDepartments(this.categories.value()) : [],
  );

  protected readonly activeSort = computed(() => {
    const value = `${this.params().get('sortBy')}-${this.params().get('order')}`;
    return sorts.some((sort) => sort.value === value) ? value : '';
  });
  protected readonly query = computed<ProductQuery>(() => {
    const [sortBy, order] = this.activeSort().split('-');
    const skip = Math.floor(Number(this.params().get('skip')) / PAGE_SIZE) * PAGE_SIZE;
    return {
      limit: PAGE_SIZE,
      skip: skip > 0 ? skip : 0,
      q: this.params().get('q')?.trim() || undefined,
      category: this.params().get('category') || undefined,
      sortBy: sortBy || undefined,
      order: order === 'asc' || order === 'desc' ? order : undefined,
    };
  });

  /** A search looks through the whole shop, so it is never shown as a category. */
  private readonly searching = computed(() => !!this.query().q);
  private readonly activeCategory = computed(() =>
    this.searching() ? undefined : this.query().category,
  );
  private readonly department = computed(() => {
    if (this.searching()) return undefined;
    const category = this.activeCategory();
    const slug = category ? departmentOf(category) : this.params().get('department');
    return this.departments().find((department) => department.slug === slug);
  });

  /** The API has categories but no departments, so a whole department is read from the catalogue. */
  private readonly wholeDepartment = computed(
    () => !this.searching() && !this.activeCategory() && !!this.params().get('department'),
  );
  private readonly fromApi = this.productService.getProducts(
    computed(() => (this.wholeDepartment() ? undefined : this.query())),
  );
  protected readonly failed = computed(() =>
    this.wholeDepartment()
      ? (this.catalogue.error() ?? this.categories.error())
      : this.fromApi.error(),
  );
  protected readonly result = computed<{ products: ProductSummary[]; total: number } | undefined>(
    () => {
      if (!this.wholeDepartment()) {
        return this.fromApi.hasValue() ? this.fromApi.value() : undefined;
      }
      if (!this.catalogue.hasValue() || !this.categories.hasValue()) return undefined;
      const slugs = this.department()?.categories.map((category) => category.slug) ?? [];
      const all = this.catalogue.value().filter((product) => slugs.includes(product.category));
      const { skip = 0, sortBy, order } = this.query();
      return {
        products: sortProducts(all, sortBy, order).slice(skip, skip + PAGE_SIZE),
        total: all.length,
      };
    },
  );

  protected readonly heading = computed(() => {
    const { q } = this.query();
    if (q) return `Results for “${q}”`;
    const slug = this.activeCategory();
    if (!slug) return this.department()?.name ?? 'All products';
    const category = this.categories.hasValue()
      ? this.categories.value().find((item) => item.slug === slug)
      : undefined;
    return categoryName(category?.name ?? slug.replaceAll('-', ' '));
  });

  /** Where to go from here: the categories of this department, or the departments themselves. */
  protected readonly doors = computed(() => {
    const department = this.department();
    if (!department) {
      return this.departments().map(({ slug, name, categories }) => ({
        name,
        query: { department: slug },
        current: false,
        picture: this.pictureOf(categories[0].slug),
      }));
    }
    return [
      {
        name: `All ${department.name.toLowerCase()}`,
        query: { department: department.slug },
        current: !this.activeCategory(),
        picture: undefined,
      },
      ...department.categories.map(({ slug, name }) => ({
        name: categoryName(name.replace(/^(Wom|M)ens /, '')), // the page already says whose
        query: categoryQuery(slug),
        current: slug === this.activeCategory(),
        picture: this.pictureOf(slug),
      })),
    ];
  });
  protected readonly paint = computed(() => this.department()?.slug);
  protected readonly currentPage = computed(() => (this.query().skip ?? 0) / PAGE_SIZE + 1);
  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil((this.result()?.total ?? 0) / PAGE_SIZE)),
  );

  protected retry(): void {
    if (!this.wholeDepartment()) {
      this.fromApi.reload();
      return;
    }
    this.catalogue.reload();
    this.categories.reload();
  }

  protected sortBy(value: string): void {
    const [sortBy, order] = value.split('-');
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sortBy: sortBy || null, order: order ?? null, skip: null },
      queryParamsHandling: 'merge',
    });
  }

  private pictureOf(category: string): string | undefined {
    return this.catalogue.hasValue()
      ? this.catalogue.value().find((product) => product.category === category)?.thumbnail
      : undefined;
  }
}

/** The same order the API gives: by one field, up or down. */
function sortProducts(
  products: ProductSummary[],
  sortBy?: string,
  order?: ProductSortOrder,
): ProductSummary[] {
  if (!sortBy) return products;
  const key = sortBy as 'title' | 'price' | 'rating' | 'discountPercentage';
  const direction = order === 'desc' ? -1 : 1;
  return [...products].sort((a, b) => {
    const [left, right] = [a[key], b[key]];
    return left === right ? 0 : left < right ? -direction : direction;
  });
}
