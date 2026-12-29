/* Studio Typo – Story Builder sticker pack (categories). Original designs, drawn on canvas.
   Every sticker: {name,cat,r (h/w),w (share of story width),paper,ink,f (editable text),big,draw(x,W,H,L)} */
/* 2.0: only Winter, Urban and Travel & paper were shown; 2.1 adds Love (Valentine). The other packs stay (hidden) so saved stories keep working */
window.STK_CATS=[["winter","Winter"],["love","Love"],["trip","Travel tips"],["urban","Urban"],["travel","Travel & paper"]];
window.STK_PACK_FONTS=[["DM Sans",700],["Abril Fatface",400],["Italiana",400],["Satisfy",400],["Archivo Black",400],["Instrument Serif",400],["DM Sans",500],["DM Sans",400],["Anton",400],["Playfair Display",400],["Pinyon Script",400],["Nothing You Could Do",400],["DM Mono",400],["Italiana",400],["Instrument Serif",400],["DM Serif Display",400],["Great Vibes",400],["Gochi Hand",400],["Sansita Swashed",800],["Archivo Black",400],["Pacifico",400],["Yellowtail",400],["Satisfy",400],["Kaushan Script",400],["Shrikhand",400],["Fraunces",900],["Young Serif",400],["Rye",400],["Abril Fatface",400],["Bowlby One",400],["Fredoka",700],["Luckiest Guy",400],["Gochi Hand",400],["Sansita Swashed",800],["Sacramento",400],["Lilita One",400],["Anton",400],["Bagel Fat One",400],["Cherry Bomb One",400],["Caveat",700],["Gloock",400]];
window.STK_PACK=function(h){
const {F,fit,spaced,scallop}=h,PI=Math.PI,E="#FFFFFF";
const RB=["#E40303","#FF8C00","#FFED00","#008026","#24408E","#732982"];
/* ---- paths ---- */
function RR(x,X,Y,W,H,r){r=Math.min(r,W/2,H/2);x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function burst(x,cx,cy,R,r,n,ry=1){for(let i=0;i<n*2;i++){const a=-PI/2+i*PI/n,q=i%2?r:R;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q*ry)}x.closePath()}
function wavy(x,cx,cy,R,amp,n){for(let i=0;i<=240;i++){const a=i/240*2*PI,q=R+amp*Math.cos(a*n);x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath()}
function shield(x,X,Y,W,H,r){x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.lineTo(X+W,Y+H*.58);x.bezierCurveTo(X+W,Y+H*.86,X+W*.66,Y+H*.95,X+W/2,Y+H);x.bezierCurveTo(X+W*.34,Y+H*.95,X,Y+H*.86,X,Y+H*.58);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function arch(x,X,Y,W,H,r){const R=W/2;x.moveTo(X,Y+R);x.arc(X+R,Y+R,R,PI,0);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.closePath()}
function notch(x,X,Y,W,H,r){x.moveTo(X+r,Y);x.lineTo(X+W-r,Y);x.arc(X+W,Y,r,PI,PI/2,true);x.lineTo(X+W,Y+H-r);x.arc(X+W,Y+H,r,-PI/2,PI,true);x.lineTo(X+r,Y+H);x.arc(X,Y+H,r,0,-PI/2,true);x.lineTo(X,Y+r);x.arc(X,Y,r,PI/2,0,true);x.closePath()}
function heart(x,cx,cy,s){x.moveTo(cx,cy+s*.95);x.bezierCurveTo(cx-s*1.3,cy+s*.05,cx-s*1.05,cy-s*1.05,cx,cy-s*.45);x.bezierCurveTo(cx+s*1.05,cy-s*1.05,cx+s*1.3,cy+s*.05,cx,cy+s*.95);x.closePath()}
function poly(x,pts,X,Y,W,H){pts.forEach(([a,b],i)=>i?x.lineTo(X+a*W,Y+b*H):x.moveTo(X+a*W,Y+b*H));x.closePath()}
/* ---- painting ---- */
// die-cut: white (or edge-coloured) border of width b around the path, then the fill
function cut(x,path,fill,b,edge=E){x.save();x.lineJoin="round";x.lineCap="round";x.beginPath();path();if(b){x.strokeStyle=edge;x.lineWidth=b*2;x.stroke();x.fillStyle=edge;x.fill()}if(fill){x.fillStyle=fill;x.fill()}x.restore()}
function line(x,path,col,lw){x.save();x.lineJoin="round";x.lineCap="round";x.beginPath();path();x.strokeStyle=col;x.lineWidth=lw;x.stroke();x.restore()}
function clip(x,path){x.beginPath();path();x.clip()}
function hole(x,path){x.save();x.globalCompositeOperation="destination-out";x.beginPath();path();x.fill();x.restore()}
function T(x,txt,font,px,cx,cy,maxW,o={}){const ls=String(txt==null?"":txt).split("\n"),lh=o.lh||1.02;let p=fit(x,ls.join("\n"),font,px,maxW,o.min||.3);if(o.maxH)while(ls.length*p*lh>o.maxH&&p>2){p*=.94}x.font=font(p);x.textAlign=o.align||"center";x.textBaseline="middle";
  ls.forEach((t,i)=>{const y=cy+(i-(ls.length-1)/2)*p*lh;if(o.stroke){x.lineJoin="round";x.strokeStyle=o.stroke;x.lineWidth=o.sw||p*.22;x.strokeText(t,cx,y)}if(o.shadow){const f=x.fillStyle;x.fillStyle=o.shadow;x.fillText(t,cx+(o.sx||p*.05),y+(o.sy||p*.05));x.fillStyle=f}x.fillText(t,cx,y)});return p}
function S(x,txt,font,px,cx,cy,sp,maxW){x.font=font(px);let p=px;const w=()=>[...String(txt).toUpperCase()].reduce((a,c)=>a+x.measureText(c).width+sp*p/px,0);while(maxW&&w()>maxW&&p>2){p*=.94;x.font=font(p)}x.textBaseline="middle";spaced(x,txt,cx,cy,sp*p/px)}
// text along an arc; bottom=true reads left-to-right along the lower half
function arcT(x,s,cx,cy,R,ac,sp,bottom){s=String(s==null?"":s);const cs=[...s],ws=cs.map(c=>x.measureText(c).width),tot=ws.reduce((a,w)=>a+w+sp,-sp)/R;x.textAlign="center";x.textBaseline="middle";let a=bottom?ac+tot/2:ac-tot/2;
  cs.forEach((c,i)=>{const aw=ws[i]/R,m=bottom?a-aw/2:a+aw/2;x.save();x.translate(cx+Math.cos(m)*R,cy+Math.sin(m)*R);x.rotate(bottom?m-PI/2:m+PI/2);x.fillText(c,0,0);x.restore();a+=(bottom?-1:1)*(ws[i]+sp)/R})}
function arcFit(x,s,font,px,R,maxA,sp){let p=px;x.font=font(p);const tot=()=>[...String(s)].reduce((a,c)=>a+x.measureText(c).width+sp*p/px,0)/R;while(tot()>maxA&&p>2){p*=.94;x.font=font(p)}return sp*p/px}
function ring(x,s,cx,cy,R){s=String(s||" ");const cs=[...s],ws=cs.map(c=>x.measureText(c).width),sum=ws.reduce((a,b)=>a+b,0);if(sum>2*PI*R*.96){x.font=x.font.replace(/([\d.]+)px/,(m,n)=>(n*2*PI*R*.94/sum)+"px");return ring(x,s,cx,cy,R)}
  const sp=(2*PI*R-sum)/cs.length;x.textAlign="center";x.textBaseline="middle";let a=-PI/2;cs.forEach((c,i)=>{const m=a+ws[i]/R/2;x.save();x.translate(cx+Math.cos(m)*R,cy+Math.sin(m)*R);x.rotate(m+PI/2);x.fillText(c,0,0);x.restore();a+=(ws[i]+sp)/R})}
// draw one of the app's ornaments (drawShape) in a colour, on its own layer so its cut-outs don't punch through the sticker
function ico(x,shape,cx,cy,s,col){if(typeof drawShape!=="function")return;const n=Math.max(4,Math.ceil(s*2.6)),c=document.createElement("canvas");c.width=c.height=n;const g=c.getContext("2d");g.translate(n/2,n/2);g.fillStyle=g.strokeStyle=col;drawShape(g,shape,s);x.drawImage(c,cx-n/2,cy-n/2)}
function mountains(x,X,Y,W,H,col,snow,line,shade){const pk=[[0,1],[.16,.5],[.27,.64],[.5,0],[.7,.48],[.8,.36],[1,1]];x.beginPath();poly(x,pk,X,Y,W,H);x.fillStyle=col;x.fill();if(shade){x.save();x.beginPath();poly(x,[[.5,0],[.7,.48],[.62,.56],[.58,.34],[.62,1],[.5,1],[.54,.3]],X,Y,W,H);x.fillStyle=shade;x.fill();x.restore()}if(line){x.strokeStyle=line;x.lineWidth=W*.022;x.lineJoin="round";x.stroke()}
  if(snow){x.beginPath();poly(x,[[.5,0],[.6,.24],[.55,.2],[.5,.27],[.45,.19],[.41,.23]],X,Y,W,H);x.fillStyle=snow;x.fill();x.beginPath();poly(x,[[.8,.36],[.86,.5],[.82,.47],[.78,.51],[.75,.43]],X,Y,W,H);x.fill()}}
function pine(x,cx,by,hh,col,edge,lw){const w=hh*.62;x.beginPath();x.moveTo(cx,by-hh);x.lineTo(cx+w*.3,by-hh*.62);x.lineTo(cx+w*.18,by-hh*.62);x.lineTo(cx+w*.42,by-hh*.3);x.lineTo(cx+w*.26,by-hh*.3);x.lineTo(cx+w*.5,by-hh*.08);x.lineTo(cx+w*.07,by-hh*.08);x.lineTo(cx+w*.07,by);x.lineTo(cx-w*.07,by);x.lineTo(cx-w*.07,by-hh*.08);x.lineTo(cx-w*.5,by-hh*.08);x.lineTo(cx-w*.26,by-hh*.3);x.lineTo(cx-w*.42,by-hh*.3);x.lineTo(cx-w*.18,by-hh*.62);x.lineTo(cx-w*.3,by-hh*.62);x.closePath();
  if(edge){x.save();x.lineJoin="round";x.strokeStyle=edge;x.lineWidth=lw;x.stroke();x.restore()}x.fillStyle=col;x.fill()}
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function halftone(x,X,Y,W,H,step,col,from,to){x.fillStyle=col;for(let yy=Y;yy<Y+H+step;yy+=step)for(let xx=X+((Math.round((yy-Y)/step)%2)?step/2:0);xx<X+W+step;xx+=step){const t=Math.min(1,Math.max(0,(yy-Y)/H)),r=step*.5*(from+(to-from)*t);if(r>.2){x.beginPath();x.arc(xx,yy,r,0,7);x.fill()}}}
function skis(x,cx,cy,s,col){x.save();x.translate(cx,cy);x.fillStyle=col;[-.62,.62].forEach(a=>{x.save();x.rotate(a);x.beginPath();RR(x,-s*.09,-s,s*.18,s*2,s*.09);x.fill();x.restore()});x.restore()}
function pole(x,cx,cy,s,col){x.save();x.strokeStyle=x.fillStyle=col;x.lineWidth=s*.07;x.lineCap="round";x.beginPath();x.moveTo(cx,cy-s*.55);x.lineTo(cx,cy+s*.55);x.stroke();x.beginPath();x.arc(cx,cy+s*.4,s*.13,0,7);x.lineWidth=s*.05;x.stroke();x.beginPath();RR(x,cx-s*.06,cy-s*.62,s*.12,s*.22,s*.05);x.fill();x.restore()}
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
function sparkle(x,cx,cy,s,col,lw){x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineCap="round";x.beginPath();for(let i=0;i<4;i++){const a=i*PI/4;x.moveTo(cx-Math.cos(a)*s*(i%2?.6:1),cy-Math.sin(a)*s*(i%2?.6:1));x.lineTo(cx+Math.cos(a)*s*(i%2?.6:1),cy+Math.sin(a)*s*(i%2?.6:1))}x.stroke();x.restore()}
function arrow(x,cx,cy,s,ang,col,lw){x.save();x.translate(cx,cy);x.rotate(ang);x.strokeStyle=col;x.lineWidth=lw;x.lineCap="butt";x.lineJoin="miter";x.beginPath();x.moveTo(-s,0);x.lineTo(s-lw*.5,0);x.stroke();x.beginPath();x.moveTo(s*.2,-s*.8);x.lineTo(s,0);x.lineTo(s*.2,s*.8);x.stroke();x.restore()}
function heartIn(x,txt,font,px,cx,cy,maxW,heartCol){const parts=String(txt).split("\u2665");let p=px;const w=()=>{x.font=font(p);return parts.reduce((a,t)=>a+x.measureText(t).width,0)+(parts.length-1)*p*.95};while(w()>maxW&&p>2)p*=.94;let X=cx-w()/2;x.textAlign="left";x.textBaseline="middle";const col=x.fillStyle;
  parts.forEach((t,i)=>{x.fillStyle=col;x.fillText(t,X,cy);X+=x.measureText(t).width;if(i<parts.length-1){x.fillStyle=heartCol;x.beginPath();heart(x,X+p*.47,cy-p*.02,p*.42);x.fill();X+=p*.95}});x.fillStyle=col;return p}
function torn(x,X,Y,W,H,seed,j){const r=rnd(seed),P=[],n=Math.round((W+H)/(j*2.2));const per=2*(W+H);for(let i=0;i<n;i++){let d=i/n*per,px,py;if(d<W){px=X+d;py=Y}else if(d<W+H){px=X+W;py=Y+d-W}else if(d<2*W+H){px=X+W-(d-W-H);py=Y+H}else{px=X;py=Y+H-(d-2*W-H)}P.push([px+(r()-.5)*j,py+(r()-.5)*j])}x.moveTo(P[0][0],P[0][1]);P.forEach(q=>x.lineTo(q[0],q[1]));x.closePath()}
function union(x,parts,fill,ink,lw){x.save();x.lineJoin="round";x.lineCap="round";x.strokeStyle=ink;x.lineWidth=lw*2;parts.forEach(f=>{x.beginPath();f();x.stroke()});x.fillStyle=fill;parts.forEach(f=>{x.beginPath();f();x.fill()});x.restore()}
function rot(x,cx,cy,a,f){return()=>{x.save();x.translate(cx,cy);x.rotate(a);f();x.restore()}}
function eye(x,cx,cy,r,ink,lw,lx,ly){x.save();x.beginPath();x.ellipse(cx,cy,r*.82,r,0,0,7);x.fillStyle="#FFFFFF";x.fill();x.strokeStyle=ink;x.lineWidth=lw;x.stroke();x.fillStyle=ink;x.beginPath();x.ellipse(cx+r*lx,cy+r*ly,r*.36,r*.44,0,0,7);x.fill();x.restore()}
function italic(x,f){x.save();x.transform(1,0,-.2,1,0,0);f();x.restore()}
let NOISE=null;function noiseTile(){if(NOISE)return NOISE;const c=document.createElement("canvas");c.width=c.height=160;const g=c.getContext("2d"),d=g.createImageData(160,160),r=rnd(77);for(let i=0;i<d.data.length;i+=4){const v=r(),w=v>.5;d.data[i]=d.data[i+1]=d.data[i+2]=w?255:0;d.data[i+3]=Math.round(Math.abs(v-.5)*2*70)}g.putImageData(d,0,0);NOISE=c;return c}
// paper craft finish: crumple shading + grain, only on painted pixels
function paperFx(x,W,H,seed){x.save();x.globalCompositeOperation="source-atop";const r=rnd(seed||13);for(let i=0;i<9;i++){x.beginPath();x.moveTo(r()*W,r()*H);x.lineTo(r()*W*1.4-W*.2,r()*H*1.4-H*.2);x.lineTo(r()*W*1.4-W*.2,r()*H*1.4-H*.2);x.closePath();x.fillStyle=i%2?"rgba(255,255,255,.07)":"rgba(0,0,0,.055)";x.fill()}
  const sc=Math.max(.5,W/420);x.globalAlpha=.55;x.translate(0,0);x.scale(sc,sc);x.fillStyle=x.createPattern(noiseTile(),"repeat");x.fillRect(0,0,W/sc,H/sc);x.restore()}
const MONO=p=>`700 ${p}px "Courier New", ui-monospace, monospace`;
const ff=(w,f)=>p=>F(w,p,f);
const BLK=ff(400,"Archivo Black"),SANS=ff(700,"DM Sans"),SER=ff(400,"DM Serif Display"),YS=ff(400,"Young Serif"),BEB=ff(400,"Bebas Neue"),FRA=ff(900,"Fraunces"),CAV=ff(700,"Caveat");

/* ---- scrapbook kit (Winter & Urban, 2.0) ---- */
const KRAFT="#C9A57A",CREAM="#F6EFE2",GOCHI=ff(400,"Gochi Hand"),SANSW=ff(800,"Sansita Swashed");
const NYC=ff(400,"Nothing You Could Do");const clamp2=(a,b,c)=>Math.max(b,Math.min(c,a));
function perf(x,X,Y,W,H,r){const side=(x0,y0,x1,y1)=>{const len=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(len/(r*3.1))),dx=(x1-x0)/len,dy=(y1-y0)/len,step=len/n,a0=Math.atan2(dy,dx);
  for(let i=0;i<n;i++){const cx=x0+dx*(i+.5)*step,cy=y0+dy*(i+.5)*step;x.lineTo(cx-dx*r,cy-dy*r);x.arc(cx,cy,r,a0+PI,a0,true)}x.lineTo(x1,y1)};x.moveTo(X,Y);side(X,Y,X+W,Y);side(X+W,Y,X+W,Y+H);side(X+W,Y+H,X,Y+H);side(X,Y+H,X,Y);x.closePath()}
function para(x,txt,font,px,X,Y,maxW,maxH,lh){let p=px,ls=[];for(let k=0;k<40;k++){x.font=font(p);ls=[];String(txt==null?"":txt).split("\n").forEach(par=>{const ws=par.split(/ +/).filter(Boolean);if(!ws.length){ls.push("");return}let cur="";ws.forEach(w=>{const t=cur?cur+" "+w:w;if(cur&&x.measureText(t).width>maxW){ls.push(cur);cur=w}else cur=t});ls.push(cur)});if(ls.length*p*lh<=maxH)break;p*=.93}
  x.textAlign="left";x.textBaseline="alphabetic";ls.forEach((l,i)=>x.fillText(l,X,Y+p*.8+i*p*lh));return p}
function crease(x,W,H,seed){x.save();x.globalCompositeOperation="source-atop";const r=rnd(seed);for(let i=0;i<4;i++){x.beginPath();x.moveTo(r()*W,r()*H);x.lineTo(r()*W*1.4-W*.2,r()*H*1.4-H*.2);x.lineTo(r()*W*1.4-W*.2,r()*H*1.4-H*.2);x.closePath();x.fillStyle=i%2?"rgba(255,255,255,.05)":"rgba(0,0,0,.028)";x.fill()}
  const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,"rgba(120,90,50,0)");g.addColorStop(1,"rgba(120,90,50,.12)");x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
function fold(x,W,H,u,seed){const r=rnd(seed);x.save();x.globalCompositeOperation="source-atop";for(let i=0;i<2;i++){const y=H*(.3+r()*.4),g=x.createLinearGradient(0,y-3*u,0,y+3*u);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.5,"rgba(0,0,0,.06)");g.addColorStop(.52,"rgba(255,255,255,.18)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,y-3*u,W,6*u)}x.restore()}
function washi(x,cx,cy,w,h,a,col,stripe){x.save();x.translate(cx,cy);x.rotate(a);const z=h/6;x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(w/2,-h/2);for(let i=1;i<=6;i++)x.lineTo(w/2+(i%2?z*.7:0),-h/2+i*h/6);x.lineTo(-w/2,h/2);for(let i=5;i>=0;i--)x.lineTo(-w/2-(i%2?z*.7:0),-h/2+i*h/6);x.closePath();
  x.globalAlpha=.88;x.fillStyle=col;x.fill();if(stripe){x.clip();x.fillStyle=stripe;for(let s=-w;s<w;s+=h*.55)x.fillRect(s,-h/2,h*.2,h)}x.globalAlpha=.18;x.fillStyle="#fff";x.fillRect(-w/2,-h/2,w,h*.18);x.restore()}
function stitch(x,path,col,lw,d){x.save();x.setLineDash([d,d*.75]);x.lineCap="round";x.beginPath();path();x.strokeStyle=col;x.lineWidth=lw;x.stroke();x.restore()}
function twill(x,path,W,H,u){x.save();x.beginPath();path();x.clip();x.strokeStyle="rgba(0,0,0,.09)";x.lineWidth=.45*u;for(let s=-H;s<W+H;s+=1.3*u){x.beginPath();x.moveTo(s,0);x.lineTo(s+H,H);x.stroke()}x.restore()}
function shine(x,cx,cy,R,a0,a1){x.save();x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=R*.09;x.lineCap="round";x.beginPath();x.arc(cx,cy,R*.78,a0,a1);x.stroke();x.restore()}
function flake(x,cx,cy,s,col,lw){x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineCap="round";for(let i=0;i<3;i++){const a=i*PI/3;x.beginPath();x.moveTo(cx-Math.cos(a)*s,cy-Math.sin(a)*s);x.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s);x.stroke();
  [1,-1].forEach(k=>{const px=cx+Math.cos(a)*s*.6*k,py=cy+Math.sin(a)*s*.6*k;[.6,-.6].forEach(b=>{x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a+b+(k<0?PI:0))*s*.28,py+Math.sin(a+b+(k<0?PI:0))*s*.28);x.stroke()})})}x.restore()}
function bars(x,X,Y,W,H,seed,col){const r=rnd(seed);let px=X;x.fillStyle=col;while(px<X+W){const w=(1+Math.floor(r()*3.2))*W/95;if(r()>.42)x.fillRect(px,Y,Math.min(w,X+W-px),H);px+=w+W/95*(1+Math.floor(r()*2))}}
const seedOf=s=>[...String(s)].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%2147483646+1;
/* photo-real camera body (Quinten's own mockup), with a transparent screen */
const CAM=new Image();CAM.decoding="async";CAM.src="/img/digicam.webp?v=1";
const STICON=new Image();STICON.decoding="async";STICON.src="/icons/icon-192.png";
const NEW={
/* ======================= NEW YEAR & PARTY (used by the New Year and Christmas templates) ======================= */
cutword:{name:"Cut-out word",cat:"travel",r:.3,w:.5,paper:"#FBFAF5",ink:"#151413",f:{text:"cheers to"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100,v=H/100,r=rnd(seedOf(L.f.text||"w")),e=()=>(r()-.5)*1.6*u;
    // scissor-cut paper: straight-ish cuts, a slightly skewed corner, a tiny fibre edge
    const pts=[[1.2*u+e(),1.5*v+e()],[W-1.2*u+e(),1.2*v+e()],[W-1.5*u+e(),H-1.5*v+e()],[1.5*u+e(),H-1.2*v+e()]];
    x.save();x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath();
    const g=x.createLinearGradient(0,0,W*.3,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.6));g.addColorStop(1,mix(L.paper,"#D9D4C8",.35));x.fillStyle=g;x.fill();x.clip();
    for(let k=0;k<W*H/(14*u*u)*6;k++){x.fillStyle=r()>.5?"rgba(0,0,0,.035)":"rgba(255,255,255,.5)";x.fillRect(r()*W,r()*H,.35*u,.35*u)}
    x.strokeStyle="rgba(0,0,0,.08)";x.lineWidth=.5*u;x.stroke();x.restore();
    // printed type: slightly warm black, sat a hair low like a magazine cut-out
    x.fillStyle=L.ink;T(x,String(L.f.text||""),p=>`400 ${p}px "Anton", sans-serif`,H*.78,W/2,H*.56,W*.9);
    x.save();x.globalCompositeOperation="source-atop";for(let k=0;k<900;k++){x.fillStyle="rgba(255,255,255,.08)";x.fillRect(r()*W,r()*H,.3*u,.3*u)}x.restore()}},
digicam:{name:"Digital camera",cat:"travel",r:909/1400,w:.6,paper:"#C3C7CC",ink:"#FFFFFF",f:{date:"31 12 2026  23:59"},big:[],rot:0,img:CAM,
  draw(x,W,H,L){if(CAM.complete&&CAM.naturalWidth)x.drawImage(CAM,0,0,W,H);const u=W/100,sx=.0852*W,sy=.1653*H,sw=(.669-.0852)*W,sh=(.8542-.1653)*H;
    // on-screen display over your photo: glare, battery, mode, focus brackets, date stamp
    x.save();x.beginPath();RR(x,sx,sy,sw,sh,1*u);x.clip();
    const gl=x.createLinearGradient(sx,sy,sx+sw*.75,sy+sh);gl.addColorStop(0,"rgba(255,255,255,.18)");gl.addColorStop(.4,"rgba(255,255,255,.03)");gl.addColorStop(.41,"rgba(255,255,255,0)");x.fillStyle=gl;x.fillRect(sx,sy,sw,sh);
    x.fillStyle=x.strokeStyle="#FFFFFF";x.lineWidth=.35*u;x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=.7*u;
    x.strokeRect(sx+sw-8.5*u,sy+2.8*u,5.6*u,2.8*u);x.fillRect(sx+sw-2.9*u,sy+3.6*u,.6*u,1.2*u);x.fillRect(sx+sw-7.9*u,sy+3.3*u,4.2*u,1.8*u);
    x.font=`600 ${2.3*u}px "DM Mono", monospace`;x.textBaseline="top";x.textAlign="left";x.fillText("AUTO  4:3",sx+2.4*u,sy+2.8*u);
    x.fillStyle="#FFB347";x.textAlign="right";x.textBaseline="bottom";x.font=`500 ${2.5*u}px "DM Mono", monospace`;x.fillText(String(L.f.date||""),sx+sw-2.4*u,sy+sh-2.4*u);
    const fx0=sx+sw*.37,fx1=sx+sw*.63,fy0=sy+sh*.35,fy1=sy+sh*.65,k=2.6*u;x.strokeStyle="rgba(255,255,255,.85)";
    x.beginPath();x.moveTo(fx0,fy0+k);x.lineTo(fx0,fy0);x.lineTo(fx0+k,fy0);x.moveTo(fx1-k,fy0);x.lineTo(fx1,fy0);x.lineTo(fx1,fy0+k);x.moveTo(fx0,fy1-k);x.lineTo(fx0,fy1);x.lineTo(fx0+k,fy1);x.moveTo(fx1-k,fy1);x.lineTo(fx1,fy1);x.lineTo(fx1,fy1-k);x.stroke();x.restore()}},
partystars:{name:"Party stars",overlay:true,cat:"travel",r:1920/1080,w:1,paper:"#B48CF0",ink:"#F2A6D6",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const r=rnd(2027),u=W/100,cols=["#B793F5","#F29AC9","#8FE3B5","#F6D36B","#9FD3F7","#E86AA8"];
    for(let i=0;i<17;i++){const cx=r()*W,cy=r()*H,R=(1.8+r()*2.4)*u,c=cols[i%cols.length];x.save();x.translate(cx,cy);x.rotate(r()*PI);
      x.beginPath();burst(x,0,0,R,R*.46,5);const g=x.createLinearGradient(-R,-R,R,R);g.addColorStop(0,mix(c,"#FFFFFF",.45));g.addColorStop(.5,c);g.addColorStop(1,mix(c,"#000000",.18));x.fillStyle=g;
      x.shadowColor="rgba(0,0,0,.22)";x.shadowBlur=.6*u;x.shadowOffsetY=.35*u;x.fill();x.shadowColor="transparent";   // foil, with a contact shadow
      x.globalCompositeOperation="source-atop";x.fillStyle="rgba(255,255,255,.35)";x.beginPath();burst(x,-R*.12,-R*.12,R*.5,R*.2,5);x.fill();x.restore()}}},
star5:{name:"Star",cat:"travel",r:1,w:.06,paper:"#D9B45A",ink:"#D9B45A",f:{},big:[],noInk:true,rot:0,noShadow:true,
  draw(x,W,H,L){x.beginPath();burst(x,W/2,H/2,W*.48,W*.2,5);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.45));g.addColorStop(.55,L.paper);g.addColorStop(1,mix(L.paper,"#000000",.25));x.fillStyle=g;x.fill()}},
glitterdust:{name:"Glitter dust",overlay:true,cat:"travel",r:1920/1080,w:1,paper:"#FFFFFF",ink:"#FFFFFF",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const r=rnd(1231),u=W/100,tint=["255,255,255","220,228,255","255,228,236","255,244,214"];
    for(let i=0;i<5200;i++){const t=tint[Math.floor(r()*4)],a=.08+r()*.5,s=(.08+r()*.26)*u;x.fillStyle=`rgba(${t},${a})`;x.fillRect(r()*W,r()*H,s,s)}
    for(let i=0;i<40;i++){const cx=r()*W,cy=r()*H,R=(.6+r()*1.4)*u,g=x.createRadialGradient(cx,cy,0,cx,cy,R*2.2);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*2.2,0,7);x.fill()}   // bokeh
    for(let i=0;i<34;i++){const cx=r()*W,cy=r()*H,s=(.8+r()*1.8)*u;x.save();x.translate(cx,cy);x.rotate(r()*.5);const g=x.createLinearGradient(-s,0,s,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(-s,-.08*u,2*s,.16*u);x.rotate(PI/2);x.fillRect(-s*.7,-.08*u,1.4*s,.16*u);x.restore()}}},   // glints
glittertorn:{name:"Glitter edge",cat:"travel",r:.24,w:1.04,paper:"#C3C6CB",ink:"#FFFFFF",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const r=rnd(77),u=W/100;const top=[];let yy=30;for(let i=0;i<=140;i++){yy=Math.max(14,Math.min(46,yy+(r()-.5)*5+Math.sin(i*.09)*.6));top.push([i*W/140,yy*H/100])}
    // torn paper backing (white fibres) peeking out above the glitter card
    x.save();x.beginPath();x.moveTo(0,H);top.forEach(([a,b],k)=>x.lineTo(a,b-(.8+r()*.9)*u));x.lineTo(W,H);x.closePath();x.fillStyle="#F4F2EE";x.fill();x.restore();
    x.save();x.beginPath();x.moveTo(0,H);top.forEach(([a,b])=>x.lineTo(a,b));x.lineTo(W,H);x.closePath();x.clip();
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.25));g.addColorStop(1,mix(L.paper,"#000000",.2));x.fillStyle=g;x.fillRect(0,0,W,H);
    for(let i=0;i<14000;i++){const a=r(),s=(.12+r()*.32)*u;x.fillStyle=a>.62?`rgba(255,255,255,${.45+r()*.55})`:a>.3?`rgba(150,156,166,${.3+r()*.4})`:`rgba(40,42,48,${.2+r()*.35})`;x.fillRect(r()*W,r()*H,s,s)}
    for(let i=0;i<60;i++){const cx=r()*W,cy=H*.35+r()*H*.65,s=(.5+r()*1.1)*u;x.fillStyle="rgba(255,255,255,.9)";x.fillRect(cx-s,cy-.07*u,2*s,.14*u);x.fillRect(cx-.07*u,cy-s,.14*u,2*s)}x.restore()}},
pearlpin:{name:"Pin",cat:"travel",r:1,w:.07,paper:"#F1EDE6",ink:"#F1EDE6",f:{},big:[],noInk:true,rot:0,noShadow:true,
  draw(x,W,H,L){const R=W*.38,cx=W*.47,cy=H*.45;
    const g=x.createRadialGradient(cx-R*.35,cy-R*.4,R*.05,cx,cy,R);g.addColorStop(0,"#FFFFFF");g.addColorStop(.3,mix(L.paper,"#FFFFFF",.4));g.addColorStop(.85,L.paper);g.addColorStop(1,mix(L.paper,"#000000",.4));x.fillStyle=g;
    x.save();x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=W*.07;x.shadowOffsetX=W*.07;x.shadowOffsetY=H*.1;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.restore();   // with its cast shadow
    x.fillStyle="rgba(255,255,255,.9)";x.beginPath();x.ellipse(cx-R*.35,cy-R*.42,R*.2,R*.12,-.6,0,7);x.fill()}},
glitstar:{name:"Glitter star",cat:"travel",r:1,w:.2,paper:"#E2DED8",ink:"#FFFFFF",f:{},big:[],noInk:true,rot:0,noShadow:true,
  draw(x,W,H,L){const r=rnd(5150),u=W/100,pts=[];for(let i=0;i<16;i++){const a=-PI/2+i*PI/8,q=(i%2?15+r()*5:43+r()*6)*u;pts.push([W/2+Math.cos(a)*q,H/2+Math.sin(a)*q])}
    const path=()=>{x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
    x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=2*u;x.shadowOffsetX=.8*u;x.shadowOffsetY=1.2*u;path();x.fillStyle=L.paper;x.fill();x.restore();   // lifted off the page
    x.save();path();const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.4));g.addColorStop(1,mix(L.paper,"#000000",.2));x.fillStyle=g;x.fill();x.clip();
    for(let i=0;i<2600;i++){const a=r(),s=(.35+r()*.8)*u;x.fillStyle=a>.55?`rgba(255,255,255,${.5+r()*.5})`:a>.25?`rgba(170,174,182,${.4})`:`rgba(70,72,80,${.25+r()*.35})`;x.fillRect(r()*W,r()*H,s,s)}
    for(let i=0;i<8;i++){const cx=r()*W,cy=r()*H,s=(1.5+r()*2)*u;x.fillStyle="rgba(255,255,255,.95)";x.fillRect(cx-s,cy-.15*u,2*s,.3*u);x.fillRect(cx-.15*u,cy-s,.3*u,2*s)}x.restore()}},
