import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { Icon } from '../icon/icon';

/** A labelled input whose error appears after it is left, or after a failed submit. */
@Component({
  selector: 'app-form-field',
  imports: [Icon, ReactiveFormsModule],
  templateUrl: './form-field.html',
  host: { class: 'block' },
})
export class FormField {
  readonly control = input.required<FormControl<string>>();
  readonly label = input.required<string>();
  readonly fieldId = input.required<string>();
  readonly error = input.required<string>();
  readonly type = input<'text' | 'email' | 'tel' | 'password'>('text');
  readonly autocomplete = input('off');
  /** For errors that involve more than this field, such as two passwords. */
  readonly alsoInvalid = input(false);

  protected readonly revealed = signal(false);
}
