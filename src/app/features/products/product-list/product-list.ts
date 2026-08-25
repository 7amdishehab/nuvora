import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import {
  ProductQuery,
  ProductService,
  ProductSortOrder,
} from '../../../core/services/product.service';
import { StatePanel } from '../../../shared/components/state-panel/state-panel';
import { ProductCard } from '../product-card/product-card';

const PAGE_SIZE = 12;

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, StatePanel],
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly queryParamMap = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  protected readonly skeletons = Array.from({ length: PAGE_SIZE });
  protected readonly categories = this.productService.getCategories();
  protected readonly query = computed<ProductQuery>(() => {
    const params = this.queryParamMap();
    const sortBy = params.get('sortBy') ?? undefined;
    const order = this.parseOrder(params.get('order'));

    return {
      limit: PAGE_SIZE,
      skip: this.parseSkip(params.get('skip')),
      q: params.get('q') ?? undefined,
      category: params.get('category') ?? undefined,
      sortBy,
      order,
    };
  });
  protected readonly products = this.productService.getProducts(this.query);
  protected readonly currentPage = computed(
    () => Math.floor((this.query().skip ?? 0) / PAGE_SIZE) + 1,
  );
  protected readonly totalPages = computed(() => {
    if (!this.products.hasValue()) {
      return 1;
    }

    return Math.max(1, Math.ceil(this.products.value().total / PAGE_SIZE));
  });
  protected readonly activeSort = computed(() => {
    const { sortBy, order } = this.query();
    return sortBy && order ? `${sortBy}-${order}` : '';
  });
  protected readonly activeFilters = computed(() => {
    const currentQuery = this.query();
    const filters: { key: string; label: string }[] = [];

    if (currentQuery.q) {
      filters.push({ key: 'q', label: `Search: ${currentQuery.q}` });
    }
    if (currentQuery.category) {
      filters.push({ key: 'category', label: currentQuery.category.replaceAll('-', ' ') });
    }
    if (this.activeSort()) {
      filters.push({ key: 'sort', label: this.sortLabel() });
    }

    return filters;
  });

  protected selectCategory(category?: string): void {
    this.updateQuery({
      category,
      skip: null,
    });
  }

  protected updateSort(value: string): void {
    if (!value) {
      this.updateQuery({
        sortBy: null,
        order: null,
        skip: null,
      });
      return;
    }

    const [sortBy, order] = value.split('-') as [string, ProductSortOrder];

    this.updateQuery({
      sortBy,
      order,
      skip: null,
    });
  }

  protected sortLabel(): string {
    const labels: Record<string, string> = {
      'title-asc': 'Title A-Z',
      'title-desc': 'Title Z-A',
      'price-asc': 'Price: low to high',
      'price-desc': 'Price: high to low',
      'rating-desc': 'Rating: high to low',
    };

    return labels[this.activeSort()] ?? 'Default';
  }

  protected removeFilter(key: string): void {
    if (key === 'sort') {
      this.updateSort('');
      return;
    }

    this.updateQuery({ [key]: null, skip: null });
  }

  protected clearFilters(): void {
    this.updateQuery({ q: null, category: null, sortBy: null, order: null, skip: null });
  }

  protected retryProducts(): void {
    this.products.reload();
  }

  protected retryCategories(): void {
    this.categories.reload();
  }

  protected goToPage(page: number): void {
    const nextPage = Math.min(Math.max(page, 1), this.totalPages());

    this.updateQuery({
      skip: (nextPage - 1) * PAGE_SIZE,
    });
  }

  private updateQuery(queryParams: Record<string, string | number | null | undefined>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
    });
  }

  private parseSkip(value: string | null): number {
    const skip = Number(value);
    return Number.isFinite(skip) && skip > 0 ? skip : 0;
  }

  private parseOrder(value: string | null): ProductSortOrder | undefined {
    return value === 'asc' || value === 'desc' ? value : undefined;
  }
}
