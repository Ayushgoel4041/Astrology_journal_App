/**
 * hooks/useDebouncedSave.js
 *
 * What it does:
 * - Simple hook that returns a debounced callback wrapper for saving.
 *
 * Props/Params:
 * - callback: function to call after debounce
 * - delay: milliseconds of debounce (default 1000)
 *
 * Usage:
 * - const debouncedSave = useDebouncedSave(saveFn, 2000);
 * - debouncedSave(value);
 *
 * Notes:
 * - Implemented with setTimeout; cancels previous timer on subsequent calls or cleanup.
 * - This is optional; JournalEditor uses it as an enhancement for auto-save if enabled.
 */

import { useRef, useEffect, useCallback } from 'react';

export default function useDebouncedSave(callback, delay = 1000) {
  const timerRef = useRef(null);
  const savedCallback = useRef(callback);

  // Keep callback ref up-to-date
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const debounced = useCallback(
    (...args) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        savedCallback.current(...args);
      }, delay);
    },
    [delay]
  );

  return debounced;
}
