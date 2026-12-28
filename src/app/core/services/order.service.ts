import { Injectable, computed, effect, inject, signal } from '@angular/core';

import { CartItem } from '../models/cart.model';
import { AuthService } from './auth.service';

const ORDERS_STORAGE_KEY = 'nuvora_orders';

export interface Order {
  id: string;
  /** Missing on orders saved before accounts were recorded. */
  userId?: number;
  date: string;
  items: CartItem[];
  total: number;
  shippingAddress: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly auth = inject(AuthService);
  private readonly all = signal<Order[]>(this.readStored());

  /** Orders placed in this browser by the account that is signed in. */
  readonly orders = computed(() => {
    const userId = this.auth.user()?.id;
    return this.all().filter((order) => order.userId === undefined || order.userId === userId);
  });

  constructor() {
    effect(() => localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(this.all())));
  }

  place(items: CartItem[], total: number, shippingAddress: Record<string, string>): Order {
    const order: Order = {
      id: `NV-${Date.now()}`,
      userId: this.auth.user()?.id,
      date: new Date().toISOString(),
      items: structuredClone(items),
      total,
      shippingAddress,
    };
    this.all.update((orders) => [order, ...orders]);
    return order;
  }

  private readStored(): Order[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) ?? '[]');
      return Array.isArray(stored) ? (stored as Order[]) : [];
    } catch {
      return [];
    }
  }
}
