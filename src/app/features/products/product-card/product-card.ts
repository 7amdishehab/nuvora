import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { getDiscountedPrice } from '../../../core/utils/pricing.utils';
import { Icon } from '../../../shared/components/icon/icon';
import { StarRating } from '../../../shared/components/star-rating/star-rating';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink, StarRating, Icon],
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly added = output<void>();

  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly price = computed(() => getDiscountedPrice(this.product()));
  protected readonly isWishlisted = computed(() => this.wishlist.isWishlisted(this.product().id));
  protected readonly justAdded = signal(false);
  protected readonly imageFailed = signal(false);

  protected addToCart(): void {
    this.cart.add(this.product());
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 1500);
    this.added.emit();
  }

  protected toggleWishlist(): void {
    this.wishlist.toggle(this.product());
  }
}
