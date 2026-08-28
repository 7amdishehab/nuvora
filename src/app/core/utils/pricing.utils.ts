import { Product } from '../models/product.model';

/**
 * Calculate the discounted price for a product.
 * @param product - The product with price and discountPercentage
 * @returns The discounted price
 */
export function getDiscountedPrice(product: Product): number {
  return product.price * (1 - product.discountPercentage / 100);
}
