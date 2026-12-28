import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { CartService } from '../../../core/services/cart.service';

/** The same sum on the cart and at checkout, line by line. */
@Component({
  selector: 'app-order-totals',
  imports: [CurrencyPipe],
  templateUrl: './order-totals.html',
})
export class OrderTotals {
  protected readonly cart = inject(CartService);
}
