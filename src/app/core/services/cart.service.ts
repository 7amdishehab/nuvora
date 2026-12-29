import { Injectable, computed, effect, signal } from '@angular/core';

import { CartItem, CartTotals } from '../models/cart.model';
import { ProductSummary } from '../models/product.model';
import { getDiscountedPrice } from '../utils/pricing.utils';

const CART_STORAGE_KEY = 'nuvora_cart';
export const FREE_SHIPPING_THRESHOLD = 1000;
const FLAT_SHIPPING_RATE = 50;

@Injectable({
  providedIn: 'root',
})
export class CartService {
  readonly items = signal<CartItem[]>(this.readStoredItems());
  readonly totals = computed<CartTotals>(() => {
    const items = this.items();
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount =
      subtotal -
      items.reduce((sum, item) => sum + getDiscountedPrice(item.product) * item.quantity, 0);
    const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;

    return {
      subtotal,
      discount,
      shipping,
      total: subtotal - discount + shipping,
      itemsCount,
    };
  });

  constructor() {
    effect(() => {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  add(product: ProductSummary, quantity = 1): void {
    const normalizedQuantity = Math.min(product.stock, Math.max(1, quantity));

    this.items.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (!existingItem) {
        return [...items, { product, quantity: normalizedQuantity }];
      }

      return items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: Math.min(item.product.stock, item.quantity + normalizedQuantity) }
          : item,
      );
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }

    this.items.update((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.product.stock, quantity) }
          : item,
      ),
    );
  }

  /** Puts a removed line back where it was. */
  restore(item: CartItem, index: number): void {
    this.items.update((items) =>
      items.some((other) => other.product.id === item.product.id)
        ? items
        : [...items.slice(0, index), item, ...items.slice(index)],
    );
  }

  remove(productId: number): void {
    this.items.update((items) => items.filter((item) => item.product.id !== productId));
  }

  clear(): void {
    this.items.set([]);
  }

  private readStoredItems(): CartItem[] {
    const stored = localStorage.getItem(CART_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as CartItem[];
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY);
      return [];
    }
  }
}
