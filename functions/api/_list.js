import { openNames } from './_deliveries.js';
// Lists the photos and videos in a Drive folder. `own` is an entry from _deliveries.js when some videos are locked.
export async function listFolder(folder, env, own) {
  const files = [];
  let pageToken = '';
  for (let i = 0; i < 10; i++) {
    const q = `'${folder}' in parents and trashed = false`;
    const u = new URL('https://www.googleapis.com/drive/v3/files');
    u.searchParams.set('q', q);
    u.searchParams.set('fields', 'nextPageToken,files(id,name,mimeType,size,imageMediaMetadata(width,height),videoMediaMetadata(width,height))');
    u.searchParams.set('orderBy', 'name_natural');
    u.searchParams.set('pageSize', '1000');
    u.searchParams.set('key', env.GOOGLE_API_KEY);
    if (pageToken) u.searchParams.set('pageToken', pageToken);
    const r = await fetch(u, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!r.ok) return { error: 'Drive error', status: r.status, detail: (await r.text()).slice(0, 300) };
    const d = await r.json();
    for (const f of d.files || []) {
      const image = f.mimeType.startsWith('image/'), video = f.mimeType.startsWith('video/');
      if (!image && !video) continue;
      const m = f.imageMediaMetadata || f.videoMediaMetadata || {};
      files.push({ id: f.id, name: f.name, type: image ? 'image' : 'video', w: m.width || 0, h: m.height || 0, size: +f.size || 0 });
    }
    if (!d.nextPageToken) break;
    pageToken = d.nextPageToken;
  }
  if (own) {
    const base = f => f.name.replace(/\.[a-z0-9]{2,4}$/i, '');
    const names = openNames(own), isOpen = f => names === 'all' || names.includes(base(f));
    const pos = f => { const i = (own.order || []).indexOf(base(f)); return i < 0 ? 1e6 : i; };
    files.sort((a, b) => pos(a) - pos(b));
    return { files: files.map((f, i) => {
      const title = `${f.type === 'image' ? 'Photo' : 'Video'} ${i + 1}`;
      return isOpen(f) ? { ...f, title } : { locked: true, title, type: f.type, w: f.w, h: f.h };
    }) };
  }
  return { files };
}
