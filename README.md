# FLUX website

The website for FLUX, live at https://fluxmarketinghq.com.

## Files
- `index.html`: the whole site (design, text, package details).
- `media/`: reel thumbnails (`work-01.jpg` to `work-12.jpg`) and `hamza.jpg`.
- `functions/api/lead.js`: receives free-trial bookings (no prices).
- `functions/api/progress.js`: saves filming-plan ticks (Cangrejo page). Needs a KV namespace bound as `PROGRESS` (or uses `LEADS`).
- `client/cangrejo/s72kgf57sh/`: Cangrejo MMA filming plan with tick circles for Samuel and Maya. Edit `PLANS` in the page.
- `_headers`, `robots.txt`, `sitemap.xml`, `favicon.ico` + icon PNGs (logo): site settings.

## Client pages: one look
Persevere (`client/persevere/ifxls1wx/`) is the master. Every client page uses the same FLUX look, layout and set of metrics. Only the logo, name, chips and content change. No client colours, fonts or logos in the header.

## Client links: two kinds
- **Full client link** `/client/NAME/CODE/`: plan, metrics, every folder. Only for the client.
- **Share link** `/d/CODE`: one delivery and nothing else, safe for group chats. Set in `functions/api/_shares.js`, drawn by `functions/d/[code].js`. Never add a menu, a plan pill or a `/client/` address to it.
- Every new delivery needs both: the folder on the client page with `share: 'CODE'`, and a line in `_shares.js` with the same code.

## Hosting
Cloudflare Pages, connected to this repository. Every change pushed to `main` goes live in about a minute.
Build settings: no framework, no build command, output directory `/`.

## Leads
Each booking is printed in the project's live logs and, if a KV namespace is bound as `LEADS`, saved there too.
Visitors can also confirm on WhatsApp (+974 5074 0971) with their details already filled in.

## Common changes
- Prices: not on the website. Hamza shares them in person after the free trial.
- Package contents (reels, carousels, ads): edit `PACKAGES` in `index.html`.
- Reels: replace `media/work-XX.jpg`, keeping the file names.
