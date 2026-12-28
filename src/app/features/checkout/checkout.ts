import { CurrencyPipe } from '@angular/common';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { Order, OrderService } from '../../core/services/order.service';
import { getDiscountedPrice } from '../../core/utils/pricing.utils';
import { focusFirstInvalid } from '../../core/utils/forms.utils';
import { FormField } from '../../shared/components/form-field/form-field';
import { OrderTotals } from '../../shared/components/order-totals/order-totals';
import { StatePanel } from '../../shared/components/state-panel/state-panel';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, FormField, OrderTotals, ReactiveFormsModule, RouterLink, StatePanel],
  templateUrl: './checkout.html',
})
export class Checkout {
  protected readonly cart = inject(CartService);
  private readonly orders = inject(OrderService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly getDiscountedPrice = getDiscountedPrice;
  protected readonly placed = signal<Order | null>(null);
  protected readonly form = this.formBuilder.nonNullable.group({
    street: ['', Validators.required],
    city: ['', Validators.required],
    postalCode: ['', Validators.required],
    country: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d][\d\s()-]{6,}$/)]],
    paymentMethod: ['cash' as 'cash' | 'card', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      focusFirstInvalid(this.host);
      return;
    }

    this.placed.set(
      this.orders.place(this.cart.items(), this.cart.totals().total, this.form.getRawValue()),
    );
    this.cart.clear();
    window.scrollTo(0, 0);
  }
}