darknote:{name:"Dark note",cat:"travel",r:.34,w:.62,paper:"#353432",ink:"#F3EFE8",f:{text:"May your Christmas be wrapped in warmth and love, and your New Year be filled with hope and joy"},big:["text"],rot:0,
  draw(x,W,H,L){const u=W/100,r=rnd(808);x.save();x.beginPath();x.moveTo(0,1*u);for(let i=0;i<=30;i++)x.lineTo(i*W/30,(r()*1.2)*u);x.lineTo(W,H);for(let i=30;i>=0;i--)x.lineTo(i*W/30,H-(r()*1.2)*u);x.closePath();
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.08));g.addColorStop(1,mix(L.paper,"#000000",.15));x.fillStyle=g;x.fill();x.clip();
    for(let k=0;k<3000;k++){x.fillStyle=r()>.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.08)";x.fillRect(r()*W,r()*H,.3*u,.3*u)}x.restore();
    x.fillStyle=L.ink;let p=H*.2;const font=q=>`400 ${q}px "Nothing You Could Do", cursive`,words=String(L.f.text||"").split(/\s+/);
    let lines;for(;;){x.font=font(p);lines=[];let cur="";for(const w of words){const t=cur?cur+" "+w:w;if(x.measureText(t).width>W*.84&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);if(lines.length*p*1.28<=H*.8||p<6)break;p*=.92}
    x.textAlign="center";x.textBaseline="middle";lines.forEach((t,i)=>x.fillText(t,W/2,H/2+(i-(lines.length-1)/2)*p*1.28))}},
/* ======================= NOSTALGIA (also used by the templates) ======================= */
paperclip:{name:"Paper clip",cat:"travel",r:3,w:.075,paper:null,ink:"#A3A9AF",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,pth=()=>{x.beginPath();x.moveTo(30*u,.3*H);x.lineTo(30*u,H-34*u);x.arc(50*u,H-34*u,20*u,PI,0,true);x.lineTo(70*u,30*u);x.arc(42*u,30*u,28*u,0,PI,true);x.lineTo(14*u,H-40*u);x.arc(50*u,H-40*u,36*u,PI,0,true);x.lineTo(86*u,.22*H)};
    x.save();x.lineCap="round";x.lineJoin="round";pth();x.strokeStyle=mix(L.ink,"#000000",.35);x.lineWidth=7.5*u;x.stroke();x.strokeStyle=L.ink;x.lineWidth=5.5*u;x.stroke();x.translate(-1.2*u,-.8*u);pth();x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=1.6*u;x.stroke();x.restore()}},
cardnote:{name:"Paper note",cat:"travel",r:.62,w:.5,paper:"#F1EDE2",ink:"#2B2A28",f:{text:"a perfect day to slow down and enjoy every minute"},big:["text"],rot:-2,
  draw(x,W,H,L){const u=W/100;const pg=()=>torn(x,2*u,2*u,W-4*u,H-4*u,141,1.8*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();x.fillStyle=L.ink;x.save();x.translate(14*u,0);x.rotate(-.02);para(x,L.f.text,NYC,8.5*u,0,H*.3,W-26*u,H*.62,1.25);x.restore();crease(x,W,H,141)}},
daisy:{name:"Pressed flower",cat:"travel",r:1,w:.13,paper:"#FFF8E6",ink:"#E7B637",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2;x.save();for(let i=0;i<16;i++){x.save();x.translate(c,c);x.rotate(i/16*2*PI+(i%2)*.1);x.beginPath();x.ellipse(0,-27*u,7*u,22*u,0,0,7);x.fillStyle=i%2?L.paper:mix(L.paper,"#D9CBA8",.35);x.fill();x.strokeStyle="rgba(160,140,100,.35)";x.lineWidth=.5*u;x.stroke();x.restore()}
    const g=x.createRadialGradient(c-3*u,c-3*u,1*u,c,c,15*u);g.addColorStop(0,mix(L.ink,"#FFFFFF",.3));g.addColorStop(1,mix(L.ink,"#7A4A10",.35));x.beginPath();x.arc(c,c,14*u,0,7);x.fillStyle=g;x.fill();const r=rnd(5);x.fillStyle="rgba(120,70,10,.45)";for(let i=0;i<40;i++){const a=r()*2*PI,q=r()*12*u;x.fillRect(c+Math.cos(a)*q,c+Math.sin(a)*q,1*u,1*u)}x.restore()}},
ripband:{name:"Torn edge",cat:"travel",r:.42,w:1.06,paper:"#F7F6F2",ink:"#DAD6CC",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100,v=H/100,r=rnd(151);const pts=[];let y=72*v,dv=0;for(let i=0;i<=160;i++){const t=i/160;dv=dv*.8+(r()-.5)*4.2*v;y=clamp2(y+dv,56*v,92*v);pts.push([t*W,y+(r()-.5)*1.4*v])}
    const path=(dy)=>{x.beginPath();x.moveTo(0,0);x.lineTo(W,0);for(let i=pts.length-1;i>=0;i--){const[a,b]=pts[i];x.lineTo(a,b+dy)}x.closePath()};
    path(2*v);x.fillStyle=L.ink;x.fill();path(0);x.fillStyle=L.paper;x.fill()}},
labelbox:{name:"Label box",cat:"urban",r:.15,w:.62,paper:"#C8372D",ink:"#FFFFFF",f:{text:"Wintersport 2026"},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.fillStyle=L.ink;T(x,String(L.f.text||"").toUpperCase(),p=>`${p}px "Bebas Neue", sans-serif`,H*.64,W/2,H*.54,W*.88)}},
pill:{name:"Name pill",cat:"travel",r:.32,w:.24,paper:"#3D3127",ink:"#EFE6D4",f:{text:"your name"},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100;x.beginPath();x.ellipse(W/2,H/2,W/2-1*u,H/2-1*u,0,0,7);x.fillStyle=L.paper;x.fill();x.fillStyle=L.ink;x.font=`italic ${H*.36}px "Instrument Serif", serif`;T(x,L.f.text,p=>`italic ${p}px "Instrument Serif", serif`,H*.36,W/2,H/2,W*.78)}},
gridcard:{name:"Grid card",cat:"travel",r:1.12,w:.66,paper:"#EDEBE6",ink:"#3A3A3A",f:{left:"NOV",right:"WINTER",side:"2026",side2:"notes & edits",bottom:"ASK FOR INSPIRATION"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.strokeStyle="rgba(0,0,0,.08)";x.lineWidth=.25*u;x.beginPath();for(let a=5*u;a<W;a+=5*u){x.moveTo(a,0);x.lineTo(a,H)}for(let b=5*u;b<H;b+=5*u){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();
    x.fillStyle=x.strokeStyle=L.ink;x.lineWidth=.3*u;const sm=p=>`${p}px "Playfair Display", serif`;x.font=sm(2.6*u);x.textBaseline="middle";x.textAlign="left";x.fillText(String(L.f.left).toUpperCase(),7*u,8*v);x.textAlign="right";x.fillText(String(L.f.right).toUpperCase(),W-7*u,8*v);
    x.beginPath();x.moveTo(17*u,8*v);x.lineTo(46*u,8*v);x.moveTo(54*u,8*v);x.lineTo(W-22*u,8*v);x.stroke();x.beginPath();burst(x,50*u,8*v,1.6*u,.5*u,4);x.fill();
    x.beginPath();x.moveTo(9*u,14*v);x.lineTo(9*u,92*v);x.lineTo(40*u,92*v);x.stroke();x.textAlign="center";x.fillText(String(L.f.bottom).toUpperCase(),W/2+6*u,92*v);
    x.save();x.translate(9*u,40*v);x.rotate(-PI/2);x.font=`italic ${5*u}px "Playfair Display", serif`;x.fillStyle=L.paper;x.fillRect(-7*u,-3*u,14*u,6*u);x.fillStyle=L.ink;x.fillText(L.f.side,0,0);x.restore();
    x.save();x.translate(W-9*u,40*v);x.rotate(PI/2);x.font=`${3.4*u}px "Playfair Display", serif`;x.fillText(L.f.side2,0,0);x.restore();crease(x,W,H,161)}},
papertag:{name:"Paper label",cat:"travel",r:.2,w:.78,paper:"#F4F3EF",ink:"#222222",f:{text:"your name",sub:"STORY UPDATE"},big:[],rot:-1,
  draw(x,W,H,L){const u=W/100,v=H/100;const pg=()=>torn(x,1.5*u,2*v,W-3*u,H-4*v,171,1.4*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();x.fillStyle=L.ink;
    x.strokeStyle=L.ink;x.lineWidth=.5*u;x.strokeRect(6*u,38*v,8*u,24*v);x.beginPath();x.moveTo(6*u,38*v);x.lineTo(10*u,52*v);x.lineTo(14*u,38*v);x.stroke();
    T(x,L.f.text,ff(400,"Nothing You Could Do"),9*u,52*u,46*v,64*u);x.font=`700 ${2.4*u}px "DM Sans", sans-serif`;x.textAlign="right";x.fillText(String(L.f.sub).toUpperCase(),W-12*u,80*v);crease(x,W,H,171)}},
infobar:{name:"Info bar",cat:"travel",r:.2,w:.84,paper:null,ink:"#FFFFFF",f:{l:"S",r:"T",t1:"small edits, slow days",t2:"winter notes from home"},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100,v=H/100;x.strokeStyle=x.fillStyle=L.ink;x.lineWidth=.35*u;x.beginPath();RR(x,1*u,4*v,W-2*u,H-8*v,3*u);x.stroke();x.beginPath();x.moveTo(25*u,50*v);x.lineTo(75*u,50*v);x.stroke();
    T(x,L.f.l,ff(400,"Instrument Serif"),11*u,10*u,50*v,12*u);T(x,L.f.r,ff(400,"Instrument Serif"),11*u,90*u,50*v,12*u);x.font=`${2.4*u}px "DM Sans", sans-serif`;S(x,L.f.t1,ff(400,"DM Sans"),2.4*u,50*u,32*v,.2*u,52*u);S(x,L.f.t2,ff(400,"DM Sans"),2.4*u,50*u,70*v,.2*u,52*u)}},
gridnote:{name:"Grid paper",cat:"travel",r:.88,w:.66,paper:"#F6F5EF",ink:"#8FB0C4",f:{},big:[],rot:-2,
  draw(x,W,H,L){const u=W/100;const pg=()=>torn(x,2.5*u,2.5*u,W-5*u,H-5*u,31,2.8*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();
    x.save();clip(x,pg);x.strokeStyle=L.ink;x.globalAlpha=.6;x.lineWidth=.22*u;x.beginPath();const st=4.4*u;for(let a=st*.7;a<W;a+=st){x.moveTo(a,0);x.lineTo(a,H)}for(let b=st*.7;b<H;b+=st){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();x.restore();crease(x,W,H,31);fold(x,W,H,u,31)}},
linednote:{name:"Notebook note",cat:"travel",r:.5,w:.72,paper:"#FBFAF4",ink:"#2E2A26",f:{text:"we could be here right now,\ntasting street food at the market"},big:["text"],rot:-4,
  draw(x,W,H,L){const u=W/100;const pg=()=>torn(x,2*u,2*u,W-4*u,H-4*u,41,1.6*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();
    x.save();clip(x,pg);x.strokeStyle="#A9C3D9";x.lineWidth=.35*u;x.beginPath();for(let b=16*u;b<H;b+=8.5*u){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();x.strokeStyle="#E39A9A";x.beginPath();x.moveTo(13*u,0);x.lineTo(13*u,H);x.stroke();x.restore();
    hole(x,()=>[.25,.5,.75].forEach(t=>{x.moveTo(8.5*u,H*t);x.arc(6.5*u,H*t,2*u,0,7)}));
    x.fillStyle=L.ink;x.save();x.translate(17*u,0);x.rotate(-.035);para(x,L.f.text,NYC,7.4*u,0,9.5*u,W-24*u,H-16*u,1.16);x.restore();crease(x,W,H,41)}},
pcard:{name:"Postcard",cat:"travel",r:.64,w:.8,paper:"#F8F6F0",ink:"#2F5D50",f:{title:"Postcard",from:"From the lake",msg:"crystal clear water,\na forest under the waves,\nuntouched"},big:["msg"],rot:-3,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,.8*u);x.fill();
    x.strokeStyle=L.ink;x.lineWidth=.9*u;x.strokeRect(3*u,3*u,W-6*u,H-6*u);x.fillStyle="#1F1F1F";S(x,"POSTCARD",ff(400,"Instrument Serif"),4.6*u,W/2,13*v,.5*u,W*.4);
    x.strokeStyle="#4A4A4A";x.lineWidth=.35*u;x.beginPath();x.moveTo(55*u,24*v);x.lineTo(55*u,90*v);x.stroke();
    x.save();x.setLineDash([1.4*u,1*u]);x.strokeRect(80*u,8*v,13*u,18*v);x.restore();
    x.lineWidth=.3*u;x.beginPath();x.arc(73*u,17*v,5.5*u,0,7);x.stroke();for(let i=0;i<3;i++){x.beginPath();for(let t=0;t<=20;t++){const a=66*u+t*.9*u,b=14*v+i*3*v+Math.sin(t*.9)*.8*u;t?x.lineTo(a,b):x.moveTo(a,b)}x.stroke()}
    x.fillStyle="#1F1F1F";T(x,String(L.f.title).toUpperCase(),ff(400,"Instrument Serif"),15*u,28*u,44*v,46*u);T(x,L.f.from,GOCHI,5.6*u,28*u,60*v,46*u);
    x.fillStyle=L.ink;x.strokeStyle=L.ink;const ls=String(L.f.msg).split("\n").slice(0,5);ls.forEach((t,i)=>{const y=42*v+i*13*v;T(x,t,NYC,5.2*u,77*u,y,38*u);x.lineWidth=.35*u;x.beginPath();x.moveTo(60*u,y+5.5*v);x.lineTo(94*u,y+5.5*v);x.stroke()});
    sparkle(x,62*u,30*v,2*u,L.ink,.5*u);sparkle(x,92*u,90*v,1.6*u,L.ink,.5*u);crease(x,W,H,51)}},
postback:{name:"Card back",cat:"travel",r:1.45,w:.5,paper:"#EEE7D8",ink:"#3B3530",f:{},big:[],rot:6,
  draw(x,W,H,L){const u=W/100,v=H/100,vt=(a,b,f)=>{x.save();x.translate(a,b);x.rotate(PI/2);f();x.restore()};x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.fillStyle=L.ink;x.strokeStyle=L.ink;
    vt(80*u,30*v,()=>{S(x,"POST",SER,13*u,0,0,1.5*u)});vt(80*u,72*v,()=>{S(x,"CARD.",SER,13*u,0,0,1.5*u)});
    vt(92*u,26*v,()=>{S(x,"COMMUNICATION.",ff(400,"DM Mono"),3*u,0,0,.6*u)});vt(92*u,76*v,()=>{S(x,"ADDRESS.",ff(400,"DM Mono"),3*u,0,0,.6*u)});
    x.lineWidth=.4*u;x.beginPath();x.moveTo(66*u,8*v);x.lineTo(66*u,92*v);x.stroke();x.beginPath();x.moveTo(56*u,44*v);x.lineTo(56*u,56*v);x.stroke();
    vt(52*u,50*v,()=>{x.fillStyle=L.ink;T(x,"The Old Series",ff(400,"Great Vibes"),9*u,0,0,40*u)});
    [["#5D79A6",70],["#B88A9C",84]].forEach(([c,y])=>{x.save();x.fillStyle="#FBF8F1";x.beginPath();perf(x,56*u,y*v-6*v,20*u,11*v,.9*u);x.fill();x.fillStyle=c;x.globalAlpha=.75;x.fillRect(58*u,y*v-4.6*v,16*u,8.2*v);x.restore()});
    crease(x,W,H,61)}},
handarrow:{name:"Hand arrow",cat:"travel",r:.8,w:.3,paper:null,ink:"#FFFFFF",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,v=H/100;x.save();x.strokeStyle=L.ink;x.lineWidth=2.6*u;x.lineCap="round";x.lineJoin="round";x.beginPath();x.moveTo(90*u,14*v);x.bezierCurveTo(60*u,0,20*u,20*v,16*u,86*v);x.stroke();
    x.beginPath();x.moveTo(4*u,70*v);x.lineTo(16*u,88*v);x.lineTo(30*u,74*v);x.stroke();x.restore()}},
wavemark:{name:"Cancel mark",cat:"travel",r:.42,w:.56,paper:null,ink:"#2F2F2F",f:{date:"15 DEC 26"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100,v=H/100,c=[21*u,50*v];x.save();x.globalAlpha=.78;x.strokeStyle=x.fillStyle=L.ink;x.lineWidth=.8*u;x.beginPath();x.arc(...c,19*u,0,7);x.stroke();x.lineWidth=.45*u;x.beginPath();x.arc(...c,15.5*u,0,7);x.stroke();
    T(x,String(L.f.date).toUpperCase(),SANS,5*u,c[0],c[1],24*u);x.lineWidth=.9*u;for(let i=0;i<5;i++){x.beginPath();for(let t=0;t<=60;t++){const a=42*u+t*.95*u,b=(14+i*18)*v+Math.sin(t*.32)*2.2*u;t?x.lineTo(a,b):x.moveTo(a,b)}x.stroke()}x.restore()}},
kraftfolder:{name:"Kraft folder",cat:"travel",r:1.32,w:.8,paper:"#C49A68",ink:"#8E6B44",f:{},big:[],rot:-3,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=mix(L.paper,"#000000",.12);x.beginPath();RR(x,4*u,0,44*u,10*v,2.5*u);x.fill();x.fillStyle=L.paper;x.beginPath();RR(x,0,5*v,W,H-5*v,3*u);x.fill();
    x.strokeStyle=L.ink;x.lineWidth=.4*u;x.globalAlpha=.5;x.beginPath();x.moveTo(0,16*v);x.lineTo(W,16*v);x.stroke();x.globalAlpha=1;crease(x,W,H,71)}},
mapbit:{name:"Old map",cat:"travel",r:1.2,w:.5,paper:"#E8DEC4",ink:"#7A6A55",f:{},big:[],rot:4,
  draw(x,W,H,L){const u=W/100,v=H/100;const pg=()=>torn(x,2*u,2*u,W-4*u,H-4*u,81,2.4*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();x.save();clip(x,pg);
    const r=rnd(81);x.fillStyle="#CFC09C";x.strokeStyle=L.ink;x.lineWidth=.4*u;for(let k=0;k<3;k++){const cx=r()*W,cy=r()*H,R=(22+r()*26)*u;x.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*PI,q=R*(1+.25*Math.sin(a*3+k)+.12*Math.sin(a*7+k*2));x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q*.8)}x.closePath();x.fill();x.stroke()}
    x.globalAlpha=.35;x.lineWidth=.25*u;x.beginPath();for(let a=10*u;a<W;a+=18*u){x.moveTo(a,0);x.lineTo(a+6*u,H)}for(let b=10*v;b<H;b+=16*v){x.moveTo(0,b);x.lineTo(W,b-4*u)}x.stroke();x.globalAlpha=1;
    x.setLineDash([1.2*u,1.4*u]);x.strokeStyle="#9C3B2E";x.lineWidth=.6*u;x.beginPath();x.moveTo(15*u,80*v);x.bezierCurveTo(40*u,40*v,60*u,90*v,85*u,20*v);x.stroke();x.setLineDash([]);
    x.fillStyle=L.ink;["Porto","Mare","Sierra","Vila"].forEach((t,i)=>{x.font=`italic ${4.2*u}px "Instrument Serif", serif`;x.fillText(t,(12+i*20)*u,(20+((i*37)%60))*v)});x.restore();crease(x,W,H,81)}},
boarding:{name:"Boarding pass",cat:"travel",r:.38,w:.8,paper:"#FBFAF7",ink:"#2B3F95",f:{from:"BRU",to:"LIS"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,2*u);x.fill();x.save();x.beginPath();RR(x,0,0,W,H,2*u);x.clip();x.fillStyle=L.ink;x.fillRect(78*u,0,22*u,H);x.restore();
    bars(x,5*u,10*v,30*u,22*v,91,"#1A1A1A");x.fillStyle="#1A1A1A";T(x,`${String(L.f.from).toUpperCase()}  →  ${String(L.f.to).toUpperCase()}`,BLK,10*u,40*u,56*v,66*u);
    x.font=`${2.8*u}px "DM Mono", monospace`;x.textAlign="left";x.textBaseline="middle";x.fillText("GATE 12    SEAT 4A    BOARDING 07:45",6*u,84*v);
    x.fillStyle=L.paper;S(x,"BOARDING",SANS,3.4*u,89*u,24*v,.5*u,18*u);ico(x,"plane",89*u,58*v,8*u,L.paper);
    x.save();x.setLineDash([1*u,1*u]);x.strokeStyle="rgba(0,0,0,.25)";x.lineWidth=.4*u;x.beginPath();x.moveTo(74*u,0);x.lineTo(74*u,H);x.stroke();x.restore();crease(x,W,H,91)}},
goldseal:{name:"Gold seal",cat:"travel",r:1,w:.28,paper:"#D6B25C",ink:"#3E2C12",f:{ring:"Studio Typo · Archive · Est. 2026 · ",mono:"ST"},big:[],rot:-10,
  draw(x,W,H,L){const u=W/100,c=W/2;const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,mix(L.paper,"#FFFFFF",.35));g.addColorStop(.5,L.paper);g.addColorStop(1,mix(L.paper,"#000000",.25));
    x.beginPath();wavy(x,c,c,46*u,1.2*u,36);x.fillStyle=g;x.fill();x.strokeStyle=L.ink;x.globalAlpha=.7;x.lineWidth=.6*u;x.beginPath();x.arc(c,c,40*u,0,7);x.stroke();x.beginPath();x.arc(c,c,29*u,0,7);x.stroke();
    x.fillStyle=L.ink;x.font=SANS(5.2*u);ring(x,String(L.f.ring).toUpperCase(),c,c,34.5*u);x.globalAlpha=1;x.fillStyle=L.ink;T(x,L.f.mono,ff(400,"Italiana"),26*u,c,c+1*u,40*u);shine(x,c,c,44*u,-2.4,-1.4)}},
star8:{name:"Pointy star",cat:"urban",r:1,w:.26,paper:null,ink:"#F09AA3",f:{},big:[],rot:8,
  draw(x,W,H,L){const u=W/100;x.beginPath();burst(x,W/2,H/2,48*u,15*u,8);x.fillStyle=L.ink;x.fill()}},
bookpage:{name:"Book page",cat:"winter",r:.34,w:.9,paper:"#EEE3CA",ink:"#5F5446",f:{},big:[],rot:-3,
  draw(x,W,H,L){const u=W/100;const pg=()=>torn(x,1.5*u,1.5*u,W-3*u,H-3*u,101,2.6*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();x.save();clip(x,pg);x.fillStyle=L.ink;x.globalAlpha=.85;
    const txt="and the snow kept falling over the little town while every window glowed amber and somebody somewhere was singing an old carol slightly out of tune; the kettle sang, the cards stood in a crooked row along the mantel, and for one evening nobody was in a hurry at all ";
    x.font=`${3.3*u}px "DM Serif Display", serif`;x.textAlign="left";x.textBaseline="alphabetic";let o=0;for(let y=7*u,i=0;y<H+4*u;y+=4.6*u,i++){x.fillText((txt+txt).slice(o,o+90),3*u,y);o=(o+57)%txt.length}x.restore();
    const gr=x.createRadialGradient(W/2,H/2,W*.1,W/2,H/2,W*.6);gr.addColorStop(0,"rgba(120,80,30,0)");gr.addColorStop(1,"rgba(120,80,30,.18)");x.save();x.globalCompositeOperation="source-atop";x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();crease(x,W,H,101)}},
bow:{name:"Ribbon bow",cat:"winter",r:.86,w:.32,paper:"#B3262B",ink:"#7A1418",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,v=H/100,cx=50*u,cy=34*v;
    const tail=(d)=>{x.beginPath();x.moveTo(cx+d*3*u,cy+4*v);x.bezierCurveTo(cx+d*10*u,cy+30*v,cx+d*18*u,cy+50*v,cx+d*26*u,94*v);x.lineTo(cx+d*16*u,88*v);x.lineTo(cx+d*12*u,97*v);x.bezierCurveTo(cx+d*6*u,cy+44*v,cx+d*2*u,cy+24*v,cx-d*3*u,cy+6*v);x.closePath();x.fillStyle=L.paper;x.fill();x.strokeStyle=L.ink;x.lineWidth=.8*u;x.stroke()};
    tail(-1);tail(1);
    const loop=d=>{x.beginPath();x.moveTo(cx,cy);x.bezierCurveTo(cx+d*12*u,cy-38*v,cx+d*50*u,cy-30*v,cx+d*46*u,cy+2*v);x.bezierCurveTo(cx+d*44*u,cy+24*v,cx+d*14*u,cy+12*v,cx,cy);x.closePath();x.fillStyle=L.paper;x.fill();x.strokeStyle=L.ink;x.lineWidth=.8*u;x.stroke();
      x.save();x.clip();x.strokeStyle=L.ink;x.globalAlpha=.55;x.lineWidth=3*u;x.beginPath();x.moveTo(cx+d*8*u,cy+2*v);x.quadraticCurveTo(cx+d*26*u,cy-6*v,cx+d*40*u,cy+4*v);x.stroke();
      x.strokeStyle="#FFFFFF";x.globalAlpha=.25;x.lineWidth=2.2*u;x.beginPath();x.moveTo(cx+d*10*u,cy-12*v);x.quadraticCurveTo(cx+d*26*u,cy-26*v,cx+d*40*u,cy-14*v);x.stroke();x.restore()};
    loop(-1);loop(1);x.beginPath();RR(x,cx-7*u,cy-9*v,14*u,18*v,4*u);x.fillStyle=mix(L.paper,"#000000",.12);x.fill();x.strokeStyle=L.ink;x.lineWidth=.8*u;x.stroke()}},
gstar:{name:"Doodle star",cat:"winter",r:1,w:.2,paper:null,ink:"#D9B45A",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;x.save();x.strokeStyle=L.ink;x.lineWidth=2.6*u;x.lineJoin="round";x.lineCap="round";x.beginPath();burst(x,50*u,54*u,32*u,13*u,5);x.stroke();
    [[-PI/2,46],[-PI/2-.7,44],[-PI/2+.7,44],[PI/2-.6,44],[PI/2+.6,44]].forEach(([a,R])=>{x.beginPath();x.moveTo(50*u+Math.cos(a)*(R-8)*u,54*u+Math.sin(a)*(R-8)*u);x.lineTo(50*u+Math.cos(a)*R*u,54*u+Math.sin(a)*R*u);x.stroke()});x.restore()}},
gbauble:{name:"Doodle bauble",cat:"winter",r:1.25,w:.18,paper:null,ink:"#D9B45A",f:{},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100,v=H/100;x.save();x.strokeStyle=L.ink;x.lineWidth=2.6*u;x.lineCap="round";x.lineJoin="round";const cy=62*v,R=34*u;
    x.beginPath();x.arc(50*u,cy,R,0,7);x.stroke();x.strokeRect(41*u,cy-R-9*u,18*u,9*u);x.beginPath();x.arc(50*u,cy-R-14*u,5*u,0,7);x.stroke();
    x.save();x.beginPath();x.arc(50*u,cy,R,0,7);x.clip();x.beginPath();for(let i=0;i<=12;i++){x.lineTo(16*u+i*6*u,cy-4*u+(i%2?-6:6)*u)}x.stroke();x.beginPath();for(let i=0;i<=12;i++){x.lineTo(16*u+i*6*u,cy+14*u+(i%2?-4:4)*u)}x.stroke();x.restore();x.restore()}},
gbow:{name:"Doodle bow",cat:"winter",r:.8,w:.22,paper:null,ink:"#D9B45A",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,v=H/100,cx=50*u,cy=36*v;x.save();x.strokeStyle=L.ink;x.lineWidth=2.6*u;x.lineCap="round";x.lineJoin="round";
    [-1,1].forEach(d=>{x.beginPath();x.moveTo(cx,cy);x.bezierCurveTo(cx+d*14*u,cy-36*v,cx+d*48*u,cy-26*v,cx+d*42*u,cy+4*v);x.bezierCurveTo(cx+d*38*u,cy+20*v,cx+d*12*u,cy+10*v,cx,cy);x.stroke();
      x.beginPath();x.moveTo(cx+d*2*u,cy+4*v);x.bezierCurveTo(cx+d*8*u,cy+30*v,cx+d*16*u,cy+44*v,cx+d*24*u,90*v);x.stroke()});x.beginPath();x.arc(cx,cy,5*u,0,7);x.stroke();x.restore()}},
twinkle:{name:"Sparkles",cat:"winter",r:1,w:.24,paper:null,ink:"#C7322C",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;const sp=(cx,cy,s)=>{x.beginPath();x.moveTo(cx,cy-s);x.quadraticCurveTo(cx,cy,cx+s*.75,cy);x.quadraticCurveTo(cx,cy,cx,cy+s);x.quadraticCurveTo(cx,cy,cx-s*.75,cy);x.quadraticCurveTo(cx,cy,cx,cy-s);x.fill()};x.fillStyle=L.ink;sp(40*u,44*u,36*u);sp(78*u,22*u,16*u);sp(76*u,78*u,11*u)}},
ovalline:{name:"Drawn oval",cat:"winter",r:.6,w:.82,paper:null,ink:"#FFFFFF",f:{},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100,v=H/100;x.save();x.strokeStyle=L.ink;x.lineCap="round";x.lineWidth=.9*u;x.beginPath();x.ellipse(50*u,50*v,46*u,44*v,0,-1.2,2*PI-1.4);x.stroke();x.lineWidth=.6*u;x.beginPath();x.ellipse(50.6*u,49*v,47*u,45.5*v,.02,-1.5,2*PI-1.0);x.stroke();x.restore()}},
ringoval:{name:"Oval ring text",cat:"winter",r:1.32,w:.66,paper:null,ink:"#F3E6CF",f:{text:"Happy New Year · Welcome 2027 · "},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,rx=W/2-5*u,ry=H/2-5*u,cx=W/2,cy=H/2,N=900,P=[],D=[0];for(let i=0;i<=N;i++){const a=-PI/2+i/N*2*PI;P.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);if(i)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))}
    const per=D[N],px=5.6*u;x.font=`${px}px "Italiana", serif`;let s=String(L.f.text).toUpperCase();if(!s.trim())return;const w1=[...s].reduce((a,c)=>a+x.measureText(c).width,0)+[...s].length*.6*u;const k=Math.max(1,Math.round(per/w1));s=s.repeat(k);
    const ch=[...s],ws=ch.map(c=>x.measureText(c).width),gap=(per-ws.reduce((a,b)=>a+b,0))/ch.length;let d=0,j=0;x.fillStyle=L.ink;x.textAlign="center";x.textBaseline="middle";
    ch.forEach((c,i)=>{const m=d+ws[i]/2;while(j<N&&D[j+1]<m)j++;const q=P[j],q2=P[Math.min(N,j+1)],ang=Math.atan2(q2[1]-q[1],q2[0]-q[0]);x.save();x.translate(q[0],q[1]);x.rotate(ang);x.fillText(c,0,0);x.restore();d+=ws[i]+gap})}},
envelope:{name:"Airmail envelope",cat:"winter",r:.6,w:.78,paper:"#EFE3C8",ink:"#3A2F28",f:{to:"Santa Claus\nNorth Pole"},big:["to"],rot:5,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.save();x.beginPath();x.rect(0,0,W,H);x.rect(3.5*u,3.5*u,W-7*u,H-7*u);x.clip("evenodd");
    for(let i=-20;i<60;i++){x.fillStyle=i%2?"#B23A31":"#2D4E86";x.beginPath();x.moveTo(i*5*u,0);x.lineTo(i*5*u+2.6*u,0);x.lineTo(i*5*u+2.6*u-H,H);x.lineTo(i*5*u-H,H);x.fill()}x.restore();
    x.save();x.fillStyle="#F8F2E4";x.beginPath();perf(x,74*u,9*v,15*u,23*v,.8*u);x.fill();x.fillStyle="#2F5D50";x.fillRect(76*u,12.5*v,11*u,16*v);x.fillStyle="#E9D9A8";x.beginPath();x.moveTo(81.5*u,14*v);x.lineTo(85*u,25*v);x.lineTo(78*u,25*v);x.fill();x.restore();
    x.fillStyle="#2B2B2B";S(x,"PAR AVION · AIR MAIL",ff(400,"DM Mono"),2.8*u,26*u,16*v,.4*u,40*u);x.fillStyle=L.ink;x.save();x.translate(30*u,0);x.rotate(-.03);para(x,L.f.to,NYC,8*u,0,44*v,58*u,40*v,1.15);x.restore();crease(x,W,H,111)}},
letter:{name:"Typed letter",cat:"winter",r:1.2,w:.72,paper:"#F3EBDB",ink:"#2A2420",f:{msg:"Dear Santa,\n\nThis year I was mostly good. All I want is warm socks, a stack of old records and one more slow morning with everyone at home.\n\nLove, me"},big:["msg"],rot:-3,
  draw(x,W,H,L){const u=W/100;const pg=()=>torn(x,1.5*u,1.5*u,W-3*u,H-3*u,121,1.2*u);x.beginPath();pg();x.fillStyle=L.paper;x.fill();x.fillStyle=L.ink;
    para(x,L.f.msg,ff(400,"DM Mono"),4.4*u,9*u,9*u,W-18*u,H-22*u,1.5);x.globalAlpha=.75;x.fillStyle="#9C2A24";x.font=`${7*u}px "Nothing You Could Do", cursive`;x.textAlign="right";x.fillText("xoxo",W-9*u,H-8*u);x.globalAlpha=1;crease(x,W,H,121);fold(x,W,H,u,121)}},
xstamp:{name:"Noël stamp",cat:"winter",r:1.22,w:.24,paper:"#F6EFE2",ink:"#A92B2A",f:{val:"25"},big:[],rot:7,
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.beginPath();perf(x,1*u,1*u,W-2*u,H-2*u,3.2*u);x.fill();x.fillStyle=L.ink;x.fillRect(11*u,11*u,W-22*u,H-22*u);
    x.fillStyle="#2F5D44";[[0,28,40],[0,44,52],[0,60,66]].forEach(([d,y,w])=>{x.beginPath();x.moveTo(50*u,(y-16)*v);x.lineTo(50*u+w/2*u,y*v+10*v);x.lineTo(50*u-w/2*u,y*v+10*v);x.closePath();x.fill()});x.fillStyle="#6B4A2E";x.fillRect(46*u,76*v,8*u,6*v);
    x.fillStyle="#F3D58A";x.beginPath();burst(x,50*u,13*v+8*u,6*u,2.6*u,5);x.fill();x.fillStyle=L.paper;T(x,L.f.val,ff(400,"DM Serif Display"),12*u,24*u,19*u,18*u);S(x,"NOËL",SANS,5*u,50*u,85*v,1*u,60*u);crease(x,W,H,131)}},
