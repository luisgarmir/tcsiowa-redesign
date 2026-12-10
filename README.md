# TCS Iowa — Website Redesign

A complete redesign concept for [tcsiowa.com](http://www.tcsiowa.com/), Total Component Solutions' website — a precision-machining and engineering company in Rock Valley, Iowa. Repositions the existing 2013-era, table-based HTML site as a modern precision-manufacturing/engineering partner brand, while preserving every factual claim (capabilities, certifications, contact info, history) verified directly from the live site.

**Live site:** https://luisgarmir.github.io/tcsiowa-redesign/

## What's here

- 26 static HTML pages (home, 7 capability pages, 7 industry pages, engineering, quality, about, careers, contact, request-a-quote, sitemap, privacy, terms), all sharing one design system
- `assets/css/style.css` — the full design system (colors, type, components, animation)
- `assets/js/main.js` — mobile nav, dropdowns, scroll reveals, form handling
- `assets/images/photos/` — free-licensed representative photography (Pexels, no attribution required; one Wikimedia Commons image credited on-page under CC BY-SA 3.0) plus the actual TCS ISO 9001:2015 / NSF-ISR certificate, rendered from the real certificate PDF
- `assets/documents/` — the real, downloadable ISO 9001:2015 certificate PDF
- `docs/AUDIT.md` — the full content audit of the original live site (every fact used on this site traces back to this)
- `docs/SITEMAP-MAPPING.md` — old URL → new URL mapping for redirects
- `docs/PARTIALS.md` — the shared header/nav/footer markup reference used across every page

## Content integrity

Every factual claim (ISO 9001:2015 registration, certificate number, 32+ integrated processes, 500+ active part numbers, company history, industries served, benefits, contact info) is sourced from the live tcsiowa.com site or its actual ISO certificate PDF — nothing is fabricated. Where the source site didn't publish something (equipment models, material specs, employee counts, facility size), this redesign says so honestly rather than inventing it. See `docs/AUDIT.md` for the full sourcing.

## Note on paths

This copy has its internal links and asset paths rewritten to `/tcsiowa-redesign/...` to work under GitHub Pages' project-site subpath. The working copy used for local development (with root-relative `/...` paths, suitable for deploying at a domain root) lives outside this repo.

## Scripts

- `python3 scripts/build.py` builds `_site/` for a domain root (www.tcsiowa.com or a Cloudflare Pages preview): rewrites `/tcsiowa-redesign/` paths, adds 301 redirects from the old `.htm` addresses and keeps `*.pages.dev` previews out of search engines. See `docs/LAUNCH-CHECKLIST.md`.
- `python3 scripts/optimize_images.py [folder]` brings in new photos (optional folder of originals), makes 480/960/1600 px WebP copies and adds `srcset` to every page that uses them. Name a new photo like the stock one it replaces.
- `apps-script/` holds the Google Apps Script form handler; setup steps are in its README.
