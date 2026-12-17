export function getStoreUrl(storeId) {
  const base = import.meta.env.VITE_PUBLIC_BASE_URL || window.location.origin;

  return `${base.replace(/\/$/, '')}/s/${storeId}`;
}