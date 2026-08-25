import { Component, inject } from '@angular/core';

import { Toast, ToastService } from '../../../core/services/toast.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toast',
  imports: [Icon],
  templateUrl: './toast.html'
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);

  protected toneClass(item: Toast): string {
    switch (item.type) {
      case 'success':
        return 'border-success/30 bg-success text-white';
      case 'error':
        return 'border-error/30 bg-error text-white';
      default:
        return 'border-primary/30 bg-primary text-white';
    }
  }
}
