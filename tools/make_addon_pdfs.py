"""Makes one branded PDF per add-on section (links/pdf/<id>.pdf) from links/addons.json.
Select Links joins the ticked ones into one PDF. Run after tools/build_fhr.py (from the repo root):
    python3 tools/make_addon_pdfs.py
"""
import asyncio, html, json, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'links' / 'pdf'
OUT.mkdir(exist_ok=True)
data = json.loads((ROOT / 'links' / 'addons.json').read_text())
U = lambda p: (ROOT / p).as_uri()
e = html.escape

CSS = f"""
@font-face{{font-family:Cor;src:url({U('explore/img/cor.woff2')})}}
@font-face{{font-family:Jost;src:url({U('explore/img/jost.woff2')})}}
@page{{size:A4;margin:16mm 14mm 16mm}}
*{{box-sizing:border-box}}
body{{margin:0;font:10.5pt/1.45 Jost,sans-serif;color:#1F1B18;background:#fff}}
.hd{{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #e3d7c2;padding-bottom:10px;margin-bottom:16px}}
.hd img{{height:42px}}
.hd span{{font-size:8pt;letter-spacing:2.6px;text-transform:uppercase;color:#7A5F36}}
h1{{font:500 30pt/1.05 Cor,serif;margin:4px 0 4px}}
.sub{{color:#6f655c;margin:0 0 14px}}
.grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}}
.card{{break-inside:avoid;border:1px solid #ece3d4;border-radius:6px;overflow:hidden;background:#fff}}
.ph{{aspect-ratio:4/3;background:#f3ede4 center/cover no-repeat}}
.grid.tall{{grid-template-columns:repeat(4,1fr);gap:9px}}
.tall .ph{{aspect-ratio:4/5;background-position:center top}}
.card div.t{{padding:8px 10px 10px}}
.card b{{display:block;font-weight:500;font-size:10.5pt}}
.card small{{display:block;color:#6f655c;font-size:8.5pt;line-height:1.35;margin-top:2px}}
.card em{{display:block;font-style:normal;color:#7A5F36;font-size:10pt;margin-top:5px}}
.rows .r{{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px dashed #e3d7c2;break-inside:avoid}}
.rows .r b{{font-weight:500}} .rows .r small{{display:block;color:#6f655c;font-size:9pt}}
.rows .r em{{font-style:normal;color:#7A5F36;white-space:nowrap}}
.banner{{height:62mm;border-radius:6px;background:center/cover no-repeat;margin-bottom:12px}}
.notes{{margin-top:14px;padding:10px 12px;background:#F8F5F0;border-radius:6px;font-size:9pt;color:#5d544b;break-inside:avoid}}
.notes p{{margin:2px 0}}
.ft{{margin-top:18px;padding-top:10px;border-top:1px solid #e3d7c2;font-size:8.5pt;color:#6f655c;display:flex;justify-content:space-between;break-inside:avoid}}
"""

def section_html(s):
    sub = 'The Hills Edition · Kasauli'
    body = ''
    if s.get('img'):
        body += f'<div class="banner" style="background-image:url({U(s["img"])})"></div>'
    photos = [i for i in s['items'] if i.get('img')]
    if photos:
        tall = ' tall' if s['id'] == 'fx' else ''
        body += f'<div class="grid{tall}">' + ''.join(
            f'<div class="card"><div class="ph" style="background-image:url({U(i["img"])})"></div><div class="t"><b>{e(i["name"])}</b>'
            + (f'<small>{e(i["detail"])}</small>' if i['detail'] else '') + f'<em>{e(i["price"])}</em></div></div>' for i in s['items']) + '</div>'
    else:
        body += '<div class="rows">' + ''.join(
            f'<div class="r"><span><b>{e(i["name"])}</b>' + (f'<small>{e(i["detail"])}</small>' if i['detail'] else '')
            + f'</span><em>{e(i["price"])}</em></div>' for i in s['items']) + '</div>'
    if s['notes']:
        body += '<div class="notes">' + ''.join(f'<p>· {e(n)}</p>' for n in s['notes'] + ['GST as applicable']) + '</div>'
    else:
        body += '<div class="notes"><p>· GST as applicable</p></div>'
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="hd"><img src="{U('explore/img/logo-dark.png')}"><span>The Hills Edition · Add-ons</span></div>
<h1>{e(s['title'])}</h1><p class="sub">{sub}</p>{body}
<div class="ft"><span>The Select™ · Destination Weddings · Best Wedding Planner, five years in a row</span><span>+91 98882 92868 · weddings@selectindia.co</span></div>
</body></html>"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        for s in data:
            tmp = ROOT / 'tools' / '_pdf_tmp.html'
            tmp.write_text(section_html(s))
            await pg.goto(tmp.as_uri(), wait_until='load')
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            await pg.pdf(path=str(OUT / f"{s['id']}.pdf"), format='A4', print_background=True,
                         margin=dict(top='14mm', bottom='14mm', left='12mm', right='12mm'))
            print('made', s['id'])
        await b.close()
    (ROOT / 'tools' / '_pdf_tmp.html').unlink(missing_ok=True)

asyncio.run(main())
