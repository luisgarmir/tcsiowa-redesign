# TCS Iowa (tcsiowa.com) — Full Domain Audit

Crawled live 2026-08-28 over plain HTTP (the site's TLS certificate is expired, so https:// fails — flag this to the client as an urgent, unrelated fix). Source is a ~2013, table-based XHTML site built by CRASHHOUSE Creative, with iframe "slider" sub-pages and CoffeeCup PHP form embeds. All facts below are quoted or closely paraphrased from the live pages/PDF; nothing is invented.

## Pages found (11 real content pages + 6 iframe-only slider fragments + 2 legacy form fragments)

| URL | Title | Purpose |
|---|---|---|
| /index.html | Total Component Solution. Precision machining manufacturer... ISO/TS 16949 Registered. | Home |
| /capabilities.htm | Capabilities | Process list + equipment photo |
| /applications.htm | Applications | 7 industry blurbs |
| /quality.htm | Quality | ISO cert image + copy |
| /engineering.htm | Engineering | Engineering copy |
| /about.htm | About | History, location, contact |
| /employment.htm | (Employment) | Careers copy, benefits, PHP application form iframe |
| /request-a-quote.htm | Request-a-quote | Quote copy, PHP form iframe |
| /sitemap.htm | Sitemap | Text nav list |
| /privacy.htm | Privacy Statement | Legal (dated Jan 28, 2013) |
| /terms.htm | Terms & Conditions | Legal |
| /index_slider.htm, /capabilities_slider.htm, /applications_slider.htm, /quality_slider.htm, /engineering_slider.htm, /about_slider.htm | — | iframe hero-image sliders, no unique text content — **retire**, fold imagery into parent page |
| /employment-app-form.php, /request_a_quote.php (+ /request_a_quote/request_a_quote.html) | — | Legacy CoffeeCup form backends — **retire**, replace with new forms |

Note: no functioning /sitemap.xml or /robots.txt was found (both requests hit the expired-cert redirect/failed); the only sitemap is the human-readable /sitemap.htm page. **A real XML sitemap and robots.txt should be added** in the rebuild.

## Global facts (appear in header/footer of every page — verified, carry forward exactly)

- **Legal name:** Total Component Solutions Corporation (per ISO certificate); trades as **TCS**
- **Founded:** 1947, originally opened as **Kooima Machine Works**
- **Ownership:** Since 2002, owned and managed by a small group of local investors and company officers; many current owners are former or present-day employees
- **Address:** 2080 10th Street, P.O. Box 178, Rock Valley, IA 51247
- **Phone:** 712.476.5315 (also listed as 800.621.2203) · **Fax:** 712.476.5332
- **Emails:** info@tcsiowa.com (general) · sales@tcsiowa.com (quotes) · hr@tcsiowa.com (careers)
- **Copyright:** © 2013 TCS Iowa (stale — update to current year in rebuild)
- **Original site credit:** Created by CRASHHOUSE Creative (drop from new build; retain only if client wants credit)

## Certifications (verified from the actual PDF certificate served at /images/nsf_certificate.pdf)

- **Standard:** ISO 9001:2015
- **Registrar:** NSF International Strategic Registrations (NSF‑ISR), accredited by ANAB, member of IAF Multilateral Recognition Arrangement
- **Certificate number:** C0098313-IS3
- **Scope:** "Manufacturing of machined products and assemblies"
- **Issued:** 16-JAN-2024 · **Cycle effective:** 12-FEB-2024 · **Expires:** 11-FEB-2027
- Note: the current homepage `<title>` tag still says "ISO/TS 16949 Registered," which is outdated/incorrect vs. the current ISO 9001:2015 certificate and every meta description on the site. **Treat ISO 9001:2015 as the current, correct claim** and drop the ISO/TS 16949 title text as stale.
- The footer's "NSF" badge image is this same ISO/NSF-ISR registration mark, not an unrelated NSF food-safety certification — labeled correctly as "ISO 9001:2015, registered by NSF-ISR" in the rebuild to avoid the ambiguous "NSF" label.

## Capability statement (homepage + capabilities page, verbatim facts)

- "Every manufacturing process you'll need — **more than 32** — is fully-integrated in house"
- "furnish complete value-added components and assemblies for **more than 500 active part numbers**"
- Complex parts can be fully machined within the Rock Valley location — no outsourcing to other shops for completion

### In-house processes explicitly listed (31 named on the Capabilities page — this is the "32+" set; treat as the authoritative capability list)

Multi-Spindle Machining · Carburizing · Centerless Grinding · Spline Rolling · Thread Rolling · Knurling · Assembly · Roller Burnishing · CNC Machining · CNC Hobbing · CNC Grinding (Plunge & Angle) · Roto-Flo Cold Forming · Spline Cutting · Lapping · Internal & Surface Grinding · Vibratory Finishing · Heat Treating · Deep Hole Drilling · High Velocity Thermal Spray (HVOF) · ID & OD Broaching · Annealing · Drilling & Tapping · Microfinishing · Rotary Transfer Machining · Tempering · Friction Welding · Milling & Turning · Gear Cutting · Honing · Sawing & Cutting · Deburring

Four of these are called out with their own featured photos/lightbox images on the Capabilities page: **HVOF, Friction Welding, Deep Hole Drilling, Heat Treating** — this matches the nav structure requested (these four get their own capability pages; everything else groups under "Other Manufacturing Processes"). CNC Machining and Grinding are broad enough categories (explicitly named processes fall under them) to also warrant their own pages per the requested nav.

Meta-keyword-only terms (appear in `<meta keywords>` but not in visible body copy: CNC Turning, CNC Lathe, Screw Machine, Multi-Spindle Turning, Boring, Reaming, Forging, Brazing, Gear Shaping, Rolled Threads) — used only as SEO vocabulary/synonyms in the rebuild, not presented as standalone confirmed capabilities, since they aren't in the site's own visible capability list.

## Equipment / quality technology (verbatim, quality.htm)

"In-house quality systems include Vision and CMM measurement systems, a SPC network, a metallurgy lab, spline and gear checking capabilities and micro-hardness testing."

## Engineering (verbatim facts, engineering.htm)

- Software named: **AutoCAD** and **Mastercam®**
- "utilizes AutoCAD and Mastercam® software to simulate tool paths and sequences for optimum efficiency and accuracy, before the first chip is cut"
- Dedicated, full-service internal engineering staff with complex-product expertise
- Helps source, test, and qualify materials/components for specific applications
- Value-engineered solutions framing used throughout ("value-engineered solutions to market rapidly, cost-effectively and with outstanding quality")

## Applications / industries (verbatim facts, applications.htm) — all 7 are real, none invented

1. **Industrial and Construction** — hydraulic pumps, electric motors, transmissions
2. **Commercial** — pneumatic tools, hand tools, lawn and garden equipment
3. **Recreation** — drive/propeller shafts for marine engines, axle shafts and steering components for ATVs/motorcycles, snowmobile and personal-watercraft components
4. **Transportation** — heavy/light duty truck, passenger car and bus manufacturers; transmission components, starter shafts, alternator shafts, suspension components, oil pumps
5. **Agriculture** — tractors, combines, forage and tillage equipment (Rock Valley location cited as being "in the heart of agriculture")
6. **Energy** — oil and gas industry; alternative energy equipment components: shafts, spacers, collars
7. **Ordnance/Military** — ammunition, projectiles and accessories

## Careers (verbatim facts, employment.htm)

Benefits explicitly listed for full-time employees: Medical insurance, Dental insurance, Life insurance, Short-term disability insurance, Flexible Spending Accounts (FSA), 401(k) plan, Paid holidays, Vacation. Contact: hr@tcsiowa.com.

## About / company (verbatim facts, about.htm)

- History paragraph (1947 founding as Kooima Machine Works; 2002 ownership change) — see Global facts above
- "TCS' extensive customer base is served by an experienced, can-do workforce"
- Committed to "developing leading-edge technology and manufacturing excellence"
- Building photo + Google Maps link to 2080 10th St, Rock Valley, IA — no other facility specs (sq. ft., machine count, shift count, employee count) are published anywhere on the site — **do not invent these**

## Images found (all legacy, low-resolution, table-slice era assets — not suitable to reuse at premium quality; see design note below)

Logo (`logo_tcs.png`), favicon, header/footer background slices, 6 homepage slider photos, capability lightbox photos (HVOF, Friction Welding, Deep Hole Drilling, Heat Treating, an "Equipment" shop photo), an engineering photo, an About building photo + Google Maps screenshot, ISO/NSF-ISR certificate art (small + cutout), and the sitemap/privacy/terms hero stills. No captions or alt text exist on any of them (`alt=""` throughout) — genuine accessibility gap to fix.

## Forms

- **Request a Quote** (request-a-quote.htm): legacy CoffeeCup PHP iframe form, fields unknown from markup (form fields not exposed in the fetched HTML — the iframe source `request_a_quote/request_a_quote.html` was not independently crawled beyond confirming it exists). Rebuild as a new, accessible native form per the brief's suggested field set.
- **Employment application** (employment.htm): same legacy CoffeeCup iframe pattern (`employment-app-form.php`). Rebuild as a new careers/apply flow.

## Design note (imagery)

The audit did not surface any current, high-resolution photography of the TCS facility, equipment, or people — only small, dated JPEGs from the 2013 build. Per the "do not fabricate" content rule, the rebuild does not claim any photo on the site depicts TCS's actual shop, staff, or equipment. Instead it uses free-licensed, topically-relevant stock photography (Pexels — free for commercial use, no attribution required; one Wikimedia Commons furnace photo credited on-page under CC BY‑SA 3.0) as honest representative imagery, paired with the alt text "representative photography" on every such image so visitors and screen readers aren't misled into thinking it's TCS's own facility. All source photos live in `/assets/images/photos/` and are trivially swappable for real client-supplied photography later (same filenames, same `<img>` slots — no code changes needed). The homepage Quality section and the Quality page both display the actual ISO 9001:2015 / NSF-ISR certificate — rendered from the real PDF served at `/assets/documents/iso-9001-2015-certificate.pdf` (also linked as a download) — rather than a stock photo or a graphic standing in for it. The contact-page map keeps the CSS/SVG "blueprint" graphic treatment instead of a photo, since a stock photo can't honestly stand in for TCS's actual location (an embedded real map would be the right upgrade once this goes live with a maps API key).

## SEO / technical debt found

- Google Analytics uses the legacy `_gaq`/`ga.js` snippet (Universal Analytics-era tracker, `UA-38296628-1`) — long deprecated by Google; needs GA4 (or current analytics) migration.
- Table-based layout, no responsive/mobile support at all (fixed 1024px width).
- No structured data (JSON-LD) anywhere.
- No XML sitemap.
- TLS certificate expired on the live domain — the whole site currently only loads over insecure `http://`.
