import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
})
export class Profile {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  private readonly account = this.auth.getCurrentUser();
  /** What was saved at sign-in, until the API answers. */
  protected readonly user = computed(() =>
    this.account.hasValue() ? this.account.value() : this.auth.user(),
  );
  protected readonly orders = inject(OrderService).orders;
  protected readonly wishlist = inject(WishlistService);

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
