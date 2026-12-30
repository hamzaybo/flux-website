// GET /api/file?id=FILE_ID&w=1200   -> resized preview image (served through our domain, cached)
// GET /api/file?id=FILE_ID&play=1   -> video stream for our own player (supports seeking)
// GET /api/file?id=FILE_ID&dl=1     -> original file as a download (client never sees Google Drive); optional &name= sets the file name
const ID = /^[A-Za-z0-9_-]{10,100}$/;

export async function onRequestGet({ request, env }) {
  const p = new URL(request.url).searchParams;
  const id = p.get('id') || '';
  if (!ID.test(id)) return new Response('Bad id', { status: 400 });

  if (p.get('play')) {
    if (!env.GOOGLE_API_KEY) return new Response('Missing key', { status: 500 });
    const range = request.headers.get('Range');
    const r = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${env.GOOGLE_API_KEY}`, { headers: range ? { Range: range } : {} });
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !type.startsWith('video/')) return new Response('Video unavailable', { status: 502 });
    const h = new Headers({ 'Content-Type': type === 'video/quicktime' ? 'video/mp4' : type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, max-age=3600' });
    for (const k of ['content-length', 'content-range']) if (r.headers.get(k)) h.set(k, r.headers.get(k));
    return new Response(r.body, { status: r.status, headers: h });
  }

  if (p.get('dl')) {
    if (!env.GOOGLE_API_KEY) return new Response('Missing key', { status: 500 });
    const key = env.GOOGLE_API_KEY;
    const meta = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?fields=name,mimeType&key=${key}`);
    if (!meta.ok) return new Response('Not found', { status: 404 });
    const { name, mimeType } = await meta.json();
    const range = request.headers.get('Range');
    const r = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${key}`, { headers: range ? { Range: range } : {} });
    if (!r.ok) return new Response('Download failed', { status: 502 });
    const safe = String(p.get('name') || name || 'file').slice(0, 120).replace(/[^\w.\- ]+/g, '_');
    const h = new Headers({
      'Content-Type': mimeType || 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${safe}"`,
      'Cache-Control': 'private, max-age=3600',
      'Accept-Ranges': 'bytes',
    });
    // Size and range let the browser show progress and resume large raw files
    for (const k of ['content-length', 'content-range', 'etag']) if (r.headers.get(k)) h.set(k, r.headers.get(k));
    return new Response(r.body, { status: r.status, headers: h });
  }

  const w = Math.min(Math.max(parseInt(p.get('w') || '1200', 10) || 1200, 200), 2400);
  const r = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w${w}`, { redirect: 'follow', cf: { cacheTtl: 86400, cacheEverything: true } });
  if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) {
    // Fallback: serve the original image through the Drive API
    if (!env.GOOGLE_API_KEY) return new Response('Preview unavailable', { status: 404 });
    const o = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${env.GOOGLE_API_KEY}`, { cf: { cacheTtl: 86400, cacheEverything: true } });
    if (!o.ok) return new Response('Preview unavailable', { status: 404 });
    return new Response(o.body, { headers: { 'Content-Type': o.headers.get('content-type') || 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } });
  }
  return new Response(r.body, { headers: { 'Content-Type': r.headers.get('content-type'), 'Cache-Control': 'public, max-age=86400' } });
}
