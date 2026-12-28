import { TestBed } from '@angular/core/testing';

import { Product } from '../models/product.model';
import { CartService } from './cart.service';

const product = (id: number, price: number, discountPercentage = 0, stock = 5) =>
  ({ id, price, discountPercentage, stock, title: `Product ${id}` }) as Product;

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
  });

  it('adds up to what the lines show, to the cent', () => {
    cart.add(product(1, 9.99, 7.17), 3);
    cart.add(product(2, 100));
    // 9.99 less 7.17% shows as 9.27, so three cost 27.81
    expect(cart.totals().total).toBeCloseTo(27.81 + 100 + 50, 5);
  });

  it('ships free from the threshold and charges nothing for an empty cart', () => {
    expect(cart.totals().total).toBe(0);
    cart.add(product(1, 1000));
    expect(cart.totals().shipping).toBe(0);
  });

  it('never holds more than the stock', () => {
    cart.add(product(1, 10, 0, 2), 9);
    cart.add(product(1, 10, 0, 2));
    expect(cart.items()[0].quantity).toBe(2);
  });

  it('puts a removed line back in its place', () => {
    [1, 2, 3].forEach((id) => cart.add(product(id, 10)));
    const [, second] = cart.items();
    cart.remove(2);
    cart.restore(second, 1);
    expect(cart.items().map((item) => item.product.id)).toEqual([1, 2, 3]);
  });
});
