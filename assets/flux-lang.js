// Arabic / English for client pages (/client/...) and single-delivery links (/d/...).
// Loaded in <head>. In Arabic it translates every text the page shows, as it appears, and flips the page to right-to-left.
// Only general wording belongs here, because delivery links load this file too. A client's own wording goes in `ar` in that
// client's index.html, and a delivery's Arabic title goes in functions/api/_shares.js.
// ?lang=ar on any link opens it in Arabic. The choice is remembered, and shared with the main site.
(() => {
let lang = 'en';
try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'ar' || q === 'en') localStorage.setItem('flux-lang', q); lang = q || localStorage.getItem('flux-lang') || 'en'; }
catch { if (/[?&]lang=ar\b/.test(location.search)) lang = 'ar'; }
const ar = lang === 'ar', root = document.documentElement;

const st = document.createElement('style');
st.textContent = `.lang{all:unset;box-sizing:border-box;cursor:pointer;flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:38px;min-width:48px;padding:0 13px;border:1.5px solid #5a5a5a;border-radius:99px;color:#edf0f2;font:700 13px/1 "Noto Kufi Arabic","Libre Franklin",Arial,sans-serif}
.lang:hover{border-color:#edf0f2}.lang:focus-visible{outline:2px solid #edf0f2;outline-offset:3px}
.bar nav{margin-inline-start:auto}
@media(max-width:480px){.bar .wrap{gap:10px;padding:0 14px}.bar .wrap>a img{margin-inline-end:-22px}.bar .wrap nav{gap:11px;font-size:12.5px}.bar .lang{min-width:42px;padding:0 9px}}
.top{position:relative}.top>.lang{position:absolute;inset-inline-end:clamp(16px,4vw,40px);top:clamp(36px,6vw,72px)}
html[lang=ar] body,html[lang=ar] button,html[lang=ar] .btn{font-family:"Noto Kufi Arabic","Libre Franklin",Arial,sans-serif}
html[lang=ar] body{line-height:1.75}
html[lang=ar] :is(h1,h2,h3,h4,.label,.v,.new,.t){letter-spacing:0}
html[lang=ar] :is(h1,h2,h3){line-height:1.3}
html[lang=ar] .kpi .v{direction:ltr;text-align:right}
html[lang=ar] svg text{direction:ltr}html[lang=ar] .bar .wrap>a img{margin-right:-24px;margin-left:0}
html[lang=ar] .mo li{grid-template-columns:78px minmax(0,1fr)}
html[lang=ar] .f .new{margin-left:0;margin-right:8px}
html[lang=ar] .f .go{margin-left:0;margin-right:auto}
html[lang=ar] th,html[lang=ar] td{text-align:left}html[lang=ar] :is(th,td):first-child{text-align:right;left:auto;right:0}`;
document.head.append(st);

const swap = () => { try { localStorage.setItem('flux-lang', ar ? 'en' : 'ar'); sessionStorage.setItem('flux-y', scrollY / Math.max(1, root.scrollHeight)); } catch {}
  const u = new URL(location.href); if (ar) u.searchParams.delete('lang'); else u.searchParams.set('lang', 'ar');
  history.replaceState('', '', u); location.reload(); };
addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.bar .wrap') || document.querySelector('.top'); if (!box) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'lang'; b.textContent = ar ? 'EN' : 'عربي'; b.lang = ar ? 'en' : 'ar';
  b.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية'); b.dataset.keep = '1'; b.onclick = swap; box.append(b);
});
addEventListener('load', () => { try { const y = sessionStorage.getItem('flux-y'); sessionStorage.removeItem('flux-y'); if (y && !location.hash) scrollTo({ top: y * root.scrollHeight, behavior: 'instant' }); } catch {} });
if (!ar) return;

root.lang = 'ar'; root.dir = 'rtl';
const font = document.createElement('link'); font.rel = 'stylesheet'; font.href = 'https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;700;800;900&display=swap'; document.head.append(font);

