import { useEffect, useRef } from 'react';

function isEditableElement(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Invokes a handler when a specific keyboard key is pressed outside form inputs.
 * @param {string} targetKey - Case-insensitive key name to listen for (e.g., 'n').
 * @param {(event: KeyboardEvent) => void} handler - Callback invoked when the key matches.
 * @returns {void}
 */
export function useKeyPress(targetKey, handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableElement(event.target)) return;
      if (event.key.toLowerCase() !== targetKey.toLowerCase()) return;

      event.preventDefault();
      handlerRef.current?.(event);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [targetKey]);
}
