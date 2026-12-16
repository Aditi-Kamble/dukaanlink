import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

// Batch limit (500 operations) ani 10 MiB request size cha vichar karun
export const MAX_PUBLISH_PRODUCTS = 30;

export async function isStorePublished(uid) {
  const snapshot = await getDoc(doc(db, 'stores', uid));
  return snapshot.exists();
}

export async function publishStore(uid, store, products) {
  const storeRef = doc(db, 'stores', uid);
  const productsRef = collection(db, 'stores', uid, 'products');

  const existing = await getDocs(productsRef);
  const batch = writeBatch(db);

  batch.set(storeRef, {
    name: store.name,
    tagline: store.tagline ?? '',
    category: store.category ?? 'Other',
    whatsappNumber: store.whatsappNumber,
    themeColor: store.themeColor,
    updatedAt: serverTimestamp(),
  });

  // Seller ne delete kelele products Firestore madhunhi kaadha
  const keepIds = new Set(products.map((product) => product.id));
  existing.forEach((snapshot) => {
    if (!keepIds.has(snapshot.id)) {
      batch.delete(snapshot.ref);
    }
  });

  products.forEach((product, index) => {
    batch.set(doc(productsRef, product.id), {
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description ?? '',
      image: product.image,
      inStock: product.inStock,
      position: index,
    });
  });

  await batch.commit();
}

export async function unpublishStore(uid) {
  const productsRef = collection(db, 'stores', uid, 'products');
  const existing = await getDocs(productsRef);
  const batch = writeBatch(db);

  existing.forEach((snapshot) => batch.delete(snapshot.ref));
  batch.delete(doc(db, 'stores', uid));

  await batch.commit();
}