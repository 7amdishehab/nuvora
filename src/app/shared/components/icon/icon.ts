import { Component, input } from '@angular/core';

export type IconName =
  | 'bag'
  | 'bag-add'
  | 'check'
  | 'close'
  | 'eye'
  | 'eye-off'
  | 'heart'
  | 'heart-filled'
  | 'menu'
  | 'minus'
  | 'moon'
  | 'package'
  | 'plus'
  | 'search'
  | 'star-filled'
  | 'sun'
  | 'trash';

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
