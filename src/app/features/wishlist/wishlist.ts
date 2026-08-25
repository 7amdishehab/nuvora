import { Component, inject } from '@angular/core';

import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { Icon } from '../../shared/components/icon/icon';
import { StatePanel } from '../../shared/components/state-panel/state-panel';
import { ProductCard } from '../products/product-card/product-card';

@Component({
  selector: 'app-wishlist',
  imports: [ProductCard, StatePanel, Icon],
  templateUrl: './wishlist.html',
})
export class Wishlist {
  protected readonly wishlist = inject(WishlistService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  protected moveToCart(productId: number): void {
    const product = this.wishlist.items().find((item) => item.id === productId);
    if (!product) return;
    this.cart.add(product);
    this.wishlist.remove(productId);
    this.toast.success('Moved to cart');
  }
}
