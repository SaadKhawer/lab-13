import { useEffect, useState } from 'react';

/**
 * Delays updating a value until no new changes occur for `delay` milliseconds.
 * @param {*} value - The rapidly changing input value to debounce.
 * @param {number} [delay=300] - Debounce wait duration in milliseconds.
 * @returns {*} The latest debounced value.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
