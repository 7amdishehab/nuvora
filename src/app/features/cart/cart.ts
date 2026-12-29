import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartItem } from '../../core/models/cart.model';
import { CartService, FREE_SHIPPING_THRESHOLD } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { departmentOf } from '../../core/utils/departments.utils';
import { getDiscountedPrice } from '../../core/utils/pricing.utils';
import { ConfirmDialog } from '../../shared/components/confirm-dialog/confirm-dialog';
import { OrderTotals } from '../../shared/components/order-totals/order-totals';
import { QuantityStepper } from '../../shared/components/quantity-stepper/quantity-stepper';
import { StatePanel } from '../../shared/components/state-panel/state-panel';

@Component({
  selector: 'app-cart',
  imports: [ConfirmDialog, CurrencyPipe, OrderTotals, QuantityStepper, RouterLink, StatePanel],
  templateUrl: './cart.html',
})
export class Cart {
  protected readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  protected readonly clearDialogOpen = signal(false);
  protected readonly departmentOf = departmentOf;
  protected readonly getDiscountedPrice = getDiscountedPrice;
  protected readonly toFreeShipping = computed(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - this.cart.totals().subtotal),
  );

  protected remove(item: CartItem, index: number): void {
    this.cart.remove(item.product.id);
    this.toast.show(`${item.product.title} removed`, 'info', () => this.cart.restore(item, index));
  }

  protected clear(): void {
    this.cart.clear();
    this.clearDialogOpen.set(false);
  }
}
