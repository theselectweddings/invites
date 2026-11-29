import cv2, numpy as np
from PIL import Image
im=cv2.imread('/tmp/ma/b3-3.png'); H,W=im.shape[:2]
def piece(name,x0,y0,x1,y1,dome_top,erase,dx=(0,1)):
    c=im[int(y0*H):int(y1*H), int(x0*W):int(x1*W)].copy()
    h,w=c.shape[:2]
    hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV).astype(float)
    hue=hsv[...,0]*2; sat=hsv[...,1]/255; val=hsv[...,2]/255
    leaf=((hue>=48)&(hue<=175)&(sat>0.13)).astype(np.uint8)
    leaf=cv2.morphologyEx(leaf,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    # keep big components only
    n,lab,st,_=cv2.connectedComponentsWithStats(leaf)
    keep=np.zeros_like(leaf)
    for i in range(1,n):
        if st[i,4]>1500: keep[lab==i]=1
    leaf=keep
    bg=np.array([226,241,247],float)  # BGR ivory
    diff=np.abs(c.astype(float)-bg).sum(2)
    dome=((diff>28)&(leaf==0)).astype(np.uint8)
    dome[:int(dome_top*h)]=0
    dome[:,:int(dx[0]*w)]=0; dome[:,int(dx[1]*w):]=0
    for (a,b,cc,d) in erase: 
        leaf[int(b*h):int(d*h),int(a*w):int(cc*w)]=0; dome[int(b*h):int(d*h),int(a*w):int(cc*w)]=0
    dome=cv2.morphologyEx(dome,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(dome)
    if n>1:
        i=1+np.argmax(st[1:,4]); dome=(lab==i).astype(np.uint8)
    # fill holes
    ff=dome.copy()*255; m=np.zeros((h+2,w+2),np.uint8); cv2.floodFill(ff,m,(0,0),128)
    dome=((ff==255)|(ff==0)).astype(np.uint8)
    dome=cv2.erode(dome,np.ones((3,3),np.uint8))
    la=cv2.GaussianBlur(leaf.astype(float),(3,3),0)
    da=cv2.GaussianBlur(dome.astype(float),(3,3),0)
    rgb=cv2.cvtColor(c,cv2.COLOR_BGR2RGB)
    for nm,a in [('leaves',la),('base',da)]:
        img=Image.fromarray(np.dstack([rgb,(a*255).astype(np.uint8)]),'RGBA')
        img.save(f'/tmp/ma/side/{name}-{nm}.png')
    chk=Image.new('RGBA',(w,h),'#333'); chk.alpha_composite(Image.open(f'/tmp/ma/side/{name}-leaves.png')); chk.alpha_composite(Image.open(f'/tmp/ma/side/{name}-base.png'))
    chk.convert('RGB').resize((w//3,h//3)).save(f'/tmp/ma/side/{name}-chk.png')
piece('l',0,0.33,0.36,0.75,0.42,[(0.8,0,1,0.12),(0.82,0.5,1,1)],(0,0.86))
piece('r',0.66,0.44,1.0,0.80,0.6,[(0,0.3,0.25,0.75),(0.95,0,1,1)],(0.36,1))
