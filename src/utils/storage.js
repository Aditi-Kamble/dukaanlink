export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveSerializedToStorage(key, serialized) {
  try {
    localStorage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

export function saveToStorage(key, value) {
  return saveSerializedToStorage(key, JSON.stringify(value));
}