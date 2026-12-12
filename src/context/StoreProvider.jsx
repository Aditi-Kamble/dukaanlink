import { useEffect, useReducer } from 'react';
import { StoreContext } from './StoreContext';
import { storeReducer, initialState } from './storeReducer';

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--color-primary',
      state.store.themeColor
    );
  }, [state.store.themeColor]);

  const value = {
    store: state.store,
    products: state.products,
    updateStore: (changes) => dispatch({ type: 'UPDATE_STORE', changes }),
    addProduct: (product) => dispatch({ type: 'ADD_PRODUCT', product }),
    updateProduct: (product) => dispatch({ type: 'UPDATE_PRODUCT', product }),
    deleteProduct: (id) => dispatch({ type: 'DELETE_PRODUCT', id }),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}