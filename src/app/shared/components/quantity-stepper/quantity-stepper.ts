import { Component, input, output } from '@angular/core';

import { Icon } from '../icon/icon';

@Component({
  selector: 'app-quantity-stepper',
  imports: [Icon],
  templateUrl: './quantity-stepper.html',
})
export class QuantityStepper {
  readonly value = input.required<number>();
  readonly max = input.required<number>();
  readonly label = input.required<string>();
  readonly changed = output<number>();
}
