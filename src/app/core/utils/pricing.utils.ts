import { ProductSummary } from '../models/product.model';

/** The price after the discount, to the cent, so lines always add up to the total. */
export function getDiscountedPrice(product: ProductSummary): number {
  return Math.round(product.price * (100 - product.discountPercentage)) / 100;
}