wax:{name:"Wax seal",cat:"winter",r:1,w:.17,paper:"#9E1B1F",ink:"#6E1014",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2;const g=x.createRadialGradient(c-12*u,c-14*u,4*u,c,c,50*u);g.addColorStop(0,mix(L.paper,"#FFFFFF",.25));g.addColorStop(1,L.ink);x.beginPath();wavy(x,c,c,44*u,3.5*u,9);x.fillStyle=g;x.fill();
    x.beginPath();x.arc(c,c,30*u,0,7);x.fillStyle=L.ink;x.globalAlpha=.55;x.fill();x.globalAlpha=1;x.beginPath();burst(x,c,c+1*u,17*u,7*u,5);x.fillStyle=mix(L.paper,"#FFFFFF",.18);x.fill()}},
lightstring:{name:"Light string",cat:"winter",r:.26,w:1,paper:null,ink:"#2B2620",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,v=H/100,pt=t=>[t*W,(14+Math.sin(t*PI*3)**2*44)*v+t*2*v];x.save();x.strokeStyle=L.ink;x.lineWidth=.5*u;x.beginPath();for(let i=0;i<=120;i++){const[a,b]=pt(i/120);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();
    const C=["#F4B544","#D9452F","#F4B544","#4E8A5B","#F4B544","#3F67B0"];for(let i=0;i<16;i++){const t=(i+.5)/16,[a,b]=pt(t);const gl=x.createRadialGradient(a,b+5*u,0,a,b+5*u,7*u);gl.addColorStop(0,"rgba(255,210,120,.55)");gl.addColorStop(1,"rgba(255,210,120,0)");x.fillStyle=gl;x.fillRect(a-8*u,b-3*u,16*u,16*u);
      x.save();x.translate(a,b);x.rotate((i%2?.25:-.25));x.fillStyle="#3A332B";x.fillRect(-.9*u,0,1.8*u,2*u);x.fillStyle=C[i%6];x.beginPath();x.moveTo(-1.4*u,2*u);x.bezierCurveTo(-2.8*u,5*u,-1.2*u,8.6*u,0,9.2*u);x.bezierCurveTo(1.2*u,8.6*u,2.8*u,5*u,1.4*u,2*u);x.closePath();x.fill();x.fillStyle="rgba(255,255,255,.45)";x.beginPath();x.ellipse(-.6*u,4.6*u,.4*u,1.4*u,0,0,7);x.fill();x.restore()}x.restore()}},
/* ======================= WINTER ======================= */
skipatch:{name:"Ski patch",cat:"winter",r:1,w:.42,paper:"#B3262B",ink:"#FFF6E6",f:{top:"Alpine ski club",bottom:"Est. 2026"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,47*u,0,7),"#1F2A44",2.4*u);
    x.save();x.strokeStyle="rgba(255,255,255,.22)";x.lineWidth=.55*u;for(let i=0;i<150;i++){const a=i/150*2*PI;x.beginPath();x.moveTo(c+Math.cos(a)*41*u,c+Math.sin(a)*41*u);x.lineTo(c+Math.cos(a+.03)*46.5*u,c+Math.sin(a+.03)*46.5*u);x.stroke()}x.restore();
    const inner=()=>x.arc(c,c,40*u,0,7);x.beginPath();inner();x.fillStyle=L.paper;x.fill();twill(x,inner,W,H,u);
    x.fillStyle="#FFFFFF";x.beginPath();x.moveTo(c-24*u,c+13*u);x.lineTo(c-8*u,c-9*u);x.lineTo(c-2*u,c-1*u);x.lineTo(c+6*u,c-14*u);x.lineTo(c+24*u,c+13*u);x.closePath();x.fill();
    x.fillStyle=L.paper;x.beginPath();x.moveTo(c-8*u,c-9*u);x.lineTo(c-11*u,c-3*u);x.lineTo(c-7*u,c-5*u);x.lineTo(c-4*u,c-2*u);x.closePath();x.fill();
    [-.55,.55].forEach(a=>{x.save();x.translate(c,c+4*u);x.rotate(a);x.fillStyle="#F3D58A";x.beginPath();RR(x,-2.2*u,-25*u,4.4*u,50*u,2.2*u);x.fill();x.fillStyle="#1F2A44";x.fillRect(-2.2*u,-3*u,4.4*u,4*u);x.restore()});
    stitch(x,()=>x.arc(c,c,36.5*u,0,7),"rgba(255,246,230,.75)",.6*u,1.6*u);
    x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,BLK,7.2*u,29.5*u,2.4,.9*u);arcT(x,t,c,c,29.5*u,-PI/2,sp,false);
    const b=String(L.f.bottom).toUpperCase(),sp2=arcFit(x,b,SANS,6*u,30*u,1.5,1*u);arcT(x,b,c,c,30*u,PI/2,sp2,true);paperFx(x,W,H,11)}},
chalet:{name:"Chalet sign",cat:"winter",r:.66,w:.62,paper:"#8A5A34",ink:"#FFF3DD",f:{text:"Chalet\nEdelweiss"},big:[],
  draw(x,W,H,L){const u=W/100,top=22*u,ph=H-top-4*u;line(x,()=>{x.moveTo(14*u,top+3*u);x.lineTo(50*u,4*u);x.lineTo(86*u,top+3*u)},"#D9B98A",1.7*u);
    x.fillStyle="#3A2A22";x.beginPath();x.arc(50*u,4*u,2.2*u,0,7);x.fill();
    const plank=()=>RR(x,4*u,top,92*u,ph,4*u);cut(x,plank,L.paper,2.2*u);
    x.save();x.beginPath();plank();x.clip();const r=rnd(9);x.strokeStyle="rgba(40,20,8,.28)";x.lineWidth=.6*u;for(let i=0;i<14;i++){const y=top+r()*ph;x.beginPath();x.moveTo(0,y);for(let k=0;k<=10;k++)x.lineTo(k*10*u,y+Math.sin(k*1.3+i)*1.4*u);x.stroke()}
    x.fillStyle="rgba(255,255,255,.08)";x.fillRect(0,top,W,ph*.35);x.restore();line(x,()=>RR(x,8*u,top+4*u,84*u,ph-8*u,2.5*u),"rgba(255,243,221,.35)",.6*u);
    x.fillStyle="#FFFFFF";x.beginPath();x.moveTo(3*u,top+5*u);for(let k=0;k<=12;k++){const px=3*u+k*7.8*u;x.quadraticCurveTo(px-3.9*u,top-4.5*u-(k%3)*1.2*u,px,top+1*u)}
    x.lineTo(97*u,top+4*u);x.lineTo(80*u,top+5*u);x.quadraticCurveTo(77*u,top+11*u,74*u,top+5*u);x.lineTo(30*u,top+5*u);x.quadraticCurveTo(27*u,top+9*u,24*u,top+5*u);x.closePath();x.fill();
    const fnt=SANSW,lines=String(L.f.text).split("\n");x.fillStyle="rgba(30,14,4,.55)";T(x,lines.join("\n"),fnt,15*u,50.6*u,top+ph*.56+.7*u,W*.68,{lh:1,maxH:ph*.62});x.fillStyle=L.ink;T(x,lines.join("\n"),fnt,15*u,50*u,top+ph*.56,W*.68,{lh:1,maxH:ph*.62});
    [13*u,87*u].forEach(px=>{for(let i=0;i<6;i++){const a=i*PI/3;x.fillStyle="#FFF3DD";x.beginPath();x.ellipse(px+Math.cos(a)*2*u,top+ph*.56+Math.sin(a)*2*u,1.5*u,.8*u,a,0,7);x.fill()}x.fillStyle="#F3D58A";x.beginPath();x.arc(px,top+ph*.56,.9*u,0,7);x.fill()});paperFx(x,W,H,21)}},
skibadge:{name:"Ski school badge",cat:"winter",r:1.42,w:.36,paper:"#FFFFFF",ink:"#1F2A44",f:{title:"Ski school",name:"Your name",level:"Red piste"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle="#C8202F";x.fillRect(44*u,0,12*u,14*v);x.fillStyle="rgba(255,255,255,.5)";for(let y=1;y<14*v;y+=2.2*u)x.fillRect(44*u,y,12*u,.7*u);
    cut(x,()=>RR(x,40*u,12*v,20*u,6*v,1.5*u),"#B9C2CC",1.2*u);x.fillStyle="#7E8A96";x.fillRect(44*u,14*v,12*u,1.4*u);
    const card=()=>RR(x,5*u,19*v,90*u,78*v,6*u);cut(x,card,L.paper,2.2*u);x.save();x.beginPath();card();x.clip();x.fillStyle="#C8202F";x.fillRect(0,19*v,W,17*v);
    x.fillStyle="#FFFFFF";T(x,String(L.f.title).toUpperCase(),BLK,10*u,50*u,27.5*v,W*.8);x.fillStyle="#E9EEF3";x.beginPath();x.arc(50*u,50*v,13*u,0,7);x.fill();
    x.strokeStyle=L.ink;x.lineWidth=1.6*u;x.lineCap="round";x.beginPath();x.arc(50*u,45.5*v,3*u,0,7);x.stroke();x.beginPath();x.moveTo(50*u,48.5*v);x.lineTo(47*u,54*v);x.lineTo(52*u,56.5*v);x.moveTo(42*u,58*v);x.lineTo(58*u,55*v);x.stroke();
    x.fillStyle=L.ink;T(x,L.f.name,GOCHI,15*u,50*u,69*v,W*.8);x.fillStyle="rgba(31,42,68,.35)";x.fillRect(16*u,74.5*v,68*u,.5*u);
    x.fillStyle="#C8202F";x.beginPath();x.arc(28*u,84*v,2.4*u,0,7);x.fill();x.fillStyle=L.ink;T(x,String(L.f.level).toUpperCase(),SANS,6*u,55*u,84*v,W*.55);x.restore();paperFx(x,W,H,31)}},
fondue:{name:"Fondue",cat:"winter",r:1.1,w:.5,paper:"#C8202F",ink:"#2A1D14",f:{text:"Fondue night"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const bg=()=>torn(x,4*u,10*v,92*u,86*v,5,2.2*u);cut(x,bg,KRAFT,2*u);
    washi(x,22*u,11*v,26*u,7*u,-.35,"#E8C46A","rgba(255,255,255,.45)");
    x.fillStyle="#6E4A2E";[[34,72,30,84],[66,72,70,84]].forEach(([a,b,c2,d])=>{x.save();x.lineWidth=2.2*u;x.strokeStyle="#4A3424";x.lineCap="round";x.beginPath();x.moveTo(a*u,b*v);x.lineTo(c2*u,d*v);x.stroke();x.restore()});
    x.fillStyle="#F59A2A";x.beginPath();x.moveTo(50*u,79*v);x.quadraticCurveTo(46*u,74*v,50*u,69*v);x.quadraticCurveTo(54*u,74*v,50*u,79*v);x.fill();
    line(x,()=>{x.moveTo(72*u,44*v);x.lineTo(93*u,36*v)},"#5A3A24",3.4*u);
    const pot=()=>{x.moveTo(25*u,42*v);x.bezierCurveTo(25*u,64*v,37*u,71*v,50*u,71*v);x.bezierCurveTo(63*u,71*v,75*u,64*v,75*u,42*v);x.closePath()};
    x.beginPath();pot();x.fillStyle=L.paper;x.fill();x.save();x.beginPath();pot();x.clip();x.fillStyle="rgba(255,255,255,.92)";[[34,52],[46,60],[58,50],[66,60],[40,66],[54,66],[30,58],[70,50]].forEach(([a,b])=>{x.beginPath();x.arc(a*u,b*v,2.1*u,0,7);x.fill()});
    x.fillStyle="rgba(0,0,0,.15)";x.fillRect(60*u,40*v,20*u,35*v);x.restore();
    x.fillStyle="#F3C64B";x.beginPath();x.ellipse(50*u,42*v,25*u,5.2*u,0,0,7);x.fill();x.fillStyle="#FBD970";x.beginPath();x.ellipse(47*u,41*v,15*u,2.6*u,0,0,7);x.fill();
    [[30,1],[44,2.2],[61,1.4]].forEach(([a,k])=>{x.fillStyle="#F3C64B";x.beginPath();x.moveTo((a-2)*u,43*v);x.quadraticCurveTo((a-1.8)*u,(45+k*2)*v,a*u,(46+k*2)*v);x.quadraticCurveTo((a+1.8)*u,(45+k*2)*v,(a+2)*u,43*v);x.fill()});
    line(x,()=>{x.moveTo(36*u,14*v);x.lineTo(46*u,40*v)},"#AEB6BE",1.2*u);x.save();x.translate(35*u,13*v);x.rotate(.3);x.fillStyle="#E1B46A";x.beginPath();RR(x,-5*u,-5*u,10*u,9*u,1.6*u);x.fill();x.fillStyle="#C68A3E";x.fillRect(-5*u,2*u,10*u,2*u);
    x.fillStyle="#F3C64B";x.beginPath();x.ellipse(1*u,4.6*u,4.5*u,1.8*u,0,0,7);x.fill();x.restore();
    x.fillStyle=L.ink;T(x,L.f.text,GOCHI,13*u,50*u,90*v,W*.8);paperFx(x,W,H,41)}},
raclette:{name:"Raclette",cat:"winter",r:.95,w:.5,paper:"#F2D27A",ink:"#2A1D14",f:{text:"Raclette club"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const bg=()=>torn(x,4*u,6*v,92*u,90*v,8,2.2*u);cut(x,bg,CREAM,2*u);
    washi(x,78*u,8*v,26*u,7*u,.3,"#9CC3D9","rgba(255,255,255,.5)");
    /* cheese wedge with rind and holes */
    x.fillStyle="#C9822E";x.beginPath();x.moveTo(58*u,30*v);x.lineTo(90*u,22*v);x.lineTo(90*u,40*v);x.lineTo(58*u,44*v);x.closePath();x.fill();
    x.fillStyle=L.paper;x.beginPath();x.moveTo(58*u,30*v);x.lineTo(88*u,23*v);x.lineTo(88*u,37*v);x.lineTo(58*u,42*v);x.closePath();x.fill();
    x.fillStyle="rgba(201,130,46,.35)";[[68,32],[78,30],[83,34],[64,38]].forEach(([a,b])=>{x.beginPath();x.arc(a*u,b*v,1.3*u,0,7);x.fill()});
    /* plate + potatoes */
    x.fillStyle="#D9DDE2";x.beginPath();x.ellipse(50*u,70*v,42*u,10*u,0,0,7);x.fill();x.fillStyle="#EEF1F4";x.beginPath();x.ellipse(50*u,69*v,38*u,8.4*u,0,0,7);x.fill();
    [[42,66,9,6],[58,68,8,5.4],[72,64,6.5,4.6]].forEach(([a,b,rx,ry])=>{x.fillStyle="#B88648";x.beginPath();x.ellipse(a*u,b*v,rx*u,ry*u,.15,0,7);x.fill();x.fillStyle="#E2BE82";x.beginPath();x.ellipse((a-1.5)*u,(b-1.6)*v,rx*.55*u,ry*.45*u,.15,0,7);x.fill()});
    x.fillStyle="#6F8F3A";x.beginPath();x.ellipse(28*u,71*v,6*u,2*u,-.3,0,7);x.fill();
    /* raclette pan tipping melted cheese onto the potatoes */
    x.save();x.translate(30*u,46*v);x.rotate(.32);
    x.fillStyle="#7A5233";x.beginPath();RR(x,-34*u,-2.2*u,22*u,4.4*u,2*u);x.fill();
    x.fillStyle="#24221F";x.beginPath();x.moveTo(-14*u,-6*u);x.lineTo(18*u,-6*u);x.lineTo(15*u,4*u);x.lineTo(-11*u,4*u);x.closePath();x.fill();
    x.fillStyle="#F7C443";x.beginPath();x.ellipse(2*u,-6*u,16*u,2.6*u,0,0,7);x.fill();x.fillStyle="#C98A2E";[[-6,-6.2],[3,-5.6],[10,-6.4]].forEach(([a,b])=>{x.beginPath();x.arc(a*u,b*u,1.1*u,0,7);x.fill()});x.restore();
    x.fillStyle="#F7C443";x.beginPath();x.moveTo(44*u,47*v);x.quadraticCurveTo(50*u,50*v,47*u,58*v);x.quadraticCurveTo(46*u,64*v,42*u,63*v);x.quadraticCurveTo(39*u,61*v,41*u,56*v);x.quadraticCurveTo(43*u,52*v,40*u,49*v);x.closePath();x.fill();
    x.fillStyle="rgba(255,255,255,.6)";x.beginPath();x.ellipse(45*u,54*v,.8*u,2.6*u,.2,0,7);x.fill();
    x.fillStyle=L.ink;T(x,L.f.text,GOCHI,13*u,50*u,88*v,W*.8);paperFx(x,W,H,51)}},
skistamp:{name:"Ski stamp",cat:"winter",r:1.25,w:.4,paper:"#F6EFE2",ink:"#1F4D7A",f:{top:"Zermatt",bottom:"1620 m"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);
    const ix=8*u,iy=8*u,iw=W-16*u,ih=H-16*u-14*v;const sky=x.createLinearGradient(0,iy,0,iy+ih);sky.addColorStop(0,"#9CC9E8");sky.addColorStop(1,"#E9F3F8");x.fillStyle=sky;x.fillRect(ix,iy,iw,ih);
    x.fillStyle="#F3D58A";x.beginPath();x.arc(ix+iw*.78,iy+ih*.25,6*u,0,7);x.fill();
    x.fillStyle="#3F6FA0";x.beginPath();x.moveTo(ix,iy+ih);x.lineTo(ix+iw*.18,iy+ih*.62);x.lineTo(ix+iw*.32,iy+ih*.72);x.lineTo(ix+iw*.55,iy+ih*.18);x.lineTo(ix+iw*.72,iy+ih*.58);x.lineTo(ix+iw*.86,iy+ih*.5);x.lineTo(ix+iw,iy+ih*.7);x.lineTo(ix+iw,iy+ih);x.closePath();x.fill();
    x.fillStyle="#FFFFFF";x.beginPath();x.moveTo(ix+iw*.55,iy+ih*.18);x.lineTo(ix+iw*.47,iy+ih*.38);x.lineTo(ix+iw*.52,iy+ih*.34);x.lineTo(ix+iw*.56,iy+ih*.4);x.lineTo(ix+iw*.62,iy+ih*.33);x.closePath();x.fill();
    x.fillStyle="#FFFFFF";x.fillRect(ix,iy+ih*.86,iw,ih*.14);
    x.fillStyle=L.ink;S(x,String(L.f.top).toUpperCase(),SANS,6.5*u,W/2,H-14*v,1.2*u,W*.8);T(x,L.f.bottom,BLK,11*u,W/2,H-6.5*v,W*.8);
    x.save();x.strokeStyle="rgba(42,29,20,.6)";x.lineWidth=.9*u;x.beginPath();x.arc(W*.86,iy+ih*.2,16*u,0,7);x.stroke();for(let k=0;k<4;k++){x.beginPath();for(let px=W*.18;px<W*1.02;px+=1*u)x.lineTo(px,iy+ih*.2+(k-1.5)*4*u+Math.sin(px/u*.35)*1.3*u);x.stroke()}
    x.fillStyle="rgba(42,29,20,.6)";x.font=SANS(4.2*u);x.textAlign="center";x.textBaseline="middle";x.fillText("SKI",W*.86,iy+ih*.2-5*u);x.fillText("2026",W*.86,iy+ih*.2+5*u);x.restore();
    for(let px=0;px<=W+1;px+=W/10){hole(x,()=>x.arc(px,0,2.6*u,0,7));hole(x,()=>x.arc(px,H,2.6*u,0,7))}for(let py=0;py<=H+1;py+=H/12){hole(x,()=>x.arc(0,py,2.6*u,0,7));hole(x,()=>x.arc(W,py,2.6*u,0,7))}paperFx(x,W,H,61)}},
snownote:{name:"Snow report",cat:"winter",r:1.05,w:.48,paper:"#FBF8F1",ink:"#2A2E45",f:{text:"Fresh snow\n40 cm today"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const pg=()=>torn(x,5*u,8*v,90*u,88*v,13,1.8*u);cut(x,pg,L.paper,1.8*u);
    x.save();x.beginPath();pg();x.clip();x.strokeStyle="rgba(80,140,200,.35)";x.lineWidth=.45*u;for(let y=24*v;y<H;y+=8*v){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}x.strokeStyle="rgba(220,80,80,.5)";x.beginPath();x.moveTo(18*u,0);x.lineTo(18*u,H);x.stroke();x.restore();
    [30,55,80].forEach(p=>hole(x,()=>x.arc(10*u,p*v,2.3*u,0,7)));washi(x,52*u,8*v,34*u,8*u,.06,"#9CC3D9","rgba(255,255,255,.55)");
    x.fillStyle=L.ink;T(x,L.f.text,GOCHI,15*u,56*u,54*v,W*.68,{lh:1.08,maxH:H*.5});flake(x,80*u,82*v,6*u,"#5A8FC0",1*u);flake(x,26*u,85*v,3.5*u,"#5A8FC0",.8*u);paperFx(x,W,H,71)}},
feltflag:{name:"Felt pennant",cat:"winter",r:.5,w:.64,paper:"#1F4D3A",ink:"#FFF6E6",f:{text:"Après ski"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const flag=()=>{x.moveTo(14*u,6*v);x.lineTo(97*u,50*v);x.lineTo(14*u,94*v);x.closePath()};cut(x,flag,L.paper,2*u);
    x.save();x.beginPath();flag();x.clip();x.globalAlpha=.6;x.fillStyle=x.createPattern(noiseTile(),"repeat");x.fillRect(0,0,W,H);x.restore();
    stitch(x,()=>{x.moveTo(18*u,13*v);x.lineTo(88*u,50*v);x.lineTo(18*u,87*v)},"rgba(255,246,230,.7)",.6*u,1.4*u);
    cut(x,()=>RR(x,3*u,3*v,13*u,94*v,2*u),CREAM,2*u);stitch(x,()=>{x.moveTo(13*u,8*v);x.lineTo(13*u,92*v)},"rgba(42,29,20,.5)",.5*u,1.3*u);
    x.fillStyle="rgba(0,0,0,.28)";T(x,String(L.f.text).toUpperCase(),BLK,11*u,45.6*u,50*v+.6*u,W*.5);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,11*u,45*u,50*v,W*.5)}},
goggles:{name:"Ski goggles",cat:"winter",r:.48,w:.58,paper:"#F26B2C",ink:"#1F2A44",f:{},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const strap=()=>RR(x,1*u,36*v,98*u,28*v,3*u),frame=()=>RR(x,14*u,10*v,72*u,80*v,24*u);union(x,[strap,frame],E,E,2.2*u);
    x.beginPath();strap();x.fillStyle="#C8202F";x.fill();x.save();x.beginPath();strap();x.clip();["#FFF6E6","#1F2A44"].forEach((c,i)=>{x.fillStyle=c;for(let s=-10*u+i*4*u;s<W;s+=8*u)x.fillRect(s,36*v,2*u,28*v)});x.restore();
    x.beginPath();frame();x.fillStyle=L.ink;x.fill();const lens=()=>RR(x,18*u,17*v,64*u,66*v,20*u);const g=x.createLinearGradient(0,17*v,0,83*v);g.addColorStop(0,"#FFC14D");g.addColorStop(.5,L.paper);g.addColorStop(1,"#8E3B9A");
    x.beginPath();lens();x.fillStyle=g;x.fill();x.save();x.beginPath();lens();x.clip();x.fillStyle="rgba(255,255,255,.28)";x.beginPath();x.moveTo(18*u,70*v);x.lineTo(34*u,48*v);x.lineTo(44*u,60*v);x.lineTo(58*u,40*v);x.lineTo(82*u,72*v);x.lineTo(82*u,90*v);x.lineTo(18*u,90*v);x.closePath();x.fill();
    x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.moveTo(26*u,17*v);x.lineTo(38*u,17*v);x.lineTo(24*u,83*v);x.lineTo(14*u,83*v);x.closePath();x.fill();x.restore();
    x.fillStyle=L.ink;x.beginPath();x.moveTo(42*u,83*v);x.quadraticCurveTo(50*u,66*v,58*u,83*v);x.closePath();x.fill()}},
/* ======================= URBAN ======================= */
barcode:{name:"Barcode label",cat:"urban",r:.52,w:.56,paper:"#FBF8F1",ink:"#1B1B1B",f:{text:"City trip 2026",num:"4 006381 333931"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const lb=()=>torn(x,3*u,6*v,94*u,88*v,17,1.6*u);cut(x,lb,L.paper,1.8*u);
    x.fillStyle=L.ink;S(x,String(L.f.text).toUpperCase(),SANS,6.5*u,W/2,20*v,1*u,W*.82);bars(x,12*u,30*v,76*u,44*v,seedOf(L.f.text+L.f.num),L.ink);
    x.fillStyle=L.ink;x.font=MONO(6*u);x.textAlign="center";x.textBaseline="middle";x.fillText(String(L.f.num),W/2,83*v);paperFx(x,W,H,81)}},
pricetag:{name:"Price tag",cat:"urban",r:.6,w:.48,paper:KRAFT,ink:"#2A1D14",f:{price:"€ 0,00",text:"priceless"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;line(x,()=>{x.moveTo(24*u,50*v);x.bezierCurveTo(10*u,30*v,0,60*v,8*u,74*v);x.bezierCurveTo(14*u,84*v,2*u,92*v,1*u,96*v)},"#F6EFE2",1*u);
    const tag=()=>{x.moveTo(30*u,8*v);x.lineTo(96*u,8*v);x.lineTo(96*u,92*v);x.lineTo(30*u,92*v);x.lineTo(16*u,50*v);x.closePath()};cut(x,tag,L.paper,2*u);
    x.fillStyle=CREAM;x.beginPath();x.arc(26*u,50*v,4.6*u,0,7);x.fill();hole(x,()=>x.arc(26*u,50*v,2.6*u,0,7));
    x.fillStyle=L.ink;T(x,L.f.price,BLK,15*u,63*u,40*v,W*.56);T(x,L.f.text,GOCHI,11*u,63*u,70*v,W*.56);line(x,()=>{x.moveTo(40*u,57*v);x.lineTo(86*u,57*v)},"rgba(42,29,20,.4)",.5*u);paperFx(x,W,H,91)}},
mappin:{name:"Map pin",cat:"urban",r:1.42,w:.3,paper:"#E5483A",ink:"#2A1D14",f:{text:"You are here"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const pin=()=>{x.arc(50*u,32*u,30*u,PI*.78,PI*.22);x.lineTo(50*u,90*u);x.closePath()};cut(x,pin,L.paper,2.6*u);
    x.fillStyle="rgba(0,0,0,.18)";x.save();x.beginPath();pin();x.clip();x.fillRect(50*u,0,W,92*u);x.restore();x.fillStyle="#FFFFFF";x.beginPath();x.arc(50*u,32*u,11*u,0,7);x.fill();shine(x,50*u,32*u,30*u,PI*1.1,PI*1.45);
    const lb=()=>torn(x,6*u,H-22*u,88*u,18*u,23,1.4*u);cut(x,lb,"#FFFFFF",1.6*u);x.fillStyle=L.ink;T(x,L.f.text,GOCHI,11*u,50*u,H-13*u,W*.8);paperFx(x,W,H,101)}},
enamel:{name:"Enamel pin",cat:"urban",r:1,w:.36,paper:"#1F3A5C",ink:"#F3D58A",f:{text:"City lights"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;const gold=x.createLinearGradient(0,0,W,H);gold.addColorStop(0,"#FBE7A8");gold.addColorStop(.5,"#C9963A");gold.addColorStop(1,"#F3D58A");cut(x,()=>x.arc(c,c,46*u,0,7),"#000",2.2*u);x.beginPath();x.arc(c,c,46*u,0,7);x.fillStyle=gold;x.fill();
    x.beginPath();x.arc(c,c,40*u,0,7);x.fillStyle=L.paper;x.fill();x.save();x.beginPath();x.arc(c,c,40*u,0,7);x.clip();
    x.fillStyle=gold;[[16,62,8,40],[25,52,9,50],[35,58,7,44],[43,44,10,60],[54,54,8,48],[63,40,9,64],[73,56,8,46],[82,60,8,42]].forEach(([a,b,w,h])=>x.fillRect(a*u,b*u,w*u,h*u));
    x.fillStyle=L.paper;for(let i=0;i<26;i++){const r=rnd(i+3);x.fillRect((18+r()*64)*u,(56+r()*20)*u,1.4*u,1.8*u)}x.fillStyle="#E5483A";x.fillRect(0,78*u,W,30*u);x.fillStyle=gold;x.fillRect(0,77*u,W,1.4*u);
    x.fillStyle="#FFF6E6";[[30,36,1.2],[50,32,.9],[72,36,1.1],[40,42,.7],[62,44,.8]].forEach(([a,b,r])=>{x.beginPath();x.arc(a*u,b*u,r*u,0,7);x.fill()});x.restore();
    x.fillStyle=L.ink;const t=String(L.f.text).toUpperCase(),sp=arcFit(x,t,BLK,7*u,31*u,2,.8*u);arcT(x,t,c,c,31*u,-PI/2,sp,false);
    shine(x,c,c,44*u,PI*1.12,PI*1.38)}},
dymo:{name:"Label maker",cat:"urban",r:.22,w:.7,paper:"#1B1B1B",ink:"#FFFFFF",f:{text:"Out of office"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const tape=()=>{x.moveTo(3*u,8*v);x.lineTo(97*u,8*v);x.lineTo(95*u,50*v);x.lineTo(97*u,92*v);x.lineTo(3*u,92*v);x.lineTo(5*u,50*v);x.closePath()};cut(x,tape,L.paper,1.6*u);
    x.save();x.beginPath();tape();x.clip();const g=x.createLinearGradient(0,8*v,0,92*v);g.addColorStop(0,"rgba(255,255,255,.22)");g.addColorStop(.45,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(0,0,0,.25)");x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
    const t=String(L.f.text).toUpperCase(),fnt=MONO;let p=fit(x,t,fnt,52*v,W*.84,.3);x.font=fnt(p);x.textAlign="center";x.textBaseline="middle";
    x.fillStyle="rgba(0,0,0,.55)";x.fillText(t,W/2+.5*u,H/2+.6*u);x.fillStyle=L.ink;x.globalAlpha=.94;x.fillText(t,W/2,H/2);x.globalAlpha=1}},
fragile:{name:"Fragile label",cat:"urban",r:.6,w:.58,paper:"#FBF8F1",ink:"#C8202F",f:{top:"Fragile",bottom:"Handle with care"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const lb=()=>{x.moveTo(3*u,4*v);x.lineTo(97*u,4*v);x.lineTo(97*u,78*v);x.lineTo(82*u,96*v);x.lineTo(3*u,96*v);x.closePath()};cut(x,lb,L.paper,1.8*u);
    line(x,()=>RR(x,7*u,10*v,86*u,80*v,1*u),L.ink,1.2*u);x.fillStyle="#E8DFCC";x.beginPath();x.moveTo(97*u,78*v);x.lineTo(82*u,78*v);x.lineTo(82*u,96*v);x.closePath();x.fill();
    x.save();x.strokeStyle=L.ink;x.lineWidth=1.6*u;x.lineJoin="round";x.beginPath();x.moveTo(15*u,24*v);x.lineTo(31*u,24*v);x.quadraticCurveTo(31*u,48*v,23*u,50*v);x.quadraticCurveTo(15*u,48*v,15*u,24*v);x.moveTo(23*u,50*v);x.lineTo(23*u,70*v);x.moveTo(17*u,72*v);x.lineTo(29*u,72*v);x.moveTo(22*u,24*v);x.lineTo(25*u,33*v);x.lineTo(21*u,38*v);x.stroke();x.restore();
    x.fillStyle=L.ink;T(x,String(L.f.top).toUpperCase(),BLK,15*u,61*u,38*v,W*.56);S(x,String(L.f.bottom).toUpperCase(),SANS,5.2*u,61*u,62*v,.8*u,W*.56);bars(x,40*u,72*v,40*u,10*v,seedOf(L.f.top),"#1B1B1B");paperFx(x,W,H,111)}},
rubber:{name:"Rubber stamp",cat:"urban",r:.42,w:.56,paper:null,ink:"#D2312E",f:{text:"Approved"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;x.save();x.translate(W/2,H/2);x.rotate(-.06);x.translate(-W/2,-H/2);line(x,()=>RR(x,5*u,10*v,90*u,80*v,4*u),L.ink,2.6*u);line(x,()=>RR(x,9*u,20*v,82*u,60*v,2*u),L.ink,.9*u);
    x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,20*u,W/2,H/2,W*.74);x.restore();
    const r=rnd(seedOf(L.f.text));x.save();x.globalCompositeOperation="destination-out";for(let i=0;i<260;i++){x.globalAlpha=.3+r()*.7;x.beginPath();x.arc(r()*W,r()*H,(.2+r()*.9)*u,0,7);x.fill()}x.restore()}},
hello:{name:"Hello sticker",cat:"urban",r:.7,w:.56,paper:"#D7262E",ink:"#1B1B1B",f:{name:"Your name"},big:[],
  draw(x,W,H,L){const u=W/100,v=H/100;const b=()=>RR(x,3*u,4*v,94*u,92*v,7*u);cut(x,b,L.paper,2*u);x.fillStyle="#FFFFFF";T(x,"HELLO",BLK,17*u,W/2,18*v,W*.7);T(x,"my name is",SANS,6.5*u,W/2,32*v,W*.6);
    x.fillStyle="#FFFFFF";x.fillRect(3*u,39*v,94*u,46*v);x.fillStyle=L.ink;T(x,L.f.name,GOCHI,20*u,W/2,62*v,W*.82);paperFx(x,W,H,121)}},
