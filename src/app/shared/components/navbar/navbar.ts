import { Component, computed, inject, signal } from '@angular/core';
import { IsActiveMatchOptions, Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { LoadingService } from '../../../core/services/loading.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { departmentList } from '../../../core/utils/departments.utils';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggle, Icon, Logo],
  templateUrl: './navbar.html',
  host: { '(keydown.escape)': 'closeMenu()' },
})
export class Navbar {
  private readonly router = inject(Router);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly auth = inject(AuthService);
  protected readonly loading = inject(LoadingService);
  protected readonly menuOpen = signal(false);

  protected readonly cartCount = computed(() => this.cart.totals().itemsCount);
  protected readonly wishlistCount = this.wishlist.count;
  protected readonly departments = departmentList;
  protected readonly exact = { exact: true };
  /** A department stays marked while one of its categories is open. */
  protected readonly within: IsActiveMatchOptions = {
    paths: 'exact',
    queryParams: 'subset',
    fragment: 'ignored',
    matrixParams: 'ignored',
  };

  protected search(value: string): void {
    const q = value.trim();
    this.closeMenu();
    this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
