import { Injectable, computed, effect, signal } from '@angular/core';

import { Product } from '../models/product.model';

const WISHLIST_STORAGE_KEY = 'nuvora_wishlist';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  readonly items = signal<Product[]>(this.readStoredItems());
  readonly count = computed(() => this.items().length);

  constructor() {
    effect(() => {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  toggle(product: Product): void {
    this.items.update((items) => {
      const exists = items.some((item) => item.id === product.id);

      if (exists) {
        return items.filter((item) => item.id !== product.id);
      }

      return [...items, product];
    });
  }

  isWishlisted(productId: number): boolean {
    return this.items().some((item) => item.id === productId);
  }

  remove(productId: number): void {
    this.items.update((items) => items.filter((item) => item.id !== productId));
  }

  clear(): void {
    this.items.set([]);
  }

  private readStoredItems(): Product[] {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as Product[];
    } catch {
      localStorage.removeItem(WISHLIST_STORAGE_KEY);
      return [];
    }
  }
}
