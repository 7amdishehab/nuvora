import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  numberAttribute,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { CartService } from '../../../core/services/cart.service';
import { ProductQuery, ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { categoryName, categoryQuery, departmentOf } from '../../../core/utils/departments.utils';
import { getDiscountedPrice } from '../../../core/utils/pricing.utils';
import { Icon } from '../../../shared/components/icon/icon';
import { ProductGrid } from '../../../shared/components/product-grid/product-grid';
import { QuantityStepper } from '../../../shared/components/quantity-stepper/quantity-stepper';
import { StarRating } from '../../../shared/components/star-rating/star-rating';
import { StatePanel } from '../../../shared/components/state-panel/state-panel';

@Component({
  selector: 'app-product-detail',
  imports: [
    CurrencyPipe,
    DatePipe,
    DecimalPipe,
    Icon,
    ProductGrid,
    QuantityStepper,
    RouterLink,
    StarRating,
    StatePanel,
  ],
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  /** From the route. */
  readonly id = input.required({ transform: numberAttribute });

  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  private readonly toast = inject(ToastService);
  private readonly title = inject(Title);

  protected readonly product = this.productService.getProduct(this.id);
  private readonly current = computed(() =>
    this.product.hasValue() ? this.product.value() : undefined,
  );
  protected readonly notFound = computed(() => {
    const error = this.product.error();
    return Number.isNaN(this.id()) || (error instanceof HttpErrorResponse && error.status === 404);
  });

  protected readonly categoryName = categoryName;
  protected readonly categoryQuery = categoryQuery;
  protected readonly paint = computed(() => departmentOf(this.current()?.category ?? ''));
  protected readonly images = computed(() => {
    const item = this.current();
    return item ? (item.images.length > 0 ? item.images : [item.thumbnail]) : [];
  });
  /** Both start again when the page moves on to another product. */
  protected readonly selectedImage = linkedSignal(() => this.images()[0]);
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });

  protected readonly price = computed(() => {
    const item = this.current();
    return item ? getDiscountedPrice(item) : 0;
  });
  protected readonly isWishlisted = computed(() => this.wishlist.isWishlisted(this.id()));

  private readonly relatedQuery = computed<ProductQuery | undefined>(() => {
    const item = this.current();
    return item && { limit: 5, category: item.category };
  });
  private readonly relatedProducts = this.productService.getProducts(this.relatedQuery);
  protected readonly related = computed(() =>
    this.relatedProducts.hasValue()
      ? this.relatedProducts
          .value()
          .products.filter((item) => item.id !== this.id())
          .slice(0, 4)
      : [],
  );

  constructor() {
    effect(() => {
      const item = this.current();
      if (item) this.title.setTitle(`${item.title} | Nuvora`);
    });
  }

  protected addToCart(): void {
    const item = this.current();
    if (!item) return;
    this.cart.add(item, this.quantity());
    this.toast.success(`${item.title} is in your cart`);
  }

  protected toggleWishlist(): void {
    const item = this.current();
    if (item) this.wishlist.toggle(item);
  }
}
