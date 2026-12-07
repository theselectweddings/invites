"""Makes each couple's Google-review link with its own WhatsApp preview picture.
For every entry in review/reviews.json it writes:
  review/<id>/share.jpg   1200x630 picture: "Thank you, <name>" + "just 10 more seconds" (no Select branding)
  review/<id>/index.html  carries that picture for WhatsApp, then opens review/#<id>
Run from the repo root:  python3 tools/make_review.py
"""
import asyncio, base64, html, json, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
reviews = json.loads((ROOT / 'review' / 'reviews.json').read_text())
b64 = lambda p: base64.b64encode((ROOT / p).read_bytes()).decode()
BG = 'explore/img/s4.jpg'


def card(name):
    n = html.escape(name)
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Cor;src:url(data:font/woff2;base64,{b64('explore/img/cor.woff2')})}}
@font-face{{font-family:CorI;src:url(data:font/woff2;base64,{b64('explore/img/cor-i.woff2')})}}
@font-face{{font-family:Jost;src:url(data:font/woff2;base64,{b64('explore/img/jost.woff2')})}}
body{{margin:0}}
.c{{width:1200px;height:630px;display:grid;grid-template-columns:640px 560px;background:#F8F5F0}}
.t{{padding:70px 40px 60px 78px;display:flex;flex-direction:column;justify-content:center}}
h1{{font:500 92px/1 Cor,serif;color:#1F1B18;margin:0}}
h1 em{{font-family:CorI;font-style:normal;color:#B08D57;display:block;margin-top:6px}}
p{{font:400 34px/1.35 Jost,sans-serif;color:#4a423b;margin:34px 0 0}}
.ten{{display:flex;align-items:center;gap:18px;margin-top:34px;font:500 24px Jost,sans-serif;color:#7A5F36;letter-spacing:.08em;text-transform:uppercase}}
.ten i{{width:76px;height:76px;border-radius:50%;border:4px solid #B08D57;display:grid;place-items:center;font:500 36px Cor,serif;font-style:normal;color:#1F1B18;position:relative}}
.ten i::after{{content:"";position:absolute;inset:-4px;border-radius:50%;border:4px solid transparent;border-top-color:#1F1B18;transform:rotate(30deg)}}
.ph{{background:url(data:image/jpeg;base64,{b64(BG)}) center/cover}}
</style></head><body><div class="c"><div class="t">
<h1>Thank you,<em>{n}</em></h1>
<p>{n}, could you spare us just 10 more seconds?</p>
<div class="ten"><i>10</i>seconds, one tap</div>
</div><div class="ph"></div></div></body></html>"""


def page(rid, r):
    n = html.escape(r['name'])
    return f"""<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Thank you, {n}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="Thank you, {n}">
<meta property="og:description" content="Just 10 more seconds: one tap copies your review and opens Google.">
<meta property="og:image" content="https://invite.selectindia.co/review/{rid}/share.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<script>location.replace('../#{rid}');</script>
</head><body><p style="font-family:sans-serif;text-align:center;margin-top:40px"><a href="../#{rid}">Continue</a></p></body></html>
"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        for rid, r in reviews.items():
            d = ROOT / 'review' / rid
            d.mkdir(exist_ok=True)
            await pg.set_content(card(r['name']))
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            await pg.screenshot(path=str(d / 'share.jpg'), type='jpeg', quality=86)
            (d / 'index.html').write_text(page(rid, r))
            print('made', rid)
        await b.close()

asyncio.run(main())
