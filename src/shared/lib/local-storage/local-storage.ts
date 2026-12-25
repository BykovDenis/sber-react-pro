export function getDataFromLocalStorage(key: string): object | string | null {
  const value: string | null = globalThis.localStorage.getItem(key);
  if (value !== null) {
    return JSON.parse(value);
  }
  return null;
}

export function setDataToLocalStorage(key: string, value: string | object): void {
  globalThis.localStorage.setItem(key, JSON.stringify(value));
}

export function removeDataFromLocalStorage(key: string): void {
  globalThis.localStorage.removeItem(key);
}