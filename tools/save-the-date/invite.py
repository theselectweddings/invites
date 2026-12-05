"""The Select · video invite (same look as the save-the-date). STD_CONFIG json adds:
   blessing, families, request, events:[{day, name, time, art, moments:[[time, what]]}], rsvp, link"""
import os, sys, math, subprocess, json
import std2
from std2 import *
CFG = std2.CFG
EV = CFG['events']; NE = len(EV)
T_INTRO = 4.6; T_EV0 = 12.0; PAGE = 6.0; T_END = T_EV0 + NE * PAGE; DUR3 = T_END + 7.0
N3 = int(FPS * DUR3)
SER = lambda s: ImageFont.truetype(os.path.join(std2.HERE, 'CG-500-italic.ttf'), s)
CIN = lambda s: font('Cinzel.ttf', s); SCR = lambda s: font('PinyonScript-Regular.ttf', s); COR = lambda s, w=560: font('Cormorant.ttf', s, w)
def wrap(txt, f, maxw, fill, track=0):
    words, lines, cur = txt.split(), [], ''
    d0 = ImageDraw.Draw(Image.new('L', (1, 1)))
    for w in words:
        t2 = (cur + ' ' + w).strip()
        if d0.textlength(t2, font=f) + track * len(t2) > maxw and cur: lines.append(cur); cur = w
        else: cur = t2
    lines.append(cur)
    return [text_layer(l, f, fill, track) for l in lines]
std2.closed_hint = text_layer('WEDDING INVITATION', CIN(38), INK, 10)
# ---------- pages ----------
def page_intro():
    L = []
    L.append((text_layer(CFG.get('blessing', ''), SER(44), GOLD, 2), 470))
    L.append((text_layer(CFG.get('families', 'Together with their families').upper(), CIN(32), INK, 6), 560))
    L.append((text_layer(CFG['first'], SCR(150), GOLD), 600))
    L.append((text_layer('&', SCR(100), GOLD), 775))
    L.append((text_layer(CFG['second'], SCR(150), GOLD), 840))
    y = 1060
    for ln in wrap(CFG.get('request', 'request the pleasure of your company as they celebrate their wedding'), SER(48), 760, INK):
        L.append((ln, y)); y += 58
    L.append((small, y + 18)); L.append((date_t, y + 60))
    L.append((text_layer(CFG['venue'].upper(), CIN(40), INK, 7), y + 150))
    L.append((text_layer(CFG['region'], SER(48), INK, 1), y + 210))
    return L
def page_event(e):
    # day, picture, name and time as one block, centred in the open paper between the leaves and the birds
    L = [(text_layer(e['day'].upper(), CIN(36), INK, 8), 0), (line, 65)]
    art = load(e['art']); k = 600 / art.width; art = art.resize((600, int(art.height * k)), Image.LANCZOS)
    L.append((art, 110)); y = 110 + art.height + 10
    sz = 120
    while ImageDraw.Draw(Image.new('L', (1, 1))).textlength(e['name'], font=SCR(sz)) > 820: sz -= 4
    L.append((text_layer(e['name'], SCR(sz), GOLD), y)); y += int(sz * 1.35)
    L.append((text_layer(e['time'].upper(), COR(48), INK, 6), y)); y += 70
    for tm, what in (e.get('moments', [])[:5] if CFG.get('showMoments') else []):   # standard: start time only
        L.append((text_layer(tm + '  ·  ' + what, SER(42), INK, 1), y)); y += 50
    top = int(CFG.get('centerY', 910) - y / 2)
    return [(lay, top + yy) for lay, yy in L]
def page_end():
    L = [(text_layer(CFG.get('rsvp', 'Kindly RSVP').upper(), CIN(44), INK, 10), 560), (line, 650)]
    L.append((text_layer('Everything for the celebrations', SER(48), INK), 720))
    L.append((text_layer('events, venue, dress codes & RSVP', SER(48), INK), 780))
    L.append((text_layer(CFG['link'], COR(46, 600), GOLD, 2), 880))
    L.append((small, 980))
    L.append((text_layer('With love', SER(56), INK), 1040))
    L.append((text_layer(CFG['first'] + ' & ' + CFG['second'], SCR(120), GOLD), 1110))
    return L
PAGES = [(T_INTRO - .6, 12.0, page_intro())] + [(T_EV0 + i * PAGE, T_EV0 + (i + 1) * PAGE, page_event(e)) for i, e in enumerate(EV)] + [(T_END, DUR3 + 5, page_end())]

def inside3(t):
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
    for (a0, a1, L) in PAGES:
        if not (a0 - .1 < t < a1 + .1): continue
        out = 1 - prog(t, a1 - .6, a1)
        for k, (lay, y) in enumerate(L):
            s0 = a0 + .4 + k * .28
            a = prog(t, s0, s0 + .8) * out
            if a > 0: im.alpha_composite(fade(lay, a), ((W - lay.width) // 2, y + int((1 - prog(t, s0, s0 + .8)) * 22)))
    # hummingbirds: a crossing on each page, a hoverer on the last
    for k, (a0, a1, L) in enumerate(PAGES[:-1]):
        s = a0 + 1.5; u = (t - s) / 4.0
        if 0 < u < 1:
            ltr = k % 2 == 0
            x = -260 + (W + 520) * ease(u) if ltr else W + 260 - (W + 520) * ease(u)
            y = 300 + 30 * math.sin(u * 7) - 120 * u
            b = bird(cb, cw, .48, .40, -70, t, .55) if ltr else bird(rb_, rw, .50, .44, 70, t, .5)
            im.alpha_composite(b, (int(x), int(y)))
    if t > T_END + 1:
        u = min(1, (t - T_END - 1) / 1.4)
        x = W + 40 - (W + 40 - 800) * eout(u); y = 380 + 14 * math.sin(t * 3.1) - 60 * (1 - eout(u))
        im.alpha_composite(bird(rb_, rw, .50, .44, 70, t, .55), (int(x), int(y)))
    return im
std2.inside = inside3

if __name__ == '__main__':
    if os.environ.get('STILLS'):
        for s in [1.5, 8.5] + [T_EV0 + i * PAGE + 4.5 for i in range(NE)] + [DUR3 - .5]:
            frame2(int(s * FPS)).save(f'/tmp/inv_{s:.1f}.jpg', quality=86)
        sys.exit()
    tmp = '/tmp/inv_tmp.mp4'
    p = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
                          '-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',tmp], stdin=subprocess.PIPE)
    for i in range(N3): p.stdin.write(frame2(i).tobytes())
    p.stdin.close(); p.wait()
    out = os.path.join(std2.ROOT, CFG['slug'], CFG.get('out', 'video-invite.mp4'))
    music = CFG.get('music') or os.path.join(std2.HERE, 'music.mp3')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-ss',str(CFG.get('music_start',0)),'-t',str(DUR3),'-i',music,'-map','0:v','-map','1:a','-c:v','copy',
                    '-af',f'afade=t=out:st={DUR3-2.5}:d=2.5,loudnorm=I=-15:TP=-1.5','-c:a','aac','-b:a','192k','-t',str(DUR3),'-movflags','+faststart',out], check=True)
    print('saved', out, DUR3)
