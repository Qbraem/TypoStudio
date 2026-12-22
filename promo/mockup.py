"""Put an app screenshot into an iPhone Duo mockup (promo/mockups).
   python3 promo/mockup.py <mockup> <screenshot> <out.png> [scale]
   mockups: duo-unfolded.webp (landscape, inner screen), duo-folded.webp (portrait, outer screen),
            duo-open-back.webp (open, back + screen, white screen on the right).
The screen hole is found by flood fill from the hole's centre, so the screenshot never sits next to the device."""
import sys, numpy as np, cv2
from PIL import Image
SEED={'duo-unfolded':(0.5,0.5),'duo-folded':(0.5,0.5),'duo-open-back':(0.71,0.5)}
def screen_mask(m, seed):
    a=np.array(m.convert('RGBA'));h,w=a.shape[:2];sx,sy=int(seed[0]*w),int(seed[1]*h)
    if a[...,3].min()<255:   # transparent hole
        hole=(a[...,3]<250).astype(np.uint8)
    else:                    # white screen
        g=a[...,:3].min(axis=2);hole=(g>245).astype(np.uint8)
    ff=hole.copy();mask=np.zeros((h+2,w+2),np.uint8)
    cv2.floodFill(ff,mask,(sx,sy),2);reg=(ff==2).astype(np.uint8)
    reg=cv2.morphologyEx(reg,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    return reg
def compose(mockup_path, shot_path, scale=1.0):
    name=mockup_path.split('/')[-1].rsplit('.',1)[0]
    m=Image.open(mockup_path).convert('RGBA')
    if scale!=1.0: m=m.resize((int(m.width*scale),int(m.height*scale)),Image.LANCZOS)
    reg=screen_mask(m,SEED.get(name,(0.5,0.5)));ys,xs=np.where(reg>0);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    s=Image.open(shot_path).convert('RGB');bw,bh=x1-x0,y1-y0;k=max(bw/s.width,bh/s.height)
    s=s.resize((int(s.width*k)+1,int(s.height*k)+1),Image.LANCZOS);s=s.crop(((s.width-bw)//2,(s.height-bh)//2,(s.width-bw)//2+bw,(s.height-bh)//2+bh))
    out=Image.new('RGBA',m.size,(0,0,0,0));scr=Image.new('RGBA',m.size,(0,0,0,0));scr.paste(s,(x0,y0))
    soft=cv2.GaussianBlur((reg*255).astype(np.uint8),(3,3),0);scr.putalpha(Image.fromarray(soft))
    out.alpha_composite(scr)
    if name=='duo-open-back':   # white screen and white backdrop: drop both, keep the device
        mm=np.array(m);mm[...,3]=np.where(reg>0,0,mm[...,3])
        g=mm[...,:3].min(axis=2);wb=(g>238).astype(np.uint8);h,w=wb.shape;msk=np.zeros((h+2,w+2),np.uint8)
        for pt in ((0,0),(w-1,0),(0,h-1),(w-1,h-1)): cv2.floodFill(wb,msk,pt,2)
        bgm=cv2.GaussianBlur((wb==2).astype(np.uint8)*255,(5,5),0)
        mm[...,3]=np.minimum(mm[...,3],255-bgm);m=Image.fromarray(mm)
    out.alpha_composite(m);return out
if __name__=='__main__':
    sc=float(sys.argv[4]) if len(sys.argv)>4 else 1.0
    compose(sys.argv[1],sys.argv[2],sc).save(sys.argv[3])
