/* FLUX client pages: plan pill (top right) + a slim upgrade reminder on every visit.
   <script src="/client/plan.js" data-client="Persevere" data-posts="5" data-ads="no" data-up="Standard" defer></script>
   data-up: the Full Growth package to recommend (Basic, Standard, Advanced, Premium, Elite) */
(() => {
  const me = document.currentScript || document.querySelector('script[src$="/client/plan.js"]');
  if (!me) return;
  const client = me.dataset.client || 'Client';
  const posts = +me.dataset.posts || 0;
  const ads = me.dataset.ads === 'yes';
  const up = me.dataset.up || 'Standard';
  const plan = `${posts} post${posts === 1 ? '' : 's'} monthly`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const wa = `https://wa.me/97450740971?text=${encodeURIComponent(`Hi Hamza, ${client} here. We'd like to upgrade to Full Growth ${up}.`)}`;

  const st = document.createElement('style');
  st.textContent = `
.fx-pill{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:7px;margin-left:auto;padding:7px 12px;border:1px solid rgba(255,255,255,.16);border-radius:999px;color:#b9bcbf;font:700 12.5px/1.2 "Libre Franklin",Helvetica,Arial,sans-serif;cursor:pointer;white-space:nowrap;flex:none;transition:border-color .2s,color .2s}
.fx-pill:hover{color:#edf0f2;border-color:rgba(255,255,255,.35)}
.fx-pill b{color:#edf0f2;font-weight:800}
@media(max-width:700px){.fx-pill{display:none}}
.fx-bar{position:fixed;left:50%;bottom:18px;z-index:9999;width:min(560px,calc(100vw - 24px));display:flex;align-items:center;gap:14px;padding:12px 12px 12px 18px;border-radius:18px;background:#f4f4f2;color:#1c1c1c;box-shadow:0 20px 60px rgba(0,0,0,.4);font:14px/1.4 "Libre Franklin",Helvetica,Arial,sans-serif;transform:translate(-50%,calc(100% + 40px));transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.fx-bar.on{transform:translate(-50%,0)}
.fx-bar p{margin:0;flex:1;min-width:0}
.fx-bar p small{display:block;color:#6b6f73;font-size:12.5px;font-weight:600}
.fx-bar p b{font-weight:800}
.fx-bar a{flex:none;padding:11px 18px;border-radius:999px;background:#1c1c1c;color:#f4f4f2;font-weight:800;text-decoration:none;white-space:nowrap}
.fx-bar button{all:unset;cursor:pointer;flex:none;font-size:22px;line-height:1;padding:4px 6px;color:#6b6f73}
@media(prefers-reduced-motion:reduce){.fx-bar{transition:none}}`;
  document.head.appendChild(st);

  // Pill in the header, top right (desktop and tablet)
  const pill = document.createElement('button');
  pill.type = 'button'; pill.className = 'fx-pill';
  pill.innerHTML = `<b>${esc(plan)}</b>· Content${ads ? ' + ads' : ' only'}`;
  const box = document.querySelector('header .wrap') || document.querySelector('header') || document.body;
  const prev = box.lastElementChild;
  box.appendChild(pill);
  // Keep the page's own menu on the right, with the pill just after it
  if (prev && prev !== box.firstElementChild && getComputedStyle(box).justifyContent === 'space-between') { prev.style.marginLeft = 'auto'; pill.style.marginLeft = '20px'; }

  // Slim reminder, every visit
  const bar = document.createElement('div');
  bar.className = 'fx-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Your plan');
  bar.innerHTML = `<p><small>Your plan: Content only · ${esc(plan)}</small><b>Upgrade to Full Growth</b>: we run your ads and bring you leads.</p>
    <a href="${wa}" target="_blank" rel="noopener">Upgrade</a><button type="button" aria-label="Close">×</button>`;
  document.body.appendChild(bar);
  bar.querySelector('button').onclick = () => bar.classList.remove('on');
  pill.onclick = () => bar.classList.add('on');
  setTimeout(() => bar.classList.add('on'), 2500);
})();
