# FLUX website

The website for FLUX, live at https://fluxmarketinghq.com.

## Files
- `index.html`: the whole site (design, text, package details).
- `media/`: reel thumbnails (`work-01.jpg` to `work-12.jpg`) and `hamza.jpg`.
- `functions/api/lead.js`: receives free-trial bookings (no prices).
- `_headers`, `robots.txt`, `sitemap.xml`, `favicon.ico` + icon PNGs (logo): site settings.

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
