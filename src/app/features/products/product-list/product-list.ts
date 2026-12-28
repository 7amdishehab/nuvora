import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';

import { ProductQuery, ProductService } from '../../../core/services/product.service';
import { toDepartments } from '../../../core/utils/departments.utils';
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
  protected readonly categories = this.productService.getCategories();
  protected readonly departments = computed(() =>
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
  protected readonly products = this.productService.getProducts(this.query);

  /** A search looks through the whole shop, so it is never shown as a category. */
  protected readonly activeCategory = computed(() =>
    this.query().q ? undefined : this.query().category,
  );
  protected readonly heading = computed(() => {
    const { q } = this.query();
    if (q) return `Results for “${q}”`;
    const slug = this.activeCategory();
    if (!slug) return 'All products';
    const category = this.categories.hasValue()
      ? this.categories.value().find((item) => item.slug === slug)
      : undefined;
    return category?.name ?? slug.replaceAll('-', ' ');
  });
  protected readonly currentPage = computed(() => (this.query().skip ?? 0) / PAGE_SIZE + 1);
  protected readonly totalPages = computed(() =>
    this.products.hasValue() ? Math.max(1, Math.ceil(this.products.value().total / PAGE_SIZE)) : 1,
  );

  protected openCategory(category: string): void {
    this.go({ category: category || null, q: null, skip: null });
  }

  protected sortBy(value: string): void {
    const [sortBy, order] = value.split('-');
    this.go({ sortBy: sortBy || null, order: order ?? null, skip: null });
  }

  private go(queryParams: Params): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
    });
  }
}
