# FLUX website

The website for FLUX, live at https://fluxmarketinghq.com.

## Files
- `index.html`: the whole site (design, text, package details).
- `media/`: reel thumbnails (`work-01.jpg` to `work-12.jpg`) and `hamza.jpg`.
- `functions/api/lead.js`: receives free-trial bookings (no prices).
- `functions/api/progress.js`: saves filming-plan ticks (Cangrejo page). Needs a KV namespace bound as `PROGRESS` (or uses `LEADS`).
- `client/cangrejo/s72kgf57sh/`: Cangrejo MMA filming plan with tick circles for Samuel and Maya. Edit `PLANS` in the page.
- `_headers`, `robots.txt`, `sitemap.xml`, `favicon.ico` + icon PNGs (logo): site settings.

## Client pages: one shared page
Every client page is the same page: deliveries, results and plan together. The layout is `client/page.js`, the look is `client/page.css`.
- `client/NAME/CODE/index.html` holds only that client's details (`window.CLIENT`: name, logo, chips, deliveries, insights, plan). Logo file sits next to it.
- New client: copy another client's folder, change the details, use a new random CODE. Leave out `insights` or `plan` to hide that section.
- Never style one client differently. A change to the layout goes in `page.js` or `page.css`, so it reaches everyone.
- Exception: Cangrejo has its own filming-plan page.

## Arabic and English on client pages
The button and all general Arabic wording are in `/assets/flux-lang.js`. A client's own wording (folder names, plan) is in `ar` in that client's `index.html`, and a share link's Arabic title is in `ar` in `functions/api/_shares.js`. Every new folder or plan line needs its Arabic in the same change. Add `?lang=ar` to a link to open it in Arabic.

## Client links: two kinds
- **Full client link** `/client/NAME/CODE/`: plan, metrics, every folder. Only for the client.
- **Share link** `/d/CODE`: one delivery, plus the FLUX logo and a WhatsApp contact for new clients. Nothing about the client's private page, so it is safe for group chats. Set in `functions/api/_shares.js`, drawn by `functions/d/[code].js`. Never add a menu, a plan pill or a `/client/` address to it.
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
