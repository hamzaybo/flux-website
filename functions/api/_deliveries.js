// Deliveries with locked videos. The page only sends the key (?d=KEY), so it never sees the folder or the locked files.
// `open` lists the file names (without extension) the client can watch. Anything else in the folder shows as locked.
// To unlock a video, add its name to `open`. To unlock everything, set open: 'all'.
// `order` (optional) sets the order, so Video 1 is the first name in the list. Without it, files sort by name.
// `monthly` (optional, needs `order`): on the 1st of each month (Qatar time) the next `each` videos in `order` unlock by themselves,
// counting from `from` ('YYYY-MM'), on top of what `open` already shows. The check runs on the server, so locked videos stay hidden.
export const DELIVERIES = {
  'hassan-dec-2026-v2': {
    folder: '1LMvsZLp8UMRDrLZl12OFlzarp6WidSoX',
    order: ['HASSAN KUSH 1 FINAL', 'HASSAN KUSH 2 FINAL', 'HASSAN KUSH 3 FINAL', 'HASSAN KUSH 4 FINAL', 'HASSAN 5 FINAL', 'HASSAN 6 FINAL', 'HASSAN 7 FINAL', 'HASSAN 8 FINAL'],
    open: ['HASSAN KUSH 1 FINAL', 'HASSAN KUSH 2 FINAL', 'HASSAN KUSH 3 FINAL', 'HASSAN KUSH 4 FINAL'],
    monthly: { from: '2026-12', each: 2 }, // Dec: 1-4 · Jan 2027: 1-6 · Feb 2027: all 8
  },
};

// The names the client can watch today.
export function openNames(own, now = new Date()) {
  if (own.open === 'all') return 'all';
  const names = new Set(own.open || []);
  if (own.monthly && own.order) {
    const q = new Date(now.getTime() + 3 * 3600e3); // Qatar is UTC+3 all year
    const [y, m] = own.monthly.from.split('-').map(Number);
    const months = (q.getUTCFullYear() - y) * 12 + (q.getUTCMonth() + 1 - m);
    const shut = own.order.filter(n => !names.has(n));
    shut.slice(0, Math.max(0, months) * own.monthly.each).forEach(n => names.add(n));
  }
  return [...names];
}
