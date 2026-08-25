import { Component, computed, input } from '@angular/core';

import { Icon } from '../icon/icon';

@Component({
  selector: 'app-star-rating',
  imports: [Icon],
  templateUrl: './star-rating.html'
})
export class StarRating {
  readonly rating = input.required<number>();
  readonly showValue = input(true);
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly roundedRating = computed(() => Math.round(this.rating() * 10) / 10);

  protected isFilled(star: number): boolean {
    return this.rating() >= star - 0.5;
  }
}
