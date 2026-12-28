import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

import { Icon } from '../icon/icon';

@Component({
  selector: 'app-star-rating',
  imports: [Icon, DecimalPipe],
  templateUrl: './star-rating.html',
})
export class StarRating {
  readonly rating = input.required<number>();
  readonly count = input<number>();
}
