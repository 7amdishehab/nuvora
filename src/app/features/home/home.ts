import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { toDepartments } from '../../core/utils/departments.utils';
import { ProductGrid } from '../../shared/components/product-grid/product-grid';

@Component({
  selector: 'app-home',
  imports: [ProductGrid, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  private readonly products = inject(ProductService);

  protected readonly shelves = [
    {
      title: 'Rated highest by shoppers',
      query: { sortBy: 'rating', order: 'desc' },
      resource: this.products.getProducts({ limit: 4, sortBy: 'rating', order: 'desc' }),
    },
    {
      title: 'Reduced the most',
      query: { sortBy: 'discountPercentage', order: 'desc' },
      resource: this.products.getProducts({
        limit: 4,
        sortBy: 'discountPercentage',
        order: 'desc',
      }),
    },
  ];
  protected readonly categories = this.products.getCategories();
  protected readonly counts = this.products.getCategoryCounts();
  protected readonly departments = computed(() =>
    this.categories.hasValue() ? toDepartments(this.categories.value()) : [],
  );

  protected countFor(slug: string): number | undefined {
    return this.counts.hasValue() ? this.counts.value()[slug] : undefined;
  }
}
