"""Photo sharing: QR code for the invite + a print-ready table card for the venue.
Makes COUPLE-SLUG/images/photos-qr.png (shown on the invite) and COUPLE-SLUG/images/photo-card.pdf
(5 x 7 inch card: couple's gold seal, names, "Share your photos", QR, hashtag) for tables and the welcome desk.
Then set in wedding.js:  photos: { album: "https://photos.app.goo.gl/....", hashtag: "" }

Usage: python3 tools/make_photo_qr.py cheshtha-shubham "Cheshtha & Shubham" "https://photos.app.goo.gl/xxxx" ["#Hashtag"]
Needs qrcode, pillow, reportlab (pip install qrcode)."""
import os, sys, io
import qrcode
from qrcode.constants import ERROR_CORRECT_Q
from PIL import Image, ImageDraw, ImageFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
INK = (92, 70, 40); GOLD = (138, 106, 44)

def qr_png(url, px=900, dark=(40, 30, 20)):
    q = qrcode.QRCode(error_correction=ERROR_CORRECT_Q, box_size=10, border=2); q.add_data(url); q.make(fit=True)
    return q.make_image(fill_color=dark, back_color='white').convert('RGB').resize((px, px), Image.NEAREST)

def font(name, size, wght=None):
    f = ImageFont.truetype(os.path.join(HERE, name), size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f

def card(slug, couple, url, tag):
    W, H = 1500, 2100  # 5 x 7 in at 300 dpi
    im = Image.new('RGB', (W, H), (250, 245, 236)); d = ImageDraw.Draw(im)
    d.rectangle([60, 60, W - 60, H - 60], outline=GOLD, width=3); d.rectangle([80, 80, W - 80, H - 80], outline=(210, 190, 150), width=1)
    seal = Image.open(os.path.join(ROOT, slug, 'images', 'seal.png')).convert('RGBA').resize((330, 330), Image.LANCZOS)
    im.paste(seal, ((W - 330) // 2, 150), seal)
    def ctext(y, txt, f, fill, track=0):
        if not track:
            w = d.textlength(txt, font=f); d.text(((W - w) / 2, y), txt, font=f, fill=fill); return
        ws = [d.textlength(c, font=f) + track for c in txt]; x = (W - (sum(ws) - track)) / 2
        for c, w in zip(txt, ws): d.text((x, y), c, font=f, fill=fill); x += w
    ctext(520, couple, font('PinyonScript-Regular.ttf', 120), GOLD)
    ctext(720, 'SHARE YOUR PHOTOS', font('Cormorant.ttf', 64, 600), INK, 10)
    ctext(810, 'Scan to add your photos and videos to our album', font('Cormorant.ttf', 46, 500), INK)
    q = qr_png(url, 760); im.paste(q, ((W - 760) // 2, 920))
    if tag: ctext(1730, tag, font('Cormorant.ttf', 64, 600), GOLD, 2)
    ctext(1880, 'Planned with love by The Select', font('Cormorant.ttf', 36, 500), (150, 130, 100), 3)
    out = os.path.join(ROOT, slug, 'images', 'photo-card.pdf')
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=92); buf.seek(0)
    c = canvas.Canvas(out, pagesize=(5 * 72, 7 * 72)); c.setTitle('Share your photos · ' + couple)
    c.drawImage(ImageReader(buf), 0, 0, 5 * 72, 7 * 72); c.save()
    return out

if __name__ == '__main__':
    slug, couple, url = sys.argv[1], sys.argv[2], sys.argv[3]
    tag = sys.argv[4] if len(sys.argv) > 4 else ''
    p = os.path.join(ROOT, slug, 'images', 'photos-qr.png'); qr_png(url, 540).save(p, optimize=True)
    print(p); print(card(slug, couple, url, tag))
