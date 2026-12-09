# FLUX website

The website for FLUX, live at https://fluxmarketinghq.com.

## Files
- `index.html`: the whole site (design, text, package details).
- `media/`: reel thumbnails (`work-01.jpg` to `work-12.jpg`) and `hamza.jpg`.
- `functions/api/lead.js`: receives free-trial bookings and sends back package prices. **Prices are set here**, not in the page.
- `_headers`, `robots.txt`, `sitemap.xml`, `favicon.svg`: site settings.

## Hosting
Cloudflare Pages, connected to this repository. Every change pushed to `main` goes live in about a minute.
Build settings: no framework, no build command, output directory `/`.

## Leads
Each booking is printed in the project's live logs and, if a KV namespace is bound as `LEADS`, saved there too.
Visitors can also confirm on WhatsApp (+974 5074 0971) with their details already filled in.

## Common changes
- Prices: edit `PRICES` in `functions/api/lead.js`.
- Package contents (reels, carousels, ads): edit `PACKAGES` in `index.html`.
- Reels: replace `media/work-XX.jpg`, keeping the file names.
