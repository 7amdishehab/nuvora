import { Component, computed, input } from '@angular/core';

import { Product } from '../../../core/models/product.model';
import { ProductCard } from '../../../features/products/product-card/product-card';

/** Rows of products, each row standing on one gold shelf. No list means loading. */
@Component({
  selector: 'app-product-grid',
  imports: [ProductCard],
  templateUrl: './product-grid.html',
})
export class ProductGrid {
  readonly products = input<Product[]>();
  readonly columns = input<3 | 4>(4);
  readonly placeholderCount = input(4);
  protected readonly placeholders = computed(() => Array.from({ length: this.placeholderCount() }));
}
