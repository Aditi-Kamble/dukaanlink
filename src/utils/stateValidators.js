function isObject(value) {
  return typeof value === 'object' && value !== null;
}

export function isValidStoreState(data) {
  return (
    isObject(data) &&
    isObject(data.store) &&
    typeof data.store.name === 'string' &&
    typeof data.store.whatsappNumber === 'string' &&
    typeof data.store.themeColor === 'string' &&
    Array.isArray(data.products) &&
    data.products.every(
      (product) =>
        isObject(product) &&
        typeof product.id === 'string' &&
        typeof product.name === 'string' &&
        typeof product.price === 'number' &&
        typeof product.image === 'string' &&
        typeof product.inStock === 'boolean'
    )
  );
}

export function isValidCartState(data) {
  return (
    isObject(data) &&
    Array.isArray(data.items) &&
    data.items.every(
      (item) =>
        isObject(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    )
  );
}