button:{name:"Pin button",cat:"urban",r:1,w:.34,paper:"#F2C94C",ink:"#1B1B1B",f:{text:"Say\nhi"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,2*u);const g=x.createRadialGradient(c-14*u,c-16*u,4*u,c,c,48*u);g.addColorStop(0,"rgba(255,255,255,.35)");g.addColorStop(.6,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(0,0,0,.22)");
    x.beginPath();x.arc(c,c,46*u,0,7);x.fillStyle=g;x.fill();x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,22*u,c,c+1*u,W*.62,{lh:.92,maxH:W*.56});shine(x,c,c,46*u,PI*1.08,PI*1.42)}}
};
const P={
/* ================= CHRISTMAS ================= */
airtree:{name:"Car tree",cat:"xmas",r:1.55,w:.34,paper:"#23704A",ink:"#D8322B",f:{top:"Smells like",bottom:"Christmas"},big:[],rot:4,
  draw(x,W,H,L){const u=W/100,Y=H*.1,TH=H-Y;line(x,()=>{x.moveTo(W/2,0);x.lineTo(W*.46,Y+5*u);x.moveTo(W/2,0);x.lineTo(W*.54,Y+5*u)},L.ink,.8*u);
    const R=[[.5,0],[.66,.17],[.6,.17],[.77,.35],[.69,.35],[.87,.55],[.78,.55],[.97,.78],[.7,.78],[.7,.99]],P=R.concat(R.slice(1).reverse().map(([a,b])=>[1-a,b]));
    cut(x,()=>poly(x,P,0,Y,W,TH),L.paper,0);x.save();clip(x,()=>poly(x,P,0,Y,W,TH));x.globalAlpha=.12;halftone(x,0,Y,W,TH,2.4*u,"#000",.0,.7);x.restore();
    hole(x,()=>x.arc(W/2,Y+6.5*u,2.2*u,0,7));
    const band=(cy,hh,txt,ww)=>{x.save();x.translate(W/2,cy);x.rotate(-.03);x.fillStyle="#FFFDF8";x.fillRect(-ww/2,-hh/2,ww,hh);x.fillStyle=L.ink;S(x,txt,ff(400,"Gochi Hand"),hh*.72,0,hh*.04,.5*u,ww*.9);x.restore()};
    band(Y+TH*.47,14*u,L.f.top,W*.7);band(Y+TH*.885,11*u,L.f.bottom,W*.38)}},
hoho:{name:"Ho ho ho",cat:"xmas",r:.68,w:.42,paper:"#FFF8F0",ink:"#D8322B",f:{text:"Ho, Ho,\nHo!"},big:["text"],
  draw(x,W,H,L){const u=W/100;cut(x,()=>notch(x,0,0,W,H,9*u),L.paper,0);line(x,()=>notch(x,6*u,6*u,W-12*u,H-12*u,7*u),L.ink,1.4*u);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Young Serif"),20*u,W/2,H/2,W*.7,{lh:.95,maxH:H*.66})}},
merryring:{name:"Ring badge",cat:"xmas",r:1,w:.4,paper:"#FFF8F0",ink:"#D8322B",f:{text:"Merry & bright! Merry & bright!"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,48*u,0,7),L.ink,0);cut(x,()=>x.arc(c,c,31*u,0,7),L.paper,0);x.fillStyle=L.paper;x.font=BLK(8.6*u);ring(x,String(L.f.text).toUpperCase()+" ",c,c,39.5*u);sparkle(x,c,c,9*u,L.ink,2.4*u)}},
jingle:{name:"Starburst",cat:"xmas",r:1,w:.42,paper:"#C9C5F0",ink:"#D8322B",f:{text:"Jingle\nall the way"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>burst(x,c,c,49*u,38*u,16),L.ink,0);cut(x,()=>burst(x,c,c,44.5*u,34.5*u,16),L.paper,0);x.save();x.translate(c,c);x.rotate(-.14);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Kaushan Script"),17*u,0,0,W*.62,{lh:.95,maxH:H*.5});x.restore()}},
staywarm:{name:"Holiday stamp",cat:"xmas",r:1.22,w:.34,paper:"#E0412F",ink:"#FFF3E6",f:{text:"Stay warm"},big:[],
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);scallop(x,0,0,W,H,2.6*u);line(x,()=>x.rect(7*u,7*u,W-14*u,H-14*u),L.ink,.7*u);x.fillStyle=L.ink;x.save();x.translate(W*.3,H*.2);x.rotate(-.12);T(x,L.f.text,CAV,11*u,0,0,W*.5);x.restore();
    ico(x,"snowflake",W*.5,H*.6,26*u,L.ink);ico(x,"tree",W*.78,H*.28,9*u,L.ink)}},
lights:{name:"Fairy lights",cat:"xmas",r:.82,w:.52,paper:"#A9D2DB",ink:"#16332B",f:{},big:[],
  draw(x,W,H,L){const u=W/100,bl=[[.3,.32,.27],[.55,.26,.25],[.75,.34,.22],[.66,.62,.27],[.38,.62,.28],[.2,.5,.2],[.86,.6,.12]];cut(x,()=>bl.forEach(([a,b,r])=>{x.moveTo(a*W+r*W,b*H);x.arc(a*W,b*H,r*W,0,7)}),L.paper,0);
    x.save();x.strokeStyle=L.ink;x.lineWidth=1.1*u;x.lineCap="round";x.beginPath();const pt=t=>[W*(.1+.8*t),H*(.5+Math.sin(t*PI*3.2)*.22)+Math.cos(t*9)*3*u];for(let i=0;i<=60;i++){const[a,b]=pt(i/60);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();
    const C=["#F2B33D","#E0412F","#3A6FD8","#5DBB63","#F27FB2"];for(let i=0;i<12;i++){const t=.04+i*.083,[a,b]=pt(t),[a2,b2]=pt(t+.01),ang=Math.atan2(b2-b,a2-a)+(i%2?PI/2:-PI/2);x.save();x.translate(a,b);x.rotate(ang+PI/2);x.fillStyle=L.ink;x.fillRect(-1.2*u,-1*u,2.4*u,2.4*u);x.fillStyle=C[i%5];x.beginPath();x.ellipse(0,-4.4*u,2.4*u,3.6*u,0,0,7);x.fill();x.restore()}
    x.restore();const r=rnd(7);for(let i=0;i<14;i++){const a=W*(.12+r()*.76),b=H*(.12+r()*.76);x.fillStyle="#F7E27A";x.fillRect(a,b,1.1*u,1.1*u)}}},
season:{name:"Season tag",cat:"xmas",r:.48,w:.6,paper:"#C9C5F0",ink:"#D8322B",f:{top:"'Tis the season\nto be cosy",title:"Merry everything"},big:["top"],rot:6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>notch(x,0,0,W,H,5*u),L.paper,0);line(x,()=>notch(x,4*u,4*u,W-8*u,H-8*u,4.5*u),L.ink,1.1*u);x.fillStyle=L.ink;T(x,String(L.f.top).toUpperCase(),BLK,6.6*u,W/2,H*.38,W*.82,{lh:1.05,maxH:H*.42});
    x.fillStyle="#1E2F5C";T(x,L.f.title,ff(400,"Sacramento"),11*u,W*.56,H*.76,W*.76)}},
asterisk:{name:"Asterisk",cat:"xmas",r:1,w:.22,paper:"#E0412F",ink:"#FFFFFF",f:{},big:[],rot:12,
  draw(x,W,H,L){const u=W/100,c=W/2,bars=()=>[0,PI/3,-PI/3].forEach(a=>{x.save();x.translate(c,c);x.rotate(a);RR(x,-8*u,-40*u,16*u,80*u,8*u);x.restore()});
    x.save();x.lineJoin="round";x.beginPath();bars();x.strokeStyle=E;x.lineWidth=12*u;x.stroke();x.fillStyle=E;x.fill();x.restore();
    [0,PI/3,-PI/3].forEach(a=>{x.save();x.translate(c,c);x.rotate(a);x.beginPath();RR(x,-8*u,-40*u,16*u,80*u,8*u);x.fillStyle=L.paper;x.fill();x.restore()});
    [0,PI/3,-PI/3].forEach(a=>{x.save();x.translate(c,c);x.rotate(a);x.strokeStyle=L.ink;x.lineWidth=1.6*u;x.lineCap="round";x.beginPath();x.moveTo(0,-31*u);x.lineTo(0,31*u);x.stroke();x.restore()})}},
holidays:{name:"Happy Holidays",cat:"xmas",r:.66,w:.62,paper:null,ink:"#FFFFFF",f:{text:"Happy\nHolidays"},big:["text"],noShadow:true,rot:-6,
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Yellowtail"),30*u,W/2,H*.52,W*.84,{lh:.9,maxH:H*.82,shadow:"#D8322B",sx:1.6*u,sy:1.6*u});
    [[.08,.14,6],[.92,.2,5],[.12,.86,4],[.88,.88,6.5],[.8,.6,3]].forEach(([a,b,s])=>sparkle(x,W*a,H*b,s*u,L.ink,.9*u))}},
xmasarch:{name:"Christmas at",cat:"xmas",r:.62,w:.62,paper:null,ink:"#EE6146",f:{top:"Christmas",bottom:"at home"},big:[],noShadow:true,rot:0,
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.ink;const sp=arcFit(x,String(L.f.top).toUpperCase(),ff(400,"Abril Fatface"),17*u,70*u,1.25,1.2*u);arcT(x,String(L.f.top).toUpperCase(),W/2,H*.2+70*u,70*u,-PI/2,sp,false);
    x.fillStyle=L.ink;S(x,L.f.bottom,ff(400,"Abril Fatface"),10*u,W/2,H*.62,1.6*u,W*.8);line(x,()=>{x.moveTo(W*.2,H*.78);x.lineTo(W*.8,H*.78)},L.ink,.8*u);[.38,.5,.62].forEach(a=>ico(x,"star",W*a,H*.9,2.6*u,L.ink))}},

/* ================= WINTER SPORT ================= */
skiclub:{name:"Ski club",cat:"winter",r:1.02,w:.4,paper:"#FBF6EE",ink:"#8E2B2B",f:{top:"Ski club",bottom:"Zermatt"},big:[],
  draw(x,W,H,L){const u=W/100,b=3*u;cut(x,()=>arch(x,b,b,W-2*b,H-2*b,10*u),L.paper,b);line(x,()=>arch(x,8*u,8*u,W-16*u,H-16*u,7*u),L.ink,.9*u);
    x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,YS,10.5*u,30*u,1.9,1.2*u);arcT(x,t,W/2,8*u+42*u,30*u,-PI/2,sp,false);
    skis(x,W/2,H*.56,15*u,L.ink);pole(x,W*.24,H*.56,22*u,L.ink);pole(x,W*.76,H*.56,22*u,L.ink);x.fillStyle=L.ink;S(x,L.f.bottom,YS,9.5*u,W/2,H*.82,1.4*u,W*.66)}},
apres:{name:"Mountain shield",cat:"winter",r:1.2,w:.46,paper:"#7FB0CF",ink:"#16191D",f:{title:"Après\nski.",place:"Val Thorens"},big:["title"],
  draw(x,W,H,L){const u=W/100;cut(x,()=>shield(x,1.5*u,1.5*u,W-3*u,H-3*u,12*u),"#283740",0);x.save();clip(x,()=>shield(x,7*u,7*u,W-14*u,H-14*u,8*u));x.fillStyle=L.paper;x.fillRect(0,0,W,H);
    x.fillStyle="#E5622E";x.beginPath();x.arc(W*.3,H*.7,13*u,0,7);x.fill();mountains(x,-W*.04,H*.52,W*1.12,H*.52,"#E7DCC3",null,"#111","#16191D");x.restore();
    x.fillStyle=L.ink;const ls=String(L.f.title).split("\n"),p=fit(x,ls.join("\n"),BLK,19*u,W*.76);x.font=BLK(p);x.textAlign="left";x.textBaseline="alphabetic";ls.forEach((t,i)=>x.fillText(t,13*u,13*u+p*.9+i*p*.86));
    x.font=BLK(Math.min(8*u,p*.45));x.fillText(L.f.place,13.5*u,13*u+p*.9+(ls.length-1)*p*.86+p*.55)}},
gondola:{name:"Gondola",cat:"winter",r:1,w:.36,paper:"#F3EDE4",ink:"#C0352B",f:{top:"Up we go",bottom:"est. 2026"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,3*u);line(x,()=>x.arc(c,c,41*u,0,7),L.ink,.8*u);
    x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,BLK,8*u,33*u,2.2,1*u);arcT(x,t,c,c,33*u,-PI/2,sp,false);x.font=SANS(5*u);arcT(x,String(L.f.bottom).toUpperCase(),c,c,34.5*u,PI/2,.8*u,true);
    x.save();x.beginPath();x.arc(c,c,28*u,0,7);x.clip();line(x,()=>{x.moveTo(c-30*u,c-17*u);x.lineTo(c+30*u,c-23*u)},L.ink,1.1*u);line(x,()=>{x.moveTo(c,c-20*u);x.lineTo(c,c-8*u);x.moveTo(c-4*u,c-8*u);x.lineTo(c+4*u,c-8*u)},L.ink,1.6*u);
    x.beginPath();RR(x,c-13*u,c-8*u,26*u,30*u,4*u);x.fillStyle=L.ink;x.fill();x.fillStyle=L.paper;[[-10,-4],[1,-4]].forEach(([a,b])=>{x.beginPath();RR(x,c+a*u,c+b*u,9*u,12*u,1.6*u);x.fill()});x.fillRect(c-11*u,c+12*u,22*u,1*u);x.restore()}},
liftpass:{name:"Lift pass",cat:"winter",r:1.36,w:.3,paper:"#F2DD6E",ink:"#16191D",f:{label:"Day pass",place:"Les 3 Vallées",date:"24.12.2026"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,8*u),L.paper,0);hole(x,()=>RR(x,W/2-9*u,6*u,18*u,5*u,2.5*u));x.fillStyle=L.ink;S(x,"Ski pass",SANS,6*u,W/2,H*.15,1.4*u,W*.8);
    T(x,String(L.f.label).toUpperCase(),BEB,22*u,W/2,H*.27,W*.84);mountains(x,W*.14,H*.38,W*.72,H*.22,L.ink,L.paper);x.fillStyle=L.ink;T(x,L.f.place,SANS,7*u,W/2,H*.67,W*.84);T(x,L.f.date,SANS,5.4*u,W/2,H*.74,W*.8);
    const r=rnd(42);let a=12*u;while(a<W-12*u){const w=(r()<.5?.7:1.6)*u;x.fillRect(a,H*.8,w,H*.12);a+=w+(.8+r()*1.4)*u}}},
powder:{name:"Script tag",cat:"winter",r:.34,w:.58,paper:"#F6EFE6",ink:"#C8322B",f:{text:"Powder & Sun"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,3*u),L.paper,2*u);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Satisfy"),17*u,W/2,H*.5,W*.84)}},
snowday:{name:"Retro label",cat:"winter",r:.56,w:.5,paper:"#C8452F",ink:"#F3E3C7",f:{top:"Weekend",title:"Snow day",bottom:"Mountain club"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,4*u),L.paper,0);line(x,()=>RR(x,4*u,4*u,W-8*u,H-8*u,2.5*u),L.ink,.6*u);x.fillStyle=L.ink;S(x,L.f.top,SANS,5*u,W*.3,H*.22,1*u,W*.4);
    x.save();x.translate(W/2,H*.52);x.rotate(-.06);T(x,L.f.title,ff(400,"Yellowtail"),24*u,0,0,W*.84);x.restore();[.14,.2,.26].forEach(a=>ico(x,"star",W*a,H*.8,2.2*u,L.ink));x.font=SANS(3.8*u);x.textAlign="right";x.fillText(String(L.f.bottom).toUpperCase(),W*.88,H*.8)}},

/* ================= OUTDOOR ================= */
pennant:{name:"Pennant",cat:"outdoor",r:.46,w:.5,paper:"#E8642C",ink:"#16191D",f:{text:"Stay\nwild"},big:["text"],rot:-10,
  draw(x,W,H,L){const u=W/100,b=2.5*u,P=()=>{x.moveTo(b+6*u,b);x.lineTo(W-b,H/2);x.lineTo(b+6*u,H-b);x.closePath()};cut(x,P,L.paper,b);cut(x,()=>RR(x,b,b-1*u,9*u,H-2*b+2*u,2*u),L.ink,0);
    line(x,()=>{x.moveTo(16*u,9*u);x.lineTo(W-14*u,H/2);x.lineTo(16*u,H-9*u);x.closePath()},L.ink,1.2*u);x.save();x.translate(W*.4,H/2);x.rotate(-.18);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,14*u,0,0,W*.38,{lh:.95,maxH:H*.46});x.restore()}},
mtnarch:{name:"Mountain arch",cat:"outdoor",r:1.08,w:.4,paper:"#FBF6EE",ink:"#1F3A6B",f:{top:"Mountain air",bottom:"Outdoor club"},big:[],
  draw(x,W,H,L){const u=W/100,b=2.5*u;cut(x,()=>arch(x,b,b,W-2*b,H-2*b,8*u),L.paper,b);line(x,()=>arch(x,7*u,7*u,W-14*u,H-14*u,5*u),L.ink,2.6*u);
    x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,BLK,8.5*u,33*u,2.3,1.2*u);arcT(x,t,W/2,7*u+43*u,33*u,-PI/2,sp,false);
    x.save();clip(x,()=>arch(x,18*u,22*u,W-36*u,H-40*u,2*u));x.fillStyle="#E5503B";x.beginPath();x.arc(W/2,H*.56,16*u,0,7);x.fill();x.restore();
    mountains(x,W*.17,H*.48,W*.66,H*.3,L.ink,L.paper);pine(x,W*.16,H*.8,14*u,L.ink);pine(x,W*.84,H*.8,14*u,L.ink);x.fillStyle="#E5503B";S(x,L.f.bottom,SANS,4.8*u,W/2,H*.87,1*u,W*.62)}},
pinering:{name:"Pine badge",cat:"outdoor",r:1,w:.38,paper:"#1E3C3A",ink:"#F2E6D0",f:{top:"Inspired by nature",bottom:"Est. 2026"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,3.5*u,"#E8DFCF");x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,BLK,8*u,35*u,3.4,1*u);arcT(x,t,c,c,35*u,-PI/2,sp,false);
    x.font=SANS(5.6*u);arcT(x,String(L.f.bottom).toUpperCase(),c,c,36.5*u,PI/2,1*u,true);[[-11,12,15],[0,9,22],[11,12,15]].forEach(([a,b,s])=>pine(x,c+a*u,c+b*u,s*u*1.3,"#E5582B"));[-28,28].forEach(a=>ico(x,"star",c+a*u,c+18*u,2*u,L.ink))}},
ooo:{name:"Halftone hills",cat:"outdoor",r:1,w:.4,paper:"#2E6E5E",ink:"#F2EBDD",f:{text:"Out of office"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,6*u),L.paper,0);x.save();clip(x,()=>RR(x,0,0,W,H,6*u));
    [[.08,.86,.3],[.3,.6,.55],[.52,.95,.8]].forEach(([y0,a,b],i)=>{x.save();clip(x,()=>poly(x,[[0,1],[0,y0+.3],[.25,y0+.05],[.42,y0+.22],[.66,y0],[1,y0+.28],[1,1]],0,H*(.05+i*.07),W,H*.62));halftone(x,0,H*(y0+i*.07),W,H*.6,2.2*u,L.ink,a*.9,b*.2);x.restore()});
    x.beginPath();poly(x,[[0,1],[0,.72],[.3,.56],[.55,.68],[.78,.58],[1,.7],[1,1]],0,0,W,H);x.fillStyle=L.ink;x.fill();[[.66,.68,16],[.76,.66,22],[.86,.7,14]].forEach(([a,b,s])=>pine(x,W*a,H*b+2*u,s*u,L.paper));
    x.fillStyle=L.paper;T(x,String(L.f.text).toUpperCase(),BLK,9*u,W/2,H*.86,W*.82);x.restore()}},
retrostripe:{name:"Retro stripes",cat:"outdoor",r:.66,w:.46,paper:"#5D8896",ink:"#F2B33D",f:{text:"wanderlust"},big:[],
  draw(x,W,H,L){const u=W/100;const b=2.5*u;x.save();cut(x,()=>RR(x,b,b,W-2*b,H-2*b,5*u),L.paper,b);clip(x,()=>RR(x,b,b,W-2*b,H-2*b,5*u));["#C8452F","#E5762E","#F2B33D"].forEach((c,i)=>{x.fillStyle=c;x.fillRect(W*.42,H*(.14+i*.1),W,H*.07)});
    x.fillStyle="#F2B33D";x.beginPath();x.arc(W*.34,H*.42,11*u,0,7);x.fill();x.beginPath();poly(x,[[0,1],[0,.66],[.14,.56],[.3,.4],[.46,.52],[.6,.34],[.82,.56],[1,.5],[1,1]],0,0,W,H);x.fillStyle="#16191D";x.fill();
    x.fillStyle="#F3EEE4";x.beginPath();poly(x,[[.3,.4],[.36,.47],[.32,.46],[.27,.49],[.25,.45]],0,0,W,H);x.fill();x.beginPath();poly(x,[[.6,.34],[.68,.42],[.63,.41],[.58,.45],[.54,.4]],0,0,W,H);x.fill();
    x.fillStyle=L.ink;T(x,L.f.text,ff(700,"Fredoka"),17*u,W/2,H*.78,W*.84);x.restore()}},
takehike:{name:"Trail sign",cat:"outdoor",r:.3,w:.6,paper:"#E8642C",ink:"#16191D",f:{text:"Take a hike"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,1.5*u,1.5*u,W-3*u,H-3*u,2.5*u),L.paper,1.5*u);line(x,()=>RR(x,4*u,4*u,W-8*u,H-8*u,1.5*u),L.ink,1.6*u);
    x.save();x.fillStyle=L.ink;x.beginPath();poly(x,[[0,1],[.5,0],[1,1]],8*u,H*.28,16*u,H*.44);x.fill();x.fillStyle=L.paper;x.beginPath();poly(x,[[0,1],[.5,.2],[1,1]],14*u,H*.48,4*u,H*.24);x.fill();x.restore();
    x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,13*u,W*.58,H/2,W*.64)}},
donorth:{name:"Forest type",cat:"outdoor",r:.76,w:.5,paper:"#2F6B45",ink:"#F3EBD9",f:{text:"Do\nwander"},big:["text"],
  draw(x,W,H,L){const u=W/100,tr=[[.18,.93,40,.5],[.82,.93,44,.5],[.34,.95,56,.25],[.66,.95,60,.25],[.5,.96,70,0],[.1,.96,28,0],[.9,.96,26,0]];
    tr.forEach(([a,b,s])=>pine(x,W*a,H*b,s*u,E,E,6*u));tr.forEach(([a,b,s,t])=>pine(x,W*a,H*b,s*u,mix(L.paper,"#FFFFFF",t)));
    x.fillStyle=L.ink;T(x,L.f.text,FRA,22*u,W/2,H*.7,W*.62,{lh:.84,maxH:H*.46,stroke:L.paper,sw:3*u})}},

/* ================= MORNING ================= */
brewpill:{name:"Coffee pill",cat:"morning",r:.3,w:.6,paper:"#1F3E8C",ink:"#FFFFFF",f:{text:"But first, coffee"},big:[],rot:-5,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,H),L.paper,2*u);line(x,()=>RR(x,5.5*u,5.5*u,W-11*u,H-11*u,H),L.ink,.6*u);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Kaushan Script"),11*u,W/2,H*.52,W*.8)}},
gm:{name:"Good morning",cat:"morning",r:1,w:.4,paper:"#F7C843",ink:"#2A1D14",f:{text:"Good\nmorning"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>burst(x,c,c,46*u,39*u,22),L.paper,3*u);x.fillStyle=L.ink;x.save();x.translate(c,c);x.rotate(-.1);T(x,L.f.text,ff(400,"Shrikhand"),17*u,0,0,W*.66,{lh:.96,maxH:H*.56});x.restore()}},
needcoffee:{name:"Doodle note",cat:"morning",r:.58,w:.42,paper:"#FFFFFF",ink:"#111111",f:{text:"Need\ncoffee"},big:["text"],rot:-4,
  draw(x,W,H,L){const u=W/100,r=rnd(11),P=[];for(let i=0;i<=24;i++){const t=i/24;P.push([.03+t*.94,.06+(r()-.5)*.03])}for(let i=0;i<=10;i++)P.push([.97+(r()-.5)*.02,.06+i/10*.88]);for(let i=24;i>=0;i--)P.push([.03+i/24*.94,.94+(r()-.5)*.03]);
    cut(x,()=>poly(x,P,0,0,W,H),L.paper,0);line(x,()=>poly(x,P,0,0,W,H),L.ink,1.2*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),ff(400,"Gochi Hand"),22*u,W*.42,H/2,W*.62,{lh:.95,maxH:H*.78});
    x.save();x.strokeStyle=L.ink;x.lineWidth=1.2*u;x.lineJoin=x.lineCap="round";x.beginPath();RR(x,W*.76,H*.42,W*.13,H*.3,1.5*u);x.moveTo(W*.89,H*.48);x.arc(W*.89,H*.56,H*.08,-PI/2,PI/2);x.moveTo(W*.79,H*.32);x.quadraticCurveTo(W*.76,H*.25,W*.8,H*.2);x.moveTo(W*.85,H*.32);x.quadraticCurveTo(W*.82,H*.25,W*.86,H*.2);x.stroke();x.restore()}},
mug:{name:"Mug",cat:"morning",r:.82,w:.42,paper:"#E8732C",ink:"#FFFFFF",f:{top:"Made with",text:"love &\ncaffeine"},big:["text"],
  draw(x,W,H,L){const u=W/100,b=2.5*u;x.save();x.lineCap="round";x.strokeStyle=E;x.lineWidth=13*u+2*b;x.beginPath();x.arc(W*.74,H*.5,15*u,-PI/2.4,PI/2.4);x.stroke();x.strokeStyle=L.paper;x.lineWidth=11*u;x.stroke();x.restore();
    cut(x,()=>{x.moveTo(b,b+2*u);x.lineTo(W*.74,b+2*u);x.lineTo(W*.7,H-12*u);x.quadraticCurveTo(W*.69,H-b,W*.56,H-b);x.lineTo(W*.18,H-b);x.quadraticCurveTo(W*.05,H-b,W*.04,H-12*u);x.closePath()},L.paper,b);
    x.fillStyle=L.ink;S(x,L.f.top,SANS,5.4*u,W*.38,H*.2,1*u,W*.56);T(x,L.f.text,ff(900,"Fraunces"),15*u,W*.38,H*.53,W*.58,{lh:.92,maxH:H*.5})}},
togo:{name:"To-go cup",cat:"morning",r:1.42,w:.24,paper:"#1F3E8C",ink:"#FFFFFF",f:{text:"Oat latte"},big:[],rot:8,
  draw(x,W,H,L){const u=W/100,b=3*u,C=()=>{x.moveTo(W*.16,H*.16);x.lineTo(W*.84,H*.16);x.lineTo(W*.74,H-b);x.lineTo(W*.26,H-b);x.closePath();RR(x,W*.08,H*.08,W*.84,H*.1,3*u);RR(x,W*.2,b,W*.6,H*.08,3*u)};cut(x,C,L.paper,b);
    x.save();x.strokeStyle=L.ink;x.lineWidth=1.8*u;x.lineJoin="round";x.beginPath();RR(x,W*.08,H*.08,W*.84,H*.1,3*u);x.stroke();x.beginPath();x.moveTo(W*.19,H*.4);x.lineTo(W*.81,H*.4);x.lineTo(W*.77,H*.64);x.lineTo(W*.23,H*.64);x.closePath();x.stroke();x.restore();
    x.fillStyle=L.ink;x.save();x.translate(W/2,H*.52);T(x,String(L.f.text).toUpperCase(),BEB,14*u,0,0,W*.52);x.restore()}},
rise:{name:"Oval",cat:"morning",r:.56,w:.44,paper:"#2B4FC7",ink:"#FFFFFF",f:{text:"Rise &\nshine"},big:["text"],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.ellipse(W/2,H/2,W/2-2.5*u,H/2-2.5*u,0,0,7),L.paper,2.5*u);x.save();x.translate(W/2,H/2);x.rotate(-.08);x.fillStyle=L.ink;T(x,L.f.text,ff(700,"Fredoka"),15*u,0,0,W*.66,{lh:.9,maxH:H*.62});x.restore()}},

/* ================= WEATHER ================= */
temp:{name:"Temperature",cat:"weather",r:1,w:.34,paper:"#8EC5E8",ink:"#14305A",f:{title:"21°",text:"Sunny"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,3.5*u);ico(x,"sun",W*.7,H*.28,13*u,"#F7C843");x.fillStyle=L.ink;T(x,L.f.title,ff(400,"Bowlby One"),30*u,c,H*.53,W*.72);S(x,L.f.text,SANS,6*u,c,H*.77,1.2*u,W*.6)}},
rainy:{name:"Rain cloud",cat:"weather",r:.84,w:.44,paper:"#D9E5EF",ink:"#1E2F5C",f:{text:"Rainy day\nmood"},big:["text"],
  draw(x,W,H,L){const u=W/100,b=3*u,cl=[[.28,.42,.2],[.5,.3,.25],[.72,.42,.2],[.5,.52,.2],[.2,.55,.14],[.8,.55,.14]],dr=[[.3,.86],[.5,.92],[.7,.86]];
    cut(x,()=>{x.moveTo(W*.2,H*.69);x.lineTo(W*.8,H*.69);cl.forEach(([a,c2,r])=>{x.moveTo(a*W+r*W,c2*H);x.arc(a*W,c2*H,r*W,0,7)});x.moveTo(W*.14,H*.6);x.rect(W*.14,H*.55,W*.72,H*.14)},L.paper,b);
    dr.forEach(([a,c2])=>cut(x,()=>{const cx=W*a,cy=H*c2,s=4.5*u;x.moveTo(cx,cy-s*1.9);x.bezierCurveTo(cx+s*.4,cy-s,cx+s,cy-s*.3,cx+s,cy+s*.2);x.arc(cx,cy+s*.2,s,0,PI);x.bezierCurveTo(cx-s,cy-s*.3,cx-s*.4,cy-s,cx,cy-s*1.9)},"#5B8BD0",2*u));
    x.fillStyle=L.ink;T(x,L.f.text,CAV,15*u,W/2,H*.46,W*.66,{lh:.9,maxH:H*.36})}},
forecast:{name:"Forecast",cat:"weather",r:.62,w:.54,paper:"#FFFFFF",ink:"#1E2F5C",f:{top:"Weekend forecast",d1:"Sat 18°",d2:"Sun 15°",d3:"Mon 11°"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,8*u),L.paper,0);x.fillStyle=L.ink;S(x,L.f.top,SANS,5*u,W/2,H*.15,1.1*u,W*.84);line(x,()=>{x.moveTo(8*u,H*.26);x.lineTo(W-8*u,H*.26)},L.ink+"33",.5*u);
    [["sun","#F2A93B","d1"],["partsun","#7BA7D9","d2"],["rain","#5B8BD0","d3"]].forEach(([s,c,k],i)=>{const cx=W*(.2+i*.3);ico(x,s,cx,H*.52,11*u,c);x.fillStyle=L.ink;T(x,L.f[k],SANS,6*u,cx,H*.82,W*.28)})}},
sunsout:{name:"Sunshine",cat:"weather",r:1,w:.36,paper:"#F7C843",ink:"#B5461F",f:{text:"Sun's\nout"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>{x.arc(c,c,32*u,0,7);for(let k=0;k<12;k++){const a=k*PI/6;x.moveTo(c+Math.cos(a-.12)*30*u,c+Math.sin(a-.12)*30*u);x.lineTo(c+Math.cos(a)*46*u,c+Math.sin(a)*46*u);x.lineTo(c+Math.cos(a+.12)*30*u,c+Math.sin(a+.12)*30*u);x.closePath()}},L.paper,2.5*u);
    x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Shrikhand"),15*u,c,c,W*.48,{lh:.92,maxH:H*.42})}},
cosy:{name:"Umbrella pill",cat:"weather",r:.34,w:.56,paper:"#3A5BA0",ink:"#FFFFFF",f:{text:"100% chance\nof cosy"},big:["text"],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,H),L.paper,2*u);ico(x,"umbrella",W*.19,H*.5,9*u,L.ink);x.fillStyle=L.ink;T(x,L.f.text,SANS,8*u,W*.58,H*.5,W*.58,{lh:1.05,maxH:H*.66})}},
letitsnow:{name:"Snow badge",cat:"weather",r:1,w:.34,paper:"#DCEBF5",ink:"#1E2F5C",f:{text:"Let it\nsnow"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>wavy(x,c,c,44*u,2.6*u,14),L.paper,2.5*u);ico(x,"snowflake",c,H*.27,8*u,L.ink);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Young Serif"),15*u,c,H*.6,W*.6,{lh:.95,maxH:H*.42})}},

/* ================= SOCIALS ================= */
linkbio:{name:"Speech bubble",cat:"socials",hidden:true,r:.6,w:.44,paper:"#FFFFFF",ink:"#111111",f:{text:"Link in bio"},big:[],
  draw(x,W,H,L){const u=W/100,P=()=>{RR(x,3*u,3*u,W-6*u,H*.72,10*u);x.moveTo(W*.36,H*.72);x.lineTo(W*.16,H-3*u);x.lineTo(W*.22,H*.72)};line(x,P,L.ink,3.2*u);cut(x,P,L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,BLK,11*u,W/2,3*u+H*.36,W*.8)}},
likes:{name:"Like count",cat:"socials",r:.5,w:.34,paper:"#FF3040",ink:"#FFFFFF",f:{text:"1.2K"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>{RR(x,2*u,2*u,W-4*u,H*.74,10*u);x.moveTo(W*.42,H*.74);x.lineTo(W*.5,H-3*u);x.lineTo(W*.58,H*.74)},L.paper,0);x.fillStyle=L.ink;x.beginPath();heart(x,W*.27,2*u+H*.36,9*u);x.fill();T(x,L.f.text,ff(700,"DM Sans"),20*u,W*.62,2*u+H*.37,W*.5)}},
follow:{name:"Follow button",cat:"socials",hidden:true,r:.3,w:.4,paper:"#3797F0",ink:"#FFFFFF",f:{text:"Follow"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,7*u),L.paper,2*u);x.fillStyle=L.ink;T(x,"+ "+L.f.text,SANS,13*u,W/2,H/2,W*.8)}},
newpost:{name:"New post",cat:"socials",hidden:true,r:1,w:.34,paper:"#FF5FA2",ink:"#FFFFFF",f:{text:"New\npost!"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>burst(x,c,c,46*u,34*u,12),L.paper,3*u);x.save();x.translate(c,c+2*u);x.rotate(-.12);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),ff(400,"Luckiest Guy"),20*u,0,0,W*.56,{lh:.92,maxH:H*.5});x.restore()}},
dms:{name:"DM pill",cat:"socials",hidden:true,r:.4,w:.5,paper:"#111111",ink:"#F2DD6E",f:{text:"Slide into\nmy DMs"},big:["text"],rot:4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,H),L.paper,2*u);x.save();x.translate(W*.2,H/2);x.rotate(-.35);x.fillStyle=L.ink;x.beginPath();poly(x,[[0,.5],[1,0],[.62,1],[.45,.62]],-8*u,-7*u,16*u,14*u);x.fill();x.restore();x.fillStyle=L.ink;T(x,L.f.text,BLK,9*u,W*.6,H/2,W*.56,{lh:1.02,maxH:H*.6})}},
tapmore:{name:"Tap for more",cat:"socials",hidden:true,r:.28,w:.48,paper:"#F2DD6E",ink:"#111111",f:{text:"Tap for more"},big:[],rot:-3,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,6*u),L.paper,2*u);x.fillStyle=L.ink;T(x,L.f.text,SANS,11*u,W*.44,H/2,W*.66);line(x,()=>{x.moveTo(W*.84,H*.32);x.lineTo(W*.9,H*.5);x.lineTo(W*.84,H*.68)},L.ink,2*u)}},
mention:{name:"Mention",cat:"socials",hidden:true,r:.26,w:.46,paper:"#FFFFFF",ink:"#D62976",f:{text:"@yourname"},big:[],rot:0,noInk:true,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,5*u),L.paper,0);const g=x.createLinearGradient(W*.1,0,W*.9,0);g.addColorStop(0,"#F58529");g.addColorStop(.5,"#DD2A7B");g.addColorStop(1,"#8134AF");x.fillStyle=g;T(x,String(L.f.text).toUpperCase(),BLK,11*u,W/2,H/2,W*.84)}},

