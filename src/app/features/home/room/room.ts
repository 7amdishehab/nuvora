import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';
import { getDiscountedPrice } from '../../../core/utils/pricing.utils';
import { rooms, STAGE } from './rooms';

/** A room put together from the shop's own products. Each one is a link with its price on it. */
@Component({
  selector: 'app-room',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './room.html',
})
export class Room {
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  private readonly floor = viewChild.required<ElementRef<HTMLElement>>('floor');

  protected readonly catalogue = inject(ProductService).catalogue;
  protected readonly rooms = rooms;
  protected readonly stage = STAGE;
  protected readonly room = signal(rooms[0]);

  protected readonly goods = computed(() => {
    const products = this.catalogue.hasValue() ? this.catalogue.value() : [];
    return this.room().placements.flatMap((placement) => {
      const product = products.find((item) => item.id === placement.id);
      return product ? [{ product, placement, price: getDiscountedPrice(product) }] : [];
    });
  });
  protected readonly total = computed(() =>
    this.goods().reduce((sum, item) => sum + item.price, 0),
  );

  constructor() {
    // On a phone the room is wider than the screen, so it opens on the middle.
    effect(() => {
      this.room();
      const floor = this.floor().nativeElement;
      floor.scrollLeft = (floor.scrollWidth - floor.clientWidth) / 2;
    });
  }

  protected addAll(): void {
    const before = this.cart.items();
    const available = this.goods().filter(({ product }) => product.stock > 0);
    for (const { product } of available) this.cart.add(product);
    this.toast.show(`${available.length} things are in your cart`, 'success', () =>
      this.cart.items.set(before),
    );
  }
}
