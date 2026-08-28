import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon, type IconName } from '../icon/icon';

@Component({
  selector: 'app-state-panel',
  imports: [RouterLink, Icon],
  templateUrl: './state-panel.html',
})
export class StatePanel {
  readonly icon = input<IconName>('package');
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly ctaLabel = input.required<string>();
  readonly ctaLink = input<string | undefined>(undefined);
  readonly action = output<void>();
}
