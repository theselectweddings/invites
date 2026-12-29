"""The Select · wavy-edged ivory and gold plaque for the countdown (original artwork, matches make_oval_frame.py).
   python3 make_plaque.py out.webp"""
import sys, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
W, H = 1800, 880; CX, CY = W/2, H/2; A0, B0 = 850, 385
Y, X = np.mgrid[0:H, 0:W].astype(float)
# outline: a raised crest in the middle of each long side, gentle waves, full rounded shoulders at the corners
s, t = np.abs(X-CX)/A0, np.abs(Y-CY)/B0
top = np.interp(s, *zip(*[(q, 34*(.5-.5*math.cos(2*math.pi*min(q/.62, 1)))+26*(.5-.5*math.cos(math.pi*min(max((q-.62)/.2, 0), 1)*2))*.6+34*max(0, (q-.9)/.1)**2) for q in np.linspace(0, 1.1, 300)]))
side = np.interp(t, *zip(*[(q, 34*(.5+.5*math.cos(math.pi*min(q/.58, 1)))+30*max(0, (q-.82)/.18)**2) for q in np.linspace(0, 1.2, 300)]))
mask = (np.abs(Y-CY) < B0-top) & (np.abs(X-CX) < A0-side)
mask = nd.gaussian_filter(mask.astype(float), 24) > .5
dist = nd.distance_transform_edt(mask)
def rib(c, w, h): q = (dist-c)/w; return np.where(np.abs(q) < 1, h*np.sqrt(np.clip(1-q**2, 0, 1)), 0)
z = np.where(mask, 12+rib(17, 17, 24)+rib(66, 12, 13), -1.)
def stamp(x, y, ang, L, wd, z0, kind, bend=0.):
    r = int(L*1.15+wd); x0, x1 = max(0, int(x-r)), min(W, int(x+r)); y0, y1 = max(0, int(y-r)), min(H, int(y+r))
    xx, yy = X[y0:y1, x0:x1]-x, Y[y0:y1, x0:x1]-y
    u = (xx*math.cos(ang)+yy*math.sin(ang))/L; v = (-xx*math.sin(ang)+yy*math.cos(ang))/L - bend*u*u
    ok = (u > 0) & (u < 1); uc = np.clip(u, 1e-6, 1)
    if kind == 'leaf':
        hw = wd/L*np.sin(np.pi*uc**.8)**.85+1e-6; t = np.abs(v)/hw
        h = 20*np.sqrt(np.clip(1-t**2, 0, 1)) - 9*np.exp(-(v*L/3.2)**2) - 3.2*(np.sin((u*L-np.abs(v)*L*.9)/6.2) > .72)*(t < .85)
    else:
        hw = wd/L*np.sqrt(np.clip(1-((uc-.58)/(.58 if False else np.where(uc < .58, .62, .42)))**2, 0, 1))+1e-6; t = np.abs(v)/hw
        h = 13 + 15*uc**1.5 - 7*np.exp(-((t)/.32)**2)*uc + 6*t**2 - 1.6*np.cos(v*L/4.2)*uc
        h = h*np.clip((1-t)/.12, 0, 1)**.4*np.clip((1-uc)/.05, 0, 1)**.4
    m = ok & (t < 1); s = z[y0:y1, x0:x1]; s[m] = np.maximum(s[m], z0+h[m])

def dome(x, y, r, z0, k=1.):
    q = ((X-x)**2+(Y-y)**2)/r**2; m = q < 1; z[m] = np.maximum(z[m], z0+r*k*np.sqrt(1-q[m]))

def peony(x, y, R, rot=0, z0=26):
    for n, f, up in ((9, 1., 0), (8, .8, 13), (7, .61, 26), (5, .43, 38)):
        for i in range(n): stamp(x, y, rot+up+2*math.pi*i/n, R*f, R*f*.44, z0+up, 'petal')
    for i in range(5):
        a = rot+i*2*math.pi/5; dome(x+R*.1*math.cos(a), y+R*.1*math.sin(a), R*.09, z0+64)
    dome(x, y, R*.09, z0+68)
def blossom(x, y, R, rot=0, z0=30):
    for i in range(5): stamp(x, y, rot+2*math.pi*i/5, R, R*.42, z0, 'petal')
    dome(x, y, R*.2, z0+20)
    for i in range(6): a = i*math.pi/3; dome(x+R*.26*math.cos(a), y+R*.26*math.sin(a), R*.075, z0+24)
