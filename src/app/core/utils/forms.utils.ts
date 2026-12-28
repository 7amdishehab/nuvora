import { ElementRef } from '@angular/core';

/** Takes the reader to the first field that needs attention, once errors are shown. */
export function focusFirstInvalid(host: ElementRef<HTMLElement>): void {
  setTimeout(() =>
    host.nativeElement.querySelector<HTMLElement>('input[aria-invalid="true"]')?.focus(),
  );
}