const W = {
  'Client': 'العميل', 'Deliveries': 'التسليمات', 'Results': 'النتائج', 'Month by month': 'شهر بشهر', '6-month plan': 'خطة 6 أشهر',
  'Your private FLUX page: every delivery, your latest Instagram numbers and the plan ahead.': 'صفحتك الخاصة من FLUX: كل تسليماتك، آخر أرقامك على إنستغرام، والخطة الجاية.',
  'Your private FLUX page: every delivery, ready to watch, download and post.': 'صفحتك الخاصة من FLUX: كل تسليماتك جاهزة للمشاهدة والتحميل والنشر.',
  'Ready to post.': 'جاهزة للنشر.', 'Ready to download.': 'جاهزة للتحميل.', 'Coming next': 'الجاي', 'Coming soon': 'قريبًا',
  'Your private FLUX page: every delivery, ready to watch and download.': 'صفحتك الخاصة من FLUX: كل تسليماتك جاهزة للمشاهدة والتحميل.', '‹ All deliveries': '‹ كل التسليمات', 'New': 'جديد', 'Open folder': 'افتح المجلد',
  'Private link: shows only this delivery': 'رابط خاص: يعرض هذا التسليم فقط', 'Copy link': 'انسخ الرابط', 'Copy share link': 'انسخ رابط المشاركة', 'Link copied': 'تم نسخ الرابط',
  'Your first delivery will appear here.': 'أول تسليم لك بيظهر هنا.', 'Loading…': 'لحظات…', 'Download': 'تحميل', 'Download all': 'تحميل الكل', 'Downloaded': 'تم التحميل', 'Downloaded.': 'تم التحميل.',
  'Download failed, try again': 'ما اكتمل التحميل، جرّب مرة ثانية', 'The download stopped. Please try again.': 'توقف التحميل. جرّب مرة ثانية.',
  'Download started. Tap again for the next one.': 'بدأ التحميل. اضغط مرة ثانية للملف التالي.', 'All downloads started.': 'بدأ تحميل كل الملفات.',
  'Starting your downloads. If your browser asks, choose Allow.': 'بدأنا التحميل. إذا سألك المتصفح، اختر «سماح».', 'All downloads started. Keep this page open until they finish.': 'بدأ تحميل كل الملفات. خلّ الصفحة مفتوحة لين تخلص.',
  '‹ Prev': '‹ السابق', 'Next ›': 'التالي ›', 'Locked': 'مقفل', 'Copy caption': 'انسخ الوصف', 'Copied': 'تم النسخ', 'Close': 'إغلاق', 'Preview': 'معاينة',
  'This folder is empty.': 'المجلد فاضي.', 'This folder could not be loaded. Please try again shortly.': 'ما قدرنا نفتح المجلد. جرّب بعد شوي.', 'This video could not play here. Please use Download.': 'الفيديو ما اشتغل هنا. استخدم زر التحميل.',
  'These files could not load right now. Please refresh the page.': 'ما قدرنا نعرض الملفات الحين. حدّث الصفحة.', 'The files are being added. Please check back shortly.': 'نضيف الملفات الحين. ارجع لنا بعد شوي.',
  'This link is not available.': 'هذا الرابط غير متاح.', 'Please ask the person who sent it for a new one.': 'اطلب رابط جديد من الشخص اللي أرسله لك.',
  'Your Instagram, right now.': 'حسابك على إنستغرام الحين.', 'Every month, in numbers.': 'كل شهر بالأرقام.', "What's coming next.": 'وش الجاي؟',
  'Your six-month content plan is being prepared and will appear here.': 'نجهّز خطة المحتوى لستة أشهر، وبتظهر هنا.', 'This month': 'هذا الشهر',
  'Prepared by FLUX Marketing': 'إعداد FLUX Marketing', 'Made by FLUX Marketing': 'من إنتاج FLUX Marketing', 'Doha, Qatar': 'الدوحة، قطر', 'FLUX home': 'موقع FLUX',
  'Views': 'المشاهدات', 'Viewers': 'المشاهدون', 'Interactions': 'التفاعلات', 'New followers': 'متابعون جدد', 'Profile visits': 'زيارات الحساب', 'Link taps': 'الضغط على الرابط', 'Followers': 'المتابعون', 'Posts': 'البوستات', 'Reels': 'الريلز', 'Stories': 'الستوري',
  'Content shared': 'المحتوى المنشور', 'Net follower change': 'صافي تغيّر المتابعين', 'Likes': 'الإعجابات', 'Comments': 'التعليقات', 'Shares': 'المشاركات', 'Reposts': 'إعادة النشر', 'Saves': 'الحفظ', 'Men': 'رجال', 'Women': 'نساء',
  'Month': 'الشهر', 'Uploads': 'المنشورات', 'Reach': 'الوصول', 'Ad spend': 'مصروف الإعلانات', 'Leads': 'العملاء المحتملون', 'Cost / lead': 'تكلفة العميل', 'Engagement': 'التفاعل', 'Ad spend and leads': 'مصروف الإعلانات والعملاء', 'Followers gained': 'المتابعون الجدد',
  'Total views across all posts, per month': 'مجموع المشاهدات لكل المنشورات، شهريًا', 'Likes, comments and shares, per month': 'الإعجابات والتعليقات والمشاركات، شهريًا', 'Bars: ad spend (QAR). Line: leads and messages from ads': 'الأعمدة: مصروف الإعلانات (ريال قطري). الخط: العملاء والرسائل من الإعلانات', 'New Instagram followers, per month': 'متابعون جدد على إنستغرام، شهريًا',
  'Where your views come from': 'من وين تجيك المشاهدات', 'What people interact with': 'مع وش يتفاعل الناس', 'Who sees you': 'مين يشوفك', 'Who interacts': 'مين يتفاعل معك', 'Your followers by age': 'أعمار متابعينك', 'Where interactions come from': 'من وين يجي التفاعل', 'Where your viewers are': 'وين مشاهدينك', 'Your most viewed': 'الأكثر مشاهدة عندك', 'What people do': 'وش يسوي الناس',
  'Share of views': 'نسبة من المشاهدات', 'Share of interactions': 'نسبة من التفاعلات', 'Share of people who interacted': 'نسبة من الأشخاص المتفاعلين', 'Top countries': 'أكثر الدول', 'Top cities': 'أكثر المدن', 'Interactions on posts': 'التفاعل على البوستات', 'Largest age groups': 'أكبر الفئات العمرية', "People who don't follow you yet": 'ناس ما يتابعونك للحين',
  'Your starting point': 'نقطة البداية', 'Your account': 'حسابك', 'Example: last 30 days': 'مثال: آخر 30 يوم', 'Example numbers': 'أرقام للمثال فقط', 'Example numbers, to show how your monthly report will look': 'أرقام للمثال فقط، توضّح شكل تقريرك الشهري',
  'Followers and posts are real. Everything marked "Example" is a preview and will be replaced with your real Instagram numbers.': 'عدد المتابعين والبوستات حقيقي. وكل شي مكتوب عليه «مثال» للتوضيح، وبنستبدله بأرقامك الحقيقية من إنستغرام.',
  'Qatar': 'قطر', 'Saudi Arabia': 'السعودية', 'Brazil': 'البرازيل', 'United States': 'أمريكا', 'Other': 'أخرى', 'Doha': 'الدوحة', 'Amman': 'عمّان', 'Al Rayyan': 'الريان', 'Al Wakrah': 'الوكرة',
  'Want content like this?': 'تبي محتوى مثل هذا؟', 'We plan, film and edit for premium businesses. Tell us about yours.': 'نخطط ونصوّر ونعدّل للأعمال الراقية. كلّمنا عن نشاطك.', 'Message us on WhatsApp': 'راسلنا على واتساب', 'See our work': 'شوف أعمالنا', 'Contact us': 'تواصل معنا',
  'Content creation': 'صناعة المحتوى', 'Done': 'تم', 'Not done yet': 'لسّا', 'All done': 'خلصنا الكل', 'Jiu-jitsu': 'جوجيتسو', 'Kids & adults': 'صغار وكبار',
};
const D = {}; for (const k in W) D[k.toLowerCase()] = W[k];
const MO = { jan: 'يناير', feb: 'فبراير', mar: 'مارس', apr: 'أبريل', may: 'مايو', jun: 'يونيو', jul: 'يوليو', aug: 'أغسطس', sep: 'سبتمبر', oct: 'أكتوبر', nov: 'نوفمبر', dec: 'ديسمبر' };
const DATE = '(?:\\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: \\d{4})?';
const date = s => s.replace(/[A-Za-z]+/, m => MO[m.slice(0, 3).toLowerCase()] || m);
const iso = s => `\u2066${s}\u2069`; // keeps signs and symbols on the correct side of a number
const count = (n, [one, two, few]) => n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : one}`;
const N = { photo: ['صورة', 'صورتين', 'صور'], video: ['فيديو', 'فيديوهين', 'فيديوهات'], file: ['ملف', 'ملفين', 'ملفات'], post: ['بوست', 'بوستين', 'بوستات'], folder: ['مجلد', 'مجلدين', 'مجلدات'] };
const KIND = { video: 'فيديو', photo: 'صورة', concept: 'تصميم' };
const R = [
  [/^(\d+) (photo|video|file|post|folder)s?$/i, (n, k) => count(+n, N[k.toLowerCase()])],
  [/^(video|photo|concept) (\d+)$/i, (k, n) => `${KIND[k.toLowerCase()]} ${n}`],
  [/^download all \((\d+)\)$/i, n => `تحميل الكل (${n})`],
  [/^download next \((\d+) of (\d+)\)$/i, (a, b) => `حمّل التالي (${a} من ${b})`],
  [/^preparing (\d+) of (\d+)…$/i, (a, b) => `نجهّز ${a} من ${b}…`],
  [/^(.+) started\. Tap again for the next one\.$/, () => W['Download started. Tap again for the next one.']],
  [/^last updated (.+)$/i, d => `آخر تحديث: ${date(d)}`],
  [/^([+-][\d.,]+%) vs previous (\d+) days$/, (p, n) => `${iso(p)} عن الـ${n} يوم اللي قبلها`],
  [/^([+-]?[\d.,]+) in (\d+) days$/, (p, n) => `${iso(p)} خلال ${n} يوم`],
  [/^in (\d+) days$/, n => `خلال ${n} يوم`],
  [/^last (\d+) days$/i, n => `آخر ${n} يوم`],
  [/^(.+), last (\d+) days$/, (s, n) => `${tr(s) || s}، آخر ${n} يوم`],
  [new RegExp(`^(${DATE}) to (${DATE})$`), (a, b) => `من ${date(a)} إلى ${date(b)}`],
  [new RegExp(`^On (${DATE})$`), d => `في ${date(d)}`],
  [new RegExp(`^Instagram profile on (${DATE})$`), d => `الحساب على إنستغرام في ${date(d)}`],
  [new RegExp(`^${DATE}$`, 'i'), (...a) => date(a.at(-1))],
  [/^(\d+) to (\d+)$/, (a, b) => `من ${a} إلى ${b}`],
  [/^week (\d)$/i, n => `الأسبوع ${n}`],
  [/^(January|February|March|April|May|June|July|August|September|October|November|December) plan\.$/, m => `خطة ${date(m)}.`],
  [/^(\d+) of (\d+) done$/, (a, b) => `${a} من ${b} خلصت`],
  [/^(\d+) left$/, n => `باقي ${n}`],
  [/^instagram (@\S+)$/i, h => `إنستغرام ${iso(h)}`],
  [/^whatsapp (\+[\d ]+)$/i, n => `واتساب ${iso(n)}`],
  [/^([+-][\d.,]+[%KM]?|\d+ \/ \d+)$/, iso],
  [/^(open|view) (.+)$/i, (_, s) => `عرض ${tr(s) || s}`], [/^download (.+)$/i, s => `تحميل ${tr(s) || s}`],
];
let own = null;
function tr(s) {
  if (!own && (window.CLIENT || window.FLUX_AR)) { own = {}; const o = { ...(window.CLIENT || {}).ar, ...window.FLUX_AR }; for (const k in o) own[k.toLowerCase()] = o[k]; }
  const k = s.toLowerCase(), hit = (own || {})[k] || D[k];
  if (hit) return hit;
  for (const [re, f] of R) { const m = s.match(re); if (m) return f(...m.slice(1), s); }
  if (s.includes(' · ') || s.endsWith(' ·')) return s.split('·').map(x => { const t = x.trim(); return t ? tr(t) || t : ''; }).join(' · ').trim();
  return null;
}
const node = n => { const p = n.parentElement; if (!p || p.closest('script,style,title,[data-keep]')) return;
  const s = n.nodeValue, t = s.trim(); if (!t || !/[A-Za-z0-9]/.test(t)) return;
  const a = tr(t.replace(/\s+/g, ' ')); if (a && a !== t) n.nodeValue = s.replace(t, () => a); };
const walk = r => { if (r.nodeType === 3) return node(r); if (r.nodeType !== 1 || r.dataset?.keep) return;
  const w = document.createTreeWalker(r, 4); while (w.nextNode()) node(w.currentNode);
  for (const e of [r, ...r.querySelectorAll('[aria-label]')]) { const l = e.getAttribute('aria-label'), a = l && !e.dataset.keep && tr(l); if (a) e.setAttribute('aria-label', a); } };
new MutationObserver(L => { for (const m of L) if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(walk); }).observe(root, { childList: true, subtree: true, characterData: true });
if (document.body) walk(document.body);
addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-ar-href]').forEach(a => { a.href = a.dataset.arHref; }));
})();
