// Cloudflare Pages Function: POST /api/lead
// Checks a free-trial booking, records it, and returns the package prices.
// Prices live here, not in the public page.

const PRICES = { Basic: 3500, Standard: 5500, Advanced: 9500, Premium: 13500, Elite: 19500 }; // QAR per month

const clean = (v, max = 200) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }

  const lead = {
    name: clean(body.name, 100),
    facility: clean(body.facility, 150),
    phone: clean(body.phone, 40),
    email: clean(body.email, 150),
    type: clean(body.type, 60),
    at: new Date().toISOString(),
  };
  const phoneOk = lead.phone.replace(/\D/g, '').length >= 8;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email);
  if (!lead.name || !lead.facility || !lead.type || !phoneOk || !emailOk) {
    return json({ error: 'Please fill in every field.' }, 422);
  }

  // Keep every lead, if a KV namespace called LEADS is connected in Cloudflare.
  if (env.LEADS) {
    await env.LEADS.put(`lead:${lead.at}:${lead.phone}`, JSON.stringify(lead));
  }
  // Also visible in Cloudflare's live logs for this project.
  console.log('New free-trial booking', JSON.stringify(lead));

  return json({ ok: true, prices: PRICES });
}

export function onRequest() {
  return json({ error: 'Method not allowed' }, 405);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
