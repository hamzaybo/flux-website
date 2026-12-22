// GET /d/CODE -> a page with one delivery and nothing else. Links are set in functions/api/_shares.js.
// Nothing here may reveal the client's private page: no menu, no plan, no metrics, no other folders, no /client/ address.
// The only ways out are FLUX's own: the logo (main site) and WhatsApp, so visitors can become clients.
import { SHARES } from '../api/_shares.js';
import { DELIVERIES } from '../api/_deliveries.js';
import { listFolder } from '../api/_list.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const base = n => n.replace(/\.[a-z0-9]{2,4}$/i, '');
const ext = n => (n.match(/\.[a-z0-9]{2,4}$/i) || [''])[0].toLowerCase();

const wa = text => `https://wa.me/97450740971?text=${encodeURIComponent(text)}`;

export async function onRequestGet({ params, request, env }) {
  const code = String(params.code || '');
  const s = Object.hasOwn(SHARES, code) ? SHARES[code] : null;
  if (!s) return page(404, 'Link not available', '<main class="wrap mid"><h1>This link is not available.</h1><p>Please ask the person who sent it for a new one.</p></main>');

  let files = [], failed = false;
  if (s.local) files = s.local.map(x => ({ t: base(x.name), v: x.type === 'video', n: x.name, a: x.url, b: x.url, p: x.url, d: x.url }));
  else {
    const own = s.d ? DELIVERIES[s.d] : null;
    const out = await listFolder(own ? own.folder : s.folder, env, own).catch(() => ({ error: 1 }));
    failed = !!out.error;
    files = (out.files || []).map((f, i) => {
      if (f.locked) return { t: f.title, v: f.type === 'video', lock: 1 };
      const t = f.title || (s.titles || {})[base(f.name)] || `${f.type === 'video' ? 'Video' : 'Photo'} ${i + 1}`;
      const n = `${s.client} - ${t}${ext(f.name)}`, u = `/api/file?id=${encodeURIComponent(f.id)}`;
      return { t, v: f.type === 'video', n, z: f.size, a: `${u}&w=700`, b: `${u}&w=2000`, p: `${u}&play=1`, d: `${u}&dl=1&name=${encodeURIComponent(n)}` };
    });
  }
  const open = files.filter(f => !f.lock), one = files.length === 1;
  const kind = files.every(f => f.v) ? (one ? 'video' : 'videos') : files.some(f => f.v) ? 'files' : (one ? 'photo' : 'photos');
  const count = files.length ? `${files.length} ${kind}` : '';
  const origin = new URL(request.url).origin;
  const cover = open[0] ? `<meta property="og:image" content="${esc(origin + open[0].a)}">` : '';
  const head = `<meta property="og:title" content="${esc(s.title)}"><meta property="og:description" content="${esc([s.client, count].filter(Boolean).join(' · '))}">${cover}<script>window.FLUX_AR=${JSON.stringify(s.ar || {}).replace(/</g, '\\u003c')}</script>`;
  const body = `<header class="wrap top">
  ${s.logo ? `<img class="logo" src="${esc(s.logo)}" alt="">` : ''}
  <p class="who">${esc(s.client)}</p>
  <h1>${esc(s.title)}</h1>
  <p class="meta">${esc([s.month, count].filter(Boolean).join(' · '))}</p>
  ${open.length > 1 ? `<button class="btn" id="all" type="button">Download all (${open.length})</button><p class="say" id="say" role="status"></p>` : ''}
</header>
<main class="wrap"><div class="grid" id="grid"></div>${files.length ? '' : `<p class="mid">${failed ? 'These files could not load right now. Please refresh the page.' : 'The files are being added. Please check back shortly.'}</p>`}</main>
<section class="cta"><div class="wrap">
  <div><h2>Want content like this?</h2><p>We plan, film and edit for premium businesses. Tell us about yours.</p></div>
  <div class="go"><a class="btn" href="${esc(wa(`Hi FLUX, I saw your work for ${s.client} and I'd like content like this for my business.`))}" data-ar-href="${esc(wa(`هلا FLUX، شفت شغلكم مع ${(s.ar || {})[s.client] || s.client} وأبي محتوى مثله لنشاطي.`))}" target="_blank" rel="noopener">Message us on WhatsApp</a><a class="btn ghost" href="https://fluxmarketinghq.com" target="_blank" rel="noopener">See our work</a></div>
</div></section>
<footer class="wrap">Made by FLUX Marketing · Doha, Qatar</footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Preview" hidden>
  <div class="lh"><span id="lt"></span><button id="lx" type="button" aria-label="Close">×</button></div>
  <div class="lm" id="lm"></div>
  <div class="lf"><button class="btn ghost" id="lp" type="button">‹ Prev</button><a class="btn" id="ld" href="#">Download</a><button class="btn ghost" id="ln" type="button">Next ›</button></div>
</div>
<script src="/assets/fflate.js"></script>
<script>{ const F = ${JSON.stringify(files).replace(/</g, '\\u003c')}, ZIP = ${JSON.stringify(`${s.client} - ${s.title}.zip`).replace(/</g, '\\u003c')};
${CLIENT} }</script>`;
  return page(failed ? 502 : 200, `${s.title} | ${s.client}`, body, head, s.theme);
}

const CLIENT = String.raw`
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const O = F.filter(f => !f.lock);
$('grid').innerHTML = F.map(f => f.lock ? '<div class="it lock"><span>' + esc(f.t) + '<br>Locked</span></div>'
  : '<button class="it" type="button" data-i="' + O.indexOf(f) + '" aria-label="Open ' + esc(f.t) + '"><img src="' + esc(f.a) + '" alt="" loading="lazy" onerror="this.remove()">' + (f.v ? '<i class="play"><svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></i>' : '') + '</button>').join('');
const save = f => { const a = document.createElement('a'); a.href = f.d; a.download = f.n; document.body.append(a); a.click(); a.remove(); };
let cur = 0, from = null;
const show = i => { cur = (i + O.length) % O.length; const f = O[cur];
  $('lt').textContent = O.length > 1 ? (cur + 1) + ' / ' + O.length : f.t; $('ld').href = f.d; $('ld').download = f.n;
  $('lm').innerHTML = f.v ? '<video controls autoplay playsinline src="' + esc(f.p) + '" poster="' + esc(f.a) + '"></video>' : '<img src="' + esc(f.b) + '" alt="' + esc(f.t) + '">';
  if (f.v) $('lm').firstChild.onerror = () => { $('lm').innerHTML = '<p>This video could not play here. Please use Download.</p>'; }; };
const close = () => { const v = $('lm').querySelector('video'); if (v) { v.onerror = null; v.pause(); } $('lm').innerHTML = ''; $('lb').hidden = true; document.body.style.overflow = ''; if (from) from.focus(); };
$('grid').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; from = b; $('lb').hidden = false; document.body.style.overflow = 'hidden'; show(+b.dataset.i); $('lx').focus(); };
$('lx').onclick = close; $('lp').onclick = () => show(cur - 1); $('ln').onclick = () => show(cur + 1);
if (O.length < 2) $('lp').hidden = $('ln').hidden = true;
$('lm').onclick = e => { if (e.target === $('lm')) close(); };
document.addEventListener('keydown', e => { if ($('lb').hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
let sx = null; $('lm').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
$('lm').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50 && O.length > 1) show(cur + (dx < 0 ? 1 : -1)); });

