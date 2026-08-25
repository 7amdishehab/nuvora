import { Injectable, computed, effect, signal } from '@angular/core';

import { CartItem, CartTotals } from '../models/cart.model';
import { Product } from '../models/product.model';

const CART_STORAGE_KEY = 'nuvora_cart';
const FREE_SHIPPING_THRESHOLD = 1000;
const FLAT_SHIPPING_RATE = 50;

@Injectable({
  providedIn: 'root'
})
export class CartService {
  readonly items = signal<CartItem[]>(this.readStoredItems());
  readonly totals = computed<CartTotals>(() => {
    const items = this.items();
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = items.reduce((sum, item) => {
      const itemSubtotal = item.product.price * item.quantity;
      return sum + itemSubtotal * (item.product.discountPercentage / 100);
    }, 0);
    const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;

    return {
      subtotal,
      discount,
      shipping,
      total: subtotal - discount + shipping,
      itemsCount
    };
  });

  constructor() {
    effect(() => {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  add(product: Product, quantity = 1): void {
    const normalizedQuantity = Math.min(product.stock, Math.max(1, quantity));

    this.items.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);

      if (!existingItem) {
        return [...items, { product, quantity: normalizedQuantity }];
      }

      return items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: Math.min(item.product.stock, item.quantity + normalizedQuantity) }
          : item
      );
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }

    this.items.update((items) => items.map((item) =>
      item.product.id === productId
        ? { ...item, quantity: Math.min(item.product.stock, quantity) }
        : item
    ));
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
