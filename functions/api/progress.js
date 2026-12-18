// GET  /api/progress?k=KEY            -> { storage: true|false, people: { samuel: {...}, maya: {...} } }
// POST /api/progress?k=KEY&p=PERSON   -> body { done: { itemId: true, ... } } saves that person's ticks
// Saves filming-plan ticks so FLUX can see a client's progress. Uses a KV namespace bound as PROGRESS
// (Cloudflare > flux-website > Settings > Bindings). Falls back to LEADS if that is the only one bound.
const PAGES = {
  'cangrejo-s72kgf57sh': ['samuel', 'maya'],
};
const ITEM = /^[a-z0-9-]{1,40}$/;

const store = env => env.PROGRESS || env.Progress || env.LEADS || null;

export async function onRequestGet({ request, env }) {
  const k = new URL(request.url).searchParams.get('k') || '';
  if (!Object.hasOwn(PAGES, k)) return json({ error: 'Unknown page' }, 404);
  const kv = store(env);
  if (!kv) return json({ storage: false, people: {} });
  const people = {};
  for (const p of PAGES[k]) people[p] = JSON.parse((await kv.get(`progress:${k}:${p}`)) || '{}');
  return json({ storage: true, people });
}

export async function onRequestPost({ request, env }) {
  const q = new URL(request.url).searchParams;
  const k = q.get('k') || '', p = q.get('p') || '';
  if (!Object.hasOwn(PAGES, k) || !PAGES[k].includes(p)) return json({ error: 'Unknown page' }, 404);
  const kv = store(env);
  if (!kv) return json({ storage: false }, 200);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const done = {};
  for (const [id, v] of Object.entries(body?.done || {}).slice(0, 500)) if (ITEM.test(id) && v === true) done[id] = true;
  done._at = new Date().toISOString();
  await kv.put(`progress:${k}:${p}`, JSON.stringify(done));
  return json({ storage: true, saved: true });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
