import { Injectable, computed, effect, signal } from '@angular/core';

import { ProductSummary } from '../models/product.model';

const WISHLIST_STORAGE_KEY = 'nuvora_wishlist';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  readonly items = signal<ProductSummary[]>(this.readStoredItems());
  readonly count = computed(() => this.items().length);

  constructor() {
    effect(() => {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  toggle(product: ProductSummary): void {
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

  private readStoredItems(): ProductSummary[] {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as ProductSummary[];
    } catch {
      localStorage.removeItem(WISHLIST_STORAGE_KEY);
      return [];
    }
  }
}
