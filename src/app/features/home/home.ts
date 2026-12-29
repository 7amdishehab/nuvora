import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { departmentList, departmentOf } from '../../core/utils/departments.utils';
import { getDiscountedPrice } from '../../core/utils/pricing.utils';
import { ProductGrid } from '../../shared/components/product-grid/product-grid';
import { Room } from './room/room';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, DecimalPipe, ProductGrid, Room, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  private readonly products = inject(ProductService);

  protected readonly departmentOf = departmentOf;
  protected readonly getDiscountedPrice = getDiscountedPrice;

  protected readonly departments = computed(() => {
    const { catalogue } = this.products;
    const products = catalogue.hasValue() ? catalogue.value() : [];
    return departmentList.map((department) => ({
      ...department,
      count: products.filter(({ category }) => department.categories.includes(category)).length,
      picture: products.find(({ id }) => id === department.face)?.images[0],
    }));
  });
  protected readonly topRated = this.products.getProducts({
    limit: 4,
    sortBy: 'rating',
    order: 'desc',
  });
  protected readonly reduced = this.products.getProducts({
    limit: 6,
    sortBy: 'discountPercentage',
    order: 'desc',
  });
}