/* ---- socials v2: like, live, follow, friends, invited, streaming, binge ---- */
ransom:{name:"Cut-out letters",cat:"socials",r:.56,w:.6,paper:null,ink:"#111111",f:{text:"Follow me"},big:[],noInk:true,rot:-3,
  draw(x,W,H,L){const u=W/100,words=String(L.f.text||" ").toUpperCase().split(/\s+/).filter(Boolean),ls=[];words.forEach(w=>{const l=ls[ls.length-1];if(l&&(l+" "+w).length<=8&&ls.length)ls[ls.length-1]=l+" "+w;else ls.push(w)});const lines=ls.slice(0,3),n=Math.max(...lines.map(l=>l.length));
    const px=Math.min((W*.96)/(n*.86),(H*.94)/(lines.length*1.22)),seed=[...L.f.text].reduce((a,c)=>a+c.charCodeAt(0),7),r=rnd(seed);
    const FS=[BLK,ff(400,"Abril Fatface"),ff(400,"Bagel Fat One"),ff(400,"Young Serif"),ff(400,"Anton"),ff(400,"Rye"),ff(400,"Shrikhand"),SANS],PA=[["#F4EEDC","#111"],["#111","#F4EEDC"],["#E4322B","#FFF"],["#F6D23C","#111"],["#F5A3C7","#B3122E"],["#2F55E8","#FFF"],["#FFFFFF","#E4322B"],["#C9E265","#111"]];
    lines.forEach((ln,li)=>{const cy=H/2+(li-(lines.length-1)/2)*px*1.22;let X=W/2-ln.length*px*.86/2;[...ln].forEach(ch=>{if(ch===" "){X+=px*.86;return}const cx=X+px*.43,[pc,ic]=PA[Math.floor(r()*PA.length)],f=FS[Math.floor(r()*FS.length)],a=(r()-.5)*.36,sz=px*(.86+r()*.22);
      x.save();x.translate(cx,cy+(r()-.5)*px*.12);x.rotate(a);x.shadowColor="rgba(0,0,0,.28)";x.shadowBlur=px*.08;x.shadowOffsetY=px*.04;x.beginPath();torn(x,-sz*.42,-sz*.56,sz*.84,sz*1.1,Math.floor(r()*999),sz*.06);x.fillStyle=pc;x.fill();x.shadowColor="transparent";
      x.fillStyle=ic;x.font=f(sz*.74);x.textAlign="center";x.textBaseline="middle";const w=x.measureText(ch).width;if(w>sz*.72)x.font=f(sz*.74*sz*.72/w);x.fillText(ch,0,sz*.04);x.restore();X+=px*.86})})}},
receipt:{name:"Receipt",cat:"socials",r:1.5,w:.3,paper:"#F7F5EF",ink:"#222222",f:{top:"Weekend recap",text:"Likes 1.2K\nComments 86\nNew friends 3\nRegrets 0",bottom:"Thank you, come again"},big:["text"],rot:4,
  draw(x,W,H,L){const u=W/100,t=3.4*u,P=()=>{x.moveTo(0,t);for(let i=0;i<=14;i++)x.lineTo(i*W/14,i%2?0:t);for(let i=14;i>=0;i--)x.lineTo(i*W/14,H-(i%2?0:t));x.closePath()};cut(x,P,L.paper,0);x.fillStyle=L.ink;x.textBaseline="middle";
    x.font=MONO(6.4*u);x.textAlign="center";x.fillText(String(L.f.top).toUpperCase(),W/2,12*u,W-12*u);x.font=MONO(4.4*u);x.fillText("24.11 \u00b7 22:04 \u00b7 #0042",W/2,20*u);x.fillText("- - - - - - - - - - - - -",W/2,27*u);
    const ls=String(L.f.text).split("\n").slice(0,7);x.font=MONO(5.2*u);ls.forEach((ln,i)=>{const y=36*u+i*9*u,k=ln.lastIndexOf(" "),a=k>0?ln.slice(0,k):ln,b=k>0?ln.slice(k+1):"";x.textAlign="left";x.fillText(a.toUpperCase(),7*u,y,W*.6);x.textAlign="right";x.fillText(b.toUpperCase(),W-7*u,y);const aw=Math.min(x.measureText(a.toUpperCase()).width,W*.6),bw=x.measureText(b.toUpperCase()).width;x.save();x.globalAlpha=.5;x.textAlign="left";let d=7*u+aw+2*u;while(d<W-7*u-bw-3*u){x.fillText(".",d,y);d+=2.4*u}x.restore()});
    const yb=36*u+ls.length*9*u;x.textAlign="center";x.fillText("- - - - - - - - - - - - -",W/2,yb);x.font=MONO(6*u);x.textAlign="left";x.fillText("TOTAL",7*u,yb+9*u);x.textAlign="right";x.fillText("VIBES",W-7*u,yb+9*u);
    const r=rnd(8);let a=10*u;while(a<W-10*u){const w=(r()<.5?.6:1.4)*u;x.fillRect(a,H-30*u,w,12*u);a+=w+(.6+r()*1)*u}x.font=MONO(3.8*u);x.textAlign="center";x.fillText(String(L.f.bottom).toUpperCase(),W/2,H-11*u,W-10*u)}},
comment:{name:"Comment",cat:"socials",r:.36,w:.6,paper:"#FFFFFF",ink:"#111111",f:{top:"yourfriend",text:"obsessed with this!!"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>torn(x,2*u,2*u,W-4*u,H-4*u,51,2.6*u),L.paper,0);const g=x.createLinearGradient(6*u,H*.2,20*u,H*.6);g.addColorStop(0,"#F58529");g.addColorStop(.5,"#DD2A7B");g.addColorStop(1,"#8134AF");x.fillStyle=g;x.beginPath();x.arc(14*u,H*.42,7*u,0,7);x.fill();x.fillStyle="#E9E2D3";x.beginPath();x.arc(14*u,H*.42,5.6*u,0,7);x.fill();x.fillStyle="#9A8F7C";T(x,String(L.f.top||"?")[0].toUpperCase(),SANS,6*u,14*u,H*.43,8*u);
    x.fillStyle=L.ink;x.textAlign="left";x.textBaseline="middle";x.font=SANS(5.2*u);x.fillText(L.f.top,25*u,H*.3,W*.56);x.font=ff(500,"DM Sans")(6.4*u);const p=fit(x,L.f.text,ff(500,"DM Sans"),6.4*u,W*.62);x.font=ff(500,"DM Sans")(p);x.fillText(L.f.text,25*u,H*.52);x.fillStyle="#8A8A8A";x.font=SANS(4*u);x.fillText("Reply \u00b7 2m \u00b7 128 likes",25*u,H*.74);
    x.save();x.strokeStyle="#E4322B";x.fillStyle="#E4322B";x.beginPath();heart(x,W-10*u,H*.46,3.8*u);x.fill();x.restore()}},
doodle:{name:"Marker doodle",cat:"socials",r:.62,w:.46,paper:null,ink:"#FFFFFF",f:{text:"tap here!"},big:[],noShadow:true,rot:-6,
  draw(x,W,H,L){const u=W/100,sh="rgba(0,0,0,.35)";const go=(col,o)=>{x.save();x.translate(o,o);x.fillStyle=col;x.save();x.translate(W*.4,H*.3);x.rotate(-.08);T(x,L.f.text,ff(400,"Gochi Hand"),18*u,0,0,W*.76);x.restore();
      line(x,()=>{x.moveTo(W*.24,H*.5);x.bezierCurveTo(W*.2,H*.78,W*.5,H*.92,W*.82,H*.78);x.moveTo(W*.82,H*.78);x.lineTo(W*.72,H*.7);x.moveTo(W*.82,H*.78);x.lineTo(W*.73,H*.88)},col,2.4*u);
      line(x,()=>{for(let i=0;i<=40;i++){const a=i/40*PI*2.15,rr=1+(i%7)*.01;x.lineTo(W*.86+Math.cos(a)*9*u*rr,H*.5+Math.sin(a)*7*u*rr)}},col,1.4*u);x.restore()};go(sh,.8*u);go(L.ink,0)}},
riso:{name:"Riso print",cat:"socials",r:.66,w:.42,paper:"#F4EEDC",ink:"#FF48B0",f:{text:"Live\nnow"},big:["text"],rot:5,
  draw(x,W,H,L){const u=W/100;cut(x,()=>torn(x,3*u,3*u,W-6*u,H-6*u,91,3.4*u),L.paper,0);const t=String(L.f.text).toUpperCase(),o={lh:.86,maxH:H*.76};x.save();x.globalCompositeOperation="multiply";
    x.fillStyle="#2F7BE8";T(x,t,BLK,28*u,W/2+1.8*u,H/2+1.4*u,W*.8,o);x.fillStyle=L.ink;T(x,t,BLK,28*u,W/2,H/2,W*.8,o);x.restore();x.save();x.globalCompositeOperation="source-atop";x.globalAlpha=.25;halftone(x,0,0,W,H,1.8*u,L.paper,.6,.2);x.restore()}},
masking:{name:"Masking tape",cat:"socials",r:.2,w:.56,paper:"#E9DDBF",ink:"#2A2A2A",f:{text:"binge watching..."},big:[],rot:-7,
  draw(x,W,H,L){const u=W/100,r=rnd(17);x.save();x.globalAlpha=.92;cut(x,()=>{x.moveTo(1*u,0);x.lineTo(W-2*u,0);for(let i=0;i<=8;i++)x.lineTo(W-(i%2?3:0)*u-r()*u,i*H/8);x.lineTo(1*u,H);for(let i=8;i>=0;i--)x.lineTo((i%2?2.6:0)*u+r()*u,i*H/8);x.closePath()},L.paper,0);x.restore();
    x.save();x.globalAlpha=.1;line(x,()=>{for(let i=1;i<4;i++){x.moveTo(4*u,H*i/4);x.lineTo(W-4*u,H*i/4)}},"#000",.3*u);x.restore();x.fillStyle=L.ink;T(x,L.f.text,ff(700,"Caveat"),H*.62,W/2,H*.54,W*.86)}},
closefriends:{name:"Close friends",cat:"socials",r:.3,w:.5,paper:"#2BB24C",ink:"#FFFFFF",f:{text:"Close friends"},big:[],rot:3,
  draw(x,W,H,L){const u=W/100;cut(x,()=>torn(x,2*u,2*u,W-4*u,H-4*u,63,2.4*u),L.paper,0);x.fillStyle=L.ink;x.beginPath();x.arc(H*.5+1*u,H/2,H*.32,0,7);x.fill();x.fillStyle=L.paper;x.beginPath();burst(x,H*.5+1*u,H/2,H*.22,H*.09,5);x.fill();x.fillStyle=L.ink;T(x,L.f.text,SANS,10*u,H+W*.34,H/2,W-H-10*u)}},

tapestrip:{name:"Tape label",cat:"socials",r:.17,w:.62,paper:"#F4EEDC",ink:"#111111",f:{text:"More likes"},big:[],rot:-14,
  draw(x,W,H,L){const u=W/100,r=rnd(9);cut(x,()=>{x.moveTo(1*u,0);x.lineTo(W-1*u,0);for(let i=0;i<=6;i++)x.lineTo(W-(r()*1.6)*u,i*H/6);x.lineTo(1*u,H);for(let i=6;i>=0;i--)x.lineTo((r()*1.6)*u,i*H/6);x.closePath()},L.paper,0);x.fillStyle=L.ink;italic(x,()=>T(x,String(L.f.text).toUpperCase(),BLK,H*.66,W/2+H*.1,H*.54,W*.88))}},
peace:{name:"Peace hand",cat:"socials",r:1.12,w:.28,paper:"#A8F07A",ink:"#1B4D2B",f:{},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100,lw=3.2*u,I=L.ink,fing=(cx,cy,a,len)=>rot(x,cx,cy,a,()=>RR(x,-8*u,-len,16*u,len+8*u,8*u));
    const parts=[fing(40*u,62*u,-.2,52*u),fing(60*u,62*u,.2,50*u),()=>x.arc(73*u,70*u,10*u,0,7),()=>x.arc(70*u,88*u,9*u,0,7),()=>RR(x,26*u,56*u,52*u,50*u,15*u),rot(x,30*u,78*u,-.5,()=>RR(x,-14*u,-8*u,40*u,16*u,8*u))];
    union(x,parts,L.paper,I,lw);line(x,()=>{x.moveTo(64*u,70*u);x.quadraticCurveTo(70*u,79*u,79*u,78*u);x.moveTo(62*u,88*u);x.lineTo(66*u,92*u)},I,lw);line(x,()=>{x.save();x.translate(30*u,78*u);x.rotate(-.5);RR(x,-14*u,-8*u,40*u,16*u,8*u);x.restore()},I,lw);
    x.fillStyle=L.paper;x.save();x.translate(30*u,78*u);x.rotate(-.5);x.fillRect(-12*u,-6.2*u,30*u,8*u);x.restore();line(x,()=>{x.moveTo(50*u,56*u);x.lineTo(50*u,64*u)},I,lw*.8)}},
torn:{name:"Torn paper",cat:"socials",r:.62,w:.44,paper:"#F5A3C7",ink:"#D7263D",f:{text:"binge\nmode"},big:["text"],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>torn(x,4*u,4*u,W-8*u,H-8*u,21,5*u),mix(L.paper,"#FFFFFF",.6),0);cut(x,()=>torn(x,7*u,7*u,W-14*u,H-14*u,4,4*u),L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Bagel Fat One"),24*u,W/2,H*.5,W*.76,{lh:.82,maxH:H*.7})}},
torn2:{name:"Torn label",cat:"socials",r:.66,w:.4,paper:"#F6D23C",ink:"#1F6B3A",f:{text:"Don't\nstop\nnow"},big:["text"],rot:4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>torn(x,4*u,4*u,W-8*u,H-8*u,33,5*u),mix(L.paper,"#FFFFFF",.55),0);cut(x,()=>torn(x,7*u,7*u,W-14*u,H-14*u,12,4*u),L.paper,0);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),ff(400,"Cherry Bomb One"),22*u,W/2,H*.52,W*.74,{lh:.82,maxH:H*.74})}},
livestream:{name:"Live streaming",cat:"socials",r:.36,w:.5,paper:"#FFFFFF",ink:"#111111",f:{top:"Live",text:"Streaming"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,R="#E8322E";cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,7*u),L.paper,0);cut(x,()=>{RR(x,7*u,H/2-9*u,22*u,18*u,4.5*u);x.moveTo(27*u,H/2);x.lineTo(36*u,H/2-8*u);x.lineTo(36*u,H/2+8*u);x.closePath()},R,0);
    x.fillStyle="#FFFFFF";x.beginPath();poly(x,[[0,0],[1,.5],[0,1]],15*u,H/2-5*u,8*u,10*u);x.fill();
    italic(x,()=>{x.fillStyle=R;x.font=BLK(12*u);x.textAlign="left";x.textBaseline="alphabetic";x.fillText(String(L.f.top).toUpperCase(),44*u+H*.1,H*.5);x.fillStyle=L.ink;const p=fit(x,String(L.f.text).toUpperCase(),BLK,8*u,W-50*u);x.font=BLK(p);x.fillText(String(L.f.text).toUpperCase(),44*u+H*.16,H*.5+p*1.1)})}},
livebadge:{name:"Live badge",cat:"socials",hidden:true,r:.42,w:.26,paper:"#FF2D55",ink:"#FFFFFF",f:{text:"Live"},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,3*u,3*u,W-6*u,H-6*u,7*u),L.paper,3*u);x.fillStyle=L.ink;x.beginPath();x.arc(20*u,H/2,5*u,0,7);x.fill();line(x,()=>x.arc(20*u,H/2,9*u,-.9,.9),L.ink,2*u);line(x,()=>x.arc(20*u,H/2,9*u,PI-.9,PI+.9),L.ink,2*u);T(x,String(L.f.text).toUpperCase(),BLK,18*u,W*.62,H*.53,W*.56)}},
nametag:{name:"Name tag",cat:"socials",r:.66,w:.46,paper:"#E4322B",ink:"#111111",f:{top:"Hello, I'm",text:"Invited"},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,6*u),L.paper,2*u);cut(x,()=>RR(x,6*u,H*.36,W-12*u,H*.52,2*u),"#FFFFFF",0);x.fillStyle="#FFFFFF";S(x,L.f.top,BLK,9*u,W/2,H*.2,.8*u,W*.84);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Kaushan Script"),15*u,W/2,H*.62,W*.8)}},
eyes:{name:"Googly eyes",cat:"socials",r:.72,w:.24,paper:"#FFFFFF",ink:"#111111",f:{},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;union(x,[()=>x.ellipse(30*u,H/2,24*u,30*u,0,0,7),()=>x.ellipse(70*u,H/2,24*u,30*u,0,0,7)],L.paper,L.ink,4*u);x.fillStyle=L.ink;[[34,0],[74,0]].forEach(([a])=>{x.beginPath();x.ellipse(a*u,H/2+3*u,10*u,12*u,0,0,7);x.fill()});x.fillStyle="#FFFFFF";[[37],[77]].forEach(([a])=>{x.beginPath();x.arc(a*u,H/2-1*u,3*u,0,7);x.fill()})}},
flame:{name:"Flame",cat:"socials",r:1.2,w:.2,paper:"#FF6A1F",ink:"#FFC93C",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,F1=(s,oy)=>{x.moveTo(50*u,H*(.04+oy));x.bezierCurveTo(70*u,H*(.22+oy),95*u*s+50*u*(1-s),H*.45,90*u*s+50*u*(1-s),H*.68);x.bezierCurveTo(88*u*s+50*u*(1-s),H*.9,70*u,H*.96,50*u,H*.96);x.bezierCurveTo(30*u,H*.96,12*u*s+50*u*(1-s),H*.9,10*u*s+50*u*(1-s),H*.68);x.bezierCurveTo(8*u*s+50*u*(1-s),H*.5,24*u*s+50*u*(1-s),H*.4,32*u*s+50*u*(1-s),H*(.3+oy*.5));x.bezierCurveTo(36*u,H*(.42+oy*.3),44*u,H*(.4+oy*.3),44*u,H*(.3+oy*.2));x.bezierCurveTo(44*u,H*(.2+oy),48*u,H*(.1+oy),50*u,H*(.04+oy));x.closePath()};
    x.save();x.translate(50*u,H*.95);x.scale(.92,.92);x.translate(-50*u,-H*.95);cut(x,()=>F1(1,0),L.paper,4*u);cut(x,()=>{x.save();x.translate(50*u,H*.95);x.scale(.55,.55);x.translate(-50*u,-H*.95);F1(1,.1);x.restore()},L.ink,0);x.restore()}},
eyeglobe:{name:"Globe with eyes",cat:"socials",hidden:true,r:1,w:.26,paper:"#FFFFFF",ink:"#2F55E8",f:{},big:[],rot:6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.arc(46*u,54*u,40*u,0,7),L.paper,3*u);ico(x,"globe",46*u,54*u,38*u,L.ink);union(x,[()=>x.ellipse(58*u,28*u,11*u,14*u,0,0,7),()=>x.ellipse(79*u,28*u,11*u,14*u,0,0,7)],"#FFFFFF","#111",2.4*u);x.fillStyle="#111";[61,82].forEach(a=>{x.beginPath();x.arc(a*u,32*u,5.5*u,0,7);x.fill()})}},
ilove:{name:"I heart my",cat:"socials",hidden:true,r:.5,w:.48,paper:null,ink:"#111111",f:{text:"My friends"},big:[],noShadow:true,rot:-3,
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.ink;x.lineJoin="round";x.font=BLK(22*u);x.textAlign="left";x.textBaseline="middle";x.strokeStyle="#FFFFFF";x.lineWidth=4*u;x.strokeText("I",33*u,H*.3);x.fillText("I",33*u,H*.3);
    cut(x,()=>heart(x,58*u,H*.3,12*u),"#E0313F",2*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,15*u,W/2,H*.74,W*.94,{stroke:"#FFFFFF",sw:4*u})}},
followcur:{name:"Follow pill",cat:"socials",hidden:true,r:.4,w:.42,paper:"#FFFFFF",ink:"#111111",f:{text:"Follow"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,13*u,8*u,W-16*u,H-14*u,H),L.paper,2.5*u);line(x,()=>RR(x,16*u,11*u,W-22*u,H-20*u,H),L.ink,1.6*u);x.fillStyle=L.ink;T(x,L.f.text,SANS,12*u,13*u+(W-16*u)/2,8*u+(H-14*u)/2,W*.6);
    const C=()=>poly(x,[[0,0],[0,1],[.28,.74],[.48,1.1],[.62,1.02],[.44,.68],[.8,.66]],3*u,2*u,9*u,12*u);cut(x,C,L.ink,1.4*u)}},
ringtext:{name:"Circle text",cat:"socials",hidden:true,r:1,w:.3,paper:"#FFFFFF",ink:"#111111",f:{text:"Friends & co. \u00b7 Friends & co. \u00b7 "},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,0);x.fillStyle=L.ink;x.font=ff(400,"Young Serif")(10*u);ring(x,L.f.text,c,c,34*u);x.beginPath();heart(x,c,c+1*u,6*u);x.fill()}},
keynote:{name:"Key caps note",cat:"socials",hidden:true,r:.62,w:.44,paper:"#E9F56B",ink:"#111111",f:{text:"Please like\n& subscribe",code:"LIKE"},big:["text"],rot:6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,7*u),L.paper,0);line(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,7*u),L.ink,1.2*u);x.fillStyle=L.ink;T(x,L.f.text,SANS,10*u,10*u,H*.34,W*.8,{align:"left",lh:1.05,maxH:H*.4});
    [...String(L.f.code).replace(/\s/g,"").toUpperCase()].slice(0,6).forEach((ch,i)=>{const X=10*u+i*13*u,Y=H*.62;line(x,()=>RR(x,X,Y,11*u,11*u,2.4*u),L.ink,1*u);x.fillStyle=L.ink;T(x,ch,SANS,6.4*u,X+5.5*u,Y+5.8*u,9*u)})}},
friendsarch:{name:"Arch badge",cat:"socials",r:.58,w:.46,paper:"#F3A6D8",ink:"#1A1A1A",f:{text:"Best friends"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2,cy=H-12*u,R1=42*u,R2=23*u,Rm=(R1+R2)/2,w=(R1-R2)/2,P=()=>{x.arc(c,cy,R1,PI,0);x.arc(c+Rm,cy,w,0,PI);x.arc(c,cy,R2,0,PI,true);x.arc(c-Rm,cy,w,0,PI);x.closePath()};
    union(x,[P],L.paper,L.ink,1.6*u);x.fillStyle=L.ink;const t=String(L.f.text).toUpperCase(),sp=arcFit(x,t,BLK,9*u,Rm,2.1,.8*u);arcT(x,t,c,cy,Rm,-PI/2,sp,false);[[-1],[1]].forEach(([s])=>ico(x,"star",c+s*Rm*Math.cos(.28),cy-Rm*Math.sin(.28),2.6*u,L.ink))}},
antisocial:{name:"Script oval",cat:"socials",hidden:true,r:.42,w:.5,paper:"#2F55E8",ink:"#FFFFFF",f:{top:"anti-social but",text:"always invited"},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.ellipse(W/2,H/2,W/2-1*u,H/2-1*u,0,0,7),L.paper,0);x.fillStyle=L.ink;T(x,L.f.top,ff(400,"Young Serif"),8*u,W/2,H*.36,W*.7);T(x,L.f.text,ff(400,"Satisfy"),12*u,W/2,H*.62,W*.74)}},
invite:{name:"Invitation",cat:"socials",r:.6,w:.48,paper:"#1E2440",ink:"#F4E3C1",f:{top:"You're",text:"invited",bottom:"Movie night \u00b7 Fri 8 pm"},big:[],rot:4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>notch(x,0,0,W,H,7*u),L.paper,0);x.save();x.setLineDash([1.4*u,1.4*u]);line(x,()=>notch(x,5*u,5*u,W-10*u,H-10*u,5*u),L.ink,.6*u);x.restore();x.fillStyle=L.ink;S(x,L.f.top,SANS,5.4*u,W/2,H*.24,1.6*u,W*.6);
    T(x,L.f.text,ff(400,"Great Vibes"),22*u,W/2,H*.5,W*.8);S(x,L.f.bottom,SANS,4.2*u,W/2,H*.78,.8*u,W*.78);[.24,.76].forEach(a=>sparkle(x,W*a,H*.24,2.4*u,L.ink,.6*u))}},
/* ================= URBAN ================= */
cityclub:{name:"Run club box",cat:"urban",hidden:true,r:.78,w:.36,paper:"#111111",ink:"#FFFFFF",f:{top:"Antwerp run club",title:"ANT"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,4*u),L.paper,2*u);x.fillStyle=L.ink;S(x,L.f.top,SANS,5.6*u,W/2,H*.2,1*u,W*.84);line(x,()=>RR(x,14*u,H*.34,W-28*u,H*.5,2*u),L.ink,2*u);x.fillStyle=L.ink;T(x,L.f.title,BEB,34*u,W/2,H*.6,W*.6)}},
sundown:{name:"Sundown club",cat:"urban",hidden:true,r:.6,w:.48,paper:"#F4F1EA",ink:"#E2552B",f:{top:"Sun down",title:"Social club"},big:[],rot:6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,2*u),L.paper,2*u);x.fillStyle=L.ink;T(x,L.f.top,SER,15*u,W/2,H*.26,W*.84);x.save();x.beginPath();x.rect(0,0,W,H*.78);x.clip();x.beginPath();x.arc(W/2,H*.78,15*u,PI,0);x.fill();x.restore();
    x.fillStyle=L.paper;[0,1,2].forEach(i=>x.fillRect(W*.3,H*(.62+i*.055),W*.4,1.2*u));x.fillStyle=L.ink;T(x,L.f.title,ff(400,"Yellowtail"),11*u,W/2,H*.88,W*.8)}},
slowsunday:{name:"Club circle",cat:"urban",hidden:true,r:1,w:.34,paper:"#F2DD6E",ink:"#1E2F5C",f:{top:"Slow sunday runs",title:"26"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),L.paper,2.5*u);x.fillStyle=L.ink;const t=String(L.f.top).toUpperCase(),sp=arcFit(x,t,SANS,8*u,35*u,3.6,1*u);arcT(x,t,c,c,35*u,-PI/2,sp,false);
    x.fillStyle=L.ink;x.beginPath();x.arc(c,c+3*u,18*u,0,7);x.fill();x.fillStyle=L.paper;T(x,L.f.title,BEB,20*u,c,c+4*u,W*.3)}},
triclub:{name:"Triangle",cat:"urban",hidden:true,r:.9,w:.36,paper:"#111111",ink:"#FF6A2B",f:{title:"Run club",bottom:"Amsterdam"},big:[],
  draw(x,W,H,L){const u=W/100,b=2*u;cut(x,()=>poly(x,[[.5,.04],[.97,.96],[.03,.96]],0,0,W,H),L.paper,b);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),BLK,9*u,W/2,H*.62,W*.5);S(x,"× × ×",SANS,6*u,W/2,H*.45,1*u);S(x,L.f.bottom,SANS,4.6*u,W/2,H*.78,1*u,W*.66)}},
nighttag:{name:"Bold tag",cat:"urban",hidden:true,r:1.3,w:.28,paper:"#FF5A1F",ink:"#111111",f:{title:"Night\nriders"},big:["title"],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,8*u),L.paper,2.5*u);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),BEB,34*u,W/2,H*.62,W*.8,{lh:.9,maxH:H*.62});ico(x,"bolt",W/2,H*.2,11*u,L.ink)}},
schedule:{name:"Timetable",cat:"urban",hidden:true,r:.56,w:.5,paper:"#FFFFFF",ink:"#111111",f:{t1:"12:30",t2:"13:00",t3:"13:30",text:"Lunch run crew"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,5*u),L.paper,0);x.fillStyle=L.ink;["t1","t2","t3"].forEach((k,i)=>{const y=H*(.2+i*.3);x.font=SANS(5.4*u);x.textAlign="left";x.textBaseline="middle";x.fillText(L.f[k],7*u,y);line(x,()=>{x.moveTo(25*u,y);x.lineTo(W-6*u,y)},L.ink+"55",.4*u)});
    cut(x,()=>RR(x,27*u,H*.3,W-34*u,H*.36,2.5*u),"#B8A9F5",0);x.fillStyle=L.ink;T(x,L.f.text,SANS,7*u,27*u+(W-34*u)/2,H*.48,W-42*u)}},
nextstop:{name:"Metro sign",cat:"urban",hidden:true,r:.4,w:.56,paper:"#1E2F5C",ink:"#FFFFFF",f:{top:"Next stop",title:"Weekend"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,3*u),L.paper,2*u);x.fillStyle=L.ink;x.textAlign="left";x.font=SANS(5*u);x.textBaseline="middle";x.fillText(String(L.f.top).toUpperCase(),23*u,H*.3);
    const p=fit(x,L.f.title,SANS,15*u,W*.68);x.font=SANS(p);x.fillText(L.f.title,23*u,H*.6);[["#E0412F",.32],["#F2B33D",.5],["#3FA34D",.68]].forEach(([c,y])=>{x.fillStyle=c;x.beginPath();x.arc(12*u,H*y,4*u,0,7);x.fill()});x.fillStyle=L.ink;x.fillRect(11.4*u,H*.32,1.2*u,H*.36)}},

/* ================= URBAN (wayfinding, city guides, signs) ================= */
wayfind:{name:"Airport sign",cat:"urban",r:1.18,w:.34,paper:"#FFD400",ink:"#111111",f:{title:"B",text:"Gates B1\u2013B12\nBaggage claim\nTaxi & trains",label:"Connecting flights",bottom:"250m"},big:["text"],rot:0,
  draw(x,W,H,L){const u=W/100,P=L.paper,I=L.ink;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,3*u),P,2*u);x.fillStyle=I;x.fillRect(7*u,7*u,22*u,22*u);x.fillStyle=P;T(x,L.f.title,SANS,19*u,18*u,18.5*u,18*u);arrow(x,36*u,18*u,6*u,-PI/2,I,2.2*u);
    x.fillStyle=I;x.font=SANS(4.6*u);x.textAlign="left";x.textBaseline="middle";String(L.f.text).split("\n").slice(0,4).forEach((t,i)=>{const y=10*u+i*6.4*u;x.lineWidth=.6*u;x.strokeStyle=I;x.strokeRect(45*u,y-1.8*u,3.6*u,3.6*u);x.fillText(t,51*u,y)});
    line(x,()=>{x.moveTo(7*u,35*u);x.lineTo(W-7*u,35*u)},I,.6*u);[[22,-PI*.75],[50,0],[78,-PI/4]].forEach(([cx,a])=>{x.fillStyle=I;x.beginPath();x.arc(cx*u,50*u,12*u,0,7);x.fill();arrow(x,cx*u,50*u,6*u,a,P,2.6*u)});
    x.fillStyle=I;x.fillRect(7*u,67*u,W-14*u,11*u);x.fillStyle=P;x.beginPath();x.arc(13.5*u,72.5*u,3.2*u,0,7);x.fill();x.fillStyle=I;T(x,"\u2708",SANS,4*u,13.5*u,72.8*u,5*u);x.fillStyle=P;x.font=SANS(5.4*u);x.textAlign="left";x.textBaseline="middle";x.fillText(L.f.label,20*u,72.8*u);
    x.fillStyle=I;const p=fit(x,L.f.bottom,SANS,22*u,W*.6);x.font=SANS(p);x.textAlign="left";x.fillText(L.f.bottom,7*u,H-17*u);arrow(x,W-17*u,H-17*u,7*u,-PI/4,I,3*u)}},
