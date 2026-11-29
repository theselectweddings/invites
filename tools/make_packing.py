"""The Select wedding packing list for guests, with the couple's names and seal.
Takes tools/packing-template.pdf (The Select's standard list), puts the couple's gold seal at the top
and their names at the bottom, and saves COUPLE-SLUG/images/packing-list.pdf.

Usage: python3 tools/make_packing.py cheshtha-shubham "Cheshtha & Shubham"
Needs pypdf, reportlab, pillow. The seal must already exist (tools/make_seal.py)."""
import os, io, sys
from PIL import Image, ImageDraw, ImageFont
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
TEMPLATE = os.path.join(HERE, 'packing-template.pdf')
INK = (128, 95, 47)

# positions on the 720 x 1800 pt template (measured from the top)
CREST = (296, 30, 128, 128)          # x, y, w, h of the monogram crest area
NAMES_BOX = (150, 1715, 420, 62)     # area holding the couple's names
NAMES_BASE = 1760.5                  # baseline of the names
CAP_PT = 21.6                        # capital height of the names

def names_png(text):
    f = ImageFont.truetype(os.path.join(HERE, 'Cinzel.ttf'), 400)
    try: f.set_variation_by_axes([700])
    except Exception: pass
    cap = f.getbbox('H')                        # (x0, y0, x1, y1) relative to the text origin (top-left)
    bb = f.getbbox(text)
    im = Image.new('RGBA', (bb[2] - bb[0] + 20, bb[3] - min(bb[1], cap[1]) + 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.text((10 - bb[0], 10 - min(bb[1], cap[1])), text, font=f, fill=INK + (255,))
    base_px = 10 - min(bb[1], cap[1]) + cap[3]  # baseline (bottom of H) inside the picture
    return im, cap[3] - cap[1], base_px

def build(slug, couple):
    page = PdfReader(TEMPLATE).pages[0]
    PW, PH = float(page.mediabox.width), float(page.mediabox.height)
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(PW, PH))
    def rect(x, y, w, h):
        c.setFillColorRGB(1, 1, 1); c.setStrokeColorRGB(1, 1, 1); c.rect(x, PH - y - h, w, h, stroke=0, fill=1)
    # top: the couple's gold seal instead of the old crest
    x, y, w, h = CREST; rect(x - 6, y - 6, w + 12, h + 12)
    seal = Image.open(os.path.join(ROOT, slug, 'images', 'seal.png')).convert('RGBA')
    c.drawImage(ImageReader(seal), x, PH - y - h, w, h, mask='auto')
    # bottom: the couple's names
    x, y, w, h = NAMES_BOX; rect(x, y, w, h)
    im, cap_px, base_px = names_png(couple)
    k = CAP_PT / cap_px
    iw, ih = im.width * k, im.height * k
    if iw > 560: k *= 560 / iw; iw, ih = im.width * k, im.height * k
    c.drawImage(ImageReader(im), (PW - iw) / 2, PH - NAMES_BASE - (im.height - base_px) * k, iw, ih, mask='auto')
    c.setTitle('Wedding Packing List · ' + couple); c.save()
    over = PdfReader(io.BytesIO(buf.getvalue())).pages[0]
    page.merge_page(over)
    wr = PdfWriter(); wr.add_page(page)
    wr.add_metadata({'/Title': 'Wedding Packing List · ' + couple, '/Author': 'The Select · Destination Weddings'})
    out = os.path.join(ROOT, slug, 'images', 'packing-list.pdf')
    with open(out, 'wb') as fh: wr.write(fh)
    return shrink(out, PW, PH, couple)

def shrink(path, PW, PH, couple):
    """The template carries ~8 MB of artwork. Flatten the page to one sharp 200 dpi picture (about 1 MB)
    so guests can download it quickly on a phone. Needs pdftoppm (poppler); skipped if missing."""
    import shutil, subprocess, tempfile
    if not shutil.which('pdftoppm'): return path
    tmp = tempfile.mkdtemp()
    subprocess.run(['pdftoppm', '-r', '200', '-jpeg', '-jpegopt', 'quality=86', '-singlefile', path, os.path.join(tmp, 'p')], check=True)
    c = canvas.Canvas(path, pagesize=(PW, PH)); c.setTitle('Wedding Packing List · ' + couple); c.setAuthor('The Select · Destination Weddings')
    c.drawImage(os.path.join(tmp, 'p.jpg'), 0, 0, PW, PH); c.save()
    shutil.rmtree(tmp, ignore_errors=True)
    return path

if __name__ == '__main__':
    print(build(sys.argv[1], sys.argv[2]))
