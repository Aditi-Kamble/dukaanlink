import { sampleStore, sampleProducts } from '../data/sampleProducts';

export const initialState = {
  store: sampleStore,
  products: sampleProducts,
};

export function storeReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_STORE':
      return {
        ...state,
        store: { ...state.store, ...action.changes },
      };

    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.product],
      };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.product.id
            ? { ...product, ...action.product }
            : product
        ),
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.id),
      };

    default:
      return state;
  }
}