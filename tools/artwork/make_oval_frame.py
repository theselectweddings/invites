"""The Select · carved ivory oval frame for the scratch card (original artwork, drawn as a lit height map).
   python3 make_oval_frame.py out.webp"""
import sys, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
W, H = 1600, 2040; CX, CY = W/2, H/2
AI, BI = 560, 780          # opening
AM, BM = 660, 880          # centre line of the carving
z = np.full((H, W), -1.0)
Y, X = np.mgrid[0:H, 0:W].astype(float)

def ell(a, b): return np.sqrt(((X-CX)/a)**2 + ((Y-CY)/b)**2)
# base moulding
d = (ell(AM, BM)-1) * (AM+BM)/2 / 92
z = np.where(np.abs(d) < 1, 26*np.sqrt(np.clip(1-d**2, 0, 1)), z)
rim = (ell(AI+34, BI+34)-1) * (AI+BI)/2 / 22
z = np.where(np.abs(rim) < 1, np.maximum(z, 30+16*np.sqrt(np.clip(1-rim**2, 0, 1))), z)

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
def pt(t, off=0):                      # t in degrees, 0 = top, clockwise
    r = math.radians(t); return CX+(AM+off)*math.sin(r), CY-(BM+off)*math.cos(r)
def tan(t):
    r = math.radians(t); return math.atan2(BM*math.sin(r), AM*math.cos(r))
for sgn in (1, -1):                     # mirrored halves
    def S(t, off, da, L, wd, z0=14, bend=.25):
        x, y = pt(sgn*t, off); stamp(x, y, tan(sgn*t)+(0 if sgn > 0 else math.pi)+sgn*da, L, wd, z0, 'leaf', sgn*bend)
    for t in range(8, 178, 9):          # flowing pairs of leaves, all running downwards
        S(t, 14, -.62, 132, 31, 12+(t % 2)*4, .3); S(t+3, -14, .5, 112, 27, 16-(t % 2)*4, -.3)
    for t, R, o in ((47, 74, 4), (133, 74, 4)): blossom(*pt(sgn*t, o), R, sgn*t*.05)
    for t, R, o in ((29, 48, 22), (68, 50, 20), (112, 50, 20), (151, 48, 22)): blossom(*pt(sgn*t, o), R, sgn*t*.1, 34)
    for t in (37, 58, 122, 143):
        x, y = pt(sgn*t, -26); bud(x, y, tan(sgn*t)+(0 if sgn > 0 else math.pi)+sgn*.35, 62)
    peony(*pt(sgn*90, 2), 104, 0 if sgn > 0 else math.pi)
    for t in (14, 166): peony(*pt(sgn*t, 6), 74, sgn*.4, 24)
peony(*pt(0, 4), 128, -math.pi/2, 34); peony(*pt(180, 4), 118, math.pi/2, 34)

z[ell(AI, BI) < 1] = -1            # keep the opening clear
solid = z > 0; zz = nd.gaussian_filter(np.where(solid, z, 0), 1.6)
gy, gx = np.gradient(zz*1.15); n = 1/np.sqrt(gx**2+gy**2+1)
L = np.array([-.48, -.62, .62]); L /= np.linalg.norm(L)
dif = np.clip((-gx*L[0]-gy*L[1]+L[2])*n, 0, 1)
hv = L+np.array([0, 0, 1]); hv /= np.linalg.norm(hv); spec = np.clip((-gx*hv[0]-gy*hv[1]+hv[2])*n, 0, 1)**38
ao = np.clip((zz-nd.gaussian_filter(zz, 13))/26, -1, .5)
k = np.clip(.25+.80*dif+.40*ao, 0, 1)
ramp = np.array([[112, 92, 66], [176, 156, 126], [221, 208, 184], [243, 235, 218], [255, 252, 243]], float); xs = [0, .35, .62, .84, 1]
rgb = np.dstack([np.interp(k, xs, ramp[:, c]) for c in range(3)])+spec[..., None]*26
# gold beads around the opening
N = 132; ph = np.linspace(0, 2*np.pi, 4000); px, py = CX+(AI+9)*np.sin(ph), CY-(BI+9)*np.cos(ph)
s = np.r_[0, np.cumsum(np.hypot(np.diff(px), np.diff(py)))]
gold = np.array([[92, 62, 18], [168, 122, 44], [214, 172, 88], [250, 230, 172]], float); bead = np.zeros((H, W), bool)
band = np.abs((ell(AI+9, BI+9)-1)*(AI+BI)/2) < 13; rgb[band] = [138, 100, 38]; bead |= band
for i in range(N):
    q = np.interp(i*s[-1]/N, s, ph); x, y = CX+(AI+9)*np.sin(q), CY-(BI+9)*np.cos(q); r = 14
    r2 = ((X-x)**2+(Y-y)**2)/r**2; m = r2 < 1; nz = np.sqrt(1-r2[m]); l = np.clip((X[m]-x)/r*L[0]+(Y[m]-y)/r*L[1]+nz*L[2], 0, 1)
    rgb[m] = np.dstack([np.interp(l, [0, .4, .75, 1], gold[:, c]) for c in range(3)])[0]; bead |= m
a = nd.gaussian_filter((solid | bead).astype(float), 1.0)
idx = nd.distance_transform_edt(~(solid | bead), return_distances=False, return_indices=True); rgb = rgb[idx[0], idx[1]]
sh = nd.shift(nd.gaussian_filter(a, 13), (15, 5))*.36       # soft shadow, baked in
A = a+sh*(1-a); C = (rgb*a[..., None]+np.array([70, 50, 25])*(sh*(1-a))[..., None])/np.maximum(A, 1e-6)[..., None]
im = Image.fromarray(np.dstack([np.clip(C, 0, 255), A*255]).astype('uint8'), 'RGBA')
im.convert('RGBa').resize((W//2, H//2), Image.LANCZOS).convert('RGBA').save(sys.argv[1], quality=88, method=6)
