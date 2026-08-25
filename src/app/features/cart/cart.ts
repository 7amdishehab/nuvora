import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { ConfirmDialog } from '../../shared/components/confirm-dialog/confirm-dialog';
import { Icon } from '../../shared/components/icon/icon';
import { StatePanel } from '../../shared/components/state-panel/state-panel';

const FREE_SHIPPING_THRESHOLD = 1000;

@Component({
  selector: 'app-cart',
  imports: [ConfirmDialog, CurrencyPipe, RouterLink, Icon, StatePanel],
  templateUrl: './cart.html',
})
export class Cart {
  protected readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  protected readonly pendingRemoval = signal<number | null>(null);
  protected readonly clearDialogOpen = signal(false);
  protected readonly shippingProgress = () =>
    Math.min(100, (this.cart.totals().subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  protected readonly shippingRemaining = () =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - this.cart.totals().subtotal);

  protected requestRemove(productId: number): void {
    this.pendingRemoval.set(productId);
  }

  protected confirmRemove(): void {
    const productId = this.pendingRemoval();
    if (productId !== null) {
      this.cart.remove(productId);
      this.toast.success('Item removed from cart');
    }
    this.pendingRemoval.set(null);
  }

  protected changeQuantity(productId: number, quantity: number, stock: number): void {
    this.cart.updateQuantity(productId, Math.min(stock, Math.max(1, quantity)));
  }

  protected confirmClear(): void {
    this.cart.clear();
    this.clearDialogOpen.set(false);
    this.toast.success('Cart cleared');
  }
}
