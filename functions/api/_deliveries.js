// Deliveries with locked videos. The page only sends the key (?d=KEY), so it never sees the folder or the locked files.
// `open` lists the file names (without extension) the client can watch. Anything else in the folder shows as locked.
// To unlock a video, add its name to `open`. To unlock everything, set open: 'all'.
export const DELIVERIES = {
  // 'client-dec-2026': { folder: 'DRIVE_FOLDER_ID', open: ['file name 1', 'file name 2'] },
};
