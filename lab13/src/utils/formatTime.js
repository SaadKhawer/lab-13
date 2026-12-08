/**
 * Formats a Date object as hh:mm:ss (24-hour zero-padded).
 */
export function formatClockTime(date) {
  const pad = (num) => String(num).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/**
 * Formats a timestamp into a short readable date/time label.
 */
export function formatCreatedDate(timestamp) {
  if (!timestamp) return 'Seeded';
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}
