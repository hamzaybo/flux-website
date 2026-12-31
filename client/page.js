// One page for every FLUX client: deliveries, results and plan together. Change it here and every client changes together.
// Each client's index.html only holds its own details in window.CLIENT. Never put client details in this file.
(() => {
const C = window.CLIENT;
document.body.insertAdjacentHTML('afterbegin', `<header class="bar">
  <div class="wrap">
    <a href="https://fluxmarketinghq.com" aria-label="FLUX home"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 30'%3E%3Ctext x='0' y='25' font-family='Arial Black,Arial' font-weight='900' font-size='29' fill='%23edf0f2' letter-spacing='-1'%3EFLUX%3C/text%3E%3C/svg%3E" alt="FLUX"></a>
    <nav><a href="#deliveries">Deliveries</a><a id="navResults" href="#results">Results</a><a class="mm" id="navMonths" href="#months" hidden>Month by month</a><a id="navPlan" href="#plan">6-month plan</a></nav>
  </div>
</header>

<section class="hero">
  <div class="wrap">
    <div class="logo" id="logo"><span></span></div>
    <div>
      <p class="label">CLIENT</p>
      <h1 id="cName"></h1>
      <p id="cSub"></p>
      <div class="chips" id="chips"></div>
    </div>
  </div>
</section>

<section class="band" id="deliveries">
  <div class="wrap">
    <div id="folders"></div>
    <div id="view" hidden>
      <button class="back" id="back" type="button">‹ All deliveries</button>
      <div class="vh"><div><p class="label" id="vm"></p><h3 id="vt"></h3><p id="vc"></p></div><div class="vb"><button class="btn ghost" id="share" type="button" hidden>Copy share link</button><button class="btn" id="all" type="button">Download all</button></div></div>
      <p class="say" id="say" role="status"></p>
      <div class="grid" id="grid"></div>
    </div>
  </div>
</section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Preview">
  <span class="t" id="lt"></span><button class="x" id="lx" type="button" aria-label="Close">×</button>
  <div id="lm" style="display:contents"></div>
  <div class="ctl"><button class="btn ghost" id="lp" type="button">‹ Prev</button><a class="btn" id="ld" href="#">Download</a><button class="btn ghost" id="ln" type="button">Next ›</button></div>
</div>

<section class="band after" id="month" hidden>
  <div class="wrap">
    <p class="label">THIS MONTH</p>
    <h2 id="mTitle"></h2>
    <p class="mcount"><b id="mDone"></b><span id="mLeft"></span></p>
    <div class="mbar" aria-hidden="true"><i id="mBar"></i></div>
    <ol class="mlist" id="mList"></ol>
  </div>
</section>

<section class="band after" id="results">
  <div class="wrap">
    <p class="label">RESULTS</p>
    <h2>Your Instagram, right now.</h2>
    <div id="results30"></div>
  </div>
</section>

<section class="band" id="months" style="padding-top:0" hidden>
  <div class="wrap">
    <p class="label">MONTH BY MONTH</p>
    <h2>Every month, in numbers.</h2>
    <div class="scroll"><table id="tbl"></table></div>
    <div class="charts">
      <div class="card"><h3>Views</h3><p class="s">Total views across all posts, per month</p><div class="fig"><svg id="cViews"></svg></div></div>
      <div class="card"><h3>Engagement</h3><p class="s">Likes, comments and shares, per month</p><div class="fig"><svg id="cEng"></svg></div></div>
      <div class="card"><h3>Ad spend and leads</h3><p class="s">Bars: ad spend (QAR). Line: leads and messages from ads</p><div class="fig"><svg id="cAds"></svg></div></div>
      <div class="card"><h3>Followers gained</h3><p class="s">New Instagram followers, per month</p><div class="fig"><svg id="cFol"></svg></div></div>
    </div>
  </div>
</section>

<section class="band plan" id="plan">
  <div class="wrap">
    <p class="label">6-MONTH PLAN</p>
    <h2>What's coming next.</h2>
    <div class="months" id="planGrid"></div>
    <p class="extra" id="planExtra"></p>
  </div>
</section>

<footer class="foot">
  <div class="wrap"><span>Prepared by FLUX Marketing · Doha, Qatar · <a href="https://wa.me/97450740971" target="_blank" rel="noopener">WhatsApp +974 5074 0971</a></span><span id="updated"></span></div>
</footer>`);

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n >= 10000 ? (n/1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/,'') + 'K' : n.toLocaleString('en-US');

$('cName').textContent = C.name; $('cSub').textContent = C.sub;
$('chips').innerHTML = C.chips.map(c => `<span class="chip">${esc(c)}</span>`).join('');
if (C.logo) $('logo').innerHTML = `<img src="${esc(C.logo)}" alt="${esc(C.name)} logo">`;
else $('logo').firstElementChild.textContent = C.initials || C.name[0];
$('updated').textContent = 'Last updated ' + C.updated;

const M = C.months || [], last = M[M.length-1], prev = M[M.length-2];
const eng = r => r.likes + r.com + r.sh;
const hasRes = !!(C.insights && C.insights.length), I = C.insights || [], B = C.bars || [];
$('results').hidden = $('navResults').hidden = !hasRes;
$('results30').innerHTML = I.map(b => `<p class="sub">${b.t}</p><p class="per">${b.p}</p><div class="kpis"${b===I[0]&&I.length>1?' style="margin-bottom:36px"':''}>${b.k.map(([k,v,d]) =>
  `<div class="kpi"><div class="k">${k}</div><div class="v">${v}</div><div class="d ${d[0]==='-'?'down':'up'}">${d||'&nbsp;'}</div></div>`).join('')}</div>`).join('')
  + `<div class="charts">${B.map(b => `<div class="card"><h3>${esc(b.t)}</h3><p class="s">${esc(b.p)}</p>${b.r.map(([k,v,l]) =>
  `<div class="row"><span>${esc(k)}</span><span>${l || v.toFixed(1)+'%'}</span><div class="b"><i style="width:${v}%"></i></div></div>`).join('')}</div>`).join('')}</div>`;
if (C.note) $('results30').insertAdjacentHTML('beforeend', `<p class="note">${esc(C.note)}</p>`);
$('months').hidden = $('navMonths').hidden = !M.length;

// table
const cols = [['Month',r=>r.m],['Uploads',r=>r.up],['Views',r=>fmt(r.views)],['Likes',r=>fmt(r.likes)],['Comments',r=>r.com],['Shares',r=>r.sh],['Followers',r=>'+'+r.fol],['Reach',r=>fmt(r.reach)],['Ad spend',r=>'QAR '+r.spend.toLocaleString('en-US')],['Leads',r=>r.leads],['Cost / lead',r=>r.leads?'QAR '+Math.round(r.spend/r.leads):'–']];
$('tbl').innerHTML = `<thead><tr>${cols.map(c=>`<th>${c[0].toUpperCase()}</th>`).join('')}</tr></thead><tbody>${M.slice().reverse().map(r=>`<tr>${cols.map(c=>`<td>${esc(c[1](r))}</td>`).join('')}</tr>`).join('')}</tbody>`;

// plan (leave `plan` out for deliveries-only clients; an empty list says it is being prepared)
const PL = C.plan || [];
$('plan').hidden = $('navPlan').hidden = !C.plan;
const nowKey = new Date().toLocaleString('en-US',{month:'short'}) + ' ' + new Date().getFullYear();
$('planGrid').innerHTML = PL.map(p => `<article class="mo${p.m===nowKey?' now':''}"><div class="h"><h3>${esc(p.m)}</h3><span class="t${p.m===nowKey?' now-tag':''}">${p.m===nowKey?'This month · ':''}${p.posts.length} ${C.unit || 'posts'}</span></div>
  <ol>${p.posts.map(x=>`<li><i>${esc(x[0])}</i><span>${esc(x[1])}${x[2]?`<small>${esc(x[2])}</small>`:''}</span></li>`).join('')}</ol>
  ${p.goal?`<p class="goal">${esc(p.goal)}</p>`:''}</article>`).join('');
$('planExtra').textContent = PL.length ? C.extra || '' : 'Your six-month content plan is being prepared and will appear here.';

// This month's plan with ticks, right under Deliveries. `current` picks the month ('Jan 2027'); without it, the calendar month.
// A month's `done` lists the numbers (1 = first post) that are finished. Only FLUX edits it, by changing this file.
const curKey = C.current || nowKey, cm = PL.find(p => p.m === curKey);
$('month').hidden = !cm;
if (cm) {
  const done = new Set(cm.done || []), n = cm.posts.length, d = cm.posts.filter((_, i) => done.has(i + 1)).length;
  const full = ['January','February','March','April','May','June','July','August','September','October','November','December'].find(x => x.startsWith(cm.m.slice(0, 3))) || cm.m;
  $('mTitle').textContent = `${full} plan.`;
  $('mDone').textContent = `${d} of ${n} done`;
  $('mLeft').textContent = d === n ? 'All done' : `${n - d} left`;
  $('mBar').style.width = (n ? d / n * 100 : 0) + '%';
  const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-9"/></svg>';
  $('mList').innerHTML = cm.posts.map((x, i) => { const ok = done.has(i + 1);
    return `<li class="${ok ? 'ok' : ''}"><span class="tk" role="img" aria-label="${ok ? 'Done' : 'Not done yet'}">${ok ? tick : ''}</span><i>${esc(x[0])}</i><span>${esc(x[1])}${x[2] ? `<small>${esc(x[2])}</small>` : ''}</span></li>`; }).join('');
  // the same ticks in the 6-month grid
  [...$('planGrid').children][PL.indexOf(cm)]?.querySelectorAll('li').forEach((li, i) => li.classList.toggle('ok', done.has(i + 1)));
}

// charts
const ink='#edf0f2', soft='#8a8d90', line='#444';
function chart(svg, opts){
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
    const pl = 46, pr = opts.right ? 40 : 10, pt = 12, pb = 26, iw = W-pl-pr, ih = H-pt-pb, n = M.length;
    const bmax = Math.max(...M.map(opts.bar||(()=>0)),1)*1.15, lmax = Math.max(...M.map(opts.line||(()=>0)),1)*1.15;
    const x = i => pl + iw*(i+.5)/n, yb = v => pt+ih-ih*v/bmax, yl = v => pt+ih-ih*v/lmax;
    let s = '';
    for (let g=0; g<=3; g++){ const y = pt+ih*g/3; s += `<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="${line}" stroke-width="1"/>`;
      const v = (opts.bar?bmax:lmax)*(1-g/3); s += `<text x="${pl-8}" y="${y+4}" fill="${soft}" font-size="11" text-anchor="end">${fmt(Math.round(v))}</text>`;
      if (opts.right && opts.bar){ s += `<text x="${W-pr+8}" y="${y+4}" fill="${soft}" font-size="11">${fmt(Math.round(lmax*(1-g/3)))}</text>`; } }
    M.forEach((r,i) => { s += `<text x="${x(i)}" y="${H-6}" fill="${soft}" font-size="11" text-anchor="middle">${esc(W<420?r.m.split(' ')[0]:r.m)}</text>`; });
    if (opts.bar){ const bw = Math.min(46, iw/n*.55); M.forEach((r,i)=>{ const v=opts.bar(r), y=yb(v); s += `<rect x="${x(i)-bw/2}" y="${y}" width="${bw}" height="${pt+ih-y}" rx="3" fill="${opts.line?'#5a5a5a':ink}"/>`; if(!opts.line) s += `<text x="${x(i)}" y="${y-6}" fill="${ink}" font-size="12" font-weight="700" text-anchor="middle">${fmt(v)}</text>`; }); }
    if (opts.line){ const pts = M.map((r,i)=>`${x(i)},${yl(opts.line(r))}`).join(' ');
      s += `<polyline points="${pts}" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
      M.forEach((r,i)=>{ const v=opts.line(r); s += `<circle cx="${x(i)}" cy="${yl(v)}" r="4" fill="${ink}"/><text x="${x(i)}" y="${yl(v)-10}" fill="${ink}" font-size="12" font-weight="700" text-anchor="middle">${fmt(v)}</text>`; }); }
    svg.innerHTML = s;
  };
  const ro = new ResizeObserver(draw); ro.observe(svg); draw();
}
if (M.length){
  chart($('cViews'), {line: r=>r.views});
  chart($('cEng'), {bar: eng});
  chart($('cAds'), {bar: r=>r.spend, line: r=>r.leads, right: true});
  chart($('cFol'), {bar: r=>r.fol});
}

// Share button: copies the link that shows only this delivery (see functions/api/_shares.js)
const copyShare = async (code, b) => { const u = `${location.origin}/d/${code}`, t = b.textContent;
  try { await navigator.clipboard.writeText(u); b.textContent = 'Link copied'; setTimeout(() => { b.textContent = t; }, 1800); } catch { prompt('Copy this link:', u); } };
const MONTHS = C.deliveries || [];
const icon = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12a4 4 0 0 1 4-4h11l5 5h16a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#edf0f2"/><path d="M4 18h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#c9cdd0"/></svg>';
const dlI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>';
// soon: a delivery that is still being made. It shows as a card with its number of videos, and can't be opened until `soon` is swapped for `drive`.
const all = MONTHS.flatMap(mo => mo.folders.filter(f => !f.soon).map(f => ({ ...f, month: mo.m })));
const latest = MONTHS[0]?.folders[0];
const cache = {};

$('folders').innerHTML = '<p class="label">DELIVERIES</p><h2>' + esc(C.heading || 'Ready to post.') + '</h2>' + (MONTHS.map(mo => `<section class="month"><h3>${esc(mo.m)}</h3><div class="folders">${
  mo.folders.map(f => f.soon ? `<div class="fw soon"><div class="f">${icon}<span><b>${esc(f.name)}</b><small><span>${f.soon} videos</span> · <span>Coming soon</span></small></span></div></div>` : `<div class="fw"><a class="f" href="#${f.key}">${icon}<span><b>${esc(f.name)}${f === latest ? '<span class="new">NEW</span>' : ''}</b><small id="n-${f.key}">Open folder</small></span><span class="go" aria-hidden="true">›</span></a>${f.share ? `<div class="sh"><span>Private link: shows only this delivery</span><button type="button" data-share="${f.share}">Copy link</button></div>` : ''}</div>`).join('')
}</div></section>`).join('') || '<p class="state">Your first delivery will appear here.</p>');

$('folders').addEventListener('click', e => { const s = e.target.closest('[data-share]'); if (s) copyShare(s.dataset.share, s); });

const base = n => n.replace(/\.[a-z0-9]{2,4}$/i, ''), ext = n => (n.match(/\.[a-z0-9]{2,4}$/i) || [''])[0].toLowerCase();
async function files(f) {
  if (cache[f.key]) return cache[f.key];
  let list;
  if (f.local) list = f.local;
  else {
    // f.d: a delivery with locked videos (functions/api/_deliveries.js). f.titles: Drive file name -> the name the client sees.
    const r = await fetch(f.d ? `/api/drive?d=${encodeURIComponent(f.d)}` : `/api/drive?folder=${encodeURIComponent(f.drive)}`);
    if (!r.ok) throw new Error('list');
    list = (await r.json()).files.map(x => {
      if (x.locked) return { locked: true, title: x.title, name: x.title, type: x.type };
      const title = x.title || (f.titles || {})[base(x.name)] || '', name = title ? `${C.name} - ${title}${ext(x.name)}` : x.name;
      return { id: x.id, name, title, cap: (f.captions || {})[base(x.name)], type: x.type, size: x.size,
        thumb: `/api/file?id=${x.id}&w=700`, full: `/api/file?id=${x.id}&w=2000`, play: `/api/file?id=${x.id}&play=1`, url: `/api/file?id=${x.id}&dl=1${title ? `&name=${encodeURIComponent(name)}` : ''}` };
    });
  }
  list = list.map(x => ({ thumb: x.url, full: x.url, ...x }));
  return cache[f.key] = list;
}
const label = (f, n) => `${n} ${f.every(x => x.type === 'image') ? (n === 1 ? 'photo' : 'photos') : f.every(x => x.type === 'video') ? (n === 1 ? 'video' : 'videos') : 'files'}`;

const lockI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
let cur = null, list = [], idx = 0, step = 0; // list: the files that can be opened
async function open(key) {
  const f = all.find(x => x.key === key);
  if (!f) return home();
  cur = f; step = 0; $('say').textContent = ''; $('folders').hidden = true; $('view').hidden = false; $('deliveries').scrollIntoView();
  $('vm').textContent = f.month.toUpperCase(); $('vt').textContent = f.name; $('vc').textContent = 'Loading…';
  $('grid').innerHTML = '<p class="state">Loading…</p>'; $('all').disabled = true; $('all').textContent = 'Download all'; $('share').hidden = !f.share; $('share').textContent = 'Copy share link';
  let shown; try { shown = await files(f); } catch { $('grid').innerHTML = '<p class="state">This folder could not be loaded. Please try again shortly.</p>'; $('vc').textContent = ''; return; }
  if (cur !== f) return;
  list = shown.filter(x => !x.locked);
  $('vc').textContent = label(shown, shown.length); $('all').disabled = !list.length; $('all').textContent = `Download all (${list.length})`;
  $('grid').innerHTML = shown.map(x => { if (x.locked) return `<div class="it"><div class="lock">${lockI}</div><h4>${esc(x.title)} · Locked</h4></div>`;
    const i = list.indexOf(x);
    return `<div class="it"><div class="pic"><button type="button" data-i="${i}" aria-label="View ${esc(x.title || x.name)}"><img src="${x.thumb}" alt="${esc(x.title || x.name)}" loading="${i < 8 ? 'eager' : 'lazy'}" onload="this.classList.add('ok')"></button>${x.type === 'video' ? '<span class="play"><svg viewBox="0 0 24 24" fill="#fff"><path d="M7 4v16l13-8z"/></svg></span>' : ''}<a href="${x.url}" download="${esc(x.name)}" aria-label="Download ${esc(x.title || x.name)}">${dlI}</a></div>${x.title ? `<h4 dir="auto">${esc(x.title)}</h4>` : ''}${x.cap ? `<button class="cap" type="button" data-cap="${i}">Copy caption</button>` : ''}</div>`; }).join('') || '<p class="state">This folder is empty.</p>';
}
function home() { cur = null; $('view').hidden = true; $('folders').hidden = false; }
// Folder links open here; menu links (#results, #plan) close the open folder, then scroll to their section.
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (all.some(f => f.key === h)) return open(h); home(); if (h) $(h)?.scrollIntoView(); });
$('back').onclick = () => { history.pushState('', '', location.pathname); home(); $('deliveries').scrollIntoView(); };
if (all.some(f => f.key === location.hash.slice(1))) open(location.hash.slice(1));

// Download all: one ZIP made in the browser from files served through this website.
$('share').onclick = () => copyShare(cur.share, $('share'));
$('all').onclick = async () => {
  if (!cur || !list.length) return;
  const b = $('all'), f = cur, say = $('say');
  // Videos are too large for one ZIP: computers get them one after another, phones one per tap.
  if (list.some(x => x.type === 'video')) {
    const save = x => { const a = document.createElement('a'); a.href = x.url; a.download = x.name; document.body.append(a); a.click(); a.remove(); }, first = `Download all (${list.length})`;
    if (matchMedia('(pointer:coarse)').matches) {
      save(list[step++]);
      if (step < list.length) { b.textContent = `Download next (${step + 1} of ${list.length})`; say.textContent = 'Download started. Tap again for the next one.'; }
      else { step = 0; b.textContent = first; say.textContent = 'All downloads started.'; }
      return;
    }
    const L = list; b.disabled = true; say.textContent = 'Starting your downloads. If your browser asks, choose Allow.';
    for (const x of L) { save(x); await new Promise(r => setTimeout(r, 1500)); }
    if (cur === f) { b.disabled = false; say.textContent = 'All downloads started. Keep this page open until they finish.'; }
    return;
  }
  b.disabled = true;
  const chunks = [];
  try {
    const zip = new fflate.Zip((err, data) => { if (err) throw err; chunks.push(data); });
    const used = {};
    for (let i = 0; i < list.length; i++) {
      b.textContent = `Preparing ${i + 1} of ${list.length}…`;
      const x = list[i], r = await fetch(x.url);
      if (!r.ok) throw new Error('file');
      let n = x.name; if (used[n]) n = n.replace(/(\.[^.]+)?$/, ` (${used[n]})$1`); used[x.name] = (used[x.name] || 0) + 1;
      const e = new fflate.ZipPassThrough(n); zip.add(e);
      e.push(new Uint8Array(await r.arrayBuffer()), true);
    }
    zip.end();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/zip' }));
    a.download = `${C.name} - ${f.name}.zip`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    b.textContent = 'Downloaded';
  } catch { b.textContent = 'Download failed, try again'; }
  setTimeout(() => { b.disabled = false; b.textContent = `Download all (${list.length})`; }, 2500);
};

// Viewer
const show = i => { idx = (i + list.length) % list.length; const x = list[idx];
  $('lm').innerHTML = x.type === 'video' ? `<video src="${x.play}" controls playsinline autoplay></video>` : `<img src="${x.full}" alt="${esc(x.name)}">`;
  // If our player can't play a video, fall back to the Drive preview (never for folders with locked videos)
  if (x.type === 'video') $('lm').firstChild.onerror = () => { if ($('lb').classList.contains('on')) $('lm').innerHTML = cur.d || !x.id ? '<p>This video could not play here. Please use Download.</p>' : `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(x.id)}/preview" title="Video" allow="autoplay; fullscreen" allowfullscreen></iframe>`; };
  $('lt').textContent = `${idx + 1} / ${list.length}`; $('ld').href = x.url; $('ld').setAttribute('download', x.name); };
const lbOpen = i => { show(i); $('lb').classList.add('on'); document.body.style.overflow = 'hidden'; $('lx').focus(); };
const lbClose = () => { const v = $('lm').querySelector('video'); if (v) { v.onerror = null; v.pause(); } $('lb').classList.remove('on'); $('lm').innerHTML = ''; document.body.style.overflow = ''; };
$('grid').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) lbOpen(+b.dataset.i);
  const c = e.target.closest('[data-cap]'); if (c) navigator.clipboard.writeText(list[+c.dataset.cap].cap).then(() => { c.textContent = 'Copied'; setTimeout(() => { c.textContent = 'Copy caption'; }, 1600); }, () => prompt('Copy this caption:', list[+c.dataset.cap].cap)); });
$('lx').onclick = lbClose; $('lp').onclick = () => show(idx - 1); $('ln').onclick = () => show(idx + 1);
$('lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
document.addEventListener('keydown', e => { if (!$('lb').classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
let sx = null; $('lb').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
$('lb').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });

// Show how many items each folder holds
for (const f of all) files(f).then(l => { const el = $('n-' + f.key); if (el) el.textContent = label(l, l.length); }).catch(() => {});
})();
