import { DELIVERIES } from './_deliveries.js';
import { listFolder } from './_list.js';

// GET /api/drive?folder=FOLDER_ID
// GET /api/drive?d=KEY   -> a delivery from _deliveries.js; locked videos come back without id or name
// Lists the photos and videos in a Google Drive folder shared as "Anyone with the link".
// Uses the GOOGLE_API_KEY secret (Cloudflare > flux-website > Settings > Variables and secrets).
const ID = /^[A-Za-z0-9_-]{10,100}$/;

export async function onRequestGet({ request, env }) {
  const p = new URL(request.url).searchParams;
  const key = p.get('d');
  const own = key && Object.hasOwn(DELIVERIES, key) ? DELIVERIES[key] : null;
  if (key && !own) return json({ error: 'Unknown delivery' }, 404);
  const folder = own ? own.folder : p.get('folder') || '';
  // A folder with locked videos can only be listed through its key
  if (!own && Object.values(DELIVERIES).some(x => x.folder === folder)) return json({ error: 'Not available' }, 403);
  if (!ID.test(folder)) return json({ error: 'Bad folder id' }, 400);
  if (!env.GOOGLE_API_KEY) return json({ error: 'Missing GOOGLE_API_KEY' }, 500);

  const out = await listFolder(folder, env, own);
  if (out.error) return json(out, 502);
  return own ? json(out) : json(out, 200, 'public, max-age=300');
}

function json(data, status = 200, cache = 'no-store') {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } });
}
