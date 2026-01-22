const cache = new Map();

export function set(key: string, value: unknown) {
  cache.set(key, value);
}

export function get(key: string) {
  return cache.get(key);
}
