import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/product.service';
import { getDiscountedPrice } from '../../core/utils/pricing.utils';
import { Icon } from '../../shared/components/icon/icon';
import { ProductCard } from '../products/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [ProductCard, RouterLink, Icon, DecimalPipe],
  templateUrl: './home.html',
})
export class Home {
  private readonly products = inject(ProductService);

  protected readonly auth = inject(AuthService);
  protected readonly Math = Math;
  protected readonly getDiscountedPrice = getDiscountedPrice;
  protected readonly topRated = this.products.getProducts({
    limit: 8,
    skip: 0,
    sortBy: 'rating',
    order: 'desc',
  });
  protected readonly categories = this.products.getCategories();
  protected readonly productSkeletons = Array.from({ length: 8 });
  protected readonly categorySkeletons = Array.from({ length: 6 });
  protected readonly categoryImages: Record<string, string> = {
    beauty:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    fragrances:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85',
    furniture:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
    groceries:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85',
    'home-decoration':
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85',
    'kitchen-accessories':
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85',
  };

  protected categoryImage(slug: string): string {
    return (
      this.categoryImages[slug] ??
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85'
    );
  }
}
