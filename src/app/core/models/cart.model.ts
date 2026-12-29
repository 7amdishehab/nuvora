import { ProductSummary } from './product.model';

export interface CartItem {
  product: ProductSummary;
  quantity: number;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  itemsCount: number;
}
