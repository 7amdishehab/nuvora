import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { LoadingService } from '../../../core/services/loading.service';
import { ThemeService } from '../../../core/services/theme.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { Icon } from '../icon/icon';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggle, Icon],
  templateUrl: './navbar.html',
  host: { '(keydown.escape)': 'closeMenu()' },
})
export class Navbar {
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly auth = inject(AuthService);
  protected readonly loading = inject(LoadingService);
  protected readonly menuOpen = signal(false);

  protected readonly cartCount = computed(() => this.cart.totals().itemsCount);
  protected readonly wishlistCount = this.wishlist.count;
  protected readonly links = computed(() => [
    { path: '/products', label: 'All products' },
    ...(this.auth.isAuthenticated()
      ? [
          { path: '/orders', label: 'Orders' },
          { path: '/profile', label: 'Account' },
        ]
      : []),
  ]);
  protected readonly logoSrc = computed(() =>
    this.theme.theme() === 'dark' ? 'logo-gold-on-dark.webp' : 'logo-gold-on-light.webp',
  );

  protected search(value: string): void {
    const q = value.trim();
    this.closeMenu();
    this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
