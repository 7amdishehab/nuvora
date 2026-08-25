import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { Icon } from '../../../shared/components/icon/icon';
import { StarRating } from '../../../shared/components/star-rating/star-rating';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, DecimalPipe, RouterLink, StarRating, Icon],
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly showCartAction = input(true);

  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly discountedPrice = computed(() => {
    const product = this.product();
    return product.price * (1 - product.discountPercentage / 100);
  });
  protected readonly isWishlisted = computed(() => this.wishlist.isWishlisted(this.product().id));
  protected readonly addedToCart = signal(false);

  protected addToCart(): void {
    if (this.product().stock === 0) {
      return;
    }

    this.cart.add(this.product());
    this.addedToCart.set(true);
    setTimeout(() => this.addedToCart.set(false), 1400);
  }

  protected toggleWishlist(): void {
    this.wishlist.toggle(this.product());
  }
}
