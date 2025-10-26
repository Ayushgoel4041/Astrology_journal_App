/**
 * utils/date.js
 *
 * What it does:
 * - Helper utilities for date formatting used by the app.
 *
 * Exports:
 * - todayKey() -> 'YYYY-MM-DD' (used as storage key)
 * - niceDate() -> human-friendly date string (e.g., 'Sun Oct 26 2025')
 */

export function todayKey(d = new Date()) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function niceDate(d = new Date()) {
  return d.toDateString();
}
