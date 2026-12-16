import { useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

export function usePublishedStore(storeId) {
  const [state, setState] = useState({
    status: isFirebaseConfigured ? 'loading' : 'error',
    store: null,
    products: [],
  });

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return undefined;
    }

    let cancelled = false;

    async function load() {
      try {
        const storeSnapshot = await getDoc(doc(db, 'stores', storeId));

        if (!storeSnapshot.exists()) {
          if (!cancelled) {
            setState({ status: 'not-found', store: null, products: [] });
          }
          return;
        }

        const productsSnapshot = await getDocs(
          query(
            collection(db, 'stores', storeId, 'products'),
            orderBy('position')
          )
        );

        const products = productsSnapshot.docs.map((snapshot) => ({
          id: snapshot.id,
          ...snapshot.data(),
        }));

        if (!cancelled) {
          setState({
            status: 'ready',
            store: { id: storeSnapshot.id, ...storeSnapshot.data() },
            products,
          });
        }
      } catch {
        if (!cancelled) {
          setState({ status: 'error', store: null, products: [] });
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [storeId]);

  return state;
}