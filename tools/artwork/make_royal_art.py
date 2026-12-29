"""The Select · royal navy & gold artwork: slices the two palace frames, cuts the corner ornament, draws the pearl vine.
   python3 make_royal_art.py frameA.png frameB.png outdir"""
import sys, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
fa, fb, out = sys.argv[1:4]
def save(a, n, q=84): Image.fromarray(np.clip(a, 0, 255).astype('uint8')).save(f'{out}/{n}.webp', quality=q, method=6)
for n, f, y0, y1 in (('a', fa, 600, 760), ('b', fb, 752, 816)):
    i = np.array(Image.open(f).convert('RGB')).astype(float)
    save(i[:y0], f'royal-{n}-top'); save(i[y1:], f'royal-{n}-base')
    t = i[y0:y1].copy(); k = 20; w = np.linspace(0, 1, k)[:, None, None]; t[-k:] = t[-k:]*(1-w)+i[y0-k:y0]*w
    save(t, f'royal-{n}-mid', 90)
# corner ornament: gold and ruby off the navy
i = np.array(Image.open(fa).convert('RGB')).astype(float)[1484:1671, 0:304]
warm = i[..., 0]-i[..., 2]*.55; a = np.clip((warm-8)/42, 0, 1)
hole = nd.binary_fill_holes(a > .5); a = np.where(hole & (nd.uniform_filter(a, 9) > .75), 1, a)
navy = np.array([4, 22, 60.]); c = np.clip((i-navy*(1-a[..., None]))/np.maximum(a, .15)[..., None], 0, 255)
Image.fromarray(np.dstack([c, a*255]).astype('uint8'), 'RGBA').save(f'{out}/royal-corner.webp', quality=90, method=6)

# pearl vine: seamless vertical tile
W, H = 320, 2000; P = 160
Y, X = np.mgrid[0:H+2*P, 0:W].astype(float); Y -= P
z = np.full(X.shape, -1.); col = np.zeros(X.shape+(3,)); sp = np.zeros(X.shape)
GOLD, PEARL, RUBY = (206, 158, 82), (250, 240, 218), (150, 14, 34)
def put(m, h, c, s=.5): u = m & (h > z); z[u] = h[u]; col[u] = c; sp[u] = s
sx = lambda y: 160+46*np.sin(2*np.pi*y/500)
def rep(fn, y, *a):
    for d in (-H, 0, H):
        if -P-80 < y+d < H+P+80: fn(y+d, *a)
def dome(x, y, r, z0, c, s): q = ((X-x)**2+(Y-y)**2)/r**2; put(q < 1, z0+r*np.sqrt(np.clip(1-q, 0, 1)), c, s)
def blade(x, y, a, L, w, z0, c, s=.4, blunt=False):
    u = ((X-x)*math.cos(a)+(Y-y)*math.sin(a))/L; v = np.abs(-(X-x)*math.sin(a)+(Y-y)*math.cos(a)); uc = np.clip(u, 1e-6, 1)
    hw = w*(np.sin(np.pi*uc**(1.5 if blunt else .8))**(.6 if blunt else .9))+1e-6
    put((u > 0) & (u < 1) & (v < hw), z0+w*.75*np.sqrt(np.clip(1-(v/hw)**2, 0, 1))-(0 if blunt else 4*np.exp(-(v/2.5)**2)), c, s)
def flower(y, x, r, rot):
    for i in range(6): blade(x, y, rot+i*math.pi/3, r, r*.33, 16, PEARL, .5, True)
    dome(x, y, r*.24, 22, GOLD, .9)
def berries(y, x, d):
    for dx, dy in ((0, 0), (d*22, 12), (d*6, 26)): dome(x+dx, y+dy, 13, 12, RUBY, 1.3)
d = np.abs(X-sx(Y))/6; put(d < 1, 6+6*np.sqrt(np.clip(1-d**2, 0, 1)), GOLD, .6)
rng = np.random.default_rng(4)
for k in range(24):
    y = k*H/24; s = 1 if k % 2 else -1; x = sx(y)
    rep(lambda yy, x=x, s=s: blade(x, yy, math.pi/2-s*(.75), 66, 14, 9, GOLD), y)
    rep(lambda yy, x=x, s=s: blade(x, yy, -math.pi/2+s*(.7), 46, 11, 9, GOLD), y+30)
for k in range(8):
    y = k*250+60; x = sx(y); s = 1 if k % 2 else -1
    rep(flower, y, x, 62 if k % 2 else 50, k*.4)
    rep(berries, y+118, sx(y+118)+s*40, s)
    for j, (dy, dx) in enumerate(((70, -s*44), (92, -s*62), (165, s*34), (186, -s*30))):
        rep(lambda yy, xx=sx(y+dy)+dx: dome(xx, yy, 10, 10, PEARL, .9), y+dy)
m = z > 0; zz = nd.gaussian_filter(np.where(m, z, 0), 1.3); gy, gx = np.gradient(zz*1.2); n = 1/np.sqrt(gx**2+gy**2+1)
L = np.array([-.45, -.6, .66]); L /= np.linalg.norm(L); hv = L+[0, 0, 1]; hv /= np.linalg.norm(hv)
dif = np.clip((-gx*L[0]-gy*L[1]+L[2])*n, 0, 1); spec = np.clip((-gx*hv[0]-gy*hv[1]+hv[2])*n, 0, 1)**30
rgb = col*(.32+.82*dif)[..., None]+spec[..., None]*70*sp[..., None]
al = nd.gaussian_filter(m.astype(float), .9); ix = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); rgb = rgb[ix[0], ix[1]]
v = np.dstack([np.clip(rgb, 0, 255), al*255]).astype('uint8')[P:P+H]
Image.fromarray(v, 'RGBA').convert('RGBa').resize((W//2, H//2), Image.LANCZOS).convert('RGBA').save(f'{out}/royal-vine.webp', quality=88, method=6)
