"""Home-screen app for an invite: icons from the couple's gold seal, manifest, service worker and the head tags.
Makes COUPLE-SLUG/images/icon-180.png, icon-192.png, icon-512.png, icon-maskable-512.png,
COUPLE-SLUG/manifest.webmanifest, COUPLE-SLUG/sw.js and writes the tags into COUPLE-SLUG/index.html.

Usage: python3 tools/make_app_icon.py cheshtha-shubham "Cheshtha" "Shubham" [--paper "#F2E9DC"]
Run after make_seal.py (and again after any change to index.html, like make_og.py)."""
import os, re, json, argparse
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)

def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def icon(seal, size, paper, pad):
    rng = np.random.default_rng(3)
    base = np.ones((size, size, 3), np.float32) * np.array(hexrgb(paper), np.float32)
    base += rng.normal(0, 3, (size, size, 1))
    im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert('RGBA')
    s = int(size * (1 - 2 * pad)); sl = seal.resize((s, s), Image.LANCZOS)
    sh = Image.new('L', (size, size), 0); sh.paste(sl.split()[3].point(lambda a: a * .45), ((size - s) // 2 + size // 60, (size - s) // 2 + size // 40))
    sh = sh.filter(ImageFilter.GaussianBlur(size / 60))
    im.paste((60, 40, 15, 255), (0, 0), sh)
    im.alpha_composite(sl, ((size - s) // 2, (size - s) // 2))
    return im.convert('RGB')

SW = """/* The Select · keeps the invite available offline (venues, timings) once it has been opened. */
const CACHE = 'invite-v' + '%s';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/news\\.json/.test(r.url)) return;   // announcements always fresh
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
});
"""

def build(slug, first, second, paper):
    folder = os.path.join(ROOT, slug)
    seal = Image.open(os.path.join(folder, 'images', 'seal.png')).convert('RGBA')
    bb = seal.getbbox(); seal = seal.crop(bb)
    w = max(seal.size); sq = Image.new('RGBA', (w, w), (0, 0, 0, 0)); sq.paste(seal, ((w - seal.width) // 2, (w - seal.height) // 2)); seal = sq
    icon(seal, 180, paper, .1).save(os.path.join(folder, 'images', 'icon-180.png'), optimize=True)
    icon(seal, 192, paper, .1).save(os.path.join(folder, 'images', 'icon-192.png'), optimize=True)
    icon(seal, 512, paper, .1).save(os.path.join(folder, 'images', 'icon-512.png'), optimize=True)
    icon(seal, 512, paper, .2).save(os.path.join(folder, 'images', 'icon-maskable-512.png'), optimize=True)
    short = (first[0] + ' & ' + second[0] + ' Wedding')
    man = {
        'name': f'{first} & {second} · Wedding', 'short_name': short, 'id': f'/{slug}/', 'start_url': './?source=homescreen', 'scope': './',
        'display': 'standalone', 'background_color': paper, 'theme_color': paper, 'description': f'Wedding invitation of {first} & {second}',
        'icons': [{'src': 'images/icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
                  {'src': 'images/icon-512.png', 'sizes': '512x512', 'type': 'image/png'},
                  {'src': 'images/icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}
    json.dump(man, open(os.path.join(folder, 'manifest.webmanifest'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    import time
    open(os.path.join(folder, 'sw.js'), 'w').write(SW % time.strftime('%Y%m%d%H%M%S'))
    p = os.path.join(folder, 'index.html'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'\n?<!--app-->.*?<!--/app-->', '', s, flags=re.S)
    tags = '\n'.join(['<!--app-->', '<link rel="manifest" href="manifest.webmanifest">', '<link rel="apple-touch-icon" href="images/icon-180.png">',
                      '<link rel="icon" type="image/png" sizes="192x192" href="images/icon-192.png">',
                      f'<meta name="theme-color" content="{paper}">', '<meta name="apple-mobile-web-app-capable" content="yes">', '<meta name="mobile-web-app-capable" content="yes">',
                      f'<meta name="apple-mobile-web-app-title" content="{short}">', '<meta name="apple-mobile-web-app-status-bar-style" content="default">', '<!--/app-->'])
    s = s.replace('</head>', tags + '\n</head>', 1)
    open(p, 'w', encoding='utf-8').write(s)
    print('app icon, manifest and sw for', slug, '·', short)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('slug'); ap.add_argument('first'); ap.add_argument('second'); ap.add_argument('--paper', default='#F2E9DC')
    a = ap.parse_args(); build(a.slug, a.first, a.second, a.paper)
