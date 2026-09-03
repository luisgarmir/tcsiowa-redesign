# Shared markup every page must reuse byte-for-byte

All internal links and asset paths are **root-relative** (`/assets/...`, `/capabilities/...`), so this exact block works unchanged no matter how deep the page lives. Do not invent new nav items, new capability/industry names, or reword the CTAs.

Only change, per page:
- The `<html lang="en">`...`</head>` block (title/description/canonical/OG — one H1 per page, unique per-page `<title>` and meta description)
- Add `is-active` is NOT required (kept simple; no active-state styling needed since dropdowns cover most sections)
- The `<main>` content between header and footer

## `<head>` template (fill the four placeholders per page)

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{PAGE_TITLE}} | Total Component Solutions</title>
<meta name="description" content="{{META_DESCRIPTION}}">
<link rel="canonical" href="https://www.tcsiowa.com{{CANONICAL_PATH}}">
<meta property="og:title" content="{{PAGE_TITLE}} | Total Component Solutions">
<meta property="og:description" content="{{META_DESCRIPTION}}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0c1c2a">
<link rel="icon" href="/assets/images/favicon.svg">
<link rel="stylesheet" href="/assets/css/style.css">
</head>
```

## Header + mobile nav (identical on every page, right after `<body>`)

```html
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container nav-row">
    <a class="brand" href="/">
      <span class="brand-mark" aria-hidden="true">TCS</span>
      <span>Total Component<br><small>Solutions</small></span>
    </a>

    <nav class="main-nav" aria-label="Primary">
      <div class="nav-item">
        <button class="nav-link" aria-expanded="false" aria-haspopup="true">Capabilities <span class="caret"></span></button>
        <div class="dropdown">
          <a href="/capabilities/">All Capabilities</a>
          <a href="/capabilities/cnc-machining/">CNC Machining</a>
          <a href="/capabilities/grinding/">Grinding</a>
          <a href="/capabilities/deep-hole-drilling/">Deep Hole Drilling</a>
          <a href="/capabilities/heat-treating/">Heat Treating</a>
          <a href="/capabilities/friction-welding/">Friction Welding</a>
          <a href="/capabilities/hvof/">HVOF</a>
          <a href="/capabilities/other-processes/">Other Manufacturing Processes</a>
        </div>
      </div>
      <a class="nav-link" href="/engineering/" style="text-decoration:none">Engineering</a>
      <div class="nav-item">
        <button class="nav-link" aria-expanded="false" aria-haspopup="true">Applications <span class="caret"></span></button>
        <div class="dropdown">
          <a href="/applications/">All Applications</a>
          <a href="/applications/agriculture/">Agriculture</a>
          <a href="/applications/transportation/">Transportation</a>
          <a href="/applications/industrial-construction/">Industrial &amp; Construction</a>
          <a href="/applications/commercial/">Commercial</a>
          <a href="/applications/recreation/">Recreation</a>
          <a href="/applications/energy/">Energy</a>
          <a href="/applications/military-ordnance/">Military / Ordnance</a>
        </div>
      </div>
      <a class="nav-link" href="/quality/" style="text-decoration:none">Quality</a>
      <div class="nav-item">
        <button class="nav-link" aria-expanded="false" aria-haspopup="true">About <span class="caret"></span></button>
        <div class="dropdown">
          <a href="/about/">About TCS</a>
          <a href="/careers/">Careers</a>
          <a href="/contact/">Contact</a>
        </div>
      </div>
    </nav>

    <div class="header-ctas">
      <a class="btn btn-outline" href="/contact/">Contact Us</a>
      <a class="btn btn-primary" href="/request-a-quote/">Request a Quote</a>
    </div>

    <button class="nav-toggle" aria-expanded="false" aria-controls="mobileNav" aria-label="Menu"><span></span></button>
  </div>
</header>

<div class="mobile-nav" id="mobileNav">
  <details class="m-group">
    <summary>Capabilities</summary>
    <a href="/capabilities/">All Capabilities</a>
    <a href="/capabilities/cnc-machining/">CNC Machining</a>
    <a href="/capabilities/grinding/">Grinding</a>
    <a href="/capabilities/deep-hole-drilling/">Deep Hole Drilling</a>
    <a href="/capabilities/heat-treating/">Heat Treating</a>
    <a href="/capabilities/friction-welding/">Friction Welding</a>
    <a href="/capabilities/hvof/">HVOF</a>
    <a href="/capabilities/other-processes/">Other Manufacturing Processes</a>
  </details>
  <div class="m-simple"><a href="/engineering/">Engineering</a></div>
  <details class="m-group">
    <summary>Applications</summary>
    <a href="/applications/">All Applications</a>
    <a href="/applications/agriculture/">Agriculture</a>
    <a href="/applications/transportation/">Transportation</a>
    <a href="/applications/industrial-construction/">Industrial &amp; Construction</a>
    <a href="/applications/commercial/">Commercial</a>
    <a href="/applications/recreation/">Recreation</a>
    <a href="/applications/energy/">Energy</a>
    <a href="/applications/military-ordnance/">Military / Ordnance</a>
  </details>
  <div class="m-simple"><a href="/quality/">Quality</a></div>
  <details class="m-group">
    <summary>About</summary>
    <a href="/about/">About TCS</a>
    <a href="/careers/">Careers</a>
    <a href="/contact/">Contact</a>
  </details>
  <div class="header-ctas">
    <a class="btn btn-outline-dark" href="/contact/" style="border-color:rgba(255,255,255,.5);color:#fff">Contact Us</a>
    <a class="btn btn-primary" href="/request-a-quote/">Request a Quote</a>
  </div>
