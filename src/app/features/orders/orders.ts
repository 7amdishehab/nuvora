import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';

import { StatePanel } from '../../shared/components/state-panel/state-panel';
import { ORDERS_STORAGE_KEY } from '../checkout/checkout';

interface Order {
  id: string;
  date: string;
  items: { quantity: number }[];
  total: number;
}

@Component({
  selector: 'app-orders',
  imports: [CurrencyPipe, DatePipe, StatePanel],
  templateUrl: './orders.html',
})
export class Orders {
  protected readonly orders = signal<Order[]>(this.readOrders());

  protected itemCount(order: Order): number {
    return order.items.reduce((count, item) => count + item.quantity, 0);
  }

  private readOrders(): Order[] {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Order[]) : [];
    } catch {
      return [];
    }
  }
}
