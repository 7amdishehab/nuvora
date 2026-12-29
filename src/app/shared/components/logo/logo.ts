import { Component } from '@angular/core';

/** An N folded like a room divider. */
@Component({
  selector: 'app-logo',
  host: { class: 'inline-flex items-center gap-2.5' },
  template: `
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <path fill="var(--color-accent)" d="M3 7l8-4v22l-8 4zM21 7l8-4v22l-8 4z" />
      <path fill="var(--color-accent)" opacity=".55" d="M11 3l10 14v12L11 15z" />
    </svg>
    <span class="text-[1.4375rem] leading-none tracking-tight heading">nuvora</span>
  `,
})
export class Logo {}
