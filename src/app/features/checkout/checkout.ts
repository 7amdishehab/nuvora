import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from '../../shared/components/icon/icon';

export const ORDERS_STORAGE_KEY = 'nuvora_orders';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, Icon, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styles: [
    `
      @keyframes form-shake {
        0%,
        100% {
          transform: translateX(0);
        }
        25% {
          transform: translateX(-5px);
        }
        75% {
          transform: translateX(5px);
        }
      }

      @keyframes success-pop {
        from {
          opacity: 0;
          transform: scale(0.75);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }

      .form-shake {
        animation: form-shake 300ms var(--ease-standard);
      }
      .success-pop {
        animation: success-pop 300ms var(--ease-spring) both;
      }

      @media (prefers-reduced-motion: reduce) {
        .form-shake,
        .success-pop {
          animation: none;
        }
      }
    `,
  ],
})
export class Checkout {
  protected readonly cart = inject(CartService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  protected readonly submitted = signal(false);
  protected readonly submitting = signal(false);
  protected readonly shakeForm = signal(false);
  protected readonly orderNumber = signal('');
  protected readonly form = this.formBuilder.nonNullable.group({
    street: ['', Validators.required],
    city: ['', Validators.required],
    postalCode: ['', Validators.required],
    country: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d][\d\s-]{7,}$/)]],
    paymentMethod: ['cash' as 'cash' | 'card', Validators.required],
  });

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.cart.items().length === 0) {
      this.form.markAllAsTouched();
      this.triggerShake();
      return;
    }

    this.submitting.set(true);
    const orders = this.readOrders();
    const id = `NV-${Date.now()}`;
    orders.unshift({
      id,
      date: new Date().toISOString(),
      items: structuredClone(this.cart.items()),
      total: this.cart.totals().total,
      shippingAddress: this.form.getRawValue(),
    });
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    this.cart.clear();
    this.orderNumber.set(id);
    this.submitting.set(false);
    this.toast.success('Order placed successfully');
  }

  private triggerShake(): void {
    this.shakeForm.set(false);
    setTimeout(() => {
      this.shakeForm.set(true);
      setTimeout(() => this.shakeForm.set(false), 300);
    });
  }

  private readOrders(): unknown[] {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as unknown[]) : [];
    } catch {
      return [];
    }
  }
}
