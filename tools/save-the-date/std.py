import sys, math, subprocess, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import json
HERE = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.environ['STD_CONFIG']))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
I = os.path.join(ROOT, CFG['slug'], 'images') + '/'
T = os.path.join(ROOT, 'tools') + '/'
W, H, FPS, DUR = 1080, 1920, 30, 10.0
N = int(FPS * DUR)
PAPER = (248, 245, 238); INK = (92, 70, 40); GOLD = (150, 116, 50)

def font(name, size, wght=None):
    f = ImageFont.truetype(T + name, size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def eout(x): x = min(1, max(0, x)); return 1 - (1 - x) ** 3
def prog(t, a, b): return ease((t - a) / (b - a))
ART = os.path.join(HERE, 'art') + '/'
def load(n):   # the couple's own image if it exists, otherwise the standard artwork
    return Image.open(I + n if os.path.exists(I + n) else ART + n).convert('RGBA')

# ---------- static background: paper + paisley ----------
rng = np.random.default_rng(3)
bg = np.ones((H, W, 3), np.float32) * np.array(PAPER, np.float32)
noise = rng.normal(0, 3.2, (H // 2, W // 2)).astype(np.float32)
noise = np.array(Image.fromarray(noise).resize((W, H), Image.BICUBIC))
bg += noise[..., None]
base = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).convert('RGBA')
tile = load('paisley.png'); pat = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for y in range(0, H, tile.height):
    for x in range(0, W, tile.width): pat.alpha_composite(tile, (x, y))
pat.putalpha(pat.getchannel('A').point(lambda v: int(v * .07)))
base.alpha_composite(pat)

# ---------- ribbon ----------
RY, RH = 920, 132
rib = Image.new('RGBA', (W, RH + 40), (0, 0, 0, 0))
t_ = np.linspace(0, 1, RH)[:, None]
shade = .86 + .16 * np.sin(np.pi * t_) ** .6 - .05 * np.exp(-((t_ - .18) / .06) ** 2) + .07 * np.exp(-((t_ - .38) / .1) ** 2)
band = np.clip(np.array([246, 238, 224], np.float32) * shade[..., None] * np.ones((RH, W, 1)), 0, 255).astype(np.uint8)
sh = Image.new('L', (W, RH + 40), 0); ImageDraw.Draw(sh).rectangle([0, 18, W, RH + 18], fill=90); sh = sh.filter(ImageFilter.GaussianBlur(12))
shadow = Image.new('RGBA', (W, RH + 40), (60, 40, 25, 0)); shadow.putalpha(sh)
rib.alpha_composite(shadow, (0, 0)); rib.alpha_composite(Image.fromarray(band).convert('RGBA'), (0, 6))
dr = ImageDraw.Draw(rib)
for yy in (6 + 5, 6 + RH - 6):
    for x in range(0, W, 11): dr.line([(x, yy), (x + 6, yy)], fill=(200, 180, 150, 130), width=1)

seal = load('seal.png'); SS = 330; seal = seal.resize((SS, SS), Image.LANCZOS)
sealsh = Image.new('L', (SS + 80, SS + 80), 0); sealsh.paste(seal.getchannel('A').point(lambda a: a * .5), (40, 52)); sealsh = sealsh.filter(ImageFilter.GaussianBlur(14))

# ---------- text layers ----------
def text_layer(txt, f, fill, track=0):
    d0 = ImageDraw.Draw(Image.new('L', (1, 1)))
    widths = [d0.textlength(c, font=f) + track for c in txt]; tw = int(sum(widths) - track) + 20
    asc, desc = f.getmetrics(); L = Image.new('RGBA', (tw, asc + desc + 30), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    x = 10
    for c, w in zip(txt, widths): d.text((x, 8), c, font=f, fill=fill); x += w
    return L
save_t = text_layer('SAVE THE DATE', font('Cinzel.ttf', 54), INK, 14)
name1 = text_layer(CFG['first'], font('PinyonScript-Regular.ttf', 92), GOLD)
name2 = text_layer(CFG['second'], font('PinyonScript-Regular.ttf', 92), GOLD)
amp = text_layer('&', font('PinyonScript-Regular.ttf', 70), GOLD)
date_t = text_layer(CFG['date'].upper(), font('Cormorant.ttf', 62, 560), INK, 6)
place_t = text_layer(CFG['region'].upper(), font('Cormorant.ttf', 50, 520), INK, 18)
line = Image.new('RGBA', (360, 30), (0, 0, 0, 0)); ld = ImageDraw.Draw(line)
ld.line([(0, 15), (150, 15)], fill=GOLD + (200,), width=2); ld.line([(210, 15), (360, 15)], fill=GOLD + (200,), width=2)
ld.polygon([(180, 5), (190, 15), (180, 25), (170, 15)], fill=GOLD + (220,))

# ---------- borders, sides, birds ----------
leaves = load('gold-leaves.webp'); lw = W; lh = round(lw * leaves.height / leaves.width); leaves = leaves.resize((lw, lh), Image.LANCZOS)
leaves_top = leaves.transpose(Image.FLIP_TOP_BOTTOM)
SW = 360
def side(n):
    a = load(f'side-{n}-leaves.webp'); b = load(f'side-{n}-base.webp'); k = SW / a.width
    return a.resize((SW, round(a.height * k)), Image.LANCZOS), b.resize((SW, round(b.height * k)), Image.LANCZOS)
sl, slb = side('l'); sr, srb = side('r')
cb, cw = load('bird-coral-body.webp'), load('bird-coral-wing1.webp')
rb_, rw = load('bird-ruby-body.webp'), load('bird-ruby-wing1.webp')

def rot_about(img, ang, ox, oy, sy=1.0):
    # rotate img (degrees, clockwise positive like CSS) and squash vertically about (ox, oy)
    a = math.radians(ang); c, s = math.cos(a), math.sin(a)
    # inverse mapping: output (x,y) -> input
    # forward: p' = R * S * (p - o) + o ; inverse: p = S^-1 R^-1 (p' - o) + o
    ia, ib, ic = c, s, 0; id_, ie = -s, c
    m = [c, s, 0, -s / sy, c / sy, 0]
    m[2] = ox - (m[0] * ox + m[1] * oy); m[5] = oy - (m[3] * ox + m[4] * oy)
    return img.transform(img.size, Image.AFFINE, m, resample=Image.BICUBIC)

def bird(body, wing, ox, oy, swing, t, scale):
    ph = (math.sin(t * 2 * math.pi * 9) + 1) / 2   # ~9 beats a second
    w2 = rot_about(wing, swing * ph, ox * wing.width, oy * wing.height, 1 - .65 * ph)
    im = body.copy(); im.alpha_composite(w2)
    if scale != 1: im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    return im

def fade(img, a):
    if a >= .999: return img
    im = img.copy(); im.putalpha(im.getchannel('A').point(lambda v: int(v * a))); return im

def frame(i):
    t = i / FPS
    im = base.copy()
    # sides, gently swaying
    for (lv, bs, x, ox, oy, ph) in ((sl, slb, 0, .3, .55, 0), (sr, srb, W - SW, .62, .88, 1.3)):
        a = prog(t, .2, 1.4)
        if a > 0:
            ang = 1.6 * math.sin(t * 2 * math.pi / 4.6 + ph)
            l2 = rot_about(lv, ang, ox * lv.width, oy * lv.height)
            y = H - lv.height + int((1 - a) * 80)
            im.alpha_composite(fade(l2, a), (x, y - 120)); im.alpha_composite(fade(bs, a), (x, y - 120))
    # bottom border grows up, top border grows down
    for (lay, top, a0) in ((leaves_top, True, .1), (leaves, False, .3)):
        p = eout((t - a0) / 1.6)
        if p > 0:
            h = max(1, int(lay.height * p))
            if top: piece = lay.crop((0, lay.height - h, lw, lay.height)).resize((lw, h)) if False else lay.crop((0, 0, lw, lay.height)).resize((lw, h), Image.LANCZOS); im.alpha_composite(piece, (0, 0)) if top else None
            else:
                piece = lay.resize((lw, h), Image.LANCZOS); im.alpha_composite(piece, (0, H - h))
            if top:
                pass
    # sway of the top garland once grown
    # SAVE THE DATE
    a = prog(t, 1.0, 2.0)
    if a: im.alpha_composite(fade(save_t, a), ((W - save_t.width) // 2, 650 + int((1 - a) * 24)))
    a = prog(t, 1.4, 2.2)
    if a: im.alpha_composite(fade(line, a), ((W - line.width) // 2, 770))
    # ribbon slides in from both sides
    p = eout((t - 1.6) / 1.0)
    if p > 0:
        wv = int(W * p); half = wv // 2
        part = rib.crop((W // 2 - half, 0, W // 2 + half, rib.height))
        im.alpha_composite(part, (W // 2 - half, RY - 6))
    # names on the ribbon
    a = prog(t, 2.6, 3.6)
    cy = RY + RH // 2
    if a:
        gap = SS // 2 + 24
        im.alpha_composite(fade(name1, a), (W // 2 - gap - name1.width, cy - name1.height // 2 - 4))
        im.alpha_composite(fade(name2, a), (W // 2 + gap, cy - name2.height // 2 - 4))
    # seal drops in with a gentle press
    p = (t - 2.2) / .7
    if p > 0:
        k = 1 + .35 * (1 - eout(p)) if p < 1 else 1
        s2 = seal if k == 1 else seal.resize((int(SS * k), int(SS * k)), Image.LANCZOS)
        a = min(1, p * 1.6)
        sh2 = Image.new('RGBA', sealsh.size, (40, 25, 10, 0)); sh2.putalpha(sealsh.point(lambda v: int(v * a)))
        im.alpha_composite(sh2, (W // 2 - sealsh.width // 2, cy - sealsh.height // 2))
        im.alpha_composite(fade(s2, a), (W // 2 - s2.width // 2, cy - s2.height // 2))
    # date and place
    a = prog(t, 4.0, 5.0)
    if a: im.alpha_composite(fade(date_t, a), ((W - date_t.width) // 2, 1175 + int((1 - a) * 24)))
    a = prog(t, 4.6, 5.6)
    if a: im.alpha_composite(fade(place_t, a), ((W - place_t.width) // 2, 1270 + int((1 - a) * 24)))
    # coral hummingbird flies across (left to right), pausing to hover near the middle
    if 3.0 < t < 8.2:
        u = (t - 3.0) / 5.2
        if u < .4: x = -260 + (W * .42 + 260) * eout(u / .4)
        elif u < .6: x = W * .42 + 18 * math.sin((u - .4) * 30)
        else: x = W * .42 + (W + 300 - W * .42) * ease((u - .6) / .4) ** 1.4
        y = 470 + 40 * math.sin(u * 6) - (0 if u < .6 else 220 * ease((u - .6) / .4))
        b = bird(cb, cw, .48, .40, -70, t, .62)
        im.alpha_composite(b, (int(x), int(y)))
    # ruby hummingbird arrives from the right and hovers by the date
    if t > 6.4:
        u = min(1, (t - 6.4) / 1.4)
        x = W + 40 - (W + 40 - 790) * eout(u)
        y = 420 + 14 * math.sin(t * 3.1) - 60 * (1 - eout(u))
        b = bird(rb_, rw, .50, .44, 70, t, .55)
        im.alpha_composite(b, (int(x), int(y)))
    # final fade-in from paper at the start
    if t < .4:
        im = Image.blend(Image.new('RGBA', (W, H), PAPER + (255,)), im, t / .4)
    return im.convert('RGB')

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'stills':
        for s in [1.2, 3.0, 5.0, 7.5, 9.9]:
            frame(int(s * FPS)).save(f'/tmp/std_s1_{s}.jpg', quality=88)
        sys.exit()
    tmp = '/tmp/std1_tmp.mp4'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
    for i in range(N):
        p.stdin.write(frame(i).tobytes())
    p.stdin.close(); p.wait()
    if p.returncode == 0: os.replace(tmp, '/tmp/std1.mp4'); print('ok')
