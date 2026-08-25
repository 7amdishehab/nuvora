import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-state-panel',
  imports: [RouterLink],
  templateUrl: './state-panel.html',
})
export class StatePanel {
  readonly icon = input<string>('package');
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly ctaLabel = input.required<string>();
  readonly ctaLink = input<string | undefined>(undefined);
  readonly action = output<void>();
}
