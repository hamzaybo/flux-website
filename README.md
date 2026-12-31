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

## Monthly jobs, from a one-line message (for Claude)
Monthly clients: Persevere, Bilal Philips (with IOU, one client), Al Nashama. Deliveries sit at the top, then "This month" with ticks, then results and the 6-month plan. Clients only view; ticks change only when Hamza messages.
- **Tick an item** ("Persevere, January, motion video done"): open that client's `index.html`, find the plan month (`m:'Jan 2027'`), find the post whose name matches ("Persevere in Motion" is post 3), and add its number to `done`, e.g. `done: [3]`. 1 = the first post of that month. Push. The counter and bar update by themselves. To untick, take the number out.
- **Add a Drive folder as a delivery** ("Drive, POP December 1"): search Hamza's Drive for the folder by name, check it is shared as "Anyone with the link", then add one line at the TOP of the right month in that client's `deliveries` (`key`, `share`, `name`, `drive: FOLDER_ID`), one line with the same new random `share` code in `functions/api/_shares.js`, and its Arabic name in `ar`. Push, then open the live page and the folder to check it loads.
- **New month** (1st of the month): ask Hamza for that client's Instagram Insights screenshots, update `insights`/`bars` (and add last month's row to `months`), move `current` to the new month (`'Feb 2027'`), and give that month `done: []`. Keep six months of plan ahead.
- **Deliveries-only clients** (Segments, Hassan Kushkush): no `plan` and no `insights`, so only Deliveries shows.
- **Hassan's locked videos**: `monthly` in `functions/api/_deliveries.js` unlocks the next 2 videos on the 1st of each month, Qatar time. "Unlock all" means `open: 'all'`.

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
