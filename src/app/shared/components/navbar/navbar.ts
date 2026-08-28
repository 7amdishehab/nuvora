import { DOCUMENT } from '@angular/common';
import {
  Component,
  HostListener,
  computed,
  inject,
  signal
} from '@angular/core';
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
  templateUrl: './navbar.html'
})
export class Navbar {
  private readonly router   = inject(Router);
  private readonly document = inject(DOCUMENT);

  protected readonly auth      = inject(AuthService);
  protected readonly cart      = inject(CartService);
  protected readonly wishlist  = inject(WishlistService);
  protected readonly loading   = inject(LoadingService);
  protected readonly theme     = inject(ThemeService);

  protected readonly mobileMenuOpen = signal(false);
  protected readonly scrolled       = signal(false);

  protected readonly cartCount     = computed(() => this.cart.totals().itemsCount);
  protected readonly wishlistCount = computed(() => this.wishlist.count());
  protected readonly displayName   = computed(() => {
    const user = this.auth.user();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });
  protected readonly logoSrc = computed(() =>
    this.theme.theme() === 'dark' ? 'logo-gold-on-dark.png' : 'logo-gold-on-light.png'
  );

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(this.document.documentElement.scrollTop > 8);
  }

  search(value: string): void {
    const q = value.trim();
    this.mobileMenuOpen.set(false);
    this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
    this.mobileMenuOpen.set(false);
    this.router.navigate(['/']);
  }
}
