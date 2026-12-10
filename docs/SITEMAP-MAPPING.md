# Page Mapping — OLD URL → NEW URL

Decision key: **KEEP** (content unchanged, restyled) · **IMPROVE** (same topic, rewritten/expanded) · **COMBINE** (merged into a broader new page) · **SPLIT** (one old page's content divided across several new ones) · **REDIRECT** (old URL 301s to new) · **REMOVE** (retired, no replacement needed)

| Old URL | New URL | Action |
|---|---|---|
| /index.html | / | IMPROVE |
| /capabilities.htm | /capabilities/ | SPLIT into hub + 7 detail pages (below) |
| — (new) | /capabilities/cnc-machining/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/grinding/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/deep-hole-drilling/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/heat-treating/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/friction-welding/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/hvof/ | new detail page, content drawn from capabilities.htm |
| — (new) | /capabilities/other-processes/ | new detail page, remaining 25 processes from capabilities.htm |
| /engineering.htm | /engineering/ | IMPROVE (kept as one page — see note below) |
| /applications.htm | /applications/ | SPLIT into hub + 7 industry pages (below) |
| — (new) | /applications/agriculture/ | new page, content drawn from applications.htm |
| — (new) | /applications/transportation/ | new page, content drawn from applications.htm |
| — (new) | /applications/industrial-construction/ | new page, content drawn from applications.htm |
| — (new) | /applications/commercial/ | new page, content drawn from applications.htm |
| — (new) | /applications/recreation/ | new page, content drawn from applications.htm |
| — (new) | /applications/energy/ | new page, content drawn from applications.htm |
| — (new) | /applications/military-ordnance/ | new page, content drawn from applications.htm |
| /quality.htm | /quality/ | IMPROVE (kept as one page — see note below) |
| /about.htm | /about/ | IMPROVE |
| /employment.htm | /careers/ | IMPROVE + renamed (old URL redirects) |
| /request-a-quote.htm | /request-a-quote/ | IMPROVE, form rebuilt natively |
| — (new) | /contact/ | new page — address/phone/email/map/form pulled out of about.htm + header/footer so Contact has its own destination, per brief |
| /sitemap.htm | /sitemap/ | KEEP, regenerated against new IA |
| /privacy.htm | /privacy/ | KEEP, legal text preserved verbatim, restyled only |
| /terms.htm | /terms/ | KEEP, legal text preserved verbatim, restyled only |
| /index_slider.htm | (none) | REMOVE — iframe fragment, not a real page, folded into homepage hero |
| /capabilities_slider.htm | (none) | REMOVE — folded into /capabilities/ hero |
| /applications_slider.htm | (none) | REMOVE — folded into /applications/ hero |
| /quality_slider.htm | (none) | REMOVE — folded into /quality/ hero |
| /engineering_slider.htm | (none) | REMOVE — folded into /engineering/ hero |
| /about_slider.htm | (none) | REMOVE — folded into /about/ hero |
| /employment-app-form.php | (none, see /careers/) | REMOVE — legacy PHP form retired, replaced by new careers CTA/form |
| /request_a_quote.php, /request_a_quote/request_a_quote.html | (none, see /request-a-quote/) | REMOVE — legacy PHP form retired, replaced by new native form |

**Redirects required** (old host must 301 each old URL to its new URL above) so existing bookmarks/backlinks and search rankings aren't lost — in particular `/index.html`, `/capabilities.htm`, `/applications.htm`, `/quality.htm`, `/engineering.htm`, `/about.htm`, `/employment.htm`, `/request-a-quote.htm`, `/sitemap.htm`, `/privacy.htm`, `/terms.htm`. This repo ships the new pages only; the redirect rules themselves need to be added at the hosting/server level (e.g. `.htaccess`, Nginx config, or host redirect rules) when this replaces the live site.

**Why Engineering and Quality stay single pages instead of 4 sub-pages each:** the brief's suggested nav lists 4 sub-items apiece (Engineering / CAD-CAM / Design for Manufacturing / Value Engineering, and Quality System / Inspection / Certifications / Quality Technology), but the source site only has one paragraph of real content for each topic — not enough distinct, non-overlapping material to justify 4 separate pages without padding them with invented specifics. Each is instead built as a single rich page with in-page sections/anchors for those four themes, using only the audited facts.

## December 2026 update

- The seven industry pages (`/applications/agriculture/` … `/applications/military-ordnance/`) were merged into `/applications/`, one card per industry with an anchor (`/applications/#agriculture`, etc.). The old industry URLs are small forwarding pages to those anchors.
- `/equipment/` page held back for now; the machine list is not published.
- The redirect rules now live in `scripts/build.py` (`OLD_TO_NEW`). The production build writes them to `_site/_redirects` for Cloudflare Pages; see `docs/LAUNCH-CHECKLIST.md`.
