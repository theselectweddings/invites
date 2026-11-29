import cv2, numpy as np
from PIL import Image
def load(p): return cv2.imread(f'/tmp/ma/b{p}-{p}.png')
def cut(p, box, mode, name, minarea=800, extra=None, fill=True, nohue=(), open_k=0):
    im=load(p); H,W=im.shape[:2]
    x0,y0,x1,y1=box; c=im[int(y0*H):int(y1*H),int(x0*W):int(x1*W)]
    hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV).astype(float); hue=hsv[...,0]*2; sat=hsv[...,1]/255; val=hsv[...,2]/255
    if mode=='sat':      a=np.clip((sat-0.16)/0.14,0,1)
    elif mode=='satnoblue': a=np.clip((sat-0.16)/0.14,0,1)*(~((hue>185)&(hue<265))).astype(float)
    elif mode=='bright': a=np.clip((val-0.30)/0.2,0,1)*np.clip((sat-0.3)/0.2,0,1)
    elif mode=='gold':   a=np.clip((sat-0.25)/0.2,0,1)*((hue>30)&(hue<70))
    if extra is not None: a=extra(a,c,hue,sat,val)
    for (h0,h1) in nohue: a=a*(~((hue>=h0)&(hue<=h1))).astype(float)
    m=(a>0.4).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    if open_k:
        o=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(open_k,open_k)))
        m=m*cv2.dilate(o,np.ones((5,5),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    keep=np.zeros(m.shape,bool)
    for i in range(1,n):
        if st[i,4]>=minarea: keep|=lab==i
    keep=cv2.dilate(keep.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
    # fill small holes inside the kept shape
    ff=(keep*255).astype(np.uint8); hh,ww=ff.shape; mm=np.zeros((hh+2,ww+2),np.uint8); cv2.floodFill(ff,mm,(0,0),128)
    holes=(ff==0)
    hs=np.zeros(holes.shape,bool); n2,l2,s2,_=cv2.connectedComponentsWithStats(holes.astype(np.uint8))
    for i in range(1,n2):
        if s2[i,4]<(2500 if fill is True else 700): hs|=l2==i
    alpha=np.where(keep|hs, np.maximum(a, (keep|hs)*1.0), 0)
    if open_k: alpha=alpha*cv2.dilate(m,np.ones((3,3),np.uint8))
    alpha=cv2.GaussianBlur(alpha.astype(np.float32),(3,3),0)
    rgb=cv2.cvtColor(c,cv2.COLOR_BGR2RGB)
    img=Image.fromarray(np.dstack([rgb,(np.clip(alpha,0,1)*255).astype(np.uint8)]),'RGBA')
    bb=img.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox(); img=img.crop(bb)
    img.save(f'/tmp/ma/el/{name}.png'); print(name,img.size)
# Meet & greet: elephant, camel
cut(4,(0.0,0.76,0.275,1.0),'sat','elephant',4000, lambda a,c,h,s,v: np.clip((s-0.24)/0.12,0,1), nohue=((75,150),))
cut(4,(0.69,0.80,1.0,1.0),'sat','camel',3000, lambda a,c,h,s,v: np.clip((s-0.24)/0.12,0,1), nohue=((60,160),))
cut(5,(0.06,0.66,0.27,0.81),'bright','flower-l',1500, fill=False, open_k=15, nohue=((44,62),))
cut(5,(0.66,0.70,0.90,0.86),'bright','flower-r',1500, fill=False, open_k=15, nohue=((46,62),))
cut(6,(0.0,0.64,0.21,0.87),'satnoblue','lemons',3000, fill=False)
cut(6,(0.82,0.82,1.0,0.99),'satnoblue','bowl',2000, lambda a,c,h,s,v: a*np.clip((s-0.28)/0.1,0,1), fill=False)
cut(6,(0.0,0.0,0.19,0.27),'satnoblue','garland',3000, fill=False)
cut(6,(0.40,0.18,0.62,0.33),'gold','couple',50)
