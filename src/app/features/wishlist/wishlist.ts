import { Component, inject } from '@angular/core';

import { WishlistService } from '../../core/services/wishlist.service';
import { ProductGrid } from '../../shared/components/product-grid/product-grid';
import { StatePanel } from '../../shared/components/state-panel/state-panel';

@Component({
  selector: 'app-wishlist',
  imports: [ProductGrid, StatePanel],
  templateUrl: './wishlist.html',
})
export class Wishlist {
  protected readonly wishlist = inject(WishlistService);
}
