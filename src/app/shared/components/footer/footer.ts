import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { departmentList } from '../../../core/utils/departments.utils';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-footer',
  imports: [Logo, RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly auth = inject(AuthService);
  protected readonly departments = departmentList;
}
