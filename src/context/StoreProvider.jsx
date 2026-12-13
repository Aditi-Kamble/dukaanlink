import { useEffect, useMemo, useReducer } from 'react';
import { StoreContext } from './StoreContext';
import { storeReducer, initialState } from './storeReducer';
import { loadFromStorage, saveSerializedToStorage } from '../utils/storage';
import { isValidStoreState } from '../utils/stateValidators';

const STORAGE_KEY = 'dukaanlink:store:v1';
const STORAGE_LIMIT = 5_000_000; // browser limit approx 5 MB

function init(initialArg) {
  const saved = loadFromStorage(STORAGE_KEY, null);
  return isValidStoreState(saved) ? saved : initialArg;
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState, init);

  // Derived: state pasun text ani vapar %
  const serialized = useMemo(() => JSON.stringify(state), [state]);
  const storageUsedPercent = Math.min(
    100,
    Math.round((serialized.length / STORAGE_LIMIT) * 100)
  );

  // State badlla ki save kara
  useEffect(() => {
    saveSerializedToStorage(STORAGE_KEY, serialized);
  }, [serialized]);

  // Theme colour apply kara (pahilyanda saved colour pan)
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--color-primary',
      state.store.themeColor
    );
  }, [state.store.themeColor]);

  const value = {
    store: state.store,
    products: state.products,
    storageUsedPercent,
    updateStore: (changes) => dispatch({ type: 'UPDATE_STORE', changes }),
    addProduct: (product) => dispatch({ type: 'ADD_PRODUCT', product }),
    updateProduct: (product) => dispatch({ type: 'UPDATE_PRODUCT', product }),
    deleteProduct: (id) => dispatch({ type: 'DELETE_PRODUCT', id }),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}