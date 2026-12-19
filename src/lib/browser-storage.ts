export type BrowserStorageName = "localStorage" | "sessionStorage";

export function getStorageItem(
  storageName: BrowserStorageName,
  key: string,
): string | null {
  try {
    return window[storageName].getItem(key);
  } catch {
    return null;
  }
}

export function setStorageItem(
  storageName: BrowserStorageName,
  key: string,
  value: string,
): void {
  try {
    window[storageName].setItem(key, value);
  } catch {
    // The app can continue when browser storage is unavailable.
  }
}

export function removeStorageItem(
  storageName: BrowserStorageName,
  key: string,
): void {
  try {
    window[storageName].removeItem(key);
  } catch {
    // The app can continue when browser storage is unavailable.
  }
}