</div>
```

## Footer (identical on every page)

```html
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" style="margin-bottom:1rem;display:inline-flex">
          <span class="brand-mark" aria-hidden="true">TCS</span>
          <span>Total Component<br><small>Solutions</small></span>
        </a>
        <p>Precision-machining and engineering partner in Rock Valley, Iowa, since 1947 — taking complex components from concept through production, inspection, and delivery.</p>
      </div>
      <div class="footer-col">
        <h4>Capabilities</h4>
        <ul>
          <li><a href="/capabilities/">All Capabilities</a></li>
          <li><a href="/capabilities/cnc-machining/">CNC Machining</a></li>
          <li><a href="/capabilities/grinding/">Grinding</a></li>
          <li><a href="/capabilities/deep-hole-drilling/">Deep Hole Drilling</a></li>
          <li><a href="/capabilities/heat-treating/">Heat Treating</a></li>
          <li><a href="/capabilities/friction-welding/">Friction Welding</a></li>
          <li><a href="/capabilities/hvof/">HVOF</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Applications</h4>
        <ul>
          <li><a href="/applications/agriculture/">Agriculture</a></li>
          <li><a href="/applications/transportation/">Transportation</a></li>
          <li><a href="/applications/industrial-construction/">Industrial &amp; Construction</a></li>
          <li><a href="/applications/commercial/">Commercial</a></li>
          <li><a href="/applications/recreation/">Recreation</a></li>
          <li><a href="/applications/energy/">Energy</a></li>
          <li><a href="/applications/military-ordnance/">Military / Ordnance</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="/engineering/">Engineering</a></li>
          <li><a href="/quality/">Quality</a></li>
          <li><a href="/about/">About TCS</a></li>
          <li><a href="/careers/">Careers</a></li>
          <li><a href="/contact/">Contact</a></li>
          <li><a href="/request-a-quote/">Request a Quote</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <p class="footer-contact">
          2080 10th Street<br>P.O. Box 178<br>Rock Valley, IA 51247<br><br>
          <a href="tel:+17124765315">712.476.5315</a><br>
          <a href="tel:+18006212203">800.621.2203</a><br>
          Fax 712.476.5332<br><br>
          <a href="mailto:info@tcsiowa.com">info@tcsiowa.com</a>
        </p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; <span id="year">2026</span> Total Component Solutions Corporation. All rights reserved.</span>
      <div class="footer-legal-links">
        <a href="/sitemap/">Sitemap</a>
        <a href="/privacy/">Privacy Statement</a>
        <a href="/terms/">Terms &amp; Conditions</a>
      </div>
    </div>
  </div>
</footer>
<script>document.getElementById('year').textContent = new Date().getFullYear();</script>
<script src="/assets/js/main.js"></script>
</body>
</html>
```

## Reusable content blocks (use verbatim where relevant, do not alter facts)

**Final CTA banner** (place near the bottom of every capability, industry, engineering and quality page — vary only the heading/copy per the brief's contextual-CTA guidance, keep the `cta-banner` structure):

```html
<section class="cta-banner">
  <div class="container reveal">
    <h2>{{Contextual headline, e.g. "Have a complex part?"}}</h2>
    <p>{{One line, e.g. "Let's engineer a better way to manufacture it."}}</p>
    <a class="btn btn-primary btn-lg" href="/request-a-quote/">{{Request a Quote / Talk to Engineering / Send Us Your Drawing}}</a>
  </div>
</section>
```

**ISO badge** (quality page, footer mention, homepage quality section) — always phrase certification exactly as:
"ISO 9001:2015 registered by NSF‑ISR · Certificate C0098313-IS3 · valid through 11-FEB-2027"

**32+ processes stat** — always phrase as "32+ Integrated Processes" or "more than 32 manufacturing processes fully integrated in-house" (verbatim source claim, do not round further or change the number).

**500+ part numbers stat** — always phrase as "500+ active part numbers" (verbatim source claim).
