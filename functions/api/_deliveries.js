// Deliveries with locked videos. The page only sends the key (?d=KEY), so it never sees the folder or the locked files.
// `open` lists the file names (without extension) the client can watch. Anything else in the folder shows as locked.
// To unlock a video, add its name to `open`. To unlock everything, set open: 'all'.
export const DELIVERIES = {
  'hassan-dec-2026': {
    folder: '1Gm5LAdE488dZgbdb9n7-CZzyQxu0td_1',
    open: ['hassan 1 (cleaned)', 'hassan 2 (cleaned)', 'hassan 3 (cleaned)', 'hassan 4 (cleaned)'],
    // still locked: 'hassan 5 (cleaned up)', 'hassan 6 (cleaned)', 'hassan 7 (cleaned)', 'hassan 8 (cleaned)'
  },
};
