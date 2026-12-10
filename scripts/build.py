#!/usr/bin/env python3
"""Build a deployable copy of the site into _site/.

The pages in this repo use /tcsiowa-redesign/ paths so they work on
GitHub Pages (https://luisgarmir.github.io/tcsiowa-redesign/).

  python3 scripts/build.py            (same as: production)
      Rewrites /tcsiowa-redesign/ to / in every page, stylesheet and script,
      so the site works at the root of any domain: www.tcsiowa.com, and
      Cloudflare's *.pages.dev branch previews. Writes _redirects with 301s
      from the old tcsiowa.com addresses (.htm pages) to the new ones, and
      _headers that keep *.pages.dev previews out of search engines.

  python3 scripts/build.py preview
      Keeps the /tcsiowa-redesign/ paths and serves the site from that folder
      (only needed to mirror the GitHub Pages address exactly).

Cloudflare Pages settings: build command `python3 scripts/build.py`,
build output directory `_site`. Branch previews come for free.
"""
import pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / '_site'
PREFIX = '/tcsiowa-redesign/'
PREVIEW_ORIGIN = 'https://luisgarmir.github.io/tcsiowa-redesign/'
PROD_ORIGIN = 'https://www.tcsiowa.com/'
SKIP = {'.git', '.github', '_site', 'scripts', 'docs', 'apps-script', 'README.md', '.gitignore'}
TEXT = {'.html', '.css', '.js', '.xml', '.txt', '.webmanifest', '.svg'}

# Old tcsiowa.com address -> new address (301). Keep in step with docs/SITEMAP-MAPPING.md.
OLD_TO_NEW = {
    # /index.html is left out: Cloudflare Pages already sends it to /.
    '/index.htm': '/',
    '/capabilities.htm': '/capabilities/',
    '/applications.htm': '/applications/',
    '/quality.htm': '/quality/',
    '/engineering.htm': '/engineering/',
    '/about.htm': '/about/',
    '/employment.htm': '/careers/',
    '/request-a-quote.htm': '/request-a-quote/',
    '/sitemap.htm': '/sitemap/',
    '/privacy.htm': '/privacy/',
    '/terms.htm': '/terms/',
    '/index_slider.htm': '/',
    '/capabilities_slider.htm': '/capabilities/',
    '/applications_slider.htm': '/applications/',
    '/quality_slider.htm': '/quality/',
    '/engineering_slider.htm': '/engineering/',
    '/about_slider.htm': '/about/',
    '/employment-app-form.php': '/careers/',
    '/request_a_quote.php': '/request-a-quote/',
    '/request_a_quote/request_a_quote.html': '/request-a-quote/',
    '/images/nsf_certificate.pdf': '/assets/documents/iso-9001-2015-certificate.pdf',
}


def copy_tree(dest, rewrite):
    for src in ROOT.rglob('*'):
        rel = src.relative_to(ROOT)
        if rel.parts[0] in SKIP or src.is_dir():
            continue
        target = dest / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        if rewrite and src.suffix in TEXT:
            text = src.read_text(encoding='utf-8')
            text = text.replace(PREVIEW_ORIGIN, PROD_ORIGIN).replace(PREFIX, '/')
            target.write_text(text, encoding='utf-8')
        else:
            shutil.copy2(src, target)


def main(mode):
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    if mode == 'preview':
        copy_tree(OUT / 'tcsiowa-redesign', rewrite=False)
        (OUT / '_redirects').write_text('/  /tcsiowa-redesign/  302\n')
        # Branch previews should never be indexed.
        (OUT / '_headers').write_text('/*\n  X-Robots-Tag: noindex\n')
    elif mode == 'production':
        copy_tree(OUT, rewrite=True)
        lines = [f'{old}  {new}  301' for old, new in OLD_TO_NEW.items()]
        lines.append('/tcsiowa-redesign/*  /:splat  301')
        (OUT / '_redirects').write_text('\n'.join(lines) + '\n')
        # Cloudflare's own preview addresses must never be indexed.
        (OUT / '_headers').write_text('https://:project.pages.dev/*\n  X-Robots-Tag: noindex\n'
                                      'https://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex\n')
    else:
        sys.exit('usage: build.py preview|production')
    files = sum(1 for p in OUT.rglob('*') if p.is_file())
    print(f'{mode} build: {files} files in {OUT}')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'production')
