import { useEffect, useState } from 'react';

function readStoredValue(key, initialValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? initialValue : JSON.parse(raw);
  } catch {
    return initialValue;
  }
}

/**
 * Persists state in localStorage as JSON.
 * @param {string} key - The localStorage key under which the value is stored.
 * @param {*} initialValue - Fallback value when storage is empty, invalid, or blocked.
 * @returns {[*, Function]} Stateful value and a stable setter function.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or privacy-mode errors so the UI keeps working.
    }
  }, [key, value]);

  return [value, setValue];
}
