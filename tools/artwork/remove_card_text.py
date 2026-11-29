import cv2, numpy as np
R={3:[(0.20,0.115,0.80,0.705),(0.30,0.735,0.70,0.80)],
   4:[(0.18,0.03,0.99,0.50)],
   5:[(0.24,0.26,0.76,0.75)],
   6:[(0.20,0.335,0.80,0.72)],
   7:[(0.20,0.18,0.82,0.52)],
   8:[(0.10,0.375,0.90,0.78)]}
for p,rects in R.items():
    im=cv2.imread(f'/tmp/ma/r-{p}.png'); h,w=im.shape[:2]
    bg=cv2.medianBlur(im,41)
    diff=np.abs(im.astype(int)-bg.astype(int)).sum(2)
    mask=np.zeros((h,w),np.uint8)
    for x0,y0,x1,y1 in rects:
        a=(slice(int(y0*h),int(y1*h)),slice(int(x0*w),int(x1*w)))
        mask[a]=(diff[a]>45).astype(np.uint8)*255
    mask=cv2.dilate(mask,np.ones((7,7),np.uint8))
    out=cv2.inpaint(im,mask,6,cv2.INPAINT_TELEA)
    cv2.imwrite(f'/tmp/ma/clean/c-{p}.png',out)
