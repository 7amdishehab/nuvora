import { Component, input } from '@angular/core';

export type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'bag'
  | 'cart'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'close'
  | 'heart'
  | 'heart-filled'
  | 'eye'
  | 'eye-off'
  | 'lock'
  | 'mail'
  | 'menu'
  | 'moon'
  | 'package'
  | 'search'
  | 'star'
  | 'star-filled'
  | 'sun'
  | 'trash'
  | 'user'
  | 'warning';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  host: { style: 'display: contents;' },
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input<number>(24);
}
