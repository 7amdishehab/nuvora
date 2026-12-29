import { Component, computed, input } from '@angular/core';

import { ProductSummary } from '../../../core/models/product.model';
import { ProductCard } from '../../../features/products/product-card/product-card';

/** Rows of products. No list means loading. */
@Component({
  selector: 'app-product-grid',
  imports: [ProductCard],
  templateUrl: './product-grid.html',
})
export class ProductGrid {
  readonly products = input<ProductSummary[]>();
  readonly placeholderCount = input(4);
  protected readonly placeholders = computed(() => Array.from({ length: this.placeholderCount() }));
}
