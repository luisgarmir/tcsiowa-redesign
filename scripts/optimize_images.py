#!/usr/bin/env python3
"""Get photos web-ready and wire them into the pages.

  python3 scripts/optimize_images.py                 # re-process assets/images/photos
  python3 scripts/optimize_images.py ~/TCS-photos    # bring in new originals first

For every photo in assets/images/photos (after copying in any originals from
the folder you pass), this makes WebP copies 480, 960 and 1600 pixels wide
(never wider than the original) next to it, then updates every <img> on the
site that uses the photo with a srcset/sizes, so phones download the small
copy and big screens the large one. The original .jpg/.png stays as the
fallback `src`.

New originals are resized to at most 2000 px wide and saved as quality-82
JPEG, so a 12 MB camera file never ends up in the repo. To replace a stock
photo, give the new file the same name (e.g. heat-treating-furnace.jpg) and
every page that uses it picks it up. Re-running is safe.

Needs Pillow: pip install pillow
"""
import pathlib, re, sys
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
PHOTOS = ROOT / 'assets' / 'images' / 'photos'
WIDTHS = (480, 960, 1600)
MAX_ORIGINAL = 2000
VARIANT = re.compile(r'-(\d+)\.webp$')


def import_originals(folder):
    for src in sorted(pathlib.Path(folder).expanduser().iterdir()):
        if src.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.tif', '.tiff', '.heic'):
            continue
        im = ImageOps.exif_transpose(Image.open(src))
        if im.width > MAX_ORIGINAL:
            im = im.resize((MAX_ORIGINAL, round(im.height * MAX_ORIGINAL / im.width)), Image.LANCZOS)
        name = re.sub(r'[^a-z0-9]+', '-', src.stem.lower()).strip('-') + '.jpg'
        im.convert('RGB').save(PHOTOS / name, 'JPEG', quality=82, optimize=True, progressive=True)
        print('imported', src.name, '->', name)


def make_variants():
    made = {}
    for src in sorted(PHOTOS.iterdir()):
        if src.suffix.lower() not in ('.jpg', '.jpeg', '.png') :
            continue
        im = Image.open(src)
        widths = sorted({w for w in WIDTHS if w < im.width} | {min(im.width, WIDTHS[-1])})
        for w in widths:
            out = PHOTOS / f'{src.stem}-{w}.webp'
            if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
                v = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w < im.width else im
                v.save(out, 'WEBP', quality=78, method=6)
        made[src.name] = widths
    return made


def sizes_for(context):
    if 'swatch' in context:          # industry / application cards
        return '(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw'
    if 'cap-card' in context or 'card-media' in context:
        return '(max-width: 768px) 100vw, 33vw'
    return '(max-width: 900px) 100vw, 50vw'   # split panels and other photos


def wire_html(made):
    prefix_re = re.compile(r'<img\b[^>]*\bsrc="([^"]*/assets/images/photos/)([^"/]+)"[^>]*>')
    changed = 0
    for page in ROOT.rglob('*.html'):
        if {'.git', '_site'} & set(page.parts):
            continue
        text = page.read_text(encoding='utf-8')

        def repl(m):
            tag, base, name = m.group(0), m.group(1), m.group(2)
            if name not in made:
                return tag
            stem = name.rsplit('.', 1)[0]
            srcset = ', '.join(f'{base}{stem}-{w}.webp {w}w' for w in made[name])
            context = text[max(0, m.start() - 200):m.start()]
            tag = re.sub(r'\s(srcset|sizes)="[^"]*"', '', tag)
            return tag.replace(f'src="{base}{name}"',
                               f'src="{base}{name}" srcset="{srcset}" sizes="{sizes_for(context)}"', 1)

        new = prefix_re.sub(repl, text)
        if new != text:
            page.write_text(new, encoding='utf-8')
            changed += 1
    return changed


if __name__ == '__main__':
    if len(sys.argv) > 1:
        import_originals(sys.argv[1])
    made = make_variants()
    print(f'{len(made)} photos, {sum(len(v) for v in made.values())} WebP sizes')
    print(f'{wire_html(made)} pages updated')
