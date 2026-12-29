import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { Order, OrderService } from '../../core/services/order.service';
import { StatePanel } from '../../shared/components/state-panel/state-panel';
import { departmentOf } from '../../core/utils/departments.utils';

@Component({
  selector: 'app-orders',
  imports: [CurrencyPipe, DatePipe, StatePanel],
  templateUrl: './orders.html',
})
export class Orders {
  protected readonly departmentOf = departmentOf;
  protected readonly orders = inject(OrderService).orders;

  protected itemCount(order: Order): number {
    return order.items.reduce((count, item) => count + item.quantity, 0);
  }
}
