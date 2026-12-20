import { describe, it, expect } from 'vitest';
import { storeReducer, initialState } from './storeReducer';

describe('storeReducer', () => {
  it('updates only the given store fields', () => {
    const next = storeReducer(initialState, {
      type: 'UPDATE_STORE',
      changes: { name: 'New name' },
    });

    expect(next.store.name).toBe('New name');
    expect(next.store.whatsappNumber).toBe(initialState.store.whatsappNumber);
    expect(initialState.store.name).not.toBe('New name');
  });

  it('adds a product', () => {
    const product = {
      id: 'new', name: 'New', price: 100, category: 'Test',
      description: '', image: '/x.jpg', inStock: true,
    };
    const next = storeReducer(initialState, { type: 'ADD_PRODUCT', product });

    expect(next.products).toHaveLength(initialState.products.length + 1);
    expect(next.products.at(-1)).toEqual(product);
  });

  it('updates a product by merging fields', () => {
    const target = initialState.products[0];
    const next = storeReducer(initialState, {
      type: 'UPDATE_PRODUCT',
      product: { id: target.id, inStock: !target.inStock },
    });

    expect(next.products[0].inStock).toBe(!target.inStock);
    expect(next.products[0].name).toBe(target.name);
  });

  it('deletes a product', () => {
    const target = initialState.products[0];
    const next = storeReducer(initialState, { type: 'DELETE_PRODUCT', id: target.id });

    expect(next.products.some((product) => product.id === target.id)).toBe(false);
    expect(next.products).toHaveLength(initialState.products.length - 1);
  });
});