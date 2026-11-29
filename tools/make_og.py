"""Link preview (thumbnail) for a wedding invite, shown when the link is shared on WhatsApp, iMessage, email, etc.
Makes COUPLE-SLUG/images/og.jpg (1200x630) and writes the preview tags into COUPLE-SLUG/index.html.

Usage:
  python3 tools/make_og.py cheshtha-shubham "Cheshtha" "Shubham" "28 February & 1 March 2027" "Hyatt Regency Chandigarh"
Optional: --paper "#F2E9DC"  (card colour, default handmade ivory)
          --cover COUPLE-SLUG/images/cover.jpg  (the couple's own cover page: shown on the left, ribbon, seal and details on the right)
Needs numpy, pillow. Run again whenever names, dates or the venue change."""
import os, re, sys, argparse, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = 'https://invite.selectindia.co'
W, H = 1200, 630

def font(name, size, wght=None):
    f = ImageFont.truetype(os.path.join(HERE, name), size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f

def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def paper(col):
    rng = np.random.default_rng(5)
    base = np.ones((H, W, 3), np.float32) * np.array(hexrgb(col), np.float32)
    n = rng.normal(0, 5, (H, W, 1)).astype(np.float32)
    yy, xx = np.mgrid[:H, :W]
    vig = 1 - .10 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    im = Image.fromarray(np.clip((base + n) * vig[..., None], 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im, 'RGBA')
    for _ in range(900):  # paper fibres
        x, y = rng.uniform(0, W), rng.uniform(0, H); a = rng.uniform(0, 6.28); L = rng.uniform(4, 16)
        c = (90, 70, 50, int(rng.uniform(18, 45))) if rng.random() < .55 else (255, 255, 250, int(rng.uniform(40, 90)))
        d.line([(x, y), (x + np.cos(a) * L, y + np.sin(a) * L)], fill=c, width=1)
    return im

def ribbon(im, y, h, x0=0):
    """ivory satin ribbon across the card"""
    BW = W - x0
    band = np.zeros((h, BW, 3), np.float32)
    t = np.linspace(0, 1, h)[:, None]
    shade = .86 + .16 * np.sin(np.pi * t) ** .6 - .05 * np.exp(-((t - .18) / .06) ** 2) + .07 * np.exp(-((t - .38) / .1) ** 2)
    band[:] = np.array([246, 238, 224], np.float32) * shade[..., None] if shade.ndim == 2 else 0
    band = np.clip(band, 0, 255).astype(np.uint8)
    rb = Image.fromarray(band)
    sh = Image.new('L', (BW, h + 30), 0); ImageDraw.Draw(sh).rectangle([0, 12, BW, h + 12], fill=110)
    sh = sh.filter(ImageFilter.GaussianBlur(9))
    im.paste((60, 40, 25), (x0, y - 6), sh)
    im.paste(rb, (x0, y))
    d = ImageDraw.Draw(im, 'RGBA')
    for yy in (y + 4, y + h - 5):  # stitched edges
        for x in range(x0, W, 9): d.line([(x, yy), (x + 5, yy)], fill=(200, 180, 150, 120), width=1)

def build(slug, first, second, line1, line2, col, cover=''):
    folder = os.path.join(ROOT, slug)
    im = paper(col)
    if cover: return build_cover(im, folder, first, second, line1, line2, col, cover)
    dark = sum(hexrgb(col)) / 3 < 115
    ink = (247, 238, 223) if dark else (92, 70, 40)
    gold = (138, 106, 44)
    d = ImageDraw.Draw(im)
    cap = font('Cormorant.ttf', 30, 560)
    # top line
    def spaced(txt, f, y, fill, track=6):
        widths = [d.textlength(ch, font=f) + track for ch in txt]; x = (W - (sum(widths) - track)) / 2
        for ch, w in zip(txt, widths): d.text((x, y), ch, font=f, fill=fill); x += w
    spaced('YOU ARE INVITED TO THE WEDDING OF', cap, 92, ink, 5)
    # ribbon with the names and the seal
    ry, rh = 262, 104
    ribbon(im, ry, rh)
    d = ImageDraw.Draw(im)
    seal = Image.open(os.path.join(folder, 'images', 'seal.png')).convert('RGBA')
    S = 236; seal = seal.resize((S, S), Image.LANCZOS)
    sh = Image.new('L', (S + 60, S + 60), 0); sh.paste(seal.split()[3].point(lambda a: a * .55), (30, 38))
    sh = sh.filter(ImageFilter.GaussianBlur(10))
    cx, cy = W // 2, ry + rh // 2
    im.paste((40, 25, 10), (cx - S // 2 - 30, cy - S // 2 - 30), sh)
    im.paste(seal, (cx - S // 2, cy - S // 2), seal)
    nm = font('PinyonScript-Regular.ttf', 66)
    gap = S // 2 - 14
    for txt, side in ((first, -1), (second, 1)):
        f = nm
        while d.textlength(txt, font=f) > W / 2 - gap - 50 and f.size > 34: f = font('PinyonScript-Regular.ttf', f.size - 2)
        w = d.textlength(txt, font=f)
        x = cx - gap - 22 - w if side < 0 else cx + gap + 22
        d.text((x, cy + 6), txt, font=f, fill=gold, anchor='lm')
    # date and place
    f1 = font('Cormorant.ttf', 38, 560); f2 = font('Cormorant.ttf', 30, 500)
    spaced(line1.upper(), f1, 452, ink, 4)
    spaced(line2.upper(), f2, 512, ink, 4)
    out = os.path.join(folder, 'images', 'og.jpg')
    im.convert('RGB').save(out, quality=86, optimize=True, progressive=True)
    return out

def build_cover(im, folder, first, second, line1, line2, col, cover):
    """the couple's cover page on the left (fading into the paper), our ribbon, seal and details on the right"""
    cv = Image.open(cover).convert('RGB'); cw = round(H * cv.width / cv.height); cv = cv.resize((cw, H), Image.LANCZOS)
    m = Image.new('L', (cw, H), 255); md = ImageDraw.Draw(m)
    for i in range(70): md.line([(cw - 70 + i, 0), (cw - 70 + i, H)], fill=int(255 * (1 - i / 70) ** 1.3))
    im.paste(cv, (0, 0), m)
    x0 = cw - 20; cx = (x0 + W) // 2
    dark = sum(hexrgb(col)) / 3 < 115
    ink = (247, 238, 223) if dark else (92, 70, 40); gold = (138, 106, 44)
    d = ImageDraw.Draw(im)
    def spaced(txt, f, y, fill, track=5):
        widths = [d.textlength(ch, font=f) + track for ch in txt]; x = cx - (sum(widths) - track) / 2
        for ch, w in zip(txt, widths): d.text((x, y), ch, font=f, fill=fill); x += w
    spaced('YOU ARE INVITED TO', font('Cormorant.ttf', 26, 560), 92, ink, 5)
    spaced('THE WEDDING OF', font('Cormorant.ttf', 26, 560), 128, ink, 5)
    ry, rh = 252, 96
    ribbon(im, ry, rh, x0)
    d = ImageDraw.Draw(im)
    seal = Image.open(os.path.join(folder, 'images', 'seal.png')).convert('RGBA')
    S = 200; seal = seal.resize((S, S), Image.LANCZOS)
    sh = Image.new('L', (S + 60, S + 60), 0); sh.paste(seal.split()[3].point(lambda a: a * .55), (30, 38)); sh = sh.filter(ImageFilter.GaussianBlur(10))
    cy = ry + rh // 2
    im.paste((40, 25, 10), (cx - S // 2 - 30, cy - S // 2 - 30), sh); im.paste(seal, (cx - S // 2, cy - S // 2), seal)
    gap = S // 2 - 10; room = (W - x0) / 2 - gap - 30
    for txt, side in ((first, -1), (second, 1)):
        f = font('PinyonScript-Regular.ttf', 56)
        while d.textlength(txt, font=f) > room and f.size > 30: f = font('PinyonScript-Regular.ttf', f.size - 2)
        w = d.textlength(txt, font=f); x = cx - gap - 16 - w if side < 0 else cx + gap + 16
        d.text((x, cy + 5), txt, font=f, fill=gold, anchor='lm')
    spaced(line1.upper(), font('Cormorant.ttf', 32, 560), 438, ink, 3)
    spaced(line2.upper(), font('Cormorant.ttf', 26, 500), 492, ink, 3)
    out = os.path.join(folder, 'images', 'og.jpg')
    im.convert('RGB').save(out, quality=86, optimize=True, progressive=True)
    return out

def tags(slug, first, second, line1, line2):
    url = f'{SITE}/{slug}/'
    title = f'{first} & {second} · Wedding Invitation'
    desc = f'{line1} · {line2}. Everything for the celebrations in one place: events, venues & directions, dress codes and RSVP.'
    esc = lambda s: s.replace('&', '&amp;').replace('"', '&quot;')
    return '\n'.join([
        '<!--og-->',
        f'<meta property="og:type" content="website">',
        f'<meta property="og:site_name" content="The Select · Destination Weddings">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(desc)}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{url}images/og.jpg">',
        f'<meta property="og:image:secure_url" content="{url}images/og.jpg">',
        '<meta property="og:image:type" content="image/jpeg">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{esc(first)} &amp; {esc(second)} wedding invitation">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{esc(title)}">',
        f'<meta name="twitter:description" content="{esc(desc)}">',
        f'<meta name="twitter:image" content="{url}images/og.jpg">',
        '<!--/og-->']), title, desc

def inject(slug, first, second, line1, line2):
    p = os.path.join(ROOT, slug, 'index.html')
    s = open(p, encoding='utf-8').read()
    block, title, desc = tags(slug, first, second, line1, line2)
    s = re.sub(r'\n?<!--og-->.*?<!--/og-->', '', s, flags=re.S)
    s = re.sub(r'<title>.*?</title>', '<title>' + title.replace('&', '&amp;') + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + desc.replace('&', '&amp;').replace('"', '&quot;') + '">', s, count=1)
    s = s.replace('</head>', block + '\n</head>', 1)
    open(p, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('slug'); ap.add_argument('first'); ap.add_argument('second'); ap.add_argument('line1'); ap.add_argument('line2')
    ap.add_argument('--paper', default='#F2E9DC'); ap.add_argument('--cover', default='')
    a = ap.parse_args()
    print('image:', build(a.slug, a.first, a.second, a.line1, a.line2, a.paper, a.cover))
    inject(a.slug, a.first, a.second, a.line1, a.line2)
    print('tags written to', a.slug + '/index.html')
