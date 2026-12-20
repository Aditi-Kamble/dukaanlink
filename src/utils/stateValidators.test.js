import { describe, it, expect } from 'vitest';
import { isValidStoreState, isValidCartState } from './stateValidators';

const validStore = {
  store: { name: 'Shop', whatsappNumber: '919876543210', themeColor: '#0f766e' },
  products: [{ id: 'p1', name: 'Cake', price: 650, image: '/a.jpg', inStock: true }],
};

const validCart = {
  items: [{ id: 'p1', name: 'Cake', price: 650, quantity: 2 }],
};

describe('isValidStoreState', () => {
  it('accepts a valid state', () => {
    expect(isValidStoreState(validStore)).toBe(true);
  });

  it('rejects null, text and missing parts', () => {
    expect(isValidStoreState(null)).toBe(false);
    expect(isValidStoreState('oops')).toBe(false);
    expect(isValidStoreState({ store: validStore.store })).toBe(false);
  });

  it('rejects a product with the wrong types', () => {
    const bad = { ...validStore, products: [{ ...validStore.products[0], price: '650' }] };

    expect(isValidStoreState(bad)).toBe(false);
  });
});

describe('isValidCartState', () => {
  it('accepts a valid cart', () => {
    expect(isValidCartState(validCart)).toBe(true);
    expect(isValidCartState({ items: [] })).toBe(true);
  });

  it('rejects bad quantities and shapes', () => {
    expect(isValidCartState({ items: [{ ...validCart.items[0], quantity: 0 }] })).toBe(false);
    expect(isValidCartState({ items: [{ ...validCart.items[0], quantity: 1.5 }] })).toBe(false);
    expect(isValidCartState({})).toBe(false);
    expect(isValidCartState(undefined)).toBe(false);
  });
});