station:{name:"Station sign",cat:"urban",r:.7,w:.58,paper:"#1A1A1A",ink:"#FFFFFF",f:{title:"Central\nStation",code:"BDFMNQR",text:"Exit on Main Street"},big:["title"],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2.5*u,2.5*u,W-5*u,H-5*u,1*u),L.paper,2.5*u,"#1E4FBF");x.fillStyle=L.ink;x.fillRect(7*u,7*u,W-14*u,.5*u);
    const ls=String(L.f.title).split("\n").slice(0,2),p=fit(x,ls.join("\n"),SANS,10*u,W-16*u);x.font=SANS(p);x.textAlign="left";x.textBaseline="alphabetic";ls.forEach((t,i)=>x.fillText(t,8*u,10*u+p*.9+i*p*.98));
    const cs=[...String(L.f.code).replace(/\s/g,"")].slice(0,8),cy=10*u+p*.9+(ls.length-1)*p*.98+9*u,half=Math.ceil(cs.length/2);cs.forEach((c,i)=>{const cx=13.5*u+i*12*u;x.fillStyle=i<half&&cs.length>3?"#8E8E8E":"#F2F2F2";x.beginPath();x.arc(cx,cy,5.4*u,0,7);x.fill();x.fillStyle="#1A1A1A";T(x,c.toUpperCase(),SANS,6.6*u,cx,cy+.3*u,8*u)});
    x.fillStyle=L.ink;x.fillRect(7*u,H-15*u,W-14*u,.4*u);x.font=SANS(4.6*u);x.textAlign="left";x.textBaseline="middle";const t=String(L.f.text);x.fillText(t,8*u,H-9.5*u,W-16*u)}},
wink:{name:"Wink smiley",cat:"urban",r:1,w:.22,paper:"#F6C443",ink:"#111111",f:{},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,45*u,0,7),L.paper,3*u);line(x,()=>x.arc(c,c,40*u,0,7),L.ink,6*u);x.fillStyle=L.ink;x.beginPath();x.ellipse(39*u,40*u,3.6*u,6*u,0,0,7);x.fill();
    line(x,()=>{x.moveTo(57*u,41*u);x.quadraticCurveTo(62*u,35*u,67*u,40*u)},L.ink,4*u);line(x,()=>{x.moveTo(29*u,55*u);x.quadraticCurveTo(46*u,76*u,70*u,52*u)},L.ink,6*u)}},
smile:{name:"Smiley",cat:"urban",r:1,w:.22,paper:"#F5795C",ink:"#D9452E",f:{},big:[],rot:6,
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,45*u,0,7),L.paper,2.5*u);x.fillStyle=L.ink;[[38,38],[62,38]].forEach(([a,b])=>{x.beginPath();x.ellipse(a*u,b*u,3.4*u,7*u,0,0,7);x.fill()});line(x,()=>x.arc(c,c+2*u,27*u,.2*PI,.8*PI),L.ink,4*u);line(x,()=>{x.moveTo(21*u,58*u);x.lineTo(26*u,54*u);x.moveTo(79*u,58*u);x.lineTo(74*u,54*u)},L.ink,3*u)}},
highlight:{name:"Highlight label",cat:"urban",r:.42,w:.52,paper:"#B9C6F5",ink:"#111111",f:{top:"Antwerp",title:"with",text:"you"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,pd=3.6*u,t1=String(L.f.top).toUpperCase(),t2=String(L.f.title).toUpperCase(),t3=String(L.f.text).toUpperCase();let p=17*u;const m=q=>{x.font=SANS(q);return Math.max(x.measureText(t1).width+pd*2,x.measureText(t2).width+x.measureText(t3).width+pd*4.4)};while(m(p)>W-4*u&&p>3)p*=.95;p=Math.min(p,(H-5.2*u)/2.64);
    const rh=p*1.32,y1=H/2-rh-1.6*u,y2=H/2+1.6*u,X=2*u;x.font=SANS(p);x.textAlign="left";x.textBaseline="middle";const w1=x.measureText(t1).width+pd*2,w2=x.measureText(t2).width+pd*2,w3=x.measureText(t3).width+pd*2;
    cut(x,()=>RR(x,X,y1,w1,rh,1.6*u),L.paper,0);x.fillStyle=L.ink;x.fillText(t1,X+pd,y1+rh*.53);cut(x,()=>RR(x,X+w2*.5,y2,w2*.5+w3+pd*.4,rh,rh/2),L.paper,0);cut(x,()=>RR(x,X,y2,w2,rh,rh/2),L.ink,0);
    x.fillStyle=L.paper;x.fillText(t2,X+pd,y2+rh*.53);x.fillStyle=L.ink;x.fillText(t3,X+w2+pd*.6,y2+rh*.53)}},
cityguide:{name:"City guide",cat:"urban",r:1.32,w:.34,paper:"#2FA35A",ink:"#FFFFFF",f:{top:"Weekend guide",title:"Berlin"},big:[],rot:-5,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,1.2*u),L.paper,0);x.save();clip(x,()=>RR(x,0,0,W,H,1.2*u));x.fillStyle=L.ink;x.font=SANS(3.6*u);x.textAlign="left";x.textBaseline="middle";x.fillText(String(L.f.top).toUpperCase(),6*u,7*u);x.textAlign="right";x.fillText("No. 01",W-6*u,7*u);
    const nm=String(L.f.title);let ls=[nm,nm,nm],font=BLK;x.font=font(40*u);let p=Math.min(40*u,40*u*(W-10*u)/x.measureText(nm).width);
    if(p<20*u&&nm.length>4){const h2=Math.ceil(nm.length/2),a=nm.slice(0,h2),b=nm.slice(h2);ls=[a,b,a,b,a];x.font=font(40*u);p=Math.min(36*u,40*u*(W-10*u)/Math.max(x.measureText(a).width,x.measureText(b).width))}
    if(ls.length===3){const n=Math.max(3,Math.floor((H-30*u)/(p*.9)));ls=Array(n).fill(nm)}p=Math.min(p,(H-30*u)/(ls.length*.9));x.font=font(p);x.textAlign="left";x.textBaseline="alphabetic";ls.forEach((t,i)=>x.fillText(t,4*u,14*u+p*.78+i*p*.9));
    x.fillStyle="#FFFFFF";x.fillRect(6*u,H-16*u,18*u,11*u);x.fillStyle="#111";const r=rnd(5);let a=7.5*u;while(a<22.5*u){const w=(r()<.5?.5:1.1)*u;x.fillRect(a,H-14.5*u,w,7*u);a+=w+.6*u}x.restore()}},
ridemore:{name:"Bike badge",cat:"urban",r:1.1,w:.32,paper:"#F2E9D2",ink:"#15343A",f:{top:"Ride more",bottom:"Drive less"},big:[],
  draw(x,W,H,L){const u=W/100,b=2.5*u,G="#3FA36B";cut(x,()=>RR(x,b,b,W-2*b,H-2*b,6*u),L.ink,b);x.save();clip(x,()=>RR(x,b+3*u,b+3*u,W-2*b-6*u,H-2*b-6*u,4*u));x.fillStyle=L.paper;x.fillRect(0,H*.27,W,H*.46);x.fillStyle=G;x.fillRect(0,H*.73,W,H);x.restore();
    x.fillStyle=L.paper;T(x,String(L.f.top).toUpperCase(),ff(400,"Anton"),15*u,W/2,H*.16,W*.8);x.fillStyle=L.paper;T(x,String(L.f.bottom).toUpperCase(),ff(400,"Anton"),15*u,W/2,H*.85,W*.8);
    const y=H*.58,lw=2.6*u;line(x,()=>{x.moveTo(42*u,y);x.arc(28*u,y,14*u,0,7);x.moveTo(86*u,y);x.arc(72*u,y,14*u,0,7)},L.ink,lw);
    line(x,()=>{x.moveTo(28*u,y);x.lineTo(48*u,y);x.lineTo(40*u,y-20*u);x.closePath();x.moveTo(48*u,y);x.lineTo(66*u,y-19*u);x.lineTo(40*u,y-19*u);x.moveTo(66*u,y-19*u);x.lineTo(72*u,y);x.moveTo(66*u,y-19*u);x.lineTo(62*u,y-25*u);x.lineTo(70*u,y-26*u);x.moveTo(35*u,y-22*u);x.lineTo(45*u,y-22*u)},L.ink,lw);
    [[16,H/u*.33],[86,H/u*.35],[12,H/u*.45],[90,H/u*.47]].forEach(([a,c],i)=>ico(x,"star",a*u,c*u,(i%2?1.6:2.2)*u,L.ink))}},
raffle:{name:"Raffle ticket",cat:"urban",r:.58,w:.5,paper:"#E8D9BE",ink:"#C9302C",f:{text:"good\nthings\nare\ncoming",code:"48645235"},big:["text"],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.rect(0,0,W,H),L.paper,0);x.save();x.globalCompositeOperation="destination-out";for(let i=0;i<=12;i++){x.beginPath();x.arc(0,i*H/12,1.6*u,0,7);x.arc(W,i*H/12,1.6*u,0,7);x.fill()}x.restore();
    x.save();x.globalAlpha=.08;const r=rnd(3);for(let i=0;i<220;i++){x.fillStyle=r()<.5?"#000":"#fff";x.fillRect(r()*W,r()*H,.6*u,.6*u)}x.restore();
    line(x,()=>{x.rect(5*u,6*u,W-10*u,H-12*u);x.moveTo(20*u,6*u);x.lineTo(20*u,H-6*u);x.moveTo(W-20*u,6*u);x.lineTo(W-20*u,H-6*u)},L.ink,1*u);
    x.fillStyle=L.ink;[[12.5*u,-PI/2],[W-12.5*u,PI/2]].forEach(([cx,a])=>{x.save();x.translate(cx,H/2);x.rotate(a);T(x,L.f.code,SANS,6.6*u,0,0,H*.74);x.restore()});
    x.fillStyle="#1A1A1A";const ls=String(L.f.text).split("\n"),p=fit(x,ls.join("\n"),SANS,10*u,W-48*u);let pp=Math.min(p,(H-20*u)/(ls.length*1.05));x.font=SANS(pp);x.textAlign="left";x.textBaseline="middle";ls.forEach((t,i)=>x.fillText(t,27*u,H/2+(i-(ls.length-1)/2)*pp*1.05))}},
globe:{name:"Globe badge",cat:"urban",r:1,w:.3,paper:"#F26B2E",ink:"#1A1A1A",f:{text:"Weekend lover"},big:[],rot:10,
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,45*u,0,7),L.paper,2.5*u);x.fillStyle=L.ink;const t=String(L.f.text).toUpperCase(),sp=arcFit(x,t,BLK,9*u,33*u,2.6,1*u);arcT(x,t,c,c,33*u,-PI*.62,sp,false);
    x.fillStyle="#FFFFFF";x.beginPath();x.arc(c,c+8*u,17*u,0,7);x.fill();ico(x,"globe",c,c+8*u,16*u,L.ink);x.save();x.setLineDash([2*u,2*u]);line(x,()=>x.arc(c,c+8*u,24*u,PI*.95,PI*1.7),L.ink,1*u);x.restore();arrow(x,c+12*u,c-14*u,3*u,.4,L.ink,1*u)}},
