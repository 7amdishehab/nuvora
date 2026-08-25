import { httpResource } from '@angular/common/http';
import { Injectable, Injector, Signal, inject, isSignal } from '@angular/core';

import { environment } from '../../../environments/environment';
import { Category, Product, ProductsResponse } from '../models/product.model';

export type ProductSortOrder = 'asc' | 'desc';

export interface ProductQuery {
  limit?: number;
  skip?: number;
  q?: string;
  category?: string;
  categorySlug?: string;
  sortBy?: string;
  order?: ProductSortOrder;
}

type QueryInput = ProductQuery | Signal<ProductQuery>;

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = environment.apiUrl;
  private readonly injector = inject(Injector);

  getProducts(query: QueryInput = {}) {
    return httpResource<ProductsResponse>(
      () => {
        const currentQuery = this.resolveQuery(query);
        const q = currentQuery.q?.trim();
        const categorySlug = currentQuery.categorySlug ?? currentQuery.category;
        const params = this.createListParams(currentQuery);

        if (q) {
          return {
            url: `${this.apiUrl}/products/search`,
            params: { ...params, q },
          };
        }

        if (categorySlug) {
          return {
            url: `${this.apiUrl}/products/category/${categorySlug}`,
            params,
          };
        }

        return {
          url: `${this.apiUrl}/products`,
          params,
        };
      },
      {
        injector: this.injector,
      },
    );
  }

  getProduct(id: number | Signal<number | undefined>) {
    return httpResource<Product>(
      () => {
        const productId = isSignal(id) ? id() : id;

        if (!productId) {
          return undefined;
        }

        return {
          url: `${this.apiUrl}/products/${productId}`,
        };
      },
      {
        injector: this.injector,
      },
    );
  }

  getCategories() {
    return httpResource<Category[]>(
      () => ({
        url: `${this.apiUrl}/products/categories`,
      }),
      {
        injector: this.injector,
      },
    );
  }

  private resolveQuery(query: QueryInput): ProductQuery {
    return isSignal(query) ? query() : query;
  }

  private createListParams(query: ProductQuery): Record<string, string | number> {
    const params: Record<string, string | number> = {};

    if (query.limit !== undefined) {
      params['limit'] = query.limit;
    }

    if (query.skip !== undefined) {
      params['skip'] = query.skip;
    }

    if (query.sortBy) {
      params['sortBy'] = query.sortBy;
    }

    if (query.order) {
      params['order'] = query.order;
    }

    return params;
  }
}
