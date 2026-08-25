import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { Icon } from '../../../shared/components/icon/icon';
import { StarRating } from '../../../shared/components/star-rating/star-rating';

type ProductTab = 'description' | 'shipping' | 'reviews';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, DatePipe, DecimalPipe, RouterLink, StarRating, Icon],
  templateUrl: './product-detail.html',
  styles: [
    `
      @keyframes gallery-image-enter {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes gallery-image-exit {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }

      .gallery-image-enter {
        animation: gallery-image-enter 280ms var(--ease-standard) both;
      }

      .gallery-image-exit {
        animation: gallery-image-exit 280ms var(--ease-standard) both;
      }

      @media (prefers-reduced-motion: reduce) {
        .gallery-image-enter,
        .gallery-image-exit {
          animation: none;
        }
      }
    `,
  ],
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  private readonly toast = inject(ToastService);
  private readonly routeId = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly productId = computed(() => Number(this.routeId().get('id')) || undefined);
  protected readonly product = this.productService.getProduct(this.productId);
  protected readonly selectedImage = signal('');
  protected readonly previousImage = signal('');
  protected readonly isImageTransitioning = signal(false);
  protected readonly quantity = signal(1);
  protected readonly addedToCart = signal(false);
  protected readonly activeTab = signal<ProductTab>('description');
  protected readonly activeTabIndex = computed(() => {
    const tabs: ProductTab[] = ['description', 'shipping', 'reviews'];
    return tabs.indexOf(this.activeTab());
  });
  protected readonly isWishlisted = computed(() => {
    const product = this.product.value();
    return product ? this.wishlist.isWishlisted(product.id) : false;
  });
  protected readonly discountedPrice = computed(() => {
    const product = this.product.value();
    return product ? product.price * (1 - product.discountPercentage / 100) : 0;
  });

  constructor() {
    effect(() => {
      const product = this.product.value();
      if (product && !this.selectedImage()) {
        this.selectedImage.set(product.thumbnail);
      }
    });
  }

  protected changeQuantity(delta: number): void {
    const product = this.product.value();
    if (!product) {
      return;
    }

    this.quantity.update((value) => Math.min(product.stock, Math.max(1, value + delta)));
  }

  protected addToCart(): void {
    const product = this.product.value();
    if (product && product.stock > 0) {
      this.cart.add(product, this.quantity());
      this.addedToCart.set(true);
      this.toast.success('Added to cart');
      setTimeout(() => this.addedToCart.set(false), 1400);
    }
  }

  protected selectImage(image: string): void {
    const currentImage = this.selectedImage() || this.product.value()?.thumbnail || '';
    if (image === currentImage) {
      return;
    }

    this.previousImage.set(currentImage);
    this.selectedImage.set(image);
    this.isImageTransitioning.set(true);
    setTimeout(() => {
      this.previousImage.set('');
      this.isImageTransitioning.set(false);
    }, 280);
  }

  protected toggleWishlist(): void {
    const product = this.product.value();
    if (product) {
      this.wishlist.toggle(product);
      this.toast.success(this.isWishlisted() ? 'Added to wishlist' : 'Removed from wishlist');
    }
  }

  protected setTab(tab: ProductTab): void {
    this.activeTab.set(tab);
  }

  protected retry(): void {
    this.product.reload();
  }

  protected reviewInitials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