def bud(x, y, a, R, z0=32):
    for b in (-.5, .5): stamp(x, y, a+b, R*.8, R*.26, z0, 'leaf')
    for b in (-.3, .3, 0): stamp(x, y, a+b, R, R*.33, z0+8+(b == 0)*7, 'petal')

for sx in (1, -1):
    for sy in (1, -1):                  # corner sprays
        def L(dx, dy, a, l, w, z0, bend=.25):
            stamp(CX+sx*dx, CY+sy*dy, math.atan2(sy*math.sin(a), sx*math.cos(a)), l, w, z0, 'leaf', bend*sx*sy)
        x, y = 742, 278
        for a, l, w, b in ((math.pi, 178, 34, .22), (math.pi+.42, 128, 29, .3), (-math.pi/2, 150, 32, -.22), (-math.pi/2-.5, 112, 27, -.3), (-2.36, 104, 27, 0)): L(x, y, a, l, w, 14, b)
        L(x-128, y+10, math.pi-.12, 110, 24, 16, .3); L(x+4, y-112, -math.pi/2+.1, 92, 22, 16, -.3)
        blossom(CX+sx*(x-112), CY+sy*(y+6), 36, .3, 24); blossom(CX+sx*(x+8), CY+sy*(y-98), 34, .8, 24)
        peony(CX+sx*x, CY+sy*y, 74, .3, 24)
for sy in (1, -1):                      # crests
    cy = CY+sy*(B0-44)
    for sx in (1, -1):
        for a, l, w, b, dx in ((.12, 190, 32, .22, 30), (-.3, 128, 28, .3, 26), (.0, 116, 24, -.2, 150)):
            stamp(CX+sx*dx, cy, math.atan2(sy*math.sin(a), sx*math.cos(a)), l, w, 15, 'leaf', b*sx*sy)
        blossom(CX+sx*96, cy-sy*2, 34, .3, 26)
    peony(CX, cy, 76, -sy*math.pi/2, 28)
solid = z > 0; zz = nd.gaussian_filter(np.where(solid, z, 0), 1.6)
gy, gx = np.gradient(zz*1.15); n = 1/np.sqrt(gx**2+gy**2+1)
L = np.array([-.48, -.62, .62]); L /= np.linalg.norm(L)
dif = np.clip((-gx*L[0]-gy*L[1]+L[2])*n, 0, 1)
hv = L+np.array([0, 0, 1]); hv /= np.linalg.norm(hv); spec = np.clip((-gx*hv[0]-gy*hv[1]+hv[2])*n, 0, 1)**38
ao = np.clip((zz-nd.gaussian_filter(zz, 13))/26, -1, .5)
k = np.clip(.25+.80*dif+.40*ao, 0, 1)
ramp = np.array([[112, 92, 66], [176, 156, 126], [221, 208, 184], [243, 235, 218], [255, 252, 243]], float); xs = [0, .35, .62, .84, 1]
rgb = np.dstack([np.interp(k, xs, ramp[:, c]) for c in range(3)])+spec[..., None]*26
gold = np.array([[110, 76, 24], [172, 126, 48], [218, 178, 96], [252, 234, 180]], float)
g = (np.abs(dist-43) < 7) & (zz < 14.5)          # inlaid gold line between the two mouldings
rgb[g] = np.dstack([np.interp(np.clip((X[g]+Y[g]*1.6) % 900/900*2-1, -1, 1)**2, [0, .3, .7, 1], gold[:, c]) for c in range(3)])[0]
flat = (dist > 80) & (zz < 12.3); rgb[flat] = [252, 248, 238]
a = nd.gaussian_filter(solid.astype(float), 1.0)
idx = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True); rgb = rgb[idx[0], idx[1]]
sh = nd.shift(nd.gaussian_filter(a, 13), (15, 4))*.36
A = a+sh*(1-a); C = (rgb*a[..., None]+np.array([70, 50, 25])*(sh*(1-a))[..., None])/np.maximum(A, 1e-6)[..., None]
im = Image.fromarray(np.dstack([np.clip(C, 0, 255), A*255]).astype('uint8'), 'RGBA')
im.convert('RGBa').resize((1200, round(1200*H/W)), Image.LANCZOS).convert('RGBA').save(sys.argv[1], quality=88, method=6)
