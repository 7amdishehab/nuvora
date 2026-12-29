import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductSummary } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { departmentOf } from '../../../core/utils/departments.utils';
import { getDiscountedPrice } from '../../../core/utils/pricing.utils';
import { Icon } from '../../../shared/components/icon/icon';
import { StarRating } from '../../../shared/components/star-rating/star-rating';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink, StarRating, Icon],
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<ProductSummary>();
  readonly added = output<void>();

  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly price = computed(() => getDiscountedPrice(this.product()));
  protected readonly paint = computed(() => departmentOf(this.product().category));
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
