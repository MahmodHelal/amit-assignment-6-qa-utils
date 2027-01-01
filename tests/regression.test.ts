import { describe, test, expect } from 'vitest';
import { applyCoupon } from '../src/coupons';
import { bulkDiscountPercent } from '../src/bulk';
import { getPriceLabel } from '../src/prices';

describe('R1 coupon input regression', () => {
  test('A lowercase SAVE10 code discounts the total by ten percent', () => {
    expect(applyCoupon(1000, 'save10')).toBe(900);
  });
  test('Surrounding spaces are ignored when looking up a coupon', () => {
    expect(applyCoupon(1000, ' SAVE20 ')).toBe(800);
  });
  test('An unknown coupon throws an Error with useful diagnostic context', () => {
    expect(() => applyCoupon(1000, 'UNKNOWN-A6')).toThrow(Error);
    expect(() => applyCoupon(1000, 'UNKNOWN-A6')).toThrow(/applyCoupon.*expected.*SAVE10.*SAVE20.*WELCOME50.*received.*UNKNOWN-A6/);
  });
  test('WELCOME50 is clamped to zero when the total is below fifty', () => {
    expect(applyCoupon(30, 'WELCOME50')).toBe(0);
  });
});

describe('R2 bulk discount boundary regression', () => {
  test.each([[1, 0], [9, 0], [10, 5], [49, 5], [50, 10]])(
    'A quantity of %i receives a bulk discount of %i percent', (quantity, expected) => {
      expect(bulkDiscountPercent(quantity)).toBe(expected);
    },
  );
  test('A quantity below one throws a RangeError', () => {
    expect(() => bulkDiscountPercent(0)).toThrow(RangeError);
  });
});

describe('R3 asynchronous label regression', () => {
  test('The P-100 label resolves to the numeric price instead of a Promise string', async () => {
    expect(await getPriceLabel('P-100')).toBe('EGP 1299');
  });
  test('The P-200 label uses that product price rather than a hardcoded amount', async () => {
    expect(await getPriceLabel('P-200')).toBe('EGP 450');
  });
  test('An unknown product rejects the asynchronous label request', async () => {
    await expect(getPriceLabel('UNKNOWN-A6')).rejects.toThrow('Unknown product UNKNOWN-A6');
  });
});
