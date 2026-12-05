import sys, os, math, subprocess
sys.argv = [sys.argv[0]]
from std import *
DUR2 = 13.0; N2 = int(FPS * DUR2)
CREAM = (243, 236, 222)
# ---------- new text ----------
big1 = text_layer(CFG['first'], font('PinyonScript-Regular.ttf', 150), GOLD)
big2 = text_layer(CFG['second'], font('PinyonScript-Regular.ttf', 150), GOLD)
bamp = text_layer('&', font('PinyonScript-Regular.ttf', 100), GOLD)
resort = text_layer(CFG['venue'].upper(), font('Cinzel.ttf', 42), INK, 7)
region = text_layer(CFG['region'], ImageFont.truetype(os.path.join(HERE, 'CG-500-italic.ttf'), 52), INK, 1)
formal = text_layer('Formal invitation to follow', font('PinyonScript-Regular.ttf', 58), GOLD)
small = Image.new('RGBA', (220, 24), (0,0,0,0)); sd = ImageDraw.Draw(small)
sd.line([(0,12),(90,12)], fill=GOLD+(190,), width=2); sd.line([(130,12),(220,12)], fill=GOLD+(190,), width=2)
sd.ellipse([104,6,116,18], outline=GOLD+(220,), width=2)
# ---------- the closed card: two flaps with ribbon, seal and names ----------
door = Image.new('RGBA', (W, H), CREAM + (255,))
dn = np.clip(np.array(door).astype(np.float32)[..., :3] + noise[..., None] * .9, 0, 255).astype(np.uint8)
door = Image.fromarray(dn).convert('RGBA'); door.alpha_composite(pat)
bd = ImageDraw.Draw(door)
for m, a in ((44, 150), (58, 90)): bd.rectangle([m, m, W - m, H - m], outline=GOLD + (a,), width=2)
cy = H // 2; RYc = cy - RH // 2
left_d, right_d = door.crop((0, 0, W // 2, H)), door.crop((W // 2, 0, W, H))
def edge_shadow(w, side):
    g = Image.new('L', (w, 1)); gp = g.load()
    for x in range(w):
        d = (w - 1 - x) if side == 'l' else x
        gp[x, 0] = int(38 * max(0, 1 - d / 18))
    return g.resize((w, H))
ls_, rs_ = edge_shadow(W // 2, 'l'), edge_shadow(W // 2, 'r')
dk = Image.new('RGBA', (W // 2, H), (90, 65, 35, 255))
l2 = left_d.copy(); l2.alpha_composite(Image.composite(dk, Image.new('RGBA', dk.size, (0,0,0,0)), ls_)); left_d = l2
r2 = right_d.copy(); r2.alpha_composite(Image.composite(dk, Image.new('RGBA', dk.size, (0,0,0,0)), rs_)); right_d = r2
ribname = rib.copy()
gap = SS // 2 + 24
def ink(L): return L.crop(L.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox())
n1, n2 = ink(name1), ink(name2)
# centre each name in the ribbon space between the screen edge and the seal; ascender-to-baseline centred on the band
inner = SS // 2 + 10; mid = 6 + RH // 2
for n, cx in ((n1, (W // 2 - inner) // 2), (n2, W // 2 + inner + (W // 2 - inner) // 2)):
    ribname.alpha_composite(n, (cx - n.width // 2, mid - n.height // 2))
rib_l, rib_r = ribname.crop((0, 0, W // 2, ribname.height)), ribname.crop((W // 2, 0, W, ribname.height))
closed_hint = text_layer('SAVE THE DATE', font('Cinzel.ttf', 40), INK, 12)

def inside(t):
    im = base.copy()
    for (lv, bs, x, ox, oy, ph) in ((sl, slb, 0, .3, .55, 0), (sr, srb, W - SW, .62, .88, 1.3)):
        a = prog(t, 3.6, 4.8)
        if a > 0:
            ang = 1.6 * math.sin(t * 2 * math.pi / 4.6 + ph)
            lw2 = rot_about(lv, ang, ox * lv.width, oy * lv.height)
            y = H - lv.height - 30 + int((1 - a) * 80)
            im.alpha_composite(fade(lw2, a), (x, y)); im.alpha_composite(fade(bs, a), (x, y))
    p = eout((t - 3.2) / 1.6)
    if p > 0:
        h = max(1, int(leaves.height * p))
        im.alpha_composite(leaves_top.resize((lw, h), Image.LANCZOS), (0, 0))
        im.alpha_composite(leaves.resize((lw, h), Image.LANCZOS), (0, H - h))
    def put(L, y, a0, a1, rise=24):
        a = prog(t, a0, a1)
        if a: im.alpha_composite(fade(L, a), ((W - L.width) // 2, y + int((1 - a) * rise)))
    put(save_t, 470, 4.0, 4.9); put(line, 560, 4.3, 5.1)
    put(big1, 600, 4.7, 5.7); put(bamp, 775, 5.1, 6.0); put(big2, 840, 5.4, 6.4)
    put(date_t, 1055, 6.4, 7.3)
    put(small, 1145, 6.9, 7.6, 0)
    put(resort, 1185, 7.3, 8.2); put(region, 1255, 7.7, 8.5)
    put(formal, 1335, 8.6, 9.6)
    if 5.4 < t < 10.6:
        u = (t - 5.4) / 5.2
        if u < .4: x = -260 + (W * .42 + 260) * eout(u / .4)
        elif u < .6: x = W * .42 + 18 * math.sin((u - .4) * 30)
        else: x = W * .42 + (W + 300 - W * .42) * ease((u - .6) / .4) ** 1.4
        y = 300 + 30 * math.sin(u * 6) - (0 if u < .6 else 220 * ease((u - .6) / .4))
        im.alpha_composite(bird(cb, cw, .48, .40, -70, t, .62), (int(x), int(y)))
    if t > 9.0:
        u = min(1, (t - 9.0) / 1.4)
        x = W + 40 - (W + 40 - 800) * eout(u); y = 380 + 14 * math.sin(t * 3.1) - 60 * (1 - eout(u))
        im.alpha_composite(bird(rb_, rw, .50, .44, 70, t, .55), (int(x), int(y)))
    return im

def frame2(i):
    t = i / FPS
    im = inside(t) if t > 2.9 else base.copy()
    # flaps open from 3.0 to 4.6 (slide outward and fold away)
    p = eout((t - 3.0) / 1.6)
    if p < 1:
        k = 1 - .35 * p
        lw_ = max(1, int(W // 2 * k)); off = int(W // 2 * p)
        ld = left_d.resize((lw_, H), Image.LANCZOS); rd = right_d.resize((lw_, H), Image.LANCZOS)
        if p > 0:
            shade = Image.new('RGBA', ld.size, (60, 40, 20, int(80 * p)))
            ld.alpha_composite(shade); rd.alpha_composite(shade)
        im.alpha_composite(ld, (W // 2 - lw_ - off, 0)); im.alpha_composite(rd, (W // 2 + off, 0))
        if t < 3.0:
            a = 1
            if a: im.alpha_composite(fade(closed_hint, a), ((W - closed_hint.width) // 2, 560))
            # ribbon: parts in two halves and fades (2.5 to 3.1)
            q = eout((t - 2.5) / .6)
            if q < 1:
                ra = 1 - q
                im.alpha_composite(fade(rib_l, ra), (-int(260 * q), RYc - 6))
                im.alpha_composite(fade(rib_r, ra), (W // 2 + int(260 * q), RYc - 6))
            # seal: presses on (0.6–1.2), then lifts away and vanishes (2.2–2.8)
            pin = 2.0
            if pin > 0:
                out = prog(t, 2.2, 2.8)
                kk = (1 + .35 * (1 - eout(pin)) if pin < 1 else 1) * (1 + .25 * out)
                a = min(1, pin * 1.6) * (1 - out)
                if a > 0:
                    s2 = seal.resize((int(SS * kk), int(SS * kk)), Image.LANCZOS)
                    sh2 = Image.new('RGBA', sealsh.size, (40, 25, 10, 0)); sh2.putalpha(sealsh.point(lambda v: int(v * a * (1 - out))))
                    im.alpha_composite(sh2, (W // 2 - sealsh.width // 2, cy - sealsh.height // 2 + int(30 * out)))
                    im.alpha_composite(fade(s2, a), (W // 2 - s2.width // 2, cy - s2.height // 2 - int(60 * out)))
    if t > DUR2 - .5: im = Image.blend(im, Image.new('RGBA', (W, H), PAPER + (255,)), (t - (DUR2 - .5)) / .5 * .0)
    return im.convert('RGB')

def add_music():
    out = os.path.join(ROOT, CFG['slug'], CFG.get('out', 'save-the-date.mp4'))
    st = str(CFG.get('music_start', 0))
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/std_video.mp4']
    CFG.setdefault('music', os.path.join(HERE, 'music.mp3'))
    if CFG.get('music'):
        cmd += ['-ss', st, '-t', '13', '-i', CFG['music'], '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-af', 'afade=t=out:st=11.2:d=1.8,loudnorm=I=-15:TP=-1.5', '-c:a', 'aac', '-b:a', '192k']
    else:
        cmd += ['-c:v', 'copy']
    subprocess.run(cmd + ['-t', '13', '-movflags', '+faststart', out], check=True); print('saved', out)

if __name__ == '__main__':
    if os.environ.get('STILLS'):
        for s in [1.6, 2.6, 3.6, 6.0, 9.2, 12.5]:
            frame2(int(s * FPS)).save(f'/tmp/std_still_{s}.jpg', quality=88)
        sys.exit()
    tmp = '/tmp/std_v_tmp.mp4'
    p = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
                          '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',tmp], stdin=subprocess.PIPE)
    for i in range(N2): p.stdin.write(frame2(i).tobytes())
    p.stdin.close(); p.wait()
    if p.returncode == 0: os.replace(tmp, '/tmp/std_video.mp4'); add_music()