/* photo booth (Valentine's moving template): brushed steel sign plate, the delivery slot and the paper strip. Hidden from the catalog. */
boothsign:{name:"Booth sign",cat:"booth",hidden:true,r:.5,w:.4,paper:"#D5D5D1",ink:"#23201D",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100;x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=3*u;x.shadowOffsetY=1.2*u;x.beginPath();RR(x,1.5*u,1.5*u,W-3*u,H-3*u,2.2*u);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#E6E6E2");g.addColorStop(.45,"#BDBEBA");g.addColorStop(.6,"#D8D8D4");g.addColorStop(1,"#A9AAA6");x.fillStyle=g;x.fill();x.restore();
    x.save();x.beginPath();RR(x,1.5*u,1.5*u,W-3*u,H-3*u,2.2*u);x.clip();for(let i=0;i<90;i++){const y=(i*37%97)/97*H,a=.05+((i*13)%7)/70;x.strokeStyle=i%2?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.7})`;x.lineWidth=.25*u;x.beginPath();x.moveTo(0,y);x.lineTo(W,y+((i*7)%5-2)*.3*u);x.stroke()}x.restore();
    x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=.5*u;x.beginPath();RR(x,2.2*u,2.2*u,W-4.4*u,H-4.4*u,1.8*u);x.stroke();
    for(const[a,b]of[[6,6],[94,6],[6,94],[94,94]]){const cx=a*u,cy=b/100*H,r=1.6*u,sg=x.createRadialGradient(cx-.5*r,cy-.5*r,0,cx,cy,r);sg.addColorStop(0,"#F4F4F1");sg.addColorStop(1,"#8E8F8B");x.fillStyle=sg;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle="rgba(60,60,58,.6)";x.lineWidth=.35*u;x.beginPath();x.moveTo(cx-r*.6,cy);x.lineTo(cx+r*.6,cy);x.stroke()}
    x.fillStyle=L.ink;x.beginPath();x.moveTo(44*u,H*.79);x.lineTo(56*u,H*.79);x.lineTo(56*u,H*.79-0*u);x.lineTo(50*u,H*.79+7*u);x.closePath();x.fill();x.fillRect(48.3*u,H*.79-6*u,3.4*u,6.2*u)}},
boothslot:{name:"Booth slot",cat:"booth",hidden:true,r:3.08,w:.27,paper:"#C9CAC6",ink:"#1A1A19",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100,b=7*u;x.save();x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=4*u;x.shadowOffsetY=1.5*u;x.beginPath();RR(x,1*u,1*u,W-2*u,H-2*u,3*u);const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,"#7B7C79");g.addColorStop(.12,"#E9E9E5");g.addColorStop(.3,"#9C9D99");g.addColorStop(.7,"#D3D4D0");g.addColorStop(.9,"#F2F2EF");g.addColorStop(1,"#80817E");x.fillStyle=g;x.fill();x.restore();
    x.fillStyle="#2B2B29";x.beginPath();RR(x,b-1.2*u,b-1.2*u,W-2*b+2.4*u,H-2*b+2.4*u,2*u);x.fill();
    const ig=x.createLinearGradient(0,b,0,H-b);ig.addColorStop(0,"#5E5F5C");ig.addColorStop(.08,"#9A9B97");ig.addColorStop(.6,"#C4C5C1");ig.addColorStop(1,"#A3A4A0");x.fillStyle=ig;x.beginPath();RR(x,b,b,W-2*b,H-2*b,1.5*u);x.fill();
    x.save();x.beginPath();RR(x,b,b,W-2*b,H-2*b,1.5*u);x.clip();for(let i=0;i<60;i++){const xx=b+((i*41)%97)/97*(W-2*b);x.strokeStyle=i%2?"rgba(255,255,255,.07)":"rgba(0,0,0,.06)";x.lineWidth=.3*u;x.beginPath();x.moveTo(xx,b);x.lineTo(xx,H-b);x.stroke()}
      const sh=x.createLinearGradient(0,b,0,b+H*.12);sh.addColorStop(0,"rgba(0,0,0,.55)");sh.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=sh;x.fillRect(b,b,W-2*b,H*.12);
      const sd=x.createLinearGradient(b,0,b+8*u,0);sd.addColorStop(0,"rgba(0,0,0,.35)");sd.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=sd;x.fillRect(b,b,8*u,H-2*b);const sr=x.createLinearGradient(W-b,0,W-b-8*u,0);sr.addColorStop(0,"rgba(0,0,0,.25)");sr.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=sr;x.fillRect(W-b-8*u,b,8*u,H-2*b);x.restore();
    // the slit the strip comes out of
    x.fillStyle="#0E0E0D";x.beginPath();RR(x,b+6*u,b+1.6*u,W-2*b-12*u,2.6*u,1.2*u);x.fill();x.fillStyle="rgba(255,255,255,.25)";x.fillRect(b+6*u,b+4.4*u,W-2*b-12*u,.35*u);
    x.strokeStyle="rgba(255,255,255,.7)";x.lineWidth=.6*u;x.beginPath();x.moveTo(b,H-b+.6*u);x.lineTo(W-b,H-b+.6*u);x.stroke()}},
boothstrip:{name:"Photo strip",cat:"booth",hidden:true,r:3.81,w:.1852,paper:"#F3F0E8",ink:"#1A1A19",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100;x.save();x.shadowColor="rgba(0,0,0,.3)";x.shadowBlur=2.5*u;x.shadowOffsetY=1*u;x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.restore();
    const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,"rgba(0,0,0,.05)");g.addColorStop(.5,"rgba(255,255,255,.06)");g.addColorStop(1,"rgba(0,0,0,.06)");x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle="#1C1B19";for(let i=0;i<4;i++)x.fillRect(7*u,7*u+i*91*u,86*u,86*u);grainOver(x,W,H,.18)}},
madewith:{name:"Made with Studio Typo",cat:"urban",r:88/330,w:.31,paper:"#000000",ink:"#FFFFFF",f:{},big:[],rot:0,img:STICON,
  // the App Store-style badge that free videos carry, as a sticker anyone can add
  draw(x,W,H,L){const k=W/330;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,22*k);x.fill();x.strokeStyle="#A6A6A6";x.lineWidth=Math.max(1,2*k);x.beginPath();RR(x,k,k,W-2*k,H-2*k,21*k);x.stroke();
    const s=56*k,ix=17*k,iy=(H-s)/2;if(STICON.complete&&STICON.naturalWidth){x.save();x.beginPath();RR(x,ix,iy,s,s,13*k);x.clip();x.drawImage(STICON,ix,iy,s,s);x.restore()}
    x.fillStyle=L.ink;x.textAlign="left";x.textBaseline="alphabetic";const tx=ix+s+15*k;x.font=`500 ${21*k}px "DM Sans", sans-serif`;x.fillText((window.tr||String)("Made with"),tx,38*k);
    x.font=`700 ${35*k}px "DM Sans", sans-serif`;x.fillText("Studio Typo",tx,72*k,W-tx-16*k)}},
iheart:{name:"I heart",cat:"urban",r:.92,w:.26,paper:"#FFFFFF",ink:"#111111",f:{text:"BXL"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,6*u),L.paper,2*u);const y=ff(400,"Young Serif");x.fillStyle=L.ink;x.font=y(38*u);x.textAlign="center";x.textBaseline="alphabetic";x.fillText("I",28*u,H*.47);x.fillStyle="#E0313F";x.beginPath();heart(x,64*u,H*.32,17*u);x.fill();
    x.fillStyle=L.ink;const p=fit(x,L.f.text,y,38*u,W-14*u);x.font=y(p);x.fillText(L.f.text,W/2,H*.88)}},
starbadge:{name:"Star badge",cat:"urban",r:1,w:.28,paper:"#111111",ink:"#FFFFFF",f:{text:"City lights \u00b7 late nights \u00b7 "},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,45*u,0,7),L.paper,2.5*u);line(x,()=>x.arc(c,c,29*u,0,7),L.ink,.6*u);x.fillStyle=L.ink;x.font=SANS(6*u);ring(x,String(L.f.text).toUpperCase(),c,c,36.5*u);x.beginPath();burst(x,c,c,18*u,5*u,8);x.fill()}},
plate:{name:"License plate",cat:"urban",r:.5,w:.5,paper:"#F4EEDC",ink:"#1E2F5C",f:{top:"Belgium",text:"I \u2665 BXL",bottom:"Capital of Europe"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,1*u,1*u,W-2*u,H-2*u,5*u),L.paper,0);line(x,()=>RR(x,3.5*u,3.5*u,W-7*u,H-7*u,3.5*u),L.ink,1.2*u);x.fillStyle="#9A9A9A";[[12,9],[W/u-12,9],[12,H/u-9],[W/u-12,H/u-9]].forEach(([a,b])=>{x.beginPath();x.arc(a*u,b*u,1.4*u,0,7);x.fill()});
    x.fillStyle=L.ink;S(x,L.f.top,SANS,5*u,W/2,H*.2,1.6*u,W*.6);x.fillStyle="#C8323F";heartIn(x,L.f.text,BLK,20*u,W/2,H*.54,W*.82,"#C8323F");x.fillStyle=L.ink;x.font=ff(400,"Satisfy")(6*u);x.textAlign="center";x.fillText(L.f.bottom,W/2,H*.82)}},

/* ================= PACKAGING ================= */
smallbatch:{name:"Wordmark",cat:"pack",r:.26,w:.56,paper:"#2B4FC7",ink:"#FFFFFF",f:{text:"Small Batch"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.rect(0,0,W,H),L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,ff(700,"Fredoka"),15*u,W/2,H/2,W*.84)}},
local:{name:"Wavy seal",cat:"pack",r:1,w:.32,paper:"#CFE3B8",ink:"#1F4D3A",f:{title:"100%",text:"Local"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>wavy(x,c,c,44*u,3.2*u,12),L.paper,2.5*u);line(x,()=>wavy(x,c,c,37*u,2.6*u,12),L.ink,.8*u);x.fillStyle=L.ink;T(x,L.f.title,YS,19*u,c,c-8*u,W*.6);T(x,String(L.f.text).toUpperCase(),BLK,12*u,c,c+11*u,W*.56)}},
freshlabel:{name:"Zigzag label",cat:"pack",r:.58,w:.48,paper:"#B9D86A",ink:"#1F4D3A",f:{top:"Product",title:"fresh"},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>burst(x,W/2,H/2,W*.48,W*.42,18,H/W),L.paper,0);x.fillStyle=L.ink;S(x,L.f.top,SANS,4.4*u,W/2,H*.32,1*u,W*.5);T(x,L.f.title,ff(800,"Sansita Swashed"),18*u,W/2,H*.58,W*.66)}},
dome:{name:"Dome label",cat:"pack",r:.66,w:.44,paper:"#1F5A3D",ink:"#F3EBD9",f:{top:"Market",title:"Original",bottom:"Since 2026"},big:[],
  draw(x,W,H,L){const u=W/100,P=()=>{x.moveTo(1*u,H-1*u);x.lineTo(1*u,W/2);x.arc(W/2,W/2,W/2-1*u,PI,0);x.lineTo(W-1*u,H-1*u);x.closePath()};cut(x,()=>arch(x,1*u,1*u,W-2*u,H-2*u,3*u),L.paper,0);x.fillStyle=L.ink;S(x,L.f.top,SANS,4.6*u,W/2,H*.3,1.4*u,W*.6);T(x,String(L.f.title).toUpperCase(),YS,15*u,W/2,H*.56,W*.84);
    line(x,()=>{x.moveTo(W*.2,H*.72);x.lineTo(W*.8,H*.72)},L.ink,.5*u);S(x,L.f.bottom,SANS,4*u,W/2,H*.82,1*u,W*.7)}},
recipes:{name:"Bordered pill",cat:"pack",r:.3,w:.56,paper:"#F3EBD9",ink:"#1F4D3A",f:{top:"Ideas & recipes",text:"@yourshop"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,0,0,W,H,H/2),L.paper,0);line(x,()=>RR(x,3*u,3*u,W-6*u,H-6*u,H/2),L.ink,.7*u);x.fillStyle=L.ink;T(x,String(L.f.top).toUpperCase(),BLK,7.6*u,W/2,H*.4,W*.76);T(x,L.f.text,SANS,5*u,W/2,H*.68,W*.7)}},
visitshop:{name:"Shop stamp",cat:"pack",r:1,w:.3,paper:"#E9D9BF",ink:"#D2462E",f:{top:"Visit",text:"our shop"},big:[],rot:-5,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.rect(0,0,W,H),L.paper,0);line(x,()=>x.rect(6*u,6*u,W-12*u,H-12*u),L.ink,2.6*u);line(x,()=>x.rect(11*u,11*u,W-22*u,H-22*u),L.ink,.8*u);x.fillStyle=L.ink;T(x,String(L.f.top).toUpperCase(),BLK,15*u,W/2,H*.36,W*.66);T(x,L.f.text,ff(400,"Kaushan Script"),14*u,W/2,H*.62,W*.66)}},
handmade:{name:"Handmade",cat:"pack",r:1,w:.3,paper:"#D2462E",ink:"#F1E2CA",f:{top:"Hand",text:"Crafted\ngoods"},big:["text"],rot:4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,1*u,1*u,W-2*u,H-2*u,2*u),L.paper,0);x.fillStyle=L.ink;T(x,L.f.top,ff(400,"Kaushan Script"),22*u,W/2,H*.3,W*.7);T(x,String(L.f.text).toUpperCase(),BEB,17*u,W/2,H*.67,W*.72,{lh:.92,maxH:H*.42})}},
popup:{name:"Pop-up shop",cat:"pack",r:.5,w:.56,paper:null,ink:"#D2462E",f:{text:"Pop-up shop",bottom:"This weekend"},big:[],noShadow:true,rot:-4,
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Pacifico"),18*u,W/2,H*.4,W*.92,{stroke:"#FFFFFF",sw:2.6*u});[.73,.79].forEach(y=>line(x,()=>{x.moveTo(W*.1,H*y);x.lineTo(W*.52,H*y)},L.ink,1.1*u));x.fillStyle=L.ink;S(x,L.f.bottom,SANS,5*u,W*.74,H*.76,.8*u,W*.4)}},

/* ================= LOVE ================= */
xoxo:{name:"Heart",cat:"love",r:.92,w:.32,paper:"#E0313F",ink:"#FFFFFF",f:{text:"xoxo"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>heart(x,W/2,H*.52,38*u),L.paper,3*u);x.save();x.translate(W/2,H*.46);x.rotate(-.12);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Pacifico"),17*u,0,0,W*.56);x.restore()}},
bemine:{name:"Candy heart",cat:"love",r:.92,w:.28,paper:"#F7B6C8",ink:"#D2335C",f:{text:"BE\nMINE"},big:["text"],rot:10,
  draw(x,W,H,L){const u=W/100;cut(x,()=>heart(x,W/2,H*.52,40*u),L.paper,0);x.save();clip(x,()=>heart(x,W/2,H*.52,40*u));const g=x.createRadialGradient(W*.35,H*.3,2*u,W/2,H/2,W*.6);g.addColorStop(0,"rgba(255,255,255,.45)");g.addColorStop(1,"rgba(0,0,0,.12)");x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
    x.fillStyle=L.ink;x.globalAlpha=.9;T(x,String(L.f.text).toUpperCase(),ff(400,"Bowlby One"),12*u,W/2,H*.55,W*.46,{lh:.95,maxH:H*.34});x.globalAlpha=1}},
waxheart:{name:"Heart wax seal",cat:"love",r:1,w:.17,paper:"#A3161F",ink:"#6A0E12",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2;const g=x.createRadialGradient(c-12*u,c-14*u,4*u,c,c,50*u);g.addColorStop(0,mix(L.paper,"#FFFFFF",.25));g.addColorStop(1,L.ink);x.beginPath();wavy(x,c,c,44*u,3.5*u,9);x.fillStyle=g;x.fill();
    x.beginPath();x.arc(c,c,30*u,0,7);x.fillStyle=L.ink;x.globalAlpha=.55;x.fill();x.globalAlpha=1;x.beginPath();heart(x,c,c+2*u,16*u);x.fillStyle=mix(L.paper,"#FFFFFF",.18);x.fill()}},
loveletter:{name:"Love letter",cat:"love",r:.66,w:.46,paper:"#F6EFE6",ink:"#C8323F",f:{text:"Love you more"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,1*u,1*u,W-2*u,H-2*u,2*u),L.paper,0);line(x,()=>{x.moveTo(2*u,2*u);x.lineTo(W/2,H*.56);x.lineTo(W-2*u,2*u)},"rgba(0,0,0,.18)",.8*u);line(x,()=>{x.moveTo(2*u,H-2*u);x.lineTo(W*.4,H*.5);x.moveTo(W-2*u,H-2*u);x.lineTo(W*.6,H*.5)},"rgba(0,0,0,.1)",.6*u);
    cut(x,()=>x.arc(W/2,H*.54,9*u,0,7),L.ink,0);x.fillStyle=L.paper;x.beginPath();heart(x,W/2,H*.545,4.6*u);x.fill();x.fillStyle=L.ink;T(x,L.f.text,CAV,9*u,W/2,H*.86,W*.8)}},
mine:{name:"Love pill",cat:"love",r:.34,w:.44,paper:"#F3A6C8",ink:"#C8323F",f:{text:"all mine"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,H),L.paper,2*u);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Satisfy"),17*u,W*.46,H*.52,W*.62);x.beginPath();heart(x,W*.84,H*.48,4*u);x.fill()}},
sentlove:{name:"Love stamp",cat:"love",r:1.22,w:.3,paper:"#F7D9DE",ink:"#C8323F",f:{top:"Sent with",text:"love"},big:[],
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);scallop(x,0,0,W,H,2.6*u);line(x,()=>x.rect(7*u,7*u,W-14*u,H-14*u),L.ink,.6*u);x.fillStyle=L.ink;x.beginPath();heart(x,W/2,H*.38,22*u);x.fill();x.fillStyle=L.ink;S(x,L.f.top,SANS,5.4*u,W/2,H*.68,1*u,W*.7);T(x,L.f.text,ff(400,"Great Vibes"),20*u,W/2,H*.82,W*.72)}},

hellodear:{name:"Heart note",cat:"love",r:.88,w:.42,paper:"#F7B8D2",ink:"#E0412F",f:{title:"Hello",text:"my dear"},big:[],rot:8,
  draw(x,W,H,L){const u=W/100;cut(x,()=>heart(x,W/2,H*.5,40*u),L.paper,0);line(x,()=>heart(x,W/2,H*.5,35*u),L.ink,.8*u);x.save();x.translate(W/2,H*.46);x.rotate(-.1);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),BLK,12.5*u,0,0,W*.54);T(x,String(L.f.text).toUpperCase(),BLK,6.4*u,1*u,10*u,W*.4);x.restore()}},
tulip:{name:"Tulip",cat:"love",r:1.05,w:.28,paper:"#F7C4B0",ink:"#E0412F",f:{},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>{x.moveTo(50*u,4*u);x.bezierCurveTo(85*u,2*u,98*u,30*u,95*u,58*u);x.bezierCurveTo(92*u,90*u,62*u,H-2*u,42*u,H-3*u);x.bezierCurveTo(12*u,H-6*u,2*u,70*u,4*u,46*u);x.bezierCurveTo(6*u,18*u,24*u,5*u,50*u,4*u);x.closePath()},L.paper,0);
    const pk="#EE6FA8";x.fillStyle=pk;x.beginPath();x.moveTo(50*u,90*u);x.bezierCurveTo(30*u,92*u,12*u,84*u,14*u,72*u);x.bezierCurveTo(18*u,60*u,40*u,62*u,50*u,90*u);x.fill();x.beginPath();x.moveTo(52*u,90*u);x.bezierCurveTo(60*u,62*u,84*u,56*u,86*u,70*u);x.bezierCurveTo(88*u,84*u,70*u,92*u,52*u,90*u);x.fill();
    line(x,()=>{x.moveTo(51*u,50*u);x.lineTo(51*u,90*u)},pk,3*u);x.fillStyle=L.ink;x.beginPath();x.moveTo(30*u,22*u);x.lineTo(40*u,30*u);x.lineTo(50*u,16*u);x.lineTo(60*u,30*u);x.lineTo(70*u,22*u);x.bezierCurveTo(74*u,42*u,66*u,54*u,51*u,54*u);x.bezierCurveTo(36*u,54*u,27*u,42*u,30*u,22*u);x.fill()}},
selflove:{name:"Lilac oval",cat:"love",r:.52,w:.48,paper:"#C9A3CF",ink:"#8E1730",f:{title:"Self love",text:"is in"},big:[],rot:6,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.ellipse(W/2,H/2,W/2-1*u,H/2-1*u,0,0,7),L.paper,0);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),BLK,13*u,W/2,H*.42,W*.76);T(x,String(L.f.text).toUpperCase(),BLK,7*u,W/2,H*.68,W*.5)}},
loveair:{name:"Love circle",cat:"love",r:1,w:.36,paper:"#E8452E",ink:"#F7C4B0",f:{text:"Love is in the air \u00b7 Love is in the air \u00b7 "},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,48*u,0,7),L.paper,0);x.fillStyle=L.ink;x.font=SANS(8*u);ring(x,String(L.f.text).toUpperCase(),c,c,39*u);x.beginPath();heart(x,c,c+1*u,20*u);x.fill()}},
cute:{name:"Bubble word",cat:"love",r:.5,w:.42,paper:"#F7C4B0",ink:"#E0412F",f:{text:"Cute"},big:[],noShadow:false,rot:-6,
  draw(x,W,H,L){const u=W/100;x.fillStyle=L.ink;x.lineJoin="round";const f=ff(400,"Bagel Fat One"),t=String(L.f.text).toUpperCase(),p=fit(x,t,f,40*u,W*.8);x.font=f(p);x.textAlign="center";x.textBaseline="middle";x.strokeStyle=L.paper;x.lineWidth=p*.42;x.strokeText(t,W/2,H*.54);x.fillStyle=L.ink;x.fillText(t,W/2,H*.54)}},
sparkle4:{name:"Sparkle",cat:"love",r:1,w:.2,paper:"#F7C4B0",ink:"#F7C4B0",f:{},big:[],noInk:true,rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>{x.moveTo(c,2*u);x.quadraticCurveTo(c+6*u,c-6*u,W-2*u,c);x.quadraticCurveTo(c+6*u,c+6*u,c,H-2*u);x.quadraticCurveTo(c-6*u,c+6*u,2*u,c);x.quadraticCurveTo(c-6*u,c-6*u,c,2*u);x.closePath()},L.paper,0)}},
cherries:{name:"Cherries & bow",cat:"love",r:1.18,w:.3,paper:"#F6C9D2",ink:"#C4161C",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,I=L.ink;cut(x,()=>RR(x,3*u,3*u,W-6*u,H-6*u,22*u),L.paper,0);const lw=1.4*u;
    line(x,()=>{x.moveTo(50*u,24*u);x.bezierCurveTo(28*u,8*u,14*u,14*u,18*u,26*u);x.bezierCurveTo(22*u,36*u,40*u,30*u,50*u,24*u);x.moveTo(50*u,24*u);x.bezierCurveTo(72*u,8*u,86*u,14*u,82*u,26*u);x.bezierCurveTo(78*u,36*u,60*u,30*u,50*u,24*u);
      x.moveTo(47*u,26*u);x.bezierCurveTo(40*u,40*u,30*u,44*u,24*u,52*u);x.moveTo(53*u,26*u);x.bezierCurveTo(60*u,40*u,70*u,42*u,78*u,50*u);x.moveTo(49*u,26*u);x.quadraticCurveTo(40*u,50*u,30*u,76*u);x.moveTo(51*u,26*u);x.quadraticCurveTo(62*u,52*u,70*u,74*u)},I,lw);
    x.fillStyle=L.paper;x.beginPath();x.arc(50*u,24*u,4*u,0,7);x.fill();line(x,()=>x.arc(50*u,24*u,4*u,0,7),I,lw);
    [[29,94],[71,92]].forEach(([a,b])=>{x.fillStyle=I;x.beginPath();x.moveTo(a*u,(b-17)*u);x.bezierCurveTo((a+27)*u,(b-26)*u,(a+28)*u,(b+18)*u,a*u,(b+18)*u);x.bezierCurveTo((a-28)*u,(b+18)*u,(a-27)*u,(b-26)*u,a*u,(b-17)*u);x.fill();
      x.fillStyle="rgba(255,255,255,.75)";x.beginPath();x.ellipse((a-9)*u,(b-6)*u,5*u,2.4*u,-.5,0,7);x.fill()})}},
xoxooval:{name:"XOXO oval",cat:"love",r:.48,w:.46,paper:"#F2A9C4",ink:"#C4161C",f:{text:"XOXO",top:"Hugs and kisses"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;cut(x,()=>x.ellipse(W/2,H/2,W/2-1*u,H/2-1*u,0,0,7),L.paper,0);line(x,()=>x.ellipse(W/2,H/2,W/2-4*u,H/2-4*u,0,0,7),L.ink,.6*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),ff(400,"Rye"),17*u,W/2,H*.53,W*.6);
    S(x,L.f.top,ff(400,"Young Serif"),3.6*u,W/2,H*.18,.5*u,W*.5);S(x,L.f.top,ff(400,"Young Serif"),3.6*u,W/2,H*.84,.5*u,W*.5);[[11,1],[89,1]].forEach(([a])=>{x.beginPath();heart(x,a*u,H/2,2.6*u);x.fill()})}},
/* ================= PRIDE ================= */
rbheart:{name:"Rainbow heart",cat:"pride",r:.92,w:.3,paper:null,ink:"#FFFFFF",f:{},big:[],noInk:true,
  draw(x,W,H,L){const u=W/100;cut(x,()=>heart(x,W/2,H*.52,38*u),null,3*u);x.save();clip(x,()=>heart(x,W/2,H*.52,38*u));RB.forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,H*.17+i*H*.75/6,W,H*.75/6+1)});x.restore()}},
loveislove:{name:"Rainbow pill",cat:"pride",r:.3,w:.56,paper:"#FFFFFF",ink:"#111111",f:{text:"Love is love"},big:[],
  draw(x,W,H,L){const u=W/100;x.save();clip(x,()=>RR(x,0,0,W,H,H/2));RB.forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,i*H/6,W,H/6+1)});x.restore();cut(x,()=>RR(x,5*u,5*u,W-10*u,H-10*u,H/2),L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,BLK,10*u,W/2,H/2,W*.76)}},
beyou:{name:"Rainbow arc",cat:"pride",r:.74,w:.44,paper:"#FFFFFF",ink:"#111111",f:{text:"Be you"},big:[],
  draw(x,W,H,L){const u=W/100,cx=W/2,cy=H*.68;cut(x,()=>{x.moveTo(3*u,cy);x.arc(cx,cy,cx-3*u,PI,0);x.closePath()},null,3*u);RB.forEach((c,i)=>{const R=cx-3*u-i*6.4*u;x.beginPath();x.moveTo(cx-R,cy);x.arc(cx,cy,R,PI,0);x.closePath();x.fillStyle=c;x.fill()});
    cut(x,()=>RR(x,W*.18,H*.62,W*.64,H*.32,H*.16),L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Shrikhand"),13*u,W/2,H*.78,W*.56)}},
proud:{name:"Pride circle",cat:"pride",r:1,w:.32,paper:"#FFFFFF",ink:"#111111",f:{text:"Proud"},big:[],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>x.arc(c,c,46*u,0,7),null,3*u);RB.forEach((col,i)=>{x.beginPath();x.moveTo(c,c);x.arc(c,c,46*u,-PI/2+i*PI/3,-PI/2+(i+1)*PI/3);x.closePath();x.fillStyle=col;x.fill()});cut(x,()=>x.arc(c,c,30*u,0,7),L.paper,0);x.fillStyle=L.ink;T(x,L.f.text,ff(400,"Shrikhand"),15*u,c,c,W*.5)}},
prideflag:{name:"Flag",cat:"pride",r:.72,w:.42,paper:null,ink:"#FFFFFF",f:{text:"Pride"},big:[],rot:-6,
  draw(x,W,H,L){const u=W/100,X=12*u,Y=8*u,FW=W-16*u,FH=H*.62,wv=(t)=>Math.sin(t*PI*2)*3*u,P=()=>{x.moveTo(X,Y+wv(0));for(let i=1;i<=30;i++)x.lineTo(X+i/30*FW,Y+wv(i/30));for(let i=30;i>=0;i--)x.lineTo(X+i/30*FW,Y+FH+wv(i/30));x.closePath()};
    cut(x,()=>{P();RR(x,4*u,4*u,5*u,H-8*u,2.5*u)},null,2.5*u);x.fillStyle="#6B4A2E";x.beginPath();RR(x,4*u,4*u,5*u,H-8*u,2.5*u);x.fill();x.save();clip(x,P);RB.forEach((c,i)=>{x.fillStyle=c;x.beginPath();for(let k=0;k<=30;k++)x.lineTo(X+k/30*FW,Y+i*FH/6+wv(k/30));for(let k=30;k>=0;k--)x.lineTo(X+k/30*FW,Y+(i+1)*FH/6+wv(k/30)+1);x.fill()});x.restore();
    x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,13*u,X+FW/2,Y+FH/2,FW*.8,{stroke:"#111",sw:2.6*u})}},

/* ================= KUDOS ================= */
yougot:{name:"Wavy cheer",cat:"kudos",r:1,w:.32,paper:"#F6D44A",ink:"#1E2F5C",f:{text:"You got\nthis!"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;cut(x,()=>wavy(x,c,c,42*u,3*u,10),L.paper,3.5*u);line(x,()=>wavy(x,c,c,42*u,3*u,10),L.ink,1.6*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,11*u,c,c,W*.62,{lh:1,maxH:H*.5})}},
welldone:{name:"Rosette",cat:"kudos",r:1.26,w:.28,paper:"#E0412F",ink:"#FFFFFF",f:{text:"Well\ndone"},big:["text"],
  draw(x,W,H,L){const u=W/100,c=W/2;[[-1,"#1E2F5C"],[1,"#1E2F5C"]].forEach(([s,col])=>cut(x,()=>poly(x,[[.5+s*.04,.5],[.5+s*.3,.98],[.5+s*.19,.9],[.5+s*.08,.98],[.5-s*.08,.5]],0,0,W,H),col,2.5*u));
    cut(x,()=>burst(x,c,c*1.02,46*u,40*u,20),L.paper,2.5*u);line(x,()=>x.arc(c,c*1.02,32*u,0,7),L.ink,.8*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,12*u,c,c*1.02,W*.5,{lh:1,maxH:W*.44})}},
keepitup:{name:"Ribbon banner",cat:"kudos",r:.34,w:.58,paper:"#7FB6E0",ink:"#1E2F5C",f:{text:"Keep it up"},big:[],
  draw(x,W,H,L){const u=W/100,dk="#4F86B5";[0,1].forEach(s=>cut(x,()=>poly(x,s?[[1,.32],[.8,.32],[.8,.96],[1,.96],[.94,.64]]:[[0,.32],[.2,.32],[.2,.96],[0,.96],[.06,.64]],0,0,W,H),dk,2*u));
    cut(x,()=>RR(x,W*.1,H*.06,W*.8,H*.7,1*u),L.paper,2*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,11*u,W/2,H*.41,W*.7)}},
goalmet:{name:"Target",cat:"kudos",r:.5,w:.44,paper:"#BFE3C8",ink:"#1E2F5C",f:{text:"Goal met!"},big:[],
  draw(x,W,H,L){const u=W/100;cut(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,8*u),L.paper,2.5*u);line(x,()=>RR(x,2*u,2*u,W-4*u,H-4*u,8*u),L.ink,1.2*u);const cx=W*.22,cy=H/2;[14,9.5,5].forEach((r,i)=>{x.beginPath();x.arc(cx,cy,r*u,0,7);x.fillStyle=i%2?L.paper:"#E0412F";x.fill()});
    line(x,()=>{x.moveTo(cx,cy);x.lineTo(cx+12*u,cy-12*u)},L.ink,1.4*u);x.fillStyle=L.ink;T(x,String(L.f.text).toUpperCase(),BLK,10*u,W*.66,H/2,W*.48)}}
};
/* ---- 2.0 Wintersport objects: drawn to look like real things (light, volume, texture) ---- */
const GV=ff(400,"Great Vibes"),PIN=ff(400,"Pinyon Script"),ABR=ff(400,"Abril Fatface"),FRI=p=>`italic 900 ${p}px "Fraunces", serif`,PLF=ff(400,"Playfair Display");
function metal(x,cx,cy,r){const g=x.createLinearGradient(cx-r,cy-r,cx+r,cy+r);g.addColorStop(0,"#FBFBFA");g.addColorStop(.45,"#A9ADB2");g.addColorStop(.55,"#7D8187");g.addColorStop(1,"#E4E6E8");return g}
function vgrad(x,y0,y1,stops){const g=x.createLinearGradient(0,y0,0,y1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g}
function hgrad(x,x0,x1,stops){const g=x.createLinearGradient(x0,0,x1,0);stops.forEach(([o,c])=>g.addColorStop(o,c));return g}
function grainy(x,W,H,seed,a){x.save();x.globalCompositeOperation="source-atop";const r=rnd(seed||5);for(let i=0;i<W*H/40;i++){x.fillStyle=r()<.5?`rgba(0,0,0,${a*r()})`:`rgba(255,255,255,${a*r()})`;x.fillRect(r()*W,r()*H,1.2,1.2)}x.restore()}
const SKI={
snowfall:{name:"Falling snow",overlay:true,cat:"winter",r:1920/1080,w:1,paper:"#FFFFFF",ink:"#FFFFFF",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const r=rnd(1979),u=W/100;
    const dot=(cx,cy,s,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,s);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.45,`rgba(255,255,255,${a*.75})`);g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.beginPath();x.arc(cx,cy,s,0,7);x.fill()};
    for(let i=0;i<26;i++)dot(r()*W,r()*H,(2.2+r()*3.2)*u,.12+r()*.14);      // close, out of focus
    for(let i=0;i<170;i++)dot(r()*W,r()*H,(.35+r()*.75)*u,.55+r()*.4);      // mid
    for(let i=0;i<260;i++)dot(r()*W,r()*H,(.12+r()*.22)*u,.5+r()*.45)}},     // far
haze:{name:"Winter light",overlay:true,cat:"winter",r:.7,w:1,paper:"#F5F8FB",ink:"#FFFFFF",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const c=L.paper,rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)).join(",");x.fillStyle=vgrad(x,0,H,[[0,`rgba(${rgb},.92)`],[.45,`rgba(${rgb},.55)`],[1,`rgba(${rgb},0)`]]);x.fillRect(0,0,W,H)}},
gondolacab:{name:"Gondola",cat:"winter",r:1.3,w:.3,paper:"#E2552F",ink:"#2B3A4A",f:{no:"12"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;
    x.strokeStyle="#2A2C30";x.lineWidth=1.3*u;x.beginPath();x.moveTo(-10*u,9*u);x.lineTo(W+10*u,4*u);x.stroke();                         // cable
    x.fillStyle="#3A3D42";x.beginPath();RR(x,40*u,2*u,20*u,9*u,2.5*u);x.fill();x.fillStyle="#62666C";x.fillRect(43*u,4*u,14*u,2*u);       // grip
    x.fillStyle=hgrad(x,46*u,54*u,[[0,"#55595F"],[.5,"#8C9096"],[1,"#3B3E43"]]);x.fillRect(47.5*u,10*u,5*u,26*u);                        // arm
    x.beginPath();x.moveTo(50*u,34*u);x.quadraticCurveTo(50*u,40*u,30*u,42*u);x.lineTo(70*u,42*u);x.quadraticCurveTo(50*u,40*u,50*u,34*u);x.fillStyle="#3B3E43";x.fill();
    const body=()=>{x.moveTo(18*u,44*u);x.quadraticCurveTo(50*u,38*u,82*u,44*u);x.lineTo(92*u,98*u);x.quadraticCurveTo(92*u,H-2*u,84*u,H-2*u);x.lineTo(16*u,H-2*u);x.quadraticCurveTo(8*u,H-2*u,8*u,98*u);x.closePath()};
    x.beginPath();body();x.fillStyle=L.paper;x.fill();
    x.save();x.beginPath();body();x.clip();
    x.fillStyle=hgrad(x,8*u,92*u,[[0,"rgba(255,255,255,.28)"],[.35,"rgba(255,255,255,.08)"],[.7,"rgba(0,0,0,.08)"],[1,"rgba(0,0,0,.32)"]]);x.fillRect(0,0,W,H);
    x.fillStyle="rgba(0,0,0,.18)";x.fillRect(0,44*u,W,4*u);                                                                               // roof seam
    const win=(a,b)=>{x.beginPath();RR(x,a,56*u,b-a,36*u,3*u)};
    [[15*u,37*u],[39*u,61*u],[63*u,85*u]].forEach(([a,b],i)=>{win(a,b);x.fillStyle=vgrad(x,56*u,92*u,[[0,"#8FB4CF"],[.55,"#3E5A73"],[1,"#22313F"]]);x.fill();
      x.save();win(a,b);x.clip();x.fillStyle="rgba(255,255,255,.35)";x.beginPath();x.moveTo(a,70*u);x.lineTo(a+9*u,56*u);x.lineTo(a+14*u,56*u);x.lineTo(a+3*u,76*u);x.closePath();x.fill();x.restore();
      x.strokeStyle="rgba(0,0,0,.35)";x.lineWidth=.8*u;win(a,b);x.stroke()});
    x.fillStyle="rgba(255,255,255,.88)";x.fillRect(8*u,100*u,84*u,3.2*u);x.fillStyle="rgba(0,0,0,.2)";x.fillRect(8*u,H-9*u,84*u,7*u);
    x.fillStyle="#FFFFFF";x.font=SANS(7*u);x.textAlign="center";x.textBaseline="middle";x.fillText(L.f.no||"",50*u,113*u);x.restore();
    x.strokeStyle="rgba(0,0,0,.25)";x.lineWidth=.8*u;x.beginPath();body();x.stroke()}},
redskis:{name:"Red skis",cat:"winter",r:.3,w:1.05,paper:"#C8352B",ink:"#FFFFFF",f:{text:"snowdays."},big:[],rot:0,
  draw(x,W,H,L){const u=H/100;
    const ski=(y,off)=>{const h=40*u,X0=off,X1=W-2*u;x.save();
      const p=()=>{x.moveTo(X0+h*.4,y);x.lineTo(X1-h*1.3,y);x.quadraticCurveTo(X1,y-h*.25,X1,y+h*.45);x.quadraticCurveTo(X1,y+h,X1-h*1.3,y+h);x.lineTo(X0+h*.4,y+h);x.quadraticCurveTo(X0,y+h,X0,y+h*.5);x.quadraticCurveTo(X0,y,X0+h*.4,y);x.closePath()};
      x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=3*u;x.shadowOffsetY=2.5*u;x.beginPath();p();x.fillStyle=L.paper;x.fill();x.shadowColor="transparent";
      x.beginPath();p();x.clip();x.fillStyle=vgrad(x,y,y+h,[[0,"rgba(255,255,255,.38)"],[.18,"rgba(255,255,255,.08)"],[.6,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.3)"]]);x.fillRect(0,y,W,h);
      x.fillStyle="rgba(255,255,255,.5)";x.fillRect(X0,y+h*.08,W,h*.05);
      x.fillStyle=L.ink;x.font=FRI(h*.62);x.textBaseline="middle";x.textAlign="left";x.fillText(L.f.text||"",X0+h*.9,y+h*.56);
      const bx=W*.62;[0,1].forEach(i=>{const cx=bx+i*h*1.25,cy=y+h*.5,r=h*.3;x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.arc(cx+r*.12,cy+r*.15,r*1.08,0,7);x.fill();x.fillStyle=metal(x,cx,cy,r);x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
        x.fillStyle="#5E6268";x.beginPath();x.arc(cx,cy,r*.32,0,7);x.fill();x.strokeStyle="rgba(255,255,255,.7)";x.lineWidth=r*.12;x.beginPath();x.arc(cx,cy,r*.72,3.6,4.9);x.stroke()});
      x.restore()};
    ski(4*u,0);ski(54*u,W*.06)}},
knitband:{name:"Knit border",cat:"winter",r:.1,w:1,paper:"#B8312F",ink:"#F6EFE4",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const rows=["000000000000","010001000100","001010101010","000101000101","001010101010","010001000100","000000000000"];
    const n=rows.length+2,c=H/n,cols=Math.ceil(W/c);x.fillStyle=L.paper;x.fillRect(0,0,W,H);
    for(let j=0;j<n;j++)for(let i=0;i<cols;i++){const row=j===0||j===n-1?null:rows[j-1],on=row?row[i%12]==="1":(i+j)%2===0&&(j===0||j===n-1);
      const cx=i*c+c/2,cy=j*c+c/2,col=on?L.ink:L.paper;x.fillStyle=col;x.beginPath();x.ellipse(cx-c*.2,cy,c*.24,c*.42,.5,0,7);x.ellipse(cx+c*.2,cy,c*.24,c*.42,-.5,0,7);x.fill();
      x.fillStyle="rgba(0,0,0,.14)";x.beginPath();x.ellipse(cx,cy+c*.32,c*.1,c*.12,0,0,7);x.fill()}
    x.fillStyle=vgrad(x,0,H,[[0,"rgba(0,0,0,.12)"],[.2,"rgba(0,0,0,0)"],[.8,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.18)"]]);x.fillRect(0,0,W,H)}},
planewin:{name:"Plane window",overlay:true,cat:"winter",r:1.42,w:.5,paper:"#E9E7E2",ink:"#C9C6BF",f:{},big:[],rot:0,noShadow:true,
  draw(x,W,H,L){const u=W/100,R=34*u;
    const outer=()=>RR(x,0,0,W,H,46*u),inner=()=>RR(x,16*u,15*u,W-32*u,H-30*u,R);
    x.save();x.beginPath();outer();x.fillStyle=L.paper;x.fill();x.clip();
    x.fillStyle=hgrad(x,0,W,[[0,"rgba(0,0,0,.08)"],[.3,"rgba(255,255,255,.35)"],[.7,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.1)"]]);x.fillRect(0,0,W,H);
    x.strokeStyle="rgba(0,0,0,.1)";x.lineWidth=1.6*u;x.beginPath();RR(x,5*u,5*u,W-10*u,H-10*u,41*u);x.stroke();
    x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=1.2*u;x.beginPath();RR(x,6.5*u,6.5*u,W-13*u,H-13*u,40*u);x.stroke();
    x.restore();
    x.save();x.globalCompositeOperation="destination-out";x.beginPath();inner();x.fill();x.restore();                                // the glass: shows the photo below
    x.save();x.beginPath();x.rect(-5*u,-5*u,W+10*u,H+10*u);inner();x.clip("evenodd");                                                  // inner bevel shadow
    x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=6*u;x.shadowOffsetY=2*u;x.strokeStyle=L.ink;x.lineWidth=4*u;x.beginPath();inner();x.stroke();x.restore();
    x.save();x.beginPath();inner();x.clip();                                                                                          // half-open blind + glass sheen
    x.fillStyle=vgrad(x,15*u,32*u,[[0,"#F4F2EE"],[1,"#DEDBD4"]]);x.fillRect(0,0,W,31*u);x.fillStyle="rgba(0,0,0,.12)";x.fillRect(0,31*u,W,1.2*u);
    x.fillStyle="#CFCBC3";x.beginPath();RR(x,W/2-8*u,26*u,16*u,3*u,1.5*u);x.fill();
    x.fillStyle="rgba(255,255,255,.14)";x.beginPath();x.moveTo(15*u,H);x.lineTo(60*u,30*u);x.lineTo(78*u,30*u);x.lineTo(33*u,H);x.closePath();x.fill();
    x.fillStyle=vgrad(x,30*u,H,[[0,"rgba(0,0,0,.18)"],[.2,"rgba(0,0,0,0)"],[.85,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.2)"]]);x.fillRect(0,30*u,W,H);x.restore()}},
skiticket:{name:"Ski ticket",cat:"winter",r:1.55,w:.2,paper:"#E8692F",ink:"#2A2320",f:{no:"N° 4259",place:"Les Carroz",label:"One day"},big:[],rot:6,
  draw(x,W,H,L){const u=W/100;
    x.strokeStyle="#EDE6DA";x.lineWidth=1.6*u;x.beginPath();x.moveTo(50*u,12*u);x.bezierCurveTo(46*u,-10*u,70*u,-14*u,62*u,-8*u);x.stroke();               // string
    x.beginPath();x.moveTo(3*u,16*u);x.lineTo(16*u,3*u);x.lineTo(84*u,3*u);x.lineTo(97*u,16*u);x.lineTo(97*u,H-3*u);x.lineTo(3*u,H-3*u);x.closePath();x.fillStyle=L.paper;x.fill();
    x.save();x.clip();paperFx(x,W,H,77);grainy(x,W,H,12,.18);x.restore();
    x.fillStyle=metal(x,50*u,13*u,7*u);x.beginPath();x.arc(50*u,13*u,7*u,0,7);x.fill();x.fillStyle="#3C2A22";x.beginPath();x.arc(50*u,13*u,3.6*u,0,7);x.fill();
    x.strokeStyle=L.ink;x.lineWidth=1*u;x.strokeRect(9*u,25*u,82*u,H-34*u);
    x.fillStyle=L.ink;T(x,L.f.no||"",SANS,7*u,W/2,32*u,W*.7);T(x,String(L.f.place||"").toUpperCase(),BEB,15*u,W/2,48*u,W*.76);
    x.fillRect(18*u,57*u,64*u,.8*u);T(x,String(L.f.label||"").toUpperCase(),BEB,30*u,W/2,H*.5,W*.76,{lh:.9});
    T(x,"LIFT TICKET",SANS,6*u,W/2,H*.68,W*.7);skis(x,W/2,H*.8,9*u,L.ink);
    x.setLineDash([2*u,2*u]);x.beginPath();x.moveTo(9*u,H*.9);x.lineTo(91*u,H*.9);x.stroke();x.setLineDash([])}},
keytag:{name:"Key tag",cat:"winter",r:1.3,w:.24,paper:"#D4442E",ink:"#FFFFFF",f:{text:"Chalet\nkeys"},big:[],rot:-8,
  draw(x,W,H,L){const u=W/100;
    x.strokeStyle=metal(x,50*u,18*u,16*u);x.lineWidth=4.2*u;x.beginPath();x.arc(50*u,18*u,15*u,0,7);x.stroke();x.strokeStyle="rgba(0,0,0,.25)";x.lineWidth=.8*u;x.beginPath();x.arc(50*u,18*u,17*u,.2,1.2);x.stroke();
    x.strokeStyle=metal(x,50*u,37*u,4*u);x.lineWidth=2.6*u;x.beginPath();x.ellipse(50*u,37*u,3*u,5*u,0,0,7);x.stroke();
    const tag=()=>RR(x,10*u,42*u,80*u,H-46*u,10*u);x.beginPath();tag();x.fillStyle=L.paper;x.fill();
    x.save();x.beginPath();tag();x.clip();x.fillStyle=vgrad(x,42*u,H,[[0,"rgba(255,255,255,.3)"],[.25,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.25)"]]);x.fillRect(0,0,W,H);grainy(x,W,H,4,.12);x.restore();
    x.fillStyle=metal(x,50*u,50*u,5*u);x.beginPath();x.arc(50*u,50*u,5*u,0,7);x.fill();x.fillStyle="#2B1E1A";x.beginPath();x.arc(50*u,50*u,2.6*u,0,7);x.fill();
    x.fillStyle=L.ink;T(x,String(L.f.text||"").toUpperCase(),BEB,24*u,W/2,H*.7,W*.7,{lh:.95,maxH:H*.42})}},
matchbook:{name:"Matchbook",cat:"winter",r:1.18,w:.32,paper:"#F2EFE9",ink:"#C0392B",f:{text:"Chalet Bar",mono:"CB"},big:[],rot:-12,
  draw(x,W,H,L){const u=W/100;x.beginPath();RR(x,0,0,W,H,2*u);x.fillStyle=L.paper;x.fill();
    x.save();x.beginPath();RR(x,0,0,W,H,2*u);x.clip();paperFx(x,W,H,31);
    x.fillStyle="#E7E3DB";x.fillRect(0,H*.5,W,H*.5);x.fillStyle=vgrad(x,H*.5,H*.56,[[0,"rgba(0,0,0,.25)"],[1,"rgba(0,0,0,0)"]]);x.fillRect(0,H*.5,W,H*.06);
    for(let i=0;i<8;i++){const cx=22*u+i*8.2*u;x.fillStyle="#1F1D1C";x.beginPath();RR(x,cx-2.6*u,H*.62,5.2*u,H*.33,1.6*u);x.fill();
      x.fillStyle=vgrad(x,H*.58,H*.68,[[0,"#ECE6DD"],[1,"#BDB4A8"]]);x.beginPath();x.ellipse(cx,H*.62,3.4*u,5.2*u,0,0,7);x.fill()}
    x.fillStyle="#2E2B29";x.fillRect(0,H*.9,W,H*.1);x.restore();
    x.strokeStyle=L.ink;x.lineWidth=2*u;x.beginPath();x.arc(W/2,H*.17,10*u,0,7);x.stroke();x.lineWidth=.8*u;x.beginPath();x.arc(W/2,H*.17,7.6*u,0,7);x.stroke();
    x.fillStyle=L.ink;T(x,L.f.mono||"",SER,9*u,W/2,H*.17,13*u);x.fillStyle="#2E4767";T(x,L.f.text||"",PIN,15*u,W/2,H*.37,W*.84)}},
brochure:{name:"Ski brochure",cat:"winter",r:1.5,w:.34,paper:"#EFE6D2",ink:"#2C4E8E",f:{title:"Le ski",l1:"en hiver ...",l2:"au printemps",l3:"sur le glacier",foot:"Office du tourisme"},big:[],rot:0,
  draw(x,W,H,L){const u=W/100;
    [[8*u,5*u,"#E2D7BF"],[4*u,2.5*u,"#E8DEC9"]].forEach(([dx,dy,c])=>{x.save();x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=2*u;x.fillStyle=c;x.fillRect(dx-6*u,dy+1*u,W-8*u,H-8*u);x.restore()});
    x.save();x.shadowColor="rgba(0,0,0,.2)";x.shadowBlur=2*u;x.fillStyle=L.paper;x.fillRect(0,0,W-8*u,H-8*u);x.restore();
    const w=W-8*u,h=H-8*u;x.save();x.beginPath();x.rect(0,0,w,h);x.clip();paperFx(x,w,h,51);grainy(x,w,h,8,.14);
    x.strokeStyle=L.ink;x.lineWidth=1.2*u;x.strokeRect(5*u,5*u,w-10*u,h-10*u);x.lineWidth=.5*u;x.strokeRect(7*u,7*u,w-14*u,h-14*u);
    x.save();x.beginPath();x.rect(9*u,9*u,w-18*u,h*.34);x.clip();x.fillStyle=L.ink;x.globalAlpha=.9;
    mountains(x,9*u,13*u,w-18*u,h*.3,"rgba(44,78,142,.18)",null,L.ink);mountains(x,30*u,22*u,w-30*u,h*.22,"rgba(44,78,142,.28)",null,L.ink);
    x.lineWidth=.7*u;for(let i=0;i<7;i++){x.beginPath();x.moveTo(9*u,h*.37-i*2.2*u);x.lineTo(w-9*u,h*.37-i*3*u);x.stroke()}
    [[30,.33],[44,.36]].forEach(([px,py])=>{x.save();x.translate(px*u,h*py);x.beginPath();x.arc(0,-6*u,1.4*u,0,7);x.fill();x.fillRect(-1*u,-5*u,2*u,5*u);x.restore()});x.restore();
    x.fillStyle=L.ink;x.fillRect(9*u,h*.45,w-18*u,.8*u);
    T(x,String(L.f.title||"").toUpperCase(),SER,22*u,w/2,h*.53,w*.8);
    [L.f.l1,L.f.l2,L.f.l3].forEach((t,i)=>T(x,t||"",PIN,12*u,w/2,h*(.64+i*.085),w*.8));
    T(x,String(L.f.foot||"").toUpperCase(),SANS,4.6*u,w/2,h*.9,w*.76);
    x.fillStyle=hgrad(x,w*.48,w*.52,[[0,"rgba(0,0,0,0)"],[.5,"rgba(0,0,0,.07)"],[1,"rgba(255,255,255,.12)"]]);x.fillRect(w*.48,0,w*.04,h);x.restore()}},
skipatch2:{name:"Embroidered patch",cat:"winter",r:1.12,w:.3,paper:"#F4EFE4",ink:"#C3302B",f:{top:"Les Carroz",bottom:"Ski club",year:"1959"},big:[],rot:8,
  draw(x,W,H,L){const u=W/100,sh=()=>shield(x,4*u,4*u,W-8*u,H-8*u,10*u),sh2=()=>shield(x,11*u,11*u,W-22*u,H-22*u,7*u);
    x.beginPath();sh();x.fillStyle=L.ink;x.fill();twill(x,sh,W,H,u);
    x.beginPath();sh2();x.fillStyle=L.paper;x.fill();twill(x,sh2,W,H,u);
    stitch(x,()=>shield(x,7*u,7*u,W-14*u,H-14*u,9*u),"rgba(255,255,255,.55)",.9*u,1.6*u);
    x.fillStyle=L.ink;x.font=BLK(9.6*u);const sp=arcFit(x,String(L.f.top||"").toUpperCase(),BLK,9.6*u,34*u,2.3,.6*u);arcT(x,String(L.f.top||"").toUpperCase(),W/2,H*.46,34*u,-PI/2,sp,false);
    x.save();x.translate(W/2,H*.52);[-.6,.6].forEach(a=>{x.save();x.rotate(a);x.beginPath();RR(x,-3.4*u,-24*u,6.8*u,48*u,3.4*u);x.fillStyle=L.ink;x.fill();twill(x,()=>RR(x,-3.4*u,-24*u,6.8*u,48*u,3.4*u),W,H,u);
      x.strokeStyle="rgba(255,255,255,.35)";x.lineWidth=.7*u;x.beginPath();x.moveTo(-1.4*u,-21*u);x.lineTo(-1.4*u,21*u);x.stroke();x.restore()});
    x.strokeStyle=L.ink;x.lineWidth=2.4*u;[-1,1].forEach(s=>{x.beginPath();x.moveTo(s*15*u,-16*u);x.lineTo(s*12*u,18*u);x.stroke();x.beginPath();x.arc(s*12.3*u,14*u,2.6*u,0,7);x.lineWidth=1.2*u;x.stroke();x.lineWidth=2.4*u});x.restore();
    x.fillStyle=L.ink;T(x,String(L.f.bottom||"").toUpperCase(),BLK,8*u,W/2,H*.745,W*.5);T(x,L.f.year||"",SANS,5.6*u,W/2,H*.815,W*.3);
    x.save();x.globalCompositeOperation="source-atop";x.fillStyle=hgrad(x,0,W,[[0,"rgba(255,255,255,.18)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.14)"]]);x.fillRect(0,0,W,H);x.restore()}},
sunface:{name:"Retro sun",cat:"winter",r:1,w:.22,paper:"#F2B33D",ink:"#23336B",f:{},big:[],rot:0,
  draw(x,W,H,L){const u=W/100,c=W/2;x.save();x.translate(c,c);
    x.beginPath();for(let i=0;i<32;i++){const a=i*PI/16,q=i%2?36*u:48*u;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fillStyle=L.paper;x.fill();x.strokeStyle=L.ink;x.lineWidth=2*u;x.lineJoin="round";x.stroke();
    x.beginPath();x.arc(0,0,29*u,0,7);x.fillStyle=L.paper;x.fill();x.stroke();
    x.lineWidth=2.4*u;x.lineCap="round";[-1,1].forEach(s=>{x.beginPath();x.arc(s*10*u,-4*u,5*u,PI*1.1,PI*1.9);x.stroke()});
    x.beginPath();x.arc(0,4*u,13*u,.25*PI,.75*PI);x.stroke();x.fillStyle="rgba(214,90,60,.45)";[-1,1].forEach(s=>{x.beginPath();x.arc(s*17*u,8*u,4*u,0,7);x.fill()});
    x.restore();x.save();x.globalCompositeOperation="source-atop";grainy(x,W,H,9,.25);x.restore()}},
labeltag:{name:"Paper label",cat:"winter",r:.26,w:.42,paper:"#FBF9F4",ink:"#B4322B",f:{text:"Top of the mountain"},big:[],rot:-3,
  draw(x,W,H,L){const u=W/100;x.beginPath();RR(x,1*u,1*u,W-2*u,H-2*u,4*u);x.fillStyle=L.paper;x.fill();x.save();x.clip();paperFx(x,W,H,3);x.restore();
    x.strokeStyle="#1D1D1D";x.lineWidth=1.6*u;x.beginPath();RR(x,3.5*u,3.5*u,W-7*u,H-7*u,3*u);x.stroke();
    x.fillStyle=L.ink;T(x,String(L.f.text||"").toUpperCase(),YS,H*.34,W/2,H*.53,W*.84)}},
scriptbanner:{name:"Torn script banner",cat:"winter",r:.24,w:.62,paper:"#2D5BA8",ink:"#FFFFFF",f:{text:"See you up there!"},big:[],rot:-4,
  draw(x,W,H,L){const u=W/100;x.beginPath();torn(x,2*u,4*u,W-4*u,H-8*u,21,1.6*u);x.fillStyle=L.paper;x.fill();
    x.save();x.clip();x.fillStyle=vgrad(x,0,H,[[0,"rgba(255,255,255,.12)"],[1,"rgba(0,0,0,.18)"]]);x.fillRect(0,0,W,H);grainy(x,W,H,2,.2);x.restore();
    x.fillStyle=L.ink;T(x,L.f.text||"",GV,H*.62,W/2,H*.52,W*.86)}},
};
Object.assign(P,SKI);
for(const k in P){const d=P[k];if(d.cat==="outdoor")d.cat="winter";if(d.cat==="pride"||d.cat==="kudos")d.hidden=true;}
for(const k in P){const d=P[k];if(d.cat==="socials"&&!d.hidden&&!d.clean&&d.paper!==null){const o=d.draw;let seed=[...k].reduce((a,c)=>a+c.charCodeAt(0),1);d.draw=function(x,W,H,L){o.call(this,x,W,H,L);paperFx(x,W,H,seed)}}}

/* ======================= TRAVEL TIPS (2.1): Apple-style bubbles to share tips. Original drawings, no logos =======================
   Stickers with glass(x,W,H,L) are drawn on a frosted pane: story.js blurs what is under them and tints it with L.paper (see glassUnder).
   Their draw() paints only the soft shadow (outside the shape), a hairline and the content. */
const SF=(w)=>p=>`${w} ${p}px -apple-system, "SF Pro Text", "DM Sans", sans-serif`,SFR=SF(400),SFM=SF(500),SFS=SF(600),SFB=SF(700),ANT=ff(400,"Anton"),DMS=ff(700,"DM Sans"),EMO=p=>`${p}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
const BLUE="#0A84FF";
function capsule(x,X,Y,W,H){RR(x,X,Y,W,H,H/2)}
// soft shadow that stays outside the shape, plus a light hairline on the edge (the glass itself is painted by story.js)
function glassEdge(x,W,path){x.save();x.shadowColor="rgba(0,0,0,.2)";x.shadowBlur=W*.045;x.shadowOffsetY=W*.012;x.fillStyle="#000";x.beginPath();path();x.fill();x.restore();
  x.save();x.globalCompositeOperation="destination-out";x.beginPath();path();x.fill();x.restore();
  x.save();x.beginPath();path();x.clip();const g=x.createLinearGradient(0,0,0,x.canvas.height);g.addColorStop(0,"rgba(255,255,255,.5)");g.addColorStop(1,"rgba(255,255,255,.12)");x.strokeStyle=g;x.lineWidth=Math.max(1,W*.008);x.beginPath();path();x.stroke();x.restore()}