// Photos download as one ZIP. Videos are too large for that: computers get them one after another, phones one per tap.
const all = $('all');
if (all) { const label = all.textContent, say = $('say'), phone = matchMedia('(pointer:coarse)').matches; let n = 0;
  all.onclick = async () => {
    if (O.some(f => f.v)) {
      if (phone) { save(O[n]); n++; if (n < O.length) { all.textContent = 'Download next (' + (n + 1) + ' of ' + O.length + ')'; say.textContent = O[n - 1].t + ' started. Tap again for the next one.'; } else { n = 0; all.textContent = label; say.textContent = 'All downloads started.'; } return; }
      all.disabled = true; say.textContent = 'Starting your downloads. If your browser asks, choose Allow.';
      for (const f of O) { save(f); await new Promise(r => setTimeout(r, 1500)); }
      all.disabled = false; say.textContent = 'All downloads started. Keep this page open until they finish.'; return;
    }
    all.disabled = true; const parts = [];
    try {
      const zip = new fflate.Zip((err, d) => { if (err) throw err; parts.push(d); }), used = {};
      for (let i = 0; i < O.length; i++) {
        all.textContent = 'Preparing ' + (i + 1) + ' of ' + O.length + '…';
        const f = O[i], r = await fetch(f.d); if (!r.ok) throw 0;
        const k = used[f.n] = (used[f.n] || 0) + 1, e = new fflate.ZipPassThrough(k > 1 ? k + ' ' + f.n : f.n); zip.add(e);
        e.push(new Uint8Array(await r.arrayBuffer()), true);
      }
      zip.end(); const u = URL.createObjectURL(new Blob(parts, { type: 'application/zip' }));
      save({ d: u, n: ZIP }); setTimeout(() => URL.revokeObjectURL(u), 60000); say.textContent = 'Downloaded.';
    } catch { say.textContent = 'The download stopped. Please try again.'; }
    all.disabled = false; all.textContent = label;
  };
}`;

const CSS = `:root{color-scheme:dark;--bg:#2b2b2b;--deep:#1f1f1f;--ink:#edf0f2;--soft:#b9bcbf;--line:#444;--btn:#edf0f2;--on:#1c1c1c}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
body{margin:0;min-height:100svh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:16px/1.55 "Libre Franklin",Helvetica,Arial,sans-serif}
.wrap{width:100%;max-width:1120px;margin:0 auto;padding:0 clamp(16px,4vw,40px)}
.bar{position:sticky;top:0;z-index:5;background:rgba(31,31,31,.94);border-bottom:1px solid var(--line)}.bar .wrap{display:flex;align-items:center;justify-content:space-between;height:60px}
.fl{font:900 25px/1 "Libre Franklin",Arial,sans-serif;letter-spacing:-.04em;color:var(--ink);text-decoration:none;padding:10px 0}
.ct{margin-inline-start:auto;margin-inline-end:16px;padding:10px 0;color:var(--soft);font-weight:700;font-size:14px;text-decoration:none}.ct:hover{color:var(--ink)}
.cta{margin-top:clamp(48px,7vw,88px);background:var(--deep);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.cta .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px 40px;padding-top:clamp(36px,5vw,60px);padding-bottom:clamp(36px,5vw,60px)}
.cta h2{margin:0 0 8px;font-size:clamp(26px,3.6vw,40px);line-height:1.1;font-weight:800;letter-spacing:-.02em}.cta p{margin:0;color:var(--soft)}.go{display:flex;flex-wrap:wrap;gap:10px}
.top{padding-top:clamp(36px,6vw,72px);padding-bottom:clamp(28px,4vw,48px)}
.logo{width:72px;height:72px;border-radius:50%;object-fit:cover;display:block;margin-bottom:20px}
.who{margin:0 0 6px;font-weight:700;color:var(--soft)}
h1{margin:0;font-size:clamp(38px,7vw,76px);line-height:1;font-weight:900;letter-spacing:-.035em;text-wrap:balance;overflow-wrap:anywhere}
.meta{margin:14px 0 24px;color:var(--soft)}.say{margin:12px 0 0;color:var(--soft);font-size:14px}.say:empty{display:none}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border:0;border-radius:999px;background:var(--btn);color:var(--on);font:800 15px/1 "Libre Franklin",Helvetica,Arial,sans-serif;text-decoration:none;cursor:pointer}
.btn[disabled]{opacity:.7;cursor:default}.btn.ghost{background:transparent;color:#edf0f2;box-shadow:inset 0 0 0 1.5px #6a6a6a}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
main{flex:1}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,42vw),1fr));gap:12px}
.it{all:unset;box-sizing:border-box;position:relative;display:block;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:var(--deep);cursor:pointer}
.it:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.it img{width:100%;height:100%;object-fit:cover;display:block}
.play{position:absolute;inset:0;margin:auto;width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,.6);display:grid;place-items:center}.play svg{width:24px;height:24px}
.lock{display:grid;place-items:center;text-align:center;cursor:default;color:var(--soft);border:1px solid var(--line)}
.mid{padding-top:24px;color:var(--soft)}main.mid{padding-top:18vh}main.mid h1{color:var(--ink);font-size:clamp(30px,5vw,52px)}
footer.wrap{padding-top:24px;padding-bottom:28px;color:var(--soft);font-size:13px}
.lb{position:fixed;inset:0;z-index:9;background:rgba(10,10,10,.97);color:#edf0f2;display:grid;grid-template-rows:auto minmax(0,1fr) auto}
.lh{display:flex;justify-content:space-between;align-items:center;padding:8px 12px 8px 20px;font-weight:700}.lh button{all:unset;cursor:pointer;width:48px;height:48px;text-align:center;font-size:32px;line-height:48px}.lh button:focus-visible{outline:2px solid #fff}
.lm{display:grid;place-items:center;min-height:0;padding:0 12px}.lm img,.lm video{max-width:100%;max-height:100%;min-height:0;border-radius:10px}
.lf{display:flex;justify-content:center;gap:10px;padding:16px 12px}`;

function page(status, title, body, head = '', theme = '') {
  return new Response(`<!DOCTYPE html>
<html lang="en"${theme ? ` class="${esc(theme)}"` : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>${esc(title)}</title>${head}
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}</style><script src="/assets/flux-lang.js"></script></head><body><div class="bar"><div class="wrap"><a class="fl" href="https://fluxmarketinghq.com" target="_blank" rel="noopener" aria-label="FLUX home">FLUX</a><a class="ct" href="${esc(wa('Hi FLUX, I saw your work and I would like to know more.'))}" data-ar-href="${esc(wa('هلا FLUX، شفت شغلكم وأبي أعرف أكثر.'))}" target="_blank" rel="noopener">Contact us</a></div></div>${body}</body></html>`, { status, headers: {
    'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'no-referrer' } });
}
