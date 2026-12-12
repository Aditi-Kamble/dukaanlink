import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';

export function useStore() {
  const context = useContext(StoreContext);

  if (context === null) {
    throw new Error('useStore must be used inside a StoreProvider');
  }

  return context;
}