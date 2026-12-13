import { useEffect, useReducer } from 'react';
import { CartContext } from './CartContext';
import { cartReducer, initialState } from './cartReducer';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { isValidCartState } from '../utils/stateValidators';

const STORAGE_KEY = 'dukaanlink:cart:v1';

function init(initialArg) {
  const saved = loadFromStorage(STORAGE_KEY, null);
  return isValidCartState(saved) ? saved : initialArg;
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, init);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state);
  }, [state]);

  // Derived values: state madhun kadhle, state madhe thevle nahit
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = {
    items: state.items,
    totalItems,
    totalPrice,
    addItem: (product) => dispatch({ type: 'ADD_ITEM', product }),
    increaseQuantity: (id) => dispatch({ type: 'INCREASE_QUANTITY', id }),
    decreaseQuantity: (id) => dispatch({ type: 'DECREASE_QUANTITY', id }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', id }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}