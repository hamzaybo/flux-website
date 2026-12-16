// GET /api/drive?folder=FOLDER_ID
// Lists the photos and videos in a Google Drive folder shared as "Anyone with the link".
// Uses the GOOGLE_API_KEY secret (Cloudflare > flux-website > Settings > Variables and secrets).
const ID = /^[A-Za-z0-9_-]{10,100}$/;

export async function onRequestGet({ request, env }) {
  const folder = new URL(request.url).searchParams.get('folder') || '';
  if (!ID.test(folder)) return json({ error: 'Bad folder id' }, 400);
  if (!env.GOOGLE_API_KEY) return json({ error: 'Missing GOOGLE_API_KEY' }, 500);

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
    if (!r.ok) return json({ error: 'Drive error', status: r.status, detail: (await r.text()).slice(0, 300) }, 502);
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
  return json({ files }, 200, 'public, max-age=300');
}

function json(data, status = 200, cache = 'no-store') {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } });
}
