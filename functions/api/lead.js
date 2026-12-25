// Cloudflare Pages Function: POST /api/lead
// Receives a free-trial booking from the form on the home page.
// 1. Checks it.
// 2. Saves it, if a KV namespace called LEADS is connected in Cloudflare.
// 3. If RESEND_API_KEY is set in Cloudflare, emails Hamza the lead and sends the lead an instant reply.
// Prices are never on the website; Hamza shares them in person.

const clean = (v, max = 200) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const OWNER = 'hphilips@fluxmarketinghq.com';
const FROM = 'Hamza at FLUX <hamza@send.fluxmarketinghq.com>';
const WA = 'https://wa.me/97450740971';

export async function onRequestPost({ request, env, waitUntil }) {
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

  if (env.LEADS) {
    await env.LEADS.put(`lead:${lead.at}:${lead.phone}`, JSON.stringify(lead));
  }
  console.log('New free-trial booking', JSON.stringify(lead));

  if (env.RESEND_API_KEY) {
    waitUntil(Promise.allSettled([notifyOwner(env, lead), replyToLead(env, lead)]));
  }

  return json({ ok: true });
}

export function onRequest() {
  return json({ error: 'Method not allowed' }, 405);
}

function send(env, msg) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, ...msg }),
  });
}

function notifyOwner(env, l) {
  const digits = l.phone.replace(/\D/g, '');
  const rows = [['Name', l.name], ['Business', l.facility], ['Needs', l.type], ['WhatsApp', l.phone], ['Email', l.email]]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('');
  return send(env, {
    to: [OWNER],
    reply_to: l.email,
    subject: `New lead: ${l.facility} (${l.type})`,
    html: `<p>New free-trial request from the website.</p><table>${rows}</table>
<p><a href="https://wa.me/${digits}">WhatsApp ${esc(l.name)} now</a></p>`,
  });
}

function replyToLead(env, l) {
  const first = l.name.split(' ')[0];
  return send(env, {
    to: [l.email],
    reply_to: OWNER,
    subject: 'Your free trial with FLUX',
    html: `<p>Hi ${esc(first)},</p>
<p>Thanks for reaching out about ${esc(l.facility)}. I've got your request and I'll personally get back to you within 24 hours to plan your free trial.</p>
<p>If you'd like to talk sooner, message me on WhatsApp: <a href="${WA}">+974 5074 0971</a>.</p>
<p>Hamza Philips<br>Founder, FLUX<br><a href="https://fluxmarketinghq.com">fluxmarketinghq.com</a></p>
<hr style="border:0;border-top:1px solid #ddd;margin:24px 0">
<div dir="rtl" style="text-align:right">
<p>هلا ${esc(first)}،</p>
<p>شكراً على تواصلك بخصوص ${esc(l.facility)}. وصلني طلبك، وبتواصل معك بنفسي خلال ٢٤ ساعة عشان نرتّب تجربتك المجانية.</p>
<p>إذا حاب نتكلم أسرع، راسلني على واتساب: <a href="${WA}">+974 5074 0971</a>.</p>
<p>حمزة فيليبس<br>مؤسس FLUX</p>
</div>`,
  });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
