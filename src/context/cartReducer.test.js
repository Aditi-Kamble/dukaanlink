import { describe, it, expect } from 'vitest';
import { cartReducer, initialState } from './cartReducer';

const cake = { id: 'p1', name: 'Cake', price: 650, image: '/images/cake.jpg' };
const cookies = { id: 'p2', name: 'Cookies', price: 220, image: '/images/cookies.jpg' };

const add = (state, product) => cartReducer(state, { type: 'ADD_ITEM', product });

describe('cartReducer', () => {
  it('adds a new product with quantity 1', () => {
    const state = add(initialState, cake);

    expect(state.items).toEqual([{ ...cake, quantity: 1 }]);
  });

  it('increases the quantity when the same product is added again', () => {
    const state = add(add(initialState, cake), cake);

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it('keeps different products as separate items', () => {
    const state = add(add(initialState, cake), cookies);

    expect(state.items.map((item) => item.id)).toEqual(['p1', 'p2']);
  });

  it('increases and decreases the quantity', () => {
    let state = add(initialState, cake);
    state = cartReducer(state, { type: 'INCREASE_QUANTITY', id: 'p1' });
    expect(state.items[0].quantity).toBe(2);

    state = cartReducer(state, { type: 'DECREASE_QUANTITY', id: 'p1' });
    expect(state.items[0].quantity).toBe(1);
  });

  it('removes an item when its quantity drops to 0', () => {
    const state = cartReducer(add(initialState, cake), { type: 'DECREASE_QUANTITY', id: 'p1' });

    expect(state.items).toEqual([]);
  });

  it('removes one item and clears the cart', () => {
    const full = add(add(initialState, cake), cookies);

    expect(cartReducer(full, { type: 'REMOVE_ITEM', id: 'p1' }).items.map((i) => i.id)).toEqual(['p2']);
    expect(cartReducer(full, { type: 'CLEAR_CART' }).items).toEqual([]);
  });

  it('never mutates the previous state', () => {
    const frozen = Object.freeze({
      items: Object.freeze([Object.freeze({ ...cake, quantity: 1 })]),
    });

    expect(() => add(frozen, cake)).not.toThrow();
    expect(() => cartReducer(frozen, { type: 'DECREASE_QUANTITY', id: 'p1' })).not.toThrow();
    expect(frozen.items[0].quantity).toBe(1);
  });

  it('ignores unknown actions', () => {
    expect(cartReducer(initialState, { type: 'NOPE' })).toBe(initialState);
  });
});