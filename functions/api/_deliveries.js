// Deliveries with locked videos. The page only sends the key (?d=KEY), so it never sees the folder or the locked files.
// `open` lists the file names (without extension) the client can watch. Anything else in the folder shows as locked.
// To unlock a video, add its name to `open`. To unlock everything, set open: 'all'.
// `order` (optional) sets the order, so Video 1 is the first name in the list. Without it, files sort by name.
export const DELIVERIES = {
  'hassan-dec-2026-v2': {
    folder: '1LMvsZLp8UMRDrLZl12OFlzarp6WidSoX',
    order: ['HASSAN KUSH 1 FINAL', 'HASSAN KUSH 2 FINAL', 'HASSAN KUSH 3 FINAL', 'HASSAN KUSH 4 FINAL', 'HASSAN 5 FINAL', 'HASSAN 6 FINAL', 'HASSAN 7 FINAL', 'HASSAN 8 FINAL'],
    open: ['HASSAN KUSH 1 FINAL', 'HASSAN KUSH 2 FINAL', 'HASSAN KUSH 3 FINAL', 'HASSAN KUSH 4 FINAL'],
  },
};