function pinIcon(x,cx,cy,d,col){x.save();x.fillStyle="#FF3B30";x.beginPath();x.arc(cx,cy,d/2,0,7);x.fill();const s=d*.5;x.fillStyle="#FFFFFF";x.beginPath();x.arc(cx,cy-s*.18,s*.4,PI*.8,PI*.2);x.quadraticCurveTo(cx+s*.12,cy+s*.28,cx,cy+s*.62);x.quadraticCurveTo(cx-s*.12,cy+s*.28,cx-s*.4*Math.cos(PI*.2),cy-s*.18+s*.4*Math.sin(PI*.2));x.fill();
  x.fillStyle="#FF3B30";x.beginPath();x.arc(cx,cy-s*.18,s*.15,0,7);x.fill();x.restore()}
function calIcon(x,cx,cy,d,day){x.save();const s=d*.92,X=cx-s/2,Y=cy-s/2;x.fillStyle="#FFFFFF";x.beginPath();RR(x,X,Y,s,s,s*.24);x.fill();x.save();x.beginPath();RR(x,X,Y,s,s,s*.24);x.clip();x.fillStyle="#FF3B30";x.fillRect(X,Y,s,s*.3);x.restore();
  x.strokeStyle="rgba(0,0,0,.12)";x.lineWidth=s*.03;x.beginPath();RR(x,X,Y,s,s,s*.24);x.stroke();x.fillStyle="#1C1C1E";x.textAlign="center";x.textBaseline="middle";x.font=SFS(s*.46);x.fillText(day||"",cx,Y+s*.65);x.restore()}
function magI(x,cx,cy,s,col){x.save();x.strokeStyle=col;x.lineWidth=s*.12;x.lineCap="round";x.beginPath();x.arc(cx-s*.08,cy-s*.08,s*.3,0,7);x.stroke();x.beginPath();x.moveTo(cx+s*.14,cy+s*.14);x.lineTo(cx+s*.36,cy+s*.36);x.stroke();x.restore()}
function micI(x,cx,cy,s,col){x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=s*.09;x.lineCap="round";x.beginPath();RR(x,cx-s*.14,cy-s*.44,s*.28,s*.52,s*.14);x.fill();x.beginPath();x.arc(cx,cy-s*.06,s*.28,0,PI);x.stroke();x.beginPath();x.moveTo(cx,cy+s*.22);x.lineTo(cx,cy+s*.4);x.stroke();x.restore()}
/* Maps-style pill: round icon, small grey label, semibold place */
function pillGeo(x,W,H,L){const h=H*.8,y=H*.1,lb=String(L.f.label||""),tx=String(L.f.text||"");let tp=h*.32;x.font=SFS(tp);const lim=W-h*1.25;while(x.measureText(tx).width>lim&&tp>3){tp*=.95;x.font=SFS(tp)}
  const tw=x.measureText(tx).width;x.font=SFM(h*.2);const lw=x.measureText(lb).width,bw=Math.min(W,Math.max(tw,lw)+h*1.18),bx=(W-bw)/2;return{h,y,lb,tx,tp,bw,bx}}
function pillDraw(x,W,H,L,icon){const g=pillGeo(x,W,H,L),cy=g.y+g.h/2;glassEdge(x,W,()=>capsule(x,g.bx,g.y,g.bw,g.h));icon(x,g.bx+g.h*.5,cy,g.h*.62);
  x.textAlign="left";x.textBaseline="middle";const tx0=g.bx+g.h*.92;if(g.lb){x.font=SFM(g.h*.2);x.fillStyle=mix(L.ink,"#FFFFFF",.45);x.fillText(g.lb,tx0,cy-g.h*.17)}x.font=SFS(g.tp);x.fillStyle=L.ink;x.fillText(g.tx,tx0,g.lb?cy+g.h*.15:cy+g.h*.01)}
/* iMessage bubble that hugs its text: incoming grey with the tail left, outgoing blue with the tail right */
function chatGeo(x,W,H,L){const ls=String(L.f.text||"").split("\n"),pad=W*.05;let p=W*.07;x.font=SFR(p);const mw=()=>Math.max(...ls.map(t=>x.measureText(t).width));
  while((mw()>W*.9-2*pad||ls.length*p*1.24>H*.82-pad*1.2)&&p>3){p*=.96;x.font=SFR(p)}const bw=mw()+2*pad,bh=ls.length*p*1.24+pad*1.15,r=Math.min(bh/2,p*1.05);return{ls,pad,p,bw,bh,r}}
function chatDraw(x,W,H,L,side){const g=chatGeo(x,W,H,L),bx=side>0?W*.96-g.bw:W*.04,by=(H-g.bh)/2,R=bx+g.bw,B=by+g.bh,r=g.r;x.save();x.fillStyle=L.paper;x.shadowColor="rgba(0,0,0,.12)";x.shadowBlur=W*.025;x.shadowOffsetY=W*.006;x.beginPath();RR(x,bx,by,g.bw,g.bh,r);x.fill();x.shadowColor="transparent";
  x.beginPath();if(side>0){x.moveTo(R-r*.1,B-r*.95);x.bezierCurveTo(R-r*.05,B-r*.3,R+r*.12,B-r*.05,R+r*.42,B+r*.02);x.bezierCurveTo(R+r*.05,B+r*.1,R-r*.32,B,R-r*.62,B-r*.14)}
  else{x.moveTo(bx+r*.1,B-r*.95);x.bezierCurveTo(bx+r*.05,B-r*.3,bx-r*.12,B-r*.05,bx-r*.42,B+r*.02);x.bezierCurveTo(bx-r*.05,B+r*.1,bx+r*.32,B,bx+r*.62,B-r*.14)}x.closePath();x.fill();x.restore();
  x.fillStyle=L.ink;x.font=SFR(g.p);x.textAlign="left";x.textBaseline="middle";g.ls.forEach((t,i)=>x.fillText(t,bx+g.pad,by+g.bh/2+(i-(g.ls.length-1)/2)*g.p*1.24))}
function emoGeo(x,W,H,L){const em=[...String(L.f.text||"").matchAll(/\S+/g)].map(m=>m[0]);let p=H*.3;x.font=EMO(p);const gap=()=>p*.42,tw=()=>em.reduce((a,e)=>a+x.measureText(e).width,0)+gap()*Math.max(0,em.length-1);
  while(tw()>W*.84&&p>4){p*=.95;x.font=EMO(p)}const bh=H*.56,bw=tw()+bh*.7,bx=(W-bw)/2,by=H*.38;return{em,p,gap:gap(),bw,bh,bx,by}}
function searchGeo(x,W,H,L){const u=W/100,h=15*u,rows=[L.f.s1,L.f.s2].filter(t=>String(t||"").trim()),ch=rows.length?rows.length*11*u+3*u:0;return{u,h,rows,top:H*.03,ch,cy:H*.03+h+2.2*u}}
const TRIP={
wherebubble:{name:"Where to?",cat:"trip",r:.3,w:.56,paper:"#FFFFFF",ink:"#1C1C1E",f:{label:"Where to?",text:"Paris, France"},big:[],rot:0,noShadow:true,clean:true,
  glass(x,W,H,L){const g=pillGeo(x,W,H,L);capsule(x,g.bx,g.y,g.bw,g.h)},
  draw(x,W,H,L){pillDraw(x,W,H,L,pinIcon)}},
datebubble:{name:"Check-in",cat:"trip",r:.3,w:.62,paper:"#FFFFFF",ink:"#1C1C1E",f:{label:"Check-in → Check-out",text:"July 20 → July 25"},big:[],rot:0,noShadow:true,clean:true,
  glass(x,W,H,L){const g=pillGeo(x,W,H,L);capsule(x,g.bx,g.y,g.bw,g.h)},
  draw(x,W,H,L){const day=(String(L.f.text||"").match(/\d{1,2}/)||[""])[0];pillDraw(x,W,H,L,(x2,cx,cy,d)=>calIcon(x2,cx,cy,d,day))}},
chatin:{name:"Message",cat:"trip",r:.34,w:.64,paper:"#E9E9EB",ink:"#000000",f:{text:"Where should we go next?"},big:["text"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){chatDraw(x,W,H,L,-1)}},
chatout:{name:"Reply",cat:"trip",r:.34,w:.64,paper:BLUE,ink:"#FFFFFF",f:{text:"Already packed."},big:["text"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){chatDraw(x,W,H,L,1)}},
emojibubble:{name:"Emoji goals",cat:"trip",r:.3,w:.66,paper:"#FFFFFF",ink:"#FFFFFF",f:{label:"this week's goals",text:"🏔️ ☕ 🥐 🚲 🌅"},big:[],rot:0,noShadow:true,clean:true,
  glass(x,W,H,L){const g=emoGeo(x,W,H,L);capsule(x,g.bx,g.by,g.bw,g.bh)},
  draw(x,W,H,L){const g=emoGeo(x,W,H,L);x.font=SFS(H*.13);x.textAlign="left";x.textBaseline="middle";x.fillStyle=L.ink;x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=H*.06;x.fillText(String(L.f.label||""),g.bx+g.bh*.3,H*.2);x.restore();
    glassEdge(x,W,()=>capsule(x,g.bx,g.by,g.bw,g.bh));x.font=EMO(g.p);x.textBaseline="middle";let cx=g.bx+g.bh*.35;g.em.forEach(e=>{x.fillText(e,cx,g.by+g.bh/2+g.p*.04);cx+=x.measureText(e).width+g.gap})}},
alertcard:{name:"Alert",cat:"trip",r:1.36,w:.7,paper:"#FFFFFF",ink:"#1C1C1E",f:{title:"Vacation mode",text:"Your brain would like to send you\na photo of your next trip.",no:"Decline",yes:"Accept"},big:["text"],rot:0,noShadow:true,clean:true,
  glass(x,W,H,L){RR(x,0,0,W,H,W*.11)},
  draw(x,W,H,L){const u=W/100;glassEdge(x,W,()=>RR(x,0,0,W,H,11*u));x.fillStyle=L.ink;T(x,L.f.title,SFS,6.4*u,W/2,10*u,W*.84);x.fillStyle=mix(L.ink,"#FFFFFF",.25);T(x,L.f.text,SFR,4.5*u,W/2,19.5*u,W*.84,{maxH:11*u,lh:1.22});
    x.fillStyle="rgba(120,120,128,.14)";x.beginPath();RR(x,6*u,29*u,88*u,H-29*u-23*u,5*u);x.fill();
    const bw=(88*u-3*u)/2,by=H-19*u,bh=12*u;x.fillStyle="rgba(120,120,128,.2)";x.beginPath();capsule(x,6*u,by,bw,bh);x.fill();x.fillStyle=BLUE;x.beginPath();capsule(x,9*u+bw,by,bw,bh);x.fill();
    x.fillStyle=L.ink;T(x,L.f.no,SFS,4.8*u,6*u+bw/2,by+bh/2,bw*.84);x.fillStyle="#FFFFFF";T(x,L.f.yes,SFS,4.8*u,9*u+bw*1.5,by+bh/2,bw*.84)}},
searchbar:{name:"Search",cat:"trip",r:.5,w:.86,paper:"#FFFFFF",ink:"#1C1C1E",f:{text:"hidden gems in Lisbon",s1:"best viewpoints at sunset",s2:"day trips from Lisbon"},big:[],rot:0,noShadow:true,clean:true,
  glass(x,W,H,L){const g=searchGeo(x,W,H,L);capsule(x,0,g.top,W,g.h);if(g.ch)RR(x,0,g.top+g.h+2.2*g.u,W,g.ch,7*g.u)},
  draw(x,W,H,L){const g=searchGeo(x,W,H,L),u=g.u,sub=mix(L.ink,"#FFFFFF",.5);glassEdge(x,W,()=>{capsule(x,0,g.top,W,g.h);if(g.ch){x.moveTo(W,g.top+g.h+2.2*u);RR(x,0,g.top+g.h+2.2*u,W,g.ch,7*u)}});
    magI(x,7.5*u,g.top+g.h/2,6.5*u,sub);micI(x,W-7.5*u,g.top+g.h/2,6*u,sub);x.fillStyle=L.ink;T(x,L.f.text,SFM,5.4*u,13.5*u,g.top+g.h/2,W-28*u,{align:"left"});
    g.rows.forEach((t,i)=>{const y=g.top+g.h+2.2*u+1.5*u+i*11*u+5.5*u;if(i){x.fillStyle="rgba(60,60,67,.18)";x.fillRect(13.5*u,y-5.5*u,W-18*u,.25*u)}magI(x,7.5*u,y,5*u,sub);x.fillStyle=mix(L.ink,"#FFFFFF",.15);T(x,t,SFR,4.6*u,13.5*u,y,W-20*u,{align:"left"})})}},
tripcard:{name:"Trip card",cat:"trip",r:1.38,w:.62,paper:"#FBFAF7",ink:"#1A1A1A",f:{title:"LISBON",text:"Best time: May or June\nStay: Alfama or Príncipe Real\nTram 28 before 8 am",tag:"TIP",num:"01"},big:["text"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100;x.save();x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=W*.04;x.shadowOffsetY=W*.01;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,4*u);x.fill();x.restore();x.fillStyle="rgba(0,0,0,.07)";x.fillRect(5*u,5*u,90*u,72*u);
    x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),ANT,13*u,6*u,88*u,72*u,{align:"left"});
    const ls=String(L.f.text||"").split("\n");x.font=DMS(3.9*u);let p=3.9*u;while(Math.max(...ls.map(t=>x.measureText(t).width))>66*u&&p>2){p*=.95;x.font=DMS(p)}x.textAlign="left";x.textBaseline="middle";ls.slice(0,5).forEach((t,i)=>x.fillText(t,6*u,99*u+i*p*1.5));
    x.fillStyle=mix(L.ink,L.paper,.45);T(x,L.f.tag,DMS,3.2*u,86*u,108*u,20*u);x.fillStyle=L.ink;T(x,L.f.num,ANT,13*u,86*u,121*u,22*u)}},
};

/* ---- postcard-style travel cards (2.1): the photo goes in a separate layer on top of the grey window ---- */
function wrapC(x,txt,font,px,cx,y0,maxW,maxH,lh){let p=px;const go=()=>{x.font=font(p);const out=[];String(txt||"").split("\n").forEach(par=>{let cur="";par.split(" ").forEach(w=>{const t=cur?cur+" "+w:w;if(x.measureText(t).width>maxW&&cur){out.push(cur);cur=w}else cur=t});out.push(cur)});return out};
  let ls=go();while(ls.length*p*lh>maxH&&p>2){p*=.94;ls=go()}x.textBaseline="middle";ls.forEach((t,i)=>x.fillText(t,cx,y0+p*lh*(i+.5)));return p}
const ITA=ff(400,"Italiana"),SAT=ff(400,"Satisfy"),DMR4=ff(400,"DM Sans"),DMM2=ff(500,"DM Sans");
Object.assign(TRIP,{
citycard:{name:"City card",cat:"trip",r:1.42,w:.74,paper:"#F3ECDF",ink:"#141210",f:{title:"Valencia,\nSpain",text:"A city of old streets, long lunches and the sea at the end of every avenue. Rent a bike, follow the old riverbed park and stay out for the sunset."},big:["title","text"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100;x.save();x.shadowColor="rgba(0,0,0,.22)";x.shadowBlur=W*.05;x.shadowOffsetY=W*.012;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,3*u);x.fill();x.restore();
    x.fillStyle="rgba(0,0,0,.08)";x.beginPath();RR(x,6*u,6*u,88*u,56*u,2.5*u);x.fill();x.fillStyle=L.ink;T(x,L.f.title,ABR,11*u,W/2,77*u,84*u,{lh:.98,maxH:24*u});
    x.textAlign="center";x.fillStyle=mix(L.ink,L.paper,.15);wrapC(x,L.f.text,p=>`italic 400 ${p}px "Instrument Serif", serif`,4.6*u,W/2,94*u,80*u,H-100*u,1.22)}},
postercard:{name:"Poster card",cat:"trip",r:1.32,w:.82,paper:"#F4A81D",ink:"#0F4B3E",f:{title:"SPAIN",place:"VALENCIA",t1:"Old streets, long lunches and the sea at the end of every avenue.",t2:"Horchata at the market, a bike for every day and sunsets by the water.",date:"JUL 20 - JUL 25"},big:[],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100,cr="#FFF8EC";x.save();x.shadowColor="rgba(0,0,0,.2)";x.shadowBlur=W*.04;x.shadowOffsetY=W*.01;x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.restore();
    x.fillStyle="rgba(0,0,0,.1)";x.fillRect(6*u,6*u,88*u,66*u);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),BLK,17*u,W/2,83*u,88*u);
    const pl=String(L.f.place||"").toUpperCase();x.fillStyle=cr;x.font=DMS(3.3*u);const rep=[pl,pl,pl,pl].join("  ∘  ");T(x,rep,DMS,3.3*u,W/2,95.5*u,88*u);
    x.fillStyle=L.ink;x.textAlign="left";wrapC(x,L.f.t1,DMS,2.7*u,6*u,101*u,33*u,22*u,1.25);wrapC(x,L.f.t2,DMS,2.7*u,43*u,101*u,33*u,22*u,1.25);
    x.save();x.strokeStyle=L.ink;x.fillStyle=L.ink;x.lineWidth=.5*u;const sx=86*u,sy=108*u;for(let i=0;i<9;i++){const a=PI+i*PI/8;x.beginPath();x.moveTo(sx+Math.cos(a)*2.2*u,sy+Math.sin(a)*2.2*u);x.lineTo(sx+Math.cos(a)*5*u,sy+Math.sin(a)*5*u);x.stroke()}
    x.beginPath();x.arc(sx,sy,1.8*u,PI,0);x.fill();x.beginPath();x.moveTo(sx-8*u,sy+.3*u);x.quadraticCurveTo(sx,sy-1.5*u,sx+8*u,sy+.3*u);x.stroke();x.restore();T(x,L.f.date,DMS,2.4*u,sx,116*u,22*u)}},
spiraltop:{name:"Notebook page",cat:"trip",r:1,w:1,paper:"#F3F1EC",ink:"#141414",f:{sub:"YOUR NAME",title:"HOW I WOULD\nSPEND A WEEK\nIN VALENCIA"},big:["title"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100,e=H*.84;x.fillStyle=L.paper;x.fillRect(0,0,W,e);x.save();x.globalAlpha=.5;const sc=Math.max(.5,W/420);x.scale(sc,sc);x.fillStyle=x.createPattern(noiseTile(),"repeat");x.fillRect(0,0,W/sc,e/sc);x.restore();x.fillStyle="rgba(0,0,0,.5)";x.fillRect(0,e-.6*u,W,1.2*u);
    x.fillStyle=mix(L.ink,L.paper,.2);T(x,String(L.f.sub).toUpperCase(),DMS,2.4*u,W/2,30*u,60*u);x.fillStyle=L.ink;T(x,String(L.f.title).toUpperCase(),ITA,14*u,W/2,(34*u+e-13*u)/2,92*u,{lh:.96,maxH:e-47*u});
    [8,20,32,65,77,89].forEach(px=>{const cx=px*u;x.save();const g=x.createLinearGradient(cx-1.8*u,0,cx+1.8*u,0);g.addColorStop(0,"#6E7378");g.addColorStop(.45,"#F4F6F8");g.addColorStop(1,"#7D8287");
      x.fillStyle="#2A2A2A";x.beginPath();x.ellipse(cx,e-8.5*u,1.7*u,1.1*u,0,0,7);x.fill();x.strokeStyle=g;x.lineWidth=1.6*u;x.lineCap="round";x.beginPath();x.moveTo(cx,e-8.4*u);x.bezierCurveTo(cx-2.4*u,e-6*u,cx-2.4*u,e+5*u,cx,e+7*u);x.stroke();x.restore()})}},
viewreel:{name:"Photo reel",cat:"trip",r:1,w:.9,paper:"#EFE9DE",ink:"#1C3A6E",f:{top:"TRAVEL EDITION",title:"Reels around\nValencia",sub:"7 PLACES TO SEE"},big:["title"],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100,c=W/2,N=14;x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=W*.04;x.shadowOffsetY=W*.012;x.fillStyle=L.paper;x.beginPath();x.arc(c,c,49*u,0,7);x.fill();x.restore();
    x.save();x.beginPath();x.arc(c,c,49*u,0,7);x.clip();x.globalAlpha=.45;const sc=Math.max(.5,W/420);x.scale(sc,sc);x.fillStyle=x.createPattern(noiseTile(),"repeat");x.fillRect(0,0,W/sc,H/sc);x.restore();
    x.strokeStyle="rgba(0,0,0,.08)";x.lineWidth=.4*u;x.beginPath();x.arc(c,c,47.8*u,0,7);x.stroke();
    for(let i=0;i<N;i++){const a=-PI/2+i*2*PI/N,ax=c+Math.cos(a)*37*u,ay=c+Math.sin(a)*37*u;x.save();x.translate(ax,ay);x.rotate(a+PI/2);x.fillStyle="rgba(0,0,0,.12)";x.beginPath();RR(x,-6*u,-6*u,12*u,12*u,1.6*u);x.fill();x.restore();
      if(i%2===0){const b=a+PI/N;x.save();x.translate(c+Math.cos(b)*45.6*u,c+Math.sin(b)*45.6*u);x.rotate(b+PI/2);x.fillStyle="#1A1A1A";x.fillRect(-1.9*u,-.95*u,3.8*u,1.9*u);x.restore();
        x.save();x.fillStyle=mix(L.ink,L.paper,.3);x.font=MONO(2.3*u);x.textAlign="center";x.textBaseline="middle";x.fillText(String(i/2+1),c+Math.cos(b)*29.5*u,c+Math.sin(b)*29.5*u);x.restore()}}
    x.fillStyle=L.ink;x.font=DMS(2.8*u);arcT(x,String(L.f.top||"").toUpperCase(),c,c,21*u,-PI/2,.5*u,false);arcT(x,String(L.f.sub||"").toUpperCase(),c,c,21*u,PI/2,.5*u,true);
    x.fillStyle="#1A1714";T(x,L.f.title,SAT,7*u,c,c-3*u,30*u,{lh:1.05,maxH:15*u});x.beginPath();x.arc(c,c+9*u,1.7*u,0,7);x.fill()}}
});

/* ---- 2.1 motion templates: envelope (back / lining flap / front pocket), film canister and 35 mm strip ---- */
function grainOver(x,W,H,a){x.save();x.globalAlpha=a;x.globalCompositeOperation="multiply";const sc=Math.max(.5,W/420);x.scale(sc,sc);x.fillStyle=x.createPattern(noiseTile(),"repeat");x.fillRect(0,0,W/sc,H/sc);x.restore()}
Object.assign(TRIP,{
envback:{name:"Envelope back",cat:"trip",hidden:true,r:.66,w:.82,paper:"#B58A60",ink:"#8E6846",f:{},big:[],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100;x.save();x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=W*.04;x.shadowOffsetY=W*.012;x.fillStyle=L.paper;x.beginPath();RR(x,0,0,W,H,1.2*u);x.fill();x.restore();
    const g=x.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,"rgba(0,0,0,.18)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,W,H*.5);grainOver(x,W,H,.35)}},
envflap:{name:"Envelope flap",cat:"trip",hidden:true,r:.46,w:.82,paper:"#F1ECE3",ink:"#8C6A4E",f:{},big:[],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100,tri=()=>{x.beginPath();x.moveTo(0,H);x.lineTo(W/2-5*u,5*u);x.quadraticCurveTo(W/2,0,W/2+5*u,5*u);x.lineTo(W,H);x.closePath()};
    x.fillStyle="#B58A60";tri();x.fill();x.save();x.translate(W/2,H*.62);x.scale(.94,.94);x.translate(-W/2,-H*.62);tri();x.clip();x.fillStyle=L.paper;x.fillRect(0,0,W,H);
    x.strokeStyle=L.ink;x.globalAlpha=.45;x.lineWidth=.45*u;const st=6*u;for(let yy=0;yy<H+st;yy+=st)for(let xx=(Math.round(yy/st)%2)*st/2;xx<W+st;xx+=st){x.strokeRect(xx-1.4*u,yy-1.4*u,2.8*u,2.8*u);x.beginPath();x.moveTo(xx-1.4*u,yy);x.lineTo(xx+1.4*u,yy);x.stroke()}x.restore();grainOver(x,W,H,.25)}},
envfront:{name:"Envelope front",cat:"trip",hidden:true,r:.66,w:.82,paper:"#D3AB7E",ink:"#2B1E14",f:{},big:[],rot:0,noShadow:true,clean:true,
  draw(x,W,H,L){const u=W/100,shape=()=>{x.beginPath();x.moveTo(0,0);x.lineTo(W/2,H*.46);x.lineTo(W,0);x.lineTo(W,H-1.2*u);x.quadraticCurveTo(W,H,W-1.2*u,H);x.lineTo(1.2*u,H);x.quadraticCurveTo(0,H,0,H-1.2*u);x.closePath()};
    x.save();x.shadowColor="rgba(0,0,0,.22)";x.shadowBlur=W*.025;x.shadowOffsetY=-W*.004;x.fillStyle=L.paper;shape();x.fill();x.restore();x.save();shape();x.clip();
    x.fillStyle="rgba(0,0,0,.07)";x.beginPath();x.moveTo(0,H);x.lineTo(W/2,H*.5);x.lineTo(W,H);x.closePath();x.fill();
    x.strokeStyle="rgba(60,35,15,.18)";x.lineWidth=.35*u;x.beginPath();x.moveTo(0,H);x.lineTo(W/2,H*.5);x.lineTo(W,H);x.stroke();x.restore();grainOver(x,W,H,.35)}},
canister:{name:"Film canister",cat:"trip",r:1.9,w:.19,paper:"#F08A1C",ink:"#141210",f:{side:"MOMENTS",title:"35mm Film",iso:"400"},big:[],rot:0,noShadow:true,clean:true,
  /* upright 35 mm cassette, seen from the front: black spool tube and end caps, a label with upright type, a black band with the light trap on the right where the film comes out */
  draw(x,W,H,L){const u=W/100,k=L.ink,by=H*.12,bh=H*.79,bx=6*u,bw=88*u,band=bx+bw*.66;
    const plastic=(x0,w)=>{const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,"#050505");g.addColorStop(.2,"#2A2826");g.addColorStop(.32,"#5C5955");g.addColorStop(.42,"#1E1D1B");g.addColorStop(.85,"#121110");g.addColorStop(1,"#030303");return g};
    const shade=(x0,y0,w,h)=>{const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,"rgba(0,0,0,.42)");g.addColorStop(.14,"rgba(0,0,0,.06)");g.addColorStop(.28,"rgba(255,255,255,.22)");g.addColorStop(.4,"rgba(255,255,255,0)");g.addColorStop(.8,"rgba(0,0,0,.14)");g.addColorStop(1,"rgba(0,0,0,.5)");x.fillStyle=g;x.fillRect(x0,y0,w,h)};
    const up=(txt,font,px,cx,cy,maxW,col,o)=>{x.save();x.translate(cx,cy);x.rotate(-Math.PI/2);x.fillStyle=col;T(x,txt,font,px,0,0,maxW,o);x.restore()};
    x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=W*.09;x.shadowOffsetX=W*.03;x.shadowOffsetY=W*.05;x.fillStyle="#111";x.beginPath();RR(x,3*u,H*.07,94*u,H*.88,4*u);x.fill();x.restore();
    x.fillStyle=plastic(31*u,38*u);x.beginPath();RR(x,31*u,0,38*u,H*.085,2*u);x.fill();x.fillStyle="#000";x.beginPath();x.ellipse(50*u,H*.012,15*u,1.6*u,0,0,Math.PI*2);x.fill();
    x.fillStyle=plastic(3*u,94*u);x.beginPath();RR(x,3*u,H*.07,94*u,H*.06,3*u);x.fill();x.beginPath();RR(x,3*u,H*.9,94*u,H*.06,3*u);x.fill();
    x.fillStyle="rgba(255,255,255,.18)";x.fillRect(6*u,H*.073,88*u,H*.006);x.fillRect(6*u,H*.903,88*u,H*.006);
    x.fillStyle=plastic(38*u,24*u);x.beginPath();RR(x,38*u,H*.95,24*u,H*.05,1.5*u);x.fill();
    x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.fillStyle=L.paper;x.fillRect(bx,by,bw,bh);
    const iso=String(L.f.iso||""),side=String(L.f.side||"");
    up(iso,BLK,30*u,bx+bw*.36,by+bh*.62,bh*.62,k);
    up(String(L.f.title||"").toLowerCase()+"  ·  color film",SANS,6.4*u,bx+bw*.58,by+bh*.5,bh*.86,k);
    up("135 / 36",ff(500,"DM Mono"),5.6*u,bx+bw*.1,by+bh*.62,bh*.6,k);up(side.toUpperCase(),SANS,4.6*u,bx+bw*.1,by+bh*.18,bh*.3,k);
    x.fillStyle=k;x.fillRect(band,by,bx+bw-band,bh);up(side.charAt(0)+side.slice(1).toLowerCase()+" "+iso,BLK,10*u,band+(bx+bw-band)*.52,by+bh*.5,bh*.82,"#F7F1E6");
    shade(bx,by,bw,bh);x.restore();
    x.fillStyle="#0E0D0C";x.beginPath();RR(x,88*u,H*.11,9*u,H*.8,2.5*u);x.fill();x.fillStyle="rgba(255,255,255,.1)";x.fillRect(89*u,H*.12,.8*u,H*.78);grainOver(x,W,H,.22)}},
filmframe:{name:"Film frame",cat:"trip",hidden:true,r:35/38,w:.4725,paper:"#1E1813",ink:"#E8A04A",f:{edge:"STUDIO TYPO 400",ff:"frame",fi:0},big:[],rot:0,noShadow:true,clean:true,
  /* one 38 mm piece of a horizontal 35 mm strip, so a strip can hold any number of frames: ff "lead" (perforations only), "frame" (36 x 24 mm image, edge print, number fi+1) or "tongue" (the cut leader at the end); pieces sit side by side at 38 mm */
  draw(x,W,H,L){const m=H/35,ff=L.f.ff||"frame",n=(+L.f.fi||0)+1;x.save();x.scale(m,m);
    const body=()=>{x.beginPath();if(ff==="tongue"){x.moveTo(-.2,0);x.lineTo(3,0);x.bezierCurveTo(7,0,6.5,16,10.5,16.5);x.lineTo(36.8,16.5);x.quadraticCurveTo(38,16.5,38,17.7);x.lineTo(38,33.8);x.quadraticCurveTo(38,35,36.8,35);x.lineTo(-.2,35)}else{x.rect(-.2,0,38.6,35)}x.closePath()};
    const sh=x.createLinearGradient(0,35,0,37.6);sh.addColorStop(0,"rgba(0,0,0,.24)");sh.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=sh;x.fillRect(0,35,ff==="tongue"?37:38,2.6);
    x.fillStyle=L.paper;body();x.fill();x.save();body();x.clip();
    const g=x.createLinearGradient(0,0,0,35);g.addColorStop(0,"rgba(255,220,170,.10)");g.addColorStop(.12,"rgba(255,220,170,0)");g.addColorStop(.88,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.25)");x.fillStyle=g;x.fillRect(-1,0,40,35);
    if(ff==="frame"){x.fillStyle="#2A2420";x.beginPath();RR(x,1,5.5,36,24,.6);x.fill();x.fillStyle=L.ink;x.font=`500 1.15px "DM Mono", monospace`;x.textBaseline="middle";x.textAlign="left";x.fillText(String(L.f.edge||""),3,4.7);x.textAlign="center";x.fillText(`${n}  ▸  ${n}A`,19,30.3)}
    x.restore();x.save();x.globalCompositeOperation="destination-out";for(let i=0;i<8;i++){const px=.98+i*4.75;if(ff!=="tongue"||px<1.5){x.beginPath();RR(x,px,1.55,2.8,1.98,.5);x.fill()}if(ff!=="tongue"||px<33){x.beginPath();RR(x,px,31.47,2.8,1.98,.5);x.fill()}}x.restore();
    x.restore();grainOver(x,W,H,.2)}}
});
const SHOW=new Set(window.STK_CATS.map(c=>c[0])),SUMMER=new Set(["takehike","donorth","ooo","retrostripe"]);
for(const k in P){const d=P[k];if(!SHOW.has(d.cat)||SUMMER.has(k))d.hidden=true}
for(const k in TRIP)TRIP[k].cat="trip";
return Object.assign({},NEW,P,TRIP);};
