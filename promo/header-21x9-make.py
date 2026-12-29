import numpy as np,subprocess,sys
from PIL import Image,ImageDraw,ImageFilter,ImageFont
W,H=3840,1646;FPS=30;T=12.0;N=int(T*FPS)
IMG='/home/claude/typostudio/public/img/'
def C(h):return tuple(int(h[i:i+2],16) for i in (1,3,5))
# --- background: espresso, warm glow behind the film, grain
y,x=np.mgrid[0:H,0:W].astype(np.float32)
r=np.sqrt(((x-1750)/(W*.62))**2+((y-830)/(H*.95))**2);t=np.clip(r,0,1)[...,None]
A=np.array(C('#5A3D29'),np.float32);B=np.array(C('#22180F'),np.float32);E=np.array(C('#0E0906'),np.float32)
bg=np.where(t<.55,A*(1-t/.55)+B*(t/.55),B*(1-(t-.55)/.45)+E*((t-.55)/.45))
bg+=np.random.default_rng(5).normal(0,2.2,(H,W,1));bg=Image.fromarray(np.clip(bg,0,255).astype('uint8'),'RGB').convert('RGBA')
def shadow_paste(base,img,x0,y0,blur=22,alpha=.55,dy=36):
  P=120;q=4;al=Image.new('L',((img.width+2*P)//q,(img.height+2*P)//q),0);al.paste(img.getchannel('A').resize((max(1,img.width//q),max(1,img.height//q))),(P//q,P//q))
  al=al.filter(ImageFilter.GaussianBlur(blur/q*2)).point(lambda v:int(v*alpha)).resize((img.width+2*P,img.height+2*P),Image.BICUBIC)
  sh=Image.new('RGBA',al.size,(5,3,1,255));sh.putalpha(al);base.alpha_composite(sh,(int(x0-P),int(y0-P+dy)));base.alpha_composite(img,(int(x0),int(y0)))
# --- developed prints on the table, left (only seen on wide screens)
def prt(name,w,rot):
  ph=Image.open(IMG+'bg-'+name+'.jpg').convert('RGB');h=int(w*1.18);b=int(w*.06)
  card=Image.new('RGBA',(w,h),(246,240,229,255));pw,phh=w-2*b,int((w-2*b)*1.0)
  s=min(ph.width/pw,ph.height/phh);cw,ch=int(pw*s),int(phh*s);ph=ph.crop(((ph.width-cw)//2,(ph.height-ch)//2,(ph.width+cw)//2,(ph.height+ch)//2)).resize((pw,phh),Image.LANCZOS)
  card.paste(ph,(b,b));return card.rotate(rot,resample=Image.BICUBIC,expand=True)
for name,cx,cy,w,rot in [('beach',560,600,400,-11),('tower',900,1060,380,9)]:
  im=prt(name,w,rot);shadow_paste(bg,im,cx-im.width/2,cy-im.height/2)
dim=Image.new('RGBA',(W,H),(0,0,0,0));dd=np.zeros((H,W,4),np.uint8);xx=np.linspace(0,1,W)[None,:]
dd[...,3]=(np.clip((1-xx/0.33),0,1)**1.4*120).astype(np.uint8)[...,None].repeat(H,0)[...,0] if False else (np.clip(1-np.arange(W)/1300,0,1)**1.5*110).astype(np.uint8)[None,:].repeat(H,0)
bg.alpha_composite(Image.fromarray(dd,'RGBA'))
# --- film pieces and cassette from the app
k=.94
can=Image.open('canister.png').convert('RGBA');can=can.resize((int(can.width*k),int(can.height*k)),Image.LANCZOS)
canW=int(360*k);canM=(can.width-canW)//2
fr=Image.open('filmframe.png').convert('RGBA');fr=fr.resize((int(fr.width*k),int(fr.height*k)),Image.LANCZOS)
P=int(round(480*k));fM=(fr.width-P)//2;pieceH=fr.height;Hs=P*35/38;mm=Hs/35
CANX,CANY=1300,815;STY=CANY+7
slot=CANX+int(canW*.36)
names=['street','umbrellas','boat','beach','italy','tower','alley']
fx0,fy0,fw,fh=int(1*mm),int(5.5*mm),int(36*mm)+1,int(24*mm)+1
pieces=[];undev=[]
MONO=ImageFont.truetype('/home/claude/typostudio/public/fonts/'+[f for f in __import__('os').listdir('/home/claude/typostudio/public/fonts') if f.lower().startswith('dmmono')][0],int(1.15*mm*1.05))
def renum(pc,n):
  d=ImageDraw.Draw(pc);cx,cy=int(19*mm),fM+int(30.3*mm);col=pc.getpixel((int(.45*mm),cy))
  d.rectangle((cx-int(5*mm),cy-int(.8*mm),cx+int(5*mm),cy+int(.8*mm)),fill=col);ink=(232,160,74,255)
  d.text((cx-int(1.2*mm),cy),f'{n}',font=MONO,fill=ink,anchor='rm');d.text((cx+int(1.2*mm),cy),f'{n}A',font=MONO,fill=ink,anchor='lm')
  tr=.42*mm;d.polygon([(cx-tr*.7,cy-tr),(cx-tr*.7,cy+tr),(cx+tr*.9,cy)],fill=ink)
for ni,n in enumerate(names):
  ph=Image.open(IMG+'bg-'+n+'.jpg').convert('RGB');s=min(ph.width/fw,ph.height/fh);cw,ch=int(fw*s),int(fh*s)
  ph=ph.crop(((ph.width-cw)//2,(ph.height-ch)//2,(ph.width+cw)//2,(ph.height+ch)//2)).resize((fw,fh),Image.LANCZOS)
  pc=fr.crop((fM,0,fM+P,pieceH)).copy();m=Image.new('L',(fw,fh),0);ImageDraw.Draw(m).rounded_rectangle((0,0,fw-1,fh-1),int(.6*mm),fill=255)
  pc.paste(ph,(fx0,fM+fy0),m);renum(pc,12+ni*2);pieces.append(pc)
  neg=Image.blend(ph,Image.new('RGB',ph.size,(54,30,14)),.86);pu=fr.crop((fM,0,fM+P,pieceH)).copy();pu.paste(neg,(fx0,fM+fy0),m);renum(pu,12+ni*2);undev.append(pu)
STY0=int(STY-pieceH/2)
v=len(names)*P/T
def frame(i):
  t=i/FPS;c=bg.copy();lay=Image.new('RGBA',(W,H),(0,0,0,0));off=(v*t)%(len(names)*P)
  # piece j has left edge slot + j*P + off - BIG ; choose j so that it covers slot..W
  base=slot-len(names)*P+off
  j0=0
  while base+(j0+1)*P<slot-P:j0+=1
  j=j0
  while base+j*P<W:
    xl=base+j*P;idx=(-j)%len(names)
    dev=np.clip((xl-slot+P*.15)/(P*1.1),0,1)
    pc=Image.blend(undev[idx],pieces[idx],float(dev)) if dev<1 else pieces[idx]
    lay.alpha_composite(pc,(int(round(xl)),STY0));j+=1
  a=np.array(lay);a[:,:slot,3]=0;lay=Image.fromarray(a)
  c.alpha_composite(lay);c.alpha_composite(can,(int(CANX-can.width/2),int(CANY-can.height/2)))
  return c.convert('RGB')
if __name__=='__main__':
  mode=sys.argv[1] if len(sys.argv)>1 else 'still'
  if mode=='still':
    f=frame(int(sys.argv[2]) if len(sys.argv)>2 else 150);f.save('still.png');f.resize((W//3,H//3)).save('/tmp/h21.jpg')
  else:
    out=sys.argv[2];crf=sys.argv[3] if len(sys.argv)>3 else '24'
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf',crf,'-pix_fmt','yuv420p','-movflags','+faststart',out+'.tmp.mp4'],stdin=subprocess.PIPE)
    for i in range(N):p.stdin.write(frame(i).tobytes())
    p.stdin.close();p.wait();import os;os.replace(out+'.tmp.mp4',out);print(os.path.getsize(out))
