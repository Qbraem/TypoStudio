/* Studio Typo · Story mode (v1.1)
   A full 9:16 story composer on top of the sticker editor: background (photo / colour / gradient, blur, dim),
   photo layers with frames, title layers (any Studio Typo design, rendered with drawLayers), effects, grain,
   vignette and light leak. Saving/sharing the finished story is part of Studio Typo Pro.
   Uses the globals of index.html (cur, clone, drawLayers, FRAME, ensureFonts, canUse, openPaywall, toast, …). */
(function(){
"use strict";
const SW=1080,SH=1920;
const $s=id=>document.getElementById(id);
const IC={play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  tpl:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  down:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  share:'<path d="M12 15V3"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  bg:'<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M3.5 15l5-4.5 4 3.5 3-2.5 5 4"/>',
  pin:'<path d="M12 21s-6.5-6.1-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  cut:'<circle cx="6" cy="17.5" r="2.6"/><circle cx="18" cy="17.5" r="2.6"/><path d="M7.8 15.6L18 3.5M16.2 15.6L6 3.5"/>',
  video:'<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10.5l5.5-3.2v9.4l-5.5-3.2"/>',
  photo:'<rect x="3" y="5" width="14" height="14" rx="2.5"/><circle cx="8" cy="10" r="1.6"/><path d="M3 16l4-3.5 3 2.5 2-1.5 5 4"/><path d="M19.5 3v5M17 5.5h5"/>',
  text:'<path d="M4 7V5h16v2"/><path d="M12 5v14"/><path d="M9 19h6"/>',
  fx:'<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  frame:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><rect x="7" y="6" width="10" height="9"/>',
  crop:'<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M2 6h14a2 2 0 0 1 2 2v14"/>',
  glow:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  shadow:'<rect x="3" y="3" width="13" height="13" rx="2"/><path d="M8 21h11a2 2 0 0 0 2-2V8"/>',
  front:'<path d="M10 7l8.5 4.6L10 16.2 1.5 11.6z"/><path d="M1.5 16l8.5 4.6 8.5-4.6"/><path d="M20 1.5v6M17 4.5h6"/>',
  back:'<path d="M10 7l8.5 4.6L10 16.2 1.5 11.6z"/><path d="M1.5 16l8.5 4.6 8.5-4.6"/><path d="M17 4.5h6"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',dn:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 5.6A10.4 10.4 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17.6 17.6 0 0 1-3.3 4M6.6 6.6C3.8 8.4 2 12 2 12s3.6 6.5 10 6.5c1.6 0 3-.4 4.3-1"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  grain:'<circle cx="6" cy="6" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="18" cy="5" r="1"/><circle cx="8" cy="13" r="1"/><circle cx="15" cy="14" r="1"/><circle cx="5" cy="19" r="1"/><circle cx="12" cy="19" r="1"/><circle cx="19" cy="18" r="1"/>',
  vig:'<rect x="3" y="3" width="18" height="18" rx="3"/><ellipse cx="12" cy="12" rx="5.5" ry="6.5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  drop:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
  lib:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  stk:'<path d="M20 12.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.5z"/><path d="M20 12.5h-5.5a2 2 0 0 0-2 2V20"/>'
};
const svg=(k,w=1.9)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const uidS=()=>Math.random().toString(36).slice(2,9);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const BUNDLED=["golden","sunset","valencia","beach","boat","umbrellas","street","pier","pool","agave","peaks","piste","skisign","ghost","xmas","paper","kraft","redpaper","greenpaper","tartan","canvas","shade","scriptblue"];
const GRADS=[["#3B2416","#F26B50"],["#1C1714","#E9B77C"],["#F6E9D7","#E9B77C"],["#7FC8E8","#F6E9D7"],["#111111","#3B2416"],["#D9473A","#F6B26B"],["#A8B89A","#F6E9D7"],["#2A2E45","#C98A4B"],["#2A1C14","#E4B27B"]];
const COLORS=["#120D0A","#3B2416","#F6E9D7","#FFFFFF","#E9B77C","#F26B50","#D9473A","#7FC8E8","#A8B89A","#111111"];
const FRAMES=[["none","None"],["rounded","Rounded"],["border","Border"],["polaroid","Polaroid"],["film","Film"],["stamp","Stamp"],["oval","Oval"],["heart","Heart"],["torn","Torn"],["color","Colour"]];
const ASPECTS=[["orig","Original"],["4:5","4:5"],["1:1","1:1"],["3:4","3:4"],["9:16","9:16"],["16:9","16:9"]];
const FX=[["none","Original"],["warm","Warm film"],["faded","Faded"],["bw","B&W"],["golden","Golden"],["cool","Cool"],["brownie","Brownie"],["film90","90s film"],["alpine","Alpine film"],["postcard","Old postcard"],["noir","Noir"]];

/* ---------- document ---------- */
function blank(){return{v:1,bg:{type:"gradient",grad:0,color:"#3B2416",photo:null,blur:0,dim:0,z:1,ox:0,oy:0},layers:[],fx:{name:"none",amount:.7,grain:false,vig:false,leak:false}}}
let S=blank();
const ST={open:false,sel:null,tool:null,hist:[],fut:[],picking:false,editing:null,prevCur:null,pending:null,loaded:false,gesture:false};
const IMG=new Map(); // key -> {src:canvas|img, w, h}

/* ---------- storage (IndexedDB: the story + its photos) ---------- */
const DB={db:null,
  open(){if(this.db)return Promise.resolve(this.db);return new Promise((res,rej)=>{try{const r=indexedDB.open("typoStudio.story",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
  async get(k){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction("kv").objectStore("kv").get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>rej(t.error)})},
  async set(k,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction("kv","readwrite");t.objectStore("kv").put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})},
  async del(k){const db=await this.open();return new Promise(res=>{const t=db.transaction("kv","readwrite");t.objectStore("kv").delete(k);t.oncomplete=()=>res();t.onerror=()=>res()})}
};
let saveT=0;
function persist(){clearTimeout(saveT);saveT=setTimeout(()=>{DB.set("doc",JSON.stringify(S)).catch(()=>{})},400)}
async function loadDoc(){
  if(ST.loaded)return;ST.loaded=true;
  try{const j=await DB.get("doc");if(j){const d=JSON.parse(j);if(d&&d.v===1&&Array.isArray(d.layers)){S=Object.assign(blank(),d);S.bg=Object.assign(blank().bg,d.bg);S.fx=Object.assign(blank().fx,d.fx)}}}catch(e){}
  const keys=new Set(S.layers.filter(L=>L.t==="photo"||L.t==="cut").map(L=>L.key));if(S.bg.type==="photo"&&S.bg.photo&&S.bg.photo!=="copy")keys.add(S.bg.photo);
  await Promise.all([...keys].map(k=>ensureImg(k).catch(()=>{})));
  if(!S.tpl&&S.layers.length&&!S.layers.some(L=>L.t==="title"))S.layers.push(newTitle(cur));   // own stories get your current typo; an empty start gets the welcome story (open)
}
function imgFromUrl(url,cors){return new Promise((res,rej)=>{const im=new Image();if(cors)im.crossOrigin="anonymous";im.onload=()=>res(im);im.onerror=rej;im.src=url})}
async function ensureImg(key){
  if(IMG.has(key))return IMG.get(key);
  let im;
  if(key.startsWith("b:/drops/")||key.startsWith("b:http"))im=await imgFromUrl(typeof dropAbs==="function"?dropAbs(key.slice(2)):key.slice(2),true);
  else if(key.startsWith("b:"))im=await imgFromUrl(`/img/bg-${key.slice(2)}.jpg?v=3`);
  else{const blob=await DB.get("img:"+key);if(!blob)throw new Error("missing");const u=URL.createObjectURL(blob);im=await imgFromUrl(u)}
  const o={src:im,w:im.naturalWidth,h:im.naturalHeight};IMG.set(key,o);return o;
}
async function importFile(file){
  const u=URL.createObjectURL(file);let im;try{im=await imgFromUrl(u)}finally{setTimeout(()=>URL.revokeObjectURL(u),2000)}
  const M=2160,f=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight));
  const c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.naturalWidth*f));c.height=Math.max(1,Math.round(im.naturalHeight*f));
  const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,c.width,c.height);
  const key="u"+uidS();IMG.set(key,{src:c,w:c.width,h:c.height});
  c.toBlob(b=>{if(b)DB.set("img:"+key,b).catch(()=>{})},"image/jpeg",.9);
  return key;
}
const nativePick=()=>window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.pickPhoto;
function pickFile(){if(nativePick())return new Promise(res=>{const id="p"+Date.now();
    window.__photoPicked=(i,data)=>{if(i!==id)return;window.__photoPicked=null;if(!data)return res(null);fetch(data).then(r=>r.blob()).then(res).catch(()=>res(null))};
    try{nativePick().postMessage({id})}catch(e){res(null)}});
  return new Promise(res=>{const old=$s("stFileIn");if(old)old.remove();const i=document.createElement("input");i.type="file";i.accept="image/*";i.id="stFileIn";
  i.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none";document.body.appendChild(i);
  i.onchange=()=>{const f=i.files&&i.files[0];i.remove();res(f||null)};i.addEventListener("cancel",()=>{i.remove();res(null)});i.click()})}

/* ---------- layers ---------- */
function newTitle(d){return{id:uidS(),t:"title",d:clone(d),x:SW/2,y:SH*.2,s:.82,rot:0,hidden:false}}
function newPhoto(key){const n=S.layers.filter(L=>L.t==="photo").length;return{id:uidS(),t:"photo",key,x:SW/2+(n?((n%2)?80:-80):0),y:SH*.56+(n?50*n:0),w:SW*.52,rot:n?(n%2?5:-5):-4,frame:"rounded",aspect:"orig",shadow:true,cap:"",hidden:false}}
const layerById=id=>S.layers.find(L=>L.id===id);
const selL=()=>ST.sel?layerById(ST.sel):null;
const firstPhoto=()=>S.layers.find(L=>L.t==="photo"&&!L.hidden&&IMG.has(L.key));

/* ---------- history ---------- */
function snapS(){ST.hist.push(JSON.stringify(S));if(ST.hist.length>60)ST.hist.shift();ST.fut=[];updTop()}
function undoS(){if(ST.editing){const h=hist.pop();if(h){cur=JSON.parse(h);const L=layerById(ST.editing);if(L){L.d=cur;ttCache.delete(L.id)}if(!layer())sel=Math.max(0,cur.layers.length-1);renderLayerChips();renderTool();draw();updTop()}return}
  if(!ST.hist.length)return;ST.fut.push(JSON.stringify(S));S=JSON.parse(ST.hist.pop());if(ST.sel&&!layerById(ST.sel))ST.sel=null;invalidate();changed(false);renderPanel();toast("Undone")}
function changed(save=true){if(save)persist();draw();updTop();syncEmpty()}

/* ---------- colour science: CSS-filter matrices, mixed by amount ---------- */
const I3=()=>[1,0,0,0, 0,1,0,0, 0,0,1,0];
function mul(a,b){const r=new Array(12);for(let i=0;i<3;i++){for(let j=0;j<3;j++)r[i*4+j]=a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j];r[i*4+3]=a[i*4]*b[3]+a[i*4+1]*b[7]+a[i*4+2]*b[11]+a[i*4+3]}return r}
const M={
  sepia:a=>{const k=1-a;return[.393+.607*k,.769-.769*k,.189-.189*k,0, .349-.349*k,.686+.314*k,.168-.168*k,0, .272-.272*k,.534-.534*k,.131+.869*k,0]},
  sat:s=>[.213+.787*s,.715-.715*s,.072-.072*s,0, .213-.213*s,.715+.285*s,.072-.072*s,0, .213-.213*s,.715-.715*s,.072+.928*s,0],
  con:c=>[c,0,0,128*(1-c), 0,c,0,128*(1-c), 0,0,c,128*(1-c)],
  bri:b=>[b,0,0,0, 0,b,0,0, 0,0,b,0],
  lift:L=>{const s=(255-L)/255;return[s,0,0,L, 0,s,0,L, 0,0,s,L]},
  tint:(r,g,b)=>[r,0,0,0, 0,g,0,0, 0,0,b,0],
  hue:deg=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928,0, .213-c*.213+s*.143,.715+c*.285+s*.140,.072-c*.072-s*.283,0, .213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072,0]}
};
const PRESET={
  none:[],
  warm:[M.sepia(.32),M.sat(1.22),M.con(.95),M.bri(1.04),M.lift(10),M.tint(1.03,1,.94)],
  faded:[M.con(.8),M.sat(.75),M.bri(1.05),M.lift(26)],
  bw:[M.sat(0),M.con(1.12)],
  golden:[M.sepia(.5),M.sat(1.5),M.hue(-8),M.bri(1.04)],
  cool:[M.sat(.88),M.tint(.93,1,1.09),M.con(1.04),M.lift(6)],
  brownie:[M.sepia(.42),M.sat(.82),M.con(.9),M.lift(20),M.tint(1.05,.98,.88),M.bri(.96)],
  film90:[M.sepia(.22),M.sat(1.12),M.con(.86),M.lift(24),M.tint(1.06,1,.9),M.bri(1.02)],
  alpine:[M.sat(.8),M.hue(-6),M.con(.88),M.lift(26),M.tint(1.06,1.01,.93),M.bri(1.03)],
  postcard:[M.sepia(.28),M.sat(1.18),M.hue(-10),M.con(.9),M.lift(30),M.tint(1.07,1,.88),M.bri(1.02)],
  noir:[M.sat(0),M.con(1.32),M.bri(.94),M.lift(6)]
};
function fxMatrix(name,amt){const ops=PRESET[name]||[];if(!ops.length||amt<=0)return null;let m=I3();for(const o of ops)m=mul(o,m);const id=I3();return m.map((v,i)=>id[i]+(v-id[i])*amt)}
function applyMatrix(c,m){if(!m)return c;const x=c.getContext("2d"),d=x.getImageData(0,0,c.width,c.height),p=d.data;
  for(let i=0;i<p.length;i+=4){const r=p[i],g=p[i+1],b=p[i+2];p[i]=m[0]*r+m[1]*g+m[2]*b+m[3];p[i+1]=m[4]*r+m[5]*g+m[6]*b+m[7];p[i+2]=m[8]*r+m[9]*g+m[10]*b+m[11]}
  x.putImageData(d,0,0);return c}

/* ---------- blur: downscale + 3-pass box blur + smooth upscale (works on every iOS version) ---------- */
function boxBlur(c,r){if(r<1)return;const x=c.getContext("2d"),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data,t=new Uint8ClampedArray(a.length);
  const pass=(src,dst,horiz)=>{const n=horiz?w:h,m=horiz?h:w,div=2*r+1;
    for(let j=0;j<m;j++){let sr=0,sg=0,sb=0;const idx=i=>horiz?(j*w+clamp(i,0,n-1))*4:(clamp(i,0,n-1)*w+j)*4;
      for(let i=-r;i<=r;i++){const q=idx(i);sr+=src[q];sg+=src[q+1];sb+=src[q+2]}
      for(let i=0;i<n;i++){const o=idx(i);dst[o]=sr/div;dst[o+1]=sg/div;dst[o+2]=sb/div;dst[o+3]=255;const qa=idx(i+r+1),qb=idx(i-r);sr+=src[qa]-src[qb];sg+=src[qa+1]-src[qb+1];sb+=src[qa+2]-src[qb+2]}}};
  for(let k=0;k<3;k++){pass(a,t,true);pass(t,a,false)}x.putImageData(d,0,0)}
function cover(src,sw,sh,W,H,over=1,fx=0,fy=0){const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.imageSmoothingQuality="high";
  const f=Math.max(W/sw,H/sh)*over,dw=sw*f,dh=sh*f;x.drawImage(src,(W-dw)/2+fx*(dw-W)/2,(H-dh)/2+fy*(dh-H)/2,dw,dh);return c}
const bgCache={key:"",c:null},baseCache={key:"",c:null};
function bgSource(){const b=S.bg;if(b.type!=="photo")return null;if(b.photo==="copy"){const p=firstPhoto();return p?{key:p.key,o:IMG.get(p.key)}:null}const o=b.photo&&IMG.get(b.photo);return o?{key:b.photo,o}:null}
function bgBase(src){const key=[src.key,S.fx.name,S.fx.amount].join("|");if(baseCache.key===key)return baseCache.c; // the photo with its effect, ≤1800px
  const o=src.o,f=Math.min(1,1800/Math.max(o.w,o.h)),c=document.createElement("canvas");c.width=Math.round(o.w*f);c.height=Math.round(o.h*f);const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(o.src,0,0,c.width,c.height);
  applyMatrix(c,fxMatrix(S.fx.name,S.fx.amount));baseCache.key=key;baseCache.c=c;return c}
function bgGeom(c,W,H){const b=S.bg,k=W/SW,z=Math.max(1,b.z||1),f=Math.max(W/c.width,H/c.height)*z,dw=c.width*f,dh=c.height*f,mx=(dw-W)/2,my=(dh-H)/2;
  const ox=clamp((b.ox||0)*k,-mx,mx),oy=clamp((b.oy||0)*k,-my,my);return{x:(W-dw)/2+ox,y:(H-dh)/2+oy,w:dw,h:dh}}
function clampBg(){const src=bgSource();if(!src)return;const c=bgBase(src),g=bgGeom(c,SW,SH);S.bg.ox=g.x+g.w/2-SW/2;S.bg.oy=g.y+g.h/2-SH/2}
function drawBgPhoto(ctx,W,H){const src=bgSource();if(!src)return false;const c=bgBase(src),g=bgGeom(c,W,H),b=S.bg,r=(b.blur||0)*W/SW;
  if(r<.8){ctx.imageSmoothingQuality="high";ctx.drawImage(c,g.x,g.y,g.w,g.h);return true}
  const key=[baseCache.key,b.blur,W,H,Math.round(g.x),Math.round(g.y),Math.round(g.w)].join("|");
  if(bgCache.key!==key){const f=Math.max(1,r/3),w=Math.max(8,Math.round(W/f)),h=Math.max(8,Math.round(H/f)),sm=document.createElement("canvas");sm.width=w;sm.height=h;
    const x=sm.getContext("2d");x.imageSmoothingQuality="high";const m=1.06;x.drawImage(c,(g.x-(g.w*(m-1))/2)/f,(g.y-(g.h*(m-1))/2)/f,g.w*m/f,g.h*m/f);boxBlur(sm,Math.max(1,Math.round(r/f)));bgCache.key=key;bgCache.c=sm}
  ctx.imageSmoothingQuality="high";ctx.drawImage(bgCache.c,0,0,W,H);return true}
/* ---------- person in front: the photo's person, cut out on the device (Apple Vision), drawn above the text; it follows the background ---------- */
const nativeCut=()=>window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.cutout;
const cutCache={key:"",c:null};
function cutLayer(){return S.layers.find(x=>x.t==="cut")}
function drawCut(ctx,L,W,H){const src=bgSource();if(!src||src.key!==L.of)return;const o=IMG.get(L.key);if(!o)return;const g=bgGeom(bgBase(src),W,H);
  const key=[L.key,S.fx.name,S.fx.amount,S.bg.dim].join("|");
  if(cutCache.key!==key){const c=document.createElement("canvas");c.width=o.w;c.height=o.h;const x=c.getContext("2d");x.drawImage(o.src,0,0);applyMatrix(c,fxMatrix(S.fx.name,S.fx.amount));
    if(S.bg.dim>0){x.globalCompositeOperation="source-atop";x.fillStyle=`rgba(0,0,0,${S.bg.dim})`;x.fillRect(0,0,c.width,c.height)}cutCache.key=key;cutCache.c=c}
  ctx.imageSmoothingQuality="high";ctx.drawImage(cutCache.c,g.x,g.y,g.w,g.h)}
async function makeCut(){const src=bgSource();if(!src||!nativeCut())return;const of=src.key,o=src.o,f=Math.min(1,1800/Math.max(o.w,o.h)),c=document.createElement("canvas");
  c.width=Math.round(o.w*f);c.height=Math.round(o.h*f);const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(o.src,0,0,c.width,c.height);
  ST.cutting=true;renderPanel();const id="c"+Date.now();
  const mask=await new Promise(res=>{const t=setTimeout(()=>res(null),30000);window.__cutDone=(i,u)=>{if(i!==id)return;clearTimeout(t);window.__cutDone=null;res(u)};
    try{nativeCut().postMessage({id,data:c.toDataURL("image/jpeg",.92).split(",")[1]})}catch(e){res(null)}});
  ST.cutting=false;const now=bgSource();
  if(!mask||!now||now.key!==of){renderPanel();if(!mask)toast("No person found in this photo");return}
  let m;try{m=await imgFromUrl(mask)}catch(e){renderPanel();return}
  const mc=document.createElement("canvas");mc.width=c.width;mc.height=c.height;const mx=mc.getContext("2d");mx.drawImage(m,0,0,c.width,c.height);
  const md=mx.getImageData(0,0,c.width,c.height).data,im=x.getImageData(0,0,c.width,c.height),p=im.data;for(let i=0;i<p.length;i+=4)p[i+3]=md[i];x.putImageData(im,0,0);
  const key="u"+uidS();IMG.set(key,{src:c,w:c.width,h:c.height});c.toBlob(b=>{if(b)DB.set("img:"+key,b).catch(()=>{})},"image/png");
  snapS();S.layers=S.layers.filter(x=>x.t!=="cut");S.layers.push({id:uidS(),t:"cut",key,of,x:SW/2,y:SH/2,rot:0,hidden:false});cutCache.key="";changed();renderPanel();hapt("MEDIUM");toast("You're in front · move it under Layers")}
/* ---------- cut-out stickers: keep only the person (Apple Vision on the device), trimmed, with a soft shadow ---------- */
async function visionCut(o){if(!nativeCut())return null;const f=Math.min(1,1800/Math.max(o.w,o.h)),c=document.createElement("canvas");c.width=Math.round(o.w*f);c.height=Math.round(o.h*f);
  const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(o.src,0,0,c.width,c.height);const id="c"+Date.now();
  const mask=await new Promise(res=>{const t=setTimeout(()=>res(null),30000);window.__cutDone=(i,u)=>{if(i!==id)return;clearTimeout(t);window.__cutDone=null;res(u)};
    try{nativeCut().postMessage({id,data:c.toDataURL("image/jpeg",.92).split(",")[1]})}catch(e){res(null)}});
  if(!mask)return null;let m;try{m=await imgFromUrl(mask)}catch(e){return null}
  const mc=document.createElement("canvas");mc.width=c.width;mc.height=c.height;const mx=mc.getContext("2d");mx.drawImage(m,0,0,c.width,c.height);
  const md=mx.getImageData(0,0,c.width,c.height).data,im=x.getImageData(0,0,c.width,c.height),p=im.data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let i=0,j=0;i<p.length;i+=4,j++){const a=md[i];p[i+3]=a;if(a>12){const px=j%c.width,py=(j/c.width)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}}
  if(x1<0)return null;x.putImageData(im,0,0);const pad=Math.round(Math.max(c.width,c.height)*.015);x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(c.width-1,x1+pad);y1=Math.min(c.height-1,y1+pad);
  const t=document.createElement("canvas");t.width=x1-x0+1;t.height=y1-y0+1;t.getContext("2d").drawImage(c,-x0,-y0);
  const key="u"+uidS();IMG.set(key,{src:t,w:t.width,h:t.height});t.toBlob(b=>{if(b)DB.set("img:"+key,b).catch(()=>{})},"image/png");return key}
async function addCutout(){if(ST.cutting||photoGate())return;const f=await pickFile();if(!f)return;let k;try{k=await importFile(f)}catch(e){toast("Couldn't open that photo");return}
  ST.cutting=true;renderPanel();const ck=await visionCut(IMG.get(k));ST.cutting=false;
  if(!ck){renderPanel();toast("No person found in this photo");return}
  snapS();const o=IMG.get(ck),L=newPhoto(ck);Object.assign(L,{frame:"none",aspect:"orig",rot:0,shadow:true,cutout:true,x:SW/2,w:Math.min(SW*.8,SH*.55*o.w/o.h)});L.y=SH-L.w*o.h/o.w/2-40;
  S.layers.push(L);ST.sel=L.id;invalidate();changed();setTool("photo");hapt("MEDIUM");toast("Cut-out added · pinch to resize")}
async function cutSelected(L){if(ST.cutting)return;const o=IMG.get(L.key);if(!o)return;ST.cutting=true;renderPanel();const ck=await visionCut(o);ST.cutting=false;
  if(!ck){renderPanel();toast("No person found in this photo");return}
  snapS();Object.assign(L,{key:ck,frame:"none",aspect:"orig",px:0,py:0,pz:1,cutout:true,ph:false});const i=S.layers.indexOf(L);if(i>=0){S.layers.splice(i,1);S.layers.push(L)}
  invalidate();changed();renderPanel();hapt("MEDIUM");toast("Cut out · now in front of the text")}
/* ---------- place: templates that name a place (resort, region, altitude) update everywhere at once; type it or use your location ---------- */
function placeRow(){if(!S.place)return"";return `<div class="sRow sPlace"><span>${svg("pin")}Place</span><input class="sInp" maxlength="28" placeholder="Type a place" value="${String(S.place.name||"").replace(/"/g,"&quot;")}" data-k="place"><div class="sChips">${chip(svg("pin")+(ST.locating?"Finding…":"My location"),false,'data-act="placeLoc"')}</div></div>`}
function swapTxt(s,a,b){if(typeof s!=="string"||!a)return s;const re=new RegExp(a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");return s.replace(re,m=>m===m.toUpperCase()&&m!==m.toLowerCase()?b.toUpperCase():b)}
function swapPlace(p){if(!S.place)return;const old=S.place;["name","region","alt"].forEach(k=>{const b=p[k]==null?null:String(p[k]).trim();if(!b||!old[k]||b===old[k])return;const a=old[k];
    S.layers.forEach(L=>{if(L.t==="stk"&&L.f)for(const f in L.f)L.f[f]=swapTxt(L.f[f],a,b);if(L.t==="title")(L.d.layers||[]).forEach(x=>{if(x.text)x.text=swapTxt(x.text,a,b)})});old[k]=b});
  invalidate();draw()}
async function placeFromLocation(){if(!S.place||ST.locating)return;ST.locating=true;renderPanel();
  try{const c=await getPosition(),la=Math.round(c.latitude*1000)/1000,lo=Math.round(c.longitude*1000)/1000;
    const [g,e]=await Promise.all([fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${la}&longitude=${lo}&localityLanguage=en`).then(r=>r.json()).catch(()=>({})),
      fetch(`https://api.open-meteo.com/v1/elevation?latitude=${la}&longitude=${lo}`).then(r=>r.json()).catch(()=>({}))]);
    const clean=x=>(x||"").replace(/^(Arrondissement|District|Province of|Provincie|Municipality of|Gemeente|City of|Ville de|Kreis|Landkreis|Canton of|Département de|Department of)\s+/i,"").replace(/\s*\(.*?\)\s*$/,"").trim();
    const adm=((g.localityInfo||{}).administrative||[]).find(a=>a.adminLevel===6),name=clean(g.city)||clean(g.locality),region=clean(adm&&adm.name)||clean(g.principalSubdivision),alt=e&&e.elevation&&e.elevation[0]!=null?Math.round(e.elevation[0])+" m":null;
    if(!name)throw new Error("noplace");snapS();swapPlace({name,region,alt});changed();toast("📍 "+name)}
  catch(err){toast(String(err&&err.message)==="denied"?"Location is off · type the place instead":"Couldn't find your place · type it instead")}
  ST.locating=false;renderPanel()}
const phCache=new Map(); // photo key|fx|size -> filtered canvas
/* reposition mode: while on, dragging the selected photo sticker moves the photo inside its frame instead of moving the sticker */
/* template photos (slot) and fixed cells: drag/pinch work on the photo INSIDE its frame; "Move frame" switches to moving the frame itself.
   your own photo stickers: drag/pinch move and size the sticker; "Move" switches to working inside the frame. */
function inFrame(L){return L.t==="photo"&&!L.cutout&&(L.lock||(L.slot?ST.reframe!==L.id:ST.reframe===L.id))}
function setReframe(id){ST.reframe=id;const L=id&&layerById(id);if(id){ST.sel=id;toast(L&&L.slot?"Drag to move the whole frame":"Drag to move the photo inside its frame");hapt()}renderPanel();draw()}
function photoCanvas(L,iw,ih){const o=IMG.get(L.key);if(!o)return null;const m=fxMatrix(S.fx.name,S.fx.amount);
  const W=Math.max(8,Math.round(iw)),H=Math.max(8,Math.round(ih)),bw=Math.ceil(W/64)*64;const key=[L.key,L.aspect,S.fx.name,S.fx.amount,bw,(L.px||0).toFixed(3),(L.py||0).toFixed(3),(L.pz||1).toFixed(3)].join("|");
  let c=phCache.get(key);if(c)return c;const Hb=Math.round(bw*H/W);c=cover(o.src,o.w,o.h,bw,Hb,L.pz||1,L.px||0,L.py||0);applyMatrix(c,m);if(phCache.size>24)phCache.clear();phCache.set(key,c);return c}
function invalidate(){bgCache.key="";baseCache.key="";phCache.clear();ttCache.clear();if(typeof stCache!=="undefined")stCache.clear()}

/* ---------- title bitmaps (drawLayers draws with destination-out for cut-outs/texture, so each title gets its own canvas) ---------- */
const ttCache=new Map();
function titleBitmap(L,px){ // px = canvas px per design unit
  const key=JSON.stringify(L.d)+"|"+px.toFixed(3)+"|"+(typeof liveVals==="function"?JSON.stringify(liveVals()):"");
  let t=ttCache.get(L.id);if(t&&t.key===key)return t;
  if(ST.gesture&&t)return t; // keep the old bitmap while pinching; re-render when the gesture ends
  const S0=Math.min(4096,Math.ceil(2000*px)),c=document.createElement("canvas");c.width=c.height=S0;
  let boxes=[];try{boxes=drawLayers(c.getContext("2d"),L.d,px,S0/2,S0/2)||[]}catch(e){}
  const tr=trimO(c);t={key,c:tr.c,ox:tr.x0-S0/2,oy:tr.y0-S0/2,px,boxes};ttCache.set(L.id,t);return t}
function trimO(c){const w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y+=1){const row=y*w*4;for(let x=0;x<w;x+=2){if(d[row+x*4+3]>6){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}}
  if(x1<0){const e=document.createElement("canvas");e.width=e.height=2;return{c:e,x0:w/2,y0:h/2}}
  x0=Math.max(0,x0-4);y0=Math.max(0,y0-4);x1=Math.min(w-1,x1+5);y1=Math.min(h-1,y1+4);
  const o=document.createElement("canvas");o.width=x1-x0+1;o.height=y1-y0+1;o.getContext("2d").drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return{c:o,x0,y0}}

/* ---------- geometry of a layer (in story units) ---------- */
function aspectOf(L){const o=IMG.get(L.key);if(L.aspect==="orig"||!L.aspect)return o?o.w/o.h:1;const [a,b]=L.aspect.split(":").map(Number);return a/b}
function photoBox(L){const w=L.w,h=w/aspectOf(L);let l=0,r=0,t=0,b=0;
  if(L.frame==="polaroid"){l=r=t=w*.045;b=w*.2}else if(L.frame==="border"){l=r=t=b=w*.035}else if(L.frame==="film"){l=r=w*.075;t=b=w*.04}else if(L.frame==="stamp"){l=r=t=b=w*.07}else if(L.frame==="oval"){l=r=t=b=w*.035}else if(L.frame==="heart"){l=r=t=b=w*.09}else if(L.frame==="torn"){l=r=t=b=w*.05}else if(L.frame==="color"){l=r=t=b=w*.035}
  return{w,h,l,r,t,b,W:w+l+r,H:h+t+b}}
function bounds(L,k){ // half sizes + centre offset in story units
  if(L.t==="cut")return{hw:SW/2,hh:SH/2,dx:0,dy:0};
  if(L.t==="photo"){const B=photoBox(L);return{hw:B.W/2,hh:B.H/2,dx:0,dy:0}}
  if(L.t==="stk"){const d=STK[L.kind]||{r:1};return{hw:L.w/2,hh:L.w*d.r/2,dx:0,dy:0}}
  const px=L.s*SW*k/FRAME,t=titleBitmap(L,px),sc=1/k;return{hw:t.c.width*sc/2*(px/t.px),hh:t.c.height*sc/2*(px/t.px),dx:(t.ox+t.c.width/2)*sc*(px/t.px),dy:(t.oy+t.c.height/2)*sc*(px/t.px)}}

/* ---------- paper stickers (stamp, note, sticky note, ticket, postcard, frame, postmark, tape) ---------- */
const PAPERS=["#F4E9D2","#FFFFFF","#F2DD6E","#C9A57A","#F2C4B8","#CFE2EE","#CBD5B5","#1F1A17","#E0412F","#23704A","#1F3E8C","#C9C5F0","#E8642C","#F3A6C8"];
const INKS=["#23336B","#2A1D14","#C4452F","#111111","#FFFFFF","#8A5A2B","#23704A","#E8642C","#F2DD6E"];
const STK_FONTS={layers:[["DM Serif Display",400],["DM Sans",700],["Caveat",700],["Homemade Apple",400],["Great Vibes",400],["Playfair Display",700],["Bebas Neue",400]].concat(window.STK_PACK_FONTS||[]).map(([font,weight])=>({font,weight,text:"Aa",italic:false}))};
let stkFontsOk=false;
function stkFonts(){if(stkFontsOk)return;stkFontsOk=true;ensureFonts(STK_FONTS).then(()=>{stCache.clear();draw()}).catch(()=>{})}
const F=(w,px,f)=>`${w} ${px}px "${f}", serif`;
function lines(x,txt,maxW){const out=[];String(txt||"").split("\n").forEach(par=>{const ws=par.split(/\s+/).filter(Boolean);if(!ws.length){out.push("");return}let l=ws[0];for(let i=1;i<ws.length;i++){const t=l+" "+ws[i];if(x.measureText(t).width>maxW){out.push(l);l=ws[i]}else l=t}out.push(l)});return out}
function fit(x,txt,font,px,maxW,min=.45){let p=px;x.font=font(p);while(p>px*min&&Math.max(...String(txt).split("\n").map(s=>x.measureText(s).width))>maxW){p*=.94;x.font=font(p)}return p}
function spaced(x,txt,cx,y,sp){const s=String(txt).toUpperCase(),w=[...s].reduce((a,c)=>a+x.measureText(c).width+sp,-sp);let px=cx-w/2;x.textAlign="left";for(const c of s){x.fillText(c,px,y);px+=x.measureText(c).width+sp}x.textAlign="center"}
function scallop(x,X,Y,W,H,r){x.save();x.globalCompositeOperation="destination-out";const n=Math.max(4,Math.round(W/(r*2.7))),m=Math.max(4,Math.round(H/(r*2.7)));
  for(let i=0;i<=n;i++){x.beginPath();x.arc(X+i*W/n,Y,r,0,7);x.arc(X+i*W/n,Y+H,r,0,7);x.fill()}for(let j=0;j<=m;j++){x.beginPath();x.arc(X,Y+j*H/m,r,0,7);x.arc(X+W,Y+j*H/m,r,0,7);x.fill()}x.restore()}
function wave(x,X,Y,W,amp,n){x.beginPath();for(let i=0;i<=40;i++){const t=i/40;x.lineTo(X+t*W,Y+Math.sin(t*Math.PI*2*n)*amp)}x.stroke()}
const STK={
  stamp:{name:"Stamp",r:1.24,w:.5,paper:"#F4E9D2",ink:"#23336B",f:{top:"Current mood",title:"taking\na break",bottom:"September\nout of office"},big:["title","bottom"],
    draw(x,W,H,L){const u=W/100,f=L.f,p=L.paper,ink=L.ink;x.fillStyle=p;x.fillRect(0,0,W,H);scallop(x,0,0,W,H,2.2*u);
      x.strokeStyle=ink;x.lineWidth=.45*u;x.strokeRect(7*u,7*u,W-14*u,H-14*u);x.fillStyle=ink;x.textAlign="center";x.textBaseline="middle";
      x.save();x.translate(W/2,H*.15);x.lineWidth=.9*u;x.lineCap="round";for(let i=-3;i<=3;i++){x.save();x.rotate(i*.33);x.beginPath();x.moveTo(0,1.5*u);x.quadraticCurveTo(1.2*u,-3*u,0,-7.5*u);x.stroke();x.restore()}x.restore();
      x.font=F(700,4*u,"DM Sans");spaced(x,f.top,W/2,H*.27,.55*u);
      const tl=String(f.title).split("\n"),tp=fit(x,tl.join("\n"),q=>F(400,q,"DM Serif Display"),17*u,W*.74);tl.forEach((t,i)=>x.fillText(t,W/2,H*.47+(i-(tl.length-1)/2)*tp*.92));
      x.font=F(700,3.7*u,"DM Sans");String(f.bottom).split("\n").forEach((t,i,a)=>spaced(x,t,W/2,H*.72+(i-(a.length-1)/2)*5*u,.45*u));
      x.lineWidth=.6*u;for(let i=0;i<3;i++)wave(x,W*.62,H*.85+i*2.2*u,W*.26,.8*u,2.5)}},
  ministamp:{name:"Mini stamp",r:.7,w:.48,paper:"#F4E9D2",ink:"#2A1D14",f:{text:"Some places\ndeserve a stamp"},big:["text"],
    draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);scallop(x,0,0,W,H,2.1*u);x.strokeStyle=L.ink;x.globalAlpha=.35;x.lineWidth=.35*u;x.strokeRect(6*u,6*u,W-12*u,H-12*u);x.globalAlpha=1;
      x.fillStyle=L.ink;x.textAlign="center";x.textBaseline="middle";const tl=String(L.f.text).split("\n"),tp=fit(x,tl.join("\n"),q=>F(700,q,"Caveat"),13*u,W*.78);tl.forEach((t,i)=>x.fillText(t,W/2,H*.53+(i-(tl.length-1)/2)*tp*1.02));
      x.save();x.globalAlpha=.55;x.strokeStyle=L.ink;x.lineWidth=.55*u;x.beginPath();x.arc(W*.12,H*.14,9*u,0,7);x.stroke();x.beginPath();x.arc(W*.12,H*.14,6.8*u,0,7);x.stroke();for(let i=0;i<3;i++)wave(x,W*.22,H*.08+i*2.6*u,W*.26,.9*u,2.5);x.restore()}},
  note:{name:"Note",r:1.28,w:.6,paper:"#FBF8F1",ink:"#2A2E45",f:{text:"We write notes that feel lighter. Little words to remember the slow days, the sun and the people who make them good.",sign:"With love, me"},big:["text"],
    draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"rgba(255,255,255,.25)");g.addColorStop(1,"rgba(0,0,0,.05)");x.fillStyle=g;x.fillRect(0,0,W,H);
      x.fillStyle=L.ink;x.textAlign="left";x.textBaseline="alphabetic";x.font=F(400,4.6*u,"Homemade Apple");const ls=lines(x,L.f.text,W*.8);let y=H*.17;const lh=7.4*u;ls.slice(0,Math.floor((H*.66)/lh)).forEach(t=>{x.fillText(t,W*.1,y);y+=lh});
      x.font=F(400,4.4*u,"Homemade Apple");x.textAlign="right";x.fillText(L.f.sign||"",W*.9,H*.9);
      x.save();x.translate(W*.78,-H*.02);x.rotate(.12);x.strokeStyle="#8d9095";x.lineWidth=1.1*u;x.lineCap="round";x.beginPath();x.moveTo(0,11*u);x.lineTo(0,-1*u);x.arc(2.6*u,-1*u,2.6*u,Math.PI,0);x.lineTo(5.2*u,15*u);x.arc(1.4*u,15*u,3.8*u,0,Math.PI);x.lineTo(-2.4*u,3*u);x.stroke();x.restore()}},
  sticky:{name:"Sticky note",r:1,w:.56,paper:"#F2DD6E",ink:"#25306B",f:{top:"Coffee thoughts",text:"Your urgency isn't always their emergency.",bottom:"Monday · 9 am"},big:["text"],
    draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,H*.6,W,H);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.12)");x.fillStyle=g;x.fillRect(0,0,W,H);
      x.fillStyle=L.ink;x.textAlign="center";x.textBaseline="middle";x.font=F(700,3.6*u,"DM Sans");spaced(x,L.f.top,W/2,H*.12,.6*u);spaced(x,L.f.bottom,W/2,H*.9,.6*u);
      let px=12*u;x.font=F(700,px,"Caveat");let ls=lines(x,L.f.text,W*.8);while(ls.length*px*1.05>H*.62&&px>5*u){px*=.92;x.font=F(700,px,"Caveat");ls=lines(x,L.f.text,W*.8)}ls.forEach((t,i)=>x.fillText(t,W/2,H*.51+(i-(ls.length-1)/2)*px*1.02))}},
  ticket:{name:"Ticket",r:.44,w:.68,paper:"#F4E9D2",ink:"#2A1D14",f:{label:"Admit one",title:"Ibiza",date:"19.06.2026",code:"No. 0042"},big:[],
    draw(x,W,H,L){const u=W/100,sx=W*.74;x.fillStyle=L.paper;x.fillRect(0,0,W,H);x.save();x.globalCompositeOperation="destination-out";x.beginPath();x.arc(sx,0,3.2*u,0,7);x.arc(sx,H,3.2*u,0,7);x.fill();x.beginPath();x.arc(0,H/2,2.4*u,0,7);x.arc(W,H/2,2.4*u,0,7);x.fill();x.restore();
      x.strokeStyle=L.ink;x.globalAlpha=.5;x.setLineDash([1.4*u,1.4*u]);x.lineWidth=.45*u;x.beginPath();x.moveTo(sx,5*u);x.lineTo(sx,H-5*u);x.stroke();x.setLineDash([]);x.globalAlpha=1;
      x.fillStyle=L.ink;x.textBaseline="middle";x.textAlign="left";x.font=F(700,2.6*u,"DM Sans");spaced(x,L.f.label,W*.2,H*.18,.5*u);x.textAlign="left";x.font=F(700,2.4*u,"DM Sans");x.globalAlpha=.7;x.fillText("DATE",W*.06,H*.78);x.fillText("FROM",W*.3,H*.78);x.globalAlpha=1;
      x.font=F(700,3*u,"DM Sans");x.fillText(L.f.date,W*.06,H*.88);x.fillText("Gate 7",W*.3,H*.88);
      const tp=fit(x,L.f.title,q=>F(400,q,"Bebas Neue"),19*u,W*.62);x.font=F(400,tp,"Bebas Neue");x.fillText(L.f.title,W*.06,H*.5);
      x.lineWidth=.35*u;x.beginPath();x.moveTo(W*.06,H*.68);x.lineTo(W*.68,H*.68);x.stroke();
      x.save();x.translate(W*.87,H/2);x.rotate(-Math.PI/2);x.textAlign="center";x.font=F(400,7*u,"Bebas Neue");x.fillText(L.f.code,0,0);x.restore();
      x.save();x.translate(W*.87,H*.16);x.lineWidth=.5*u;x.beginPath();x.arc(0,0,2.3*u,0,7);x.stroke();for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.beginPath();x.moveTo(3.2*u,0);x.lineTo(4.4*u,0);x.stroke()}x.restore()}},
  postcard:{name:"Postcard",r:.66,w:.82,paper:"#F4E9D2",ink:"#2A1D14",f:{hello:"Welcome to",place:"Last Minute",msg:"Sun, salt and slow mornings. Wish you were here!"},big:["msg"],
    draw(x,W,H,L){const u=W/100,dv=W*.56;x.fillStyle=L.paper;x.fillRect(0,0,W,H);
      const sw=2.2*u;x.save();x.beginPath();x.rect(0,H-sw*1.6,W,sw*1.6);x.clip();for(let i=-2;i<W/sw+2;i++){x.fillStyle=i%2?"#2B4C8C":"#C4452F";x.beginPath();x.moveTo(i*sw*2,H);x.lineTo(i*sw*2+sw,H);x.lineTo(i*sw*2+sw*2.6,H-sw*1.6);x.lineTo(i*sw*2+sw*1.6,H-sw*1.6);x.fill()}x.restore();
      x.strokeStyle=L.ink;x.globalAlpha=.35;x.lineWidth=.35*u;x.beginPath();x.moveTo(dv,8*u);x.lineTo(dv,H-10*u);x.stroke();for(let i=0;i<4;i++){x.beginPath();x.moveTo(dv+5*u,H*.5+i*6.5*u);x.lineTo(W-6*u,H*.5+i*6.5*u);x.stroke()}x.globalAlpha=1;
      x.setLineDash([1*u,1*u]);x.strokeRect(W-21*u,7*u,14*u,17*u);x.setLineDash([]);x.save();x.translate(W-14*u,15.5*u);x.lineWidth=.5*u;x.beginPath();x.arc(0,0,2.6*u,0,7);x.stroke();x.restore();
      x.fillStyle="#C4452F";x.textAlign="left";x.textBaseline="alphabetic";x.font=F(400,6.4*u,"Great Vibes");x.fillText(L.f.hello,6*u,22*u);
      x.fillStyle=L.ink;const pp=fit(x,L.f.place,q=>F(700,q,"Playfair Display"),8.5*u,dv-12*u);x.font=F(700,pp,"Playfair Display");x.fillText(L.f.place,6*u,22*u+pp*1.05);
      x.font=F(700,2.5*u,"DM Sans");x.globalAlpha=.75;const ls=lines(x,L.f.msg,dv-13*u);ls.slice(0,7).forEach((t,i)=>x.fillText(t,6*u,22*u+pp*1.05+7*u+i*3.6*u));x.globalAlpha=1}},
  frame:{name:"Stamp frame",r:1.25,w:.74,paper:"#FFFFFF",ink:"#2A1D14",f:{},big:[],
    draw(x,W,H,L){const u=W/100;x.fillStyle=L.paper;x.fillRect(0,0,W,H);scallop(x,0,0,W,H,2.4*u);x.save();x.globalCompositeOperation="destination-out";x.fillRect(9*u,9*u,W-18*u,H-18*u);x.restore()}},
  postmark:{name:"Postmark",r:.48,w:.5,paper:null,ink:"#2A1D14",f:{place:"Welcome to Paris",date:"24 NOV 2026"},big:[],
    draw(x,W,H,L){const u=W/100,R=H*.44,cx=R+1*u,cy=H/2;x.strokeStyle=L.ink;x.fillStyle=L.ink;x.globalAlpha=.85;x.lineWidth=.7*u;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.beginPath();x.arc(cx,cy,R*.66,0,7);x.stroke();
      x.font=F(700,3.2*u,"DM Sans");x.textAlign="center";x.textBaseline="middle";const t=String(L.f.place).toUpperCase()+" · ",n=t.length;for(let i=0;i<n;i++){const a=-Math.PI/2+(i/n)*Math.PI*2;x.save();x.translate(cx+Math.cos(a)*R*.83,cy+Math.sin(a)*R*.83);x.rotate(a+Math.PI/2);x.fillText(t[i],0,0);x.restore()}
      x.font=F(700,3.4*u,"DM Sans");x.fillText(L.f.date,cx,cy);x.lineWidth=.7*u;for(let i=0;i<4;i++)wave(x,cx+R*1.1,cy-6*u+i*4*u,W-cx-R*1.1-2*u,1.2*u,3);x.globalAlpha=1}},
  tape:{name:"Tape",r:.26,w:.34,paper:"#E8C46A",ink:"#2A1D14",f:{},big:[],
    draw(x,W,H,L){const u=W/100;x.globalAlpha=.78;x.fillStyle=L.paper;x.beginPath();x.moveTo(0,0);for(let i=0;i<=8;i++)x.lineTo((i%2?2.5:0)*u,i*H/8);x.lineTo(W,H);for(let i=8;i>=0;i--)x.lineTo(W-(i%2?2.5:0)*u,i*H/8);x.closePath();x.fill();
      x.globalAlpha=.12;x.strokeStyle="#fff";x.lineWidth=.6*u;for(let i=0;i<4;i++){x.beginPath();x.moveTo(5*u,H*(.2+i*.2));x.lineTo(W-5*u,H*(.2+i*.2));x.stroke()}x.globalAlpha=1}}
};
const STK_TRAVEL=["stamp","ministamp","sticky","note","ticket","postcard","frame","postmark","tape"];STK_TRAVEL.forEach(k=>STK[k].cat="travel");
if(window.STK_PACK)Object.assign(STK,window.STK_PACK({F,fit,lines,spaced,scallop,wave}));
const SHOW_STK_CATALOG=true;
const STK_CATS=(window.STK_CATS||[["travel","Travel & paper"]]).filter(([c])=>Object.values(STK).some(d=>d.cat===c));
const STK_ORDER=Object.keys(STK);const stkOf=c=>STK_ORDER.filter(k=>STK[k].cat===c&&!STK[k].hidden);
const STK_FIELDS={left:"Top left",right:"Top right",side:"Side",side2:"Side 2",sub:"Small line",l:"Left letter",r:"Right letter",t1:"Line 1",t2:"Line 2",to:"Address",from:"From",ring:"Ring text",mono:"Monogram",val:"Value",top:"Top line",title:"Title",bottom:"Bottom lines",text:"Text",sign:"Signature",label:"Label",date:"Date",code:"Number",hello:"Greeting",place:"Place",msg:"Message",t1:"Time 1",t2:"Time 2",t3:"Time 3",d1:"Day 1",d2:"Day 2",d3:"Day 3"};
function newStk(kind){const k=STK[kind];return{id:uidS(),t:"stk",kind,x:SW/2,y:SH*.5,w:SW*k.w,rot:k.rot!=null?k.rot:kind==="tape"?-8:kind==="frame"?0:-3,paper:k.paper,ink:k.ink,f:clone(k.f),shadow:!k.noShadow&&kind!=="postmark"&&kind!=="tape",hidden:false}}
const stCache=new Map();const STM=.1; // margin around a sticker canvas (room for shadows & postmarks)
function stkBitmap(L,pxW){stkFonts();const def=STK[L.kind];if(!def)return null;if(def.img&&!(def.img.complete&&def.img.naturalWidth)){if(!def.img._w){def.img._w=1;def.img.addEventListener("load",()=>{stCache.clear();draw()})}return null}const key=JSON.stringify([L.kind,L.paper,L.ink,L.f])+"|"+Math.round(pxW);let t=stCache.get(L.id);if(t&&t.key===key)return t;if(ST.gesture&&t)return t;
  const W=Math.max(8,Math.round(pxW)),H=Math.round(W*def.r),m=Math.round(W*STM),c=document.createElement("canvas");c.width=W+2*m;c.height=H+2*m;const x=c.getContext("2d");x.translate(m,m);try{def.draw(x,W,H,L)}catch(e){}
  t={key,c,W,H,m};stCache.set(L.id,t);return t}
/* frosted glass (Travel tips bubbles): blur what is already drawn under the sticker, clipped to its shape, tinted with its paper colour */
const CAN_FILTER=(()=>{try{const c=document.createElement("canvas").getContext("2d");return c&&"filter" in c}catch(e){return false}})();
function glassBlur(cv,k){const sc=.25,w=Math.max(2,Math.ceil(cv.width*sc)),h=Math.max(2,Math.ceil(cv.height*sc)),c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");
  if(CAN_FILTER){const r=Math.max(1,(cv.width/SW)*26*sc);g.filter=`blur(${r}px) saturate(1.5)`;g.drawImage(cv,0,0,w,h);return c}
  const t=document.createElement("canvas");t.width=Math.max(2,Math.ceil(w/6));t.height=Math.max(2,Math.ceil(h/6));t.getContext("2d").drawImage(cv,0,0,t.width,t.height);g.imageSmoothingQuality="high";g.drawImage(t,0,0,w,h);return c}
function glassUnder(x,L,k,def){const W=L.w*k,H=W*def.r,cv=x.canvas;if(!cv||!cv.width)return;let b;try{b=glassBlur(cv,k)}catch(e){return}
  x.save();x.translate(-W/2,-H/2);x.beginPath();try{def.glass(x,W,H,L)}catch(e){}x.restore();
  x.save();x.clip();x.setTransform(1,0,0,1,0,0);x.drawImage(b,0,0,cv.width,cv.height);x.globalAlpha=.68;x.fillStyle=L.paper||"#FFFFFF";x.fillRect(0,0,cv.width,cv.height);x.restore()}
function drawStk(x,L,k){const t=stkBitmap(L,L.w*k);if(!t)return;const f=L.w*k/t.W;const gd=STK[L.kind];if(gd&&gd.glass)glassUnder(x,L,k,gd);if(L.shadow){x.shadowColor="rgba(0,0,0,.14)";x.shadowBlur=14*k;x.shadowOffsetY=3*k}
  x.drawImage(t.c,(-t.W/2-t.m)*f,(-t.H/2-t.m)*f,t.c.width*f,t.c.height*f);x.shadowColor="transparent"}
function stkThumb(kind){const L=newStk(kind),def=STK[kind];if(kind==="postmark")L.ink="#F6E9D7";const W=120,H=Math.round(W*def.r),m=Math.round(W*STM),c=document.createElement("canvas");c.width=W+2*m;c.height=H+2*m;const x=c.getContext("2d");x.translate(m,m);if(def.glass){x.save();x.beginPath();try{def.glass(x,W,H,L)}catch(e){}x.fillStyle="rgba(120,120,128,.55)";x.fill();x.restore()}try{def.draw(x,W,H,L)}catch(e){}return c}

/* ---------- story titles: typography only, edited like any other title ---------- */
function storyTitles(){if(typeof L!=="function"||typeof D!=="function")return[];return[
  D("sx1","Story","Film title",[L("aftersun","Montserrat",320,0,-30,{weight:800,spacing:-10}),L("Directed by you   |   Starring the weekend   |   2026","DM Sans",30,0,135,{weight:700,spacing:5,upper:true})],{colors:{main:"#FFFFFF",accent:"#F26B50"}}),
  D("sx2","Story","Current mood",[L("Current mood","DM Sans",42,0,-230,{weight:700,spacing:16,upper:true,color:"accent"}),L("taking","DM Serif Display",230,0,-75),L("a break","DM Serif Display",230,0,120),L("September · out of office","DM Sans",38,0,275,{weight:700,spacing:10,upper:true,color:"accent"})],{colors:{main:"#F6E9D7",accent:"#E9B77C"}}),
  D("sx3","Story","Postcard title",[L("Welcome to","Great Vibes",150,-90,-85,{rotate:-4,color:"accent"}),L("Last Minute","Playfair Display",200,0,70,{weight:400})],{colors:{main:"#FFFFFF",accent:"#F26B50"}}),
  D("sx4","Story","Handwritten caption",[L("One of Mallorca's most","Caveat",118,0,-62,{weight:400}),L("beautiful walks","Caveat",118,0,62,{weight:400})],{colors:{main:"#FFFFFF",accent:"#F26B50"}}),
  D("sx5","Story","Coffee thoughts",[L("Coffee thoughts","DM Sans",40,0,-230,{weight:700,spacing:16,upper:true,color:"accent"}),L("Your urgency","Homemade Apple",105,0,-85),L("isn't always","Homemade Apple",105,0,45),L("their emergency.","Homemade Apple",105,0,175)],{colors:{main:"#FFFFFF",accent:"#E9B77C"}})
]}
let STT=null;const sTitles=()=>STT||(STT=storyTitles());
/* Text tab: titles that fit the story you're making. The headline titles of the other templates in the same group
   (travel, ski, …) plus the matching Library category. A title from a Pro template counts as a Pro design. */
const CTX_CAT={trip:"Travel",ski:"Wintersport",fit:"Workout",xmas:"Holidays",ny:"New Year"},CTX_LBL={trip:"Travel titles",ski:"Wintersport titles",fit:"Workout titles",xmas:"Christmas titles",ny:"New Year titles",val:"Valentine's titles"};
let CTXT={g:null,l:[]};
function ctxGroup(){const t=S.tpl&&sTpls().find(x=>x.id===S.tpl);const g=t&&t.grp||"";return CTX_LBL[g]?g:""}
function ctxTitles(){const g=ctxGroup();if(CTXT.g===g)return CTXT.l;const out=[],seen=new Set(),big=d=>Math.max(0,...(d.layers||[]).map(x=>+x.size||0))>=110;
  const push=(d,pro)=>{if(!d||!d.layers)return;const k=(d.layers||[]).map(x=>x.text).join("|");if(seen.has(k))return;seen.add(k);const c=clone(d);if(pro)c.pro=true;out.push(c)};
  if(g){sTpls().filter(x=>x.grp===g).forEach(x=>(x.layers||[]).forEach(L=>{if(L&&L.t==="title"&&L.d&&big(L.d))push(L.d,tplPro(x.id))}));
    const cat=CTX_CAT[g];if(cat&&typeof allDesigns==="function"){const lib=allDesigns().filter(d=>d.cat===cat&&d.seed);[...lib.filter(d=>!d.pro),...lib.filter(d=>d.pro)].slice(0,12).forEach(d=>push(d,!!d.pro))}}
  CTXT={g,l:out.slice(0,24)};return CTXT.l}
/* ---------- story templates: a full layout, you only add your photo(s) ----------
   photo slots are marked ph:true and start with one of our sample photos; lock:true = a fixed cell, drag pans the photo inside it */
function storyTemplates(){if(typeof L!=="function"||typeof D!=="function")return[];
  const T=(d,x,y,s)=>({t:"title",d,x,y,s,rot:0}),P=(key,x,y,w,o={})=>Object.assign({t:"photo",key,x,y,w,rot:0,frame:"none",aspect:"orig",shadow:false,cap:"",ph:true},o);
  const O=window.O,K=(kind,x,y,w,o={})=>{if(!STK[kind])return null;const k=newStk(kind);Object.assign(k,{x,y,w:SW*w},o);if(o.f)k.f=Object.assign(clone(STK[kind].f),o.f);return k},PR=window.P;
  const cw=(SW-8)/2,ch=(SH-8)/2,cell=(key,c,r)=>P(key,cw/2+c*(cw+8),ch/2+r*(ch+8),cw,{aspect:`${Math.round(cw)}:${Math.round(ch)}`,lock:true});
  /* today's advent sticker (free for everyone): only while the advent calendar runs and today's design is loaded */
  const advD=(()=>{try{if(typeof ADVENT==="undefined"||typeof adventDay!=="function")return null;const n=(typeof adventLive!=="function"||adventLive())?adventDay():0;return n?ADVENT.find(d=>d.day===n)||null:null}catch(e){return null}})();
  return[
  /* drops from the server (index.html DROPS): layers are written as ["K",kind,x,y,w,opts] / ["P",key,x,y,w,opts] / ["T",design,x,y,s]
     with the same helpers as above, or as finished layer objects. A template with a sticker this version doesn't know is skipped. */
  ...((typeof DROPS!=="undefined"&&DROPS.templates)||[]).map(t0=>{const t=clone(t0),H={K,P,T};let ok=true;
    t.layers=t.layers.map(a=>{if(!Array.isArray(a))return a;if(a[0]==="K"&&!STK[a[1]]){ok=false;return null}const f=H[a[0]];return f?f(...a.slice(1)):null});
    if(!ok)return null;if(t.free)FREE_TPL.add(t.id);if(t.igfit)IGFIT[t.id]=t.igfit;t.grp=t.grp||"";t.drop=true;return t}).filter(Boolean),
  ...(advD?[{id:"xadvent",grp:"xmas",name:"Today's sticker",bg:{type:"photo",photo:"b:xmas",ph:true,dim:.32},fx:{name:"warm",amount:.3,grain:true,vig:true},layers:[
    T(D("xa1","Story","Advent day",[L(`ADVENT CALENDAR · DAY ${advD.day}`,"DM Sans",38,0,0,{weight:700,spacing:12,color:"accent"})],{colors:{main:"#FFFFFF",accent:"#F3D9A4"}}),SW/2,330,1),
    K("glitstar",215,560,.11,{rot:-12}),K("glitstar",880,1180,.08,{rot:14}),K("star5",905,520,1,{w:46,paper:"#F3D9A4",ink:"#F3D9A4"}),
    Object.assign(T(JSON.parse(JSON.stringify(advD)),SW/2,870,.98),{adv:advD.day}),
    T(D("xa2","Story","Advent note",[L("a new sticker every day until Christmas","Caveat",62,0,0,{weight:700})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:8}),SW/2,1440,1)]}]:[]),
  /* ---------- Christmas: nostalgic paper, film & post ---------- */
  {id:"xscrap",grp:"xmas",name:"Scrapbook",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    K("bookpage",230,1095,.5,{rot:-7}),K("bookpage",850,1110,.46,{rot:6}),K("bookpage",470,1700,.72,{rot:-2}),
    K("lightstring",540,120,1.04,{rot:0}),
    P("b:xmas",330,800,420,{frame:"border",aspect:"4:5",rot:-6,shadow:true}),P("b:coffee3",770,830,390,{frame:"border",aspect:"1:1",rot:5,shadow:true}),
    P("b:coffee1",320,1330,400,{frame:"border",aspect:"1:1",rot:4,shadow:true}),P("b:golden",760,1440,420,{frame:"border",aspect:"4:5",rot:-4,shadow:true}),
    K("tape",770,590,.26,{rot:-4,shadow:false}),K("bow",150,560,.2,{rot:-10}),K("bow",930,1210,.18,{rot:12}),K("twinkle",110,1120,.13,{rot:0,shadow:false}),K("gstar",150,1050,.12,{ink:"#C7322C",shadow:false}),
    T(D("tx1","Story","Scrapbook",[L("Merry","Kaushan Script",170,-110,-80,{rotate:-6}),L("Christmas!","Kaushan Script",190,60,90,{rotate:-6})],{colors:{main:"#B3262B",accent:"#B3262B"}}),SW/2,330,1),
    T(D("tx1b","Story","Scrapbook line",[L("home for the holidays","Nothing You Could Do",56,0,0)],{colors:{main:"#4A3A2E",accent:"#B3262B"}}),SW/2,1850,1)]},
  {id:"xoval",grp:"xmas",name:"Oval card",bg:{type:"photo",photo:"b:redpaper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("ringoval",SW/2,1020,.68,{rot:0,shadow:false}),P("b:xmas",SW/2,1020,540,{frame:"oval",aspect:"3:4",rim:"#F3E6CF"}),
    T(D("tx2","Story","Oval card",[L("MERRY CHRISTMAS","Italiana",104,0,-40,{spacing:12}),L("& a happy new year","Instrument Serif",62,0,60,{italic:true})],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),SW/2,270,1),
    T(D("tx2b","Story","Oval corners",[L("joy","Instrument Serif",58,-400,-20,{italic:true}),L("peace","Instrument Serif",58,390,-20,{italic:true})],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),SW/2,560,1),
    T(D("tx2c","Story","Oval corners 2",[L("love","Instrument Serif",58,-400,0,{italic:true}),L("2026","Instrument Serif",58,390,0,{italic:true})],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),SW/2,1500,1),
    T(D("tx2d","Story","Oval line",[L("from our home to yours","Nothing You Could Do",60,0,0)],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),SW/2,1710,1)]},
  {id:"xtree",grp:"xmas",name:"Polaroid tree",bg:{type:"photo",photo:"b:redpaper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:xmas",540,560,230,{frame:"polaroid",aspect:"1:1",rot:-3,shadow:true}),
    P("b:coffee1",395,890,230,{frame:"polaroid",aspect:"1:1",rot:4,shadow:true}),P("b:golden",685,890,230,{frame:"polaroid",aspect:"1:1",rot:-4,shadow:true}),
    P("b:coffee3",255,1220,230,{frame:"polaroid",aspect:"1:1",rot:-5,shadow:true}),P("b:sunset",540,1225,230,{frame:"polaroid",aspect:"1:1",rot:2,shadow:true}),P("b:coffee2",825,1220,230,{frame:"polaroid",aspect:"1:1",rot:5,shadow:true}),
    K("gstar",540,300,.2,{rot:0,shadow:false}),K("gbauble",150,700,.14,{shadow:false}),K("gbow",930,650,.17,{rot:10,shadow:false}),K("gbauble",950,1000,.11,{rot:12,shadow:false}),K("twinkle",140,1000,.13,{ink:"#E2C37A",shadow:false}),
    T(D("tx3","Story","Polaroid tree",[L("Merry Christmas","Great Vibes",165,0,0)],{colors:{main:"#E7C981",accent:"#E7C981"}}),SW/2,1510,1),
    T(D("tx3b","Story","Tree line",[L("LOVE FROM ALL OF US","Italiana",46,0,0,{spacing:22})],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),SW/2,1720,1)]},
  {id:"xbright",grp:"xmas",name:"Merry & bright",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:xmas",560,1200,560,{frame:"polaroid",aspect:"4:5",rot:4,shadow:true}),K("tape",560,790,.3,{rot:-3,paper:"#C7322C",shadow:false}),
    T(D("tx4","Story","Merry & bright",[L("everything","Great Vibes",130,-40,-150,{rotate:-4}),L("merry","Great Vibes",230,20,0,{rotate:-4}),L("& bright","Great Vibes",190,80,150,{rotate:-4})],{colors:{main:"#B3262B",accent:"#B3262B"}}),SW/2,440,1.08),
    K("twinkle",190,260,.15,{shadow:false}),K("twinkle",900,520,.12,{rot:20,shadow:false}),K("twinkle",880,1640,.1,{shadow:false}),
    T(D("tx4b","Story","Bright line",[L("SNOW  ·  COCOA  ·  CANDLELIGHT","DM Sans",30,0,0,{weight:700,spacing:30})],{colors:{main:"#B3262B",accent:"#B3262B"}}),SW/2,1800,1)]},
  {id:"xglow",grp:"xmas",name:"Film glow",bg:{type:"color",color:"#120D0A",dim:0},fx:{name:"warm",amount:.5,grain:true,vig:false},layers:[
    P("b:xmas",SW/2,SH/2,900,{frame:"film",aspect:"900:1540",lock:true}),
    Object.assign(T(D("tx5","Story","Film glow",[L("Merry","Instrument Serif",240,0,-110),L("Christmas","Instrument Serif",240,0,90,{italic:true})],{colors:{main:"#FFF3DC",accent:"#FFF3DC"}}),SW/2,980,1),{glow:"#FFB45A"}),
    T(D("tx5b","Story","Film line",[L("24.12  ·  CHRISTMAS EVE  ·  FILM 400","DM Mono",28,0,0,{spacing:10})],{colors:{main:"#F5D9A6",accent:"#F5D9A6"}}),SW/2,1560,1)]},
  {id:"xsanta",grp:"xmas",name:"Dear Santa",bg:{type:"photo",photo:"b:tartan",dim:.1},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("envelope",620,510,.78,{rot:6}),K("xstamp",880,300,.2,{rot:9}),K("wavemark",640,340,.5,{rot:-8,shadow:false}),
    K("letter",450,1150,.64,{rot:-4}),P("b:coffee3",300,1600,300,{frame:"border",aspect:"1:1",rot:-7,shadow:true}),K("wax",560,1400,.15,{rot:0}),
    P("b:golden",800,1500,300,{frame:"border",aspect:"3:4",rot:8,shadow:true}),K("paperclip",860,1280,.07,{rot:12}),
    T(D("tx6","Story","Dear Santa",[L("Dear Santa,","Great Vibes",200,0,0,{rotate:-5})],{colors:{main:"#F6EBD3",accent:"#F6EBD3"},shadow:22}),SW/2,160,1)]},
  {id:"xspark",grp:"xmas",name:"Sparkle",bg:{type:"photo",photo:"b:xmas",ph:true,dim:.23},fx:{name:"warm",amount:.45,grain:true,vig:false},layers:[
    K("ovalline",SW/2,880,.84,{rot:-5}),
    T(D("tx7","Story","Sparkle",[L("MERRY","Italiana",58,0,-150,{spacing:40}),L("Christmas","Great Vibes",215,0,10)],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),SW/2,900,1),
    T(D("tx7b","Story","Sparkle line",[L("a time for joy, love & cocoa","Instrument Serif",64,0,0,{italic:true})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:15}),SW/2,1235,1),
    K("twinkle",240,640,.2,{ink:"#FFFFFF",shadow:false}),K("twinkle",860,1180,.14,{ink:"#FFFFFF",rot:15,shadow:false}),K("twinkle",880,560,.08,{ink:"#FFFFFF",shadow:false})]},
  {id:"t90",grp:"xmas",name:"90s movie",bg:{type:"photo",photo:"b:xmas",ph:true,dim:.12,phy:.88},fx:{name:"film90",amount:.85,grain:true,vig:false},layers:[
    T(D("tp1","Story","90s movie",[L("MAKE THIS","Instrument Serif",150,0,-345,{spacing:-2}),L("DECEMBER","Instrument Serif",205,0,-180,{spacing:-3}),L("FEEL LIKE A","Instrument Serif",112,0,-45,{spacing:-1}),L("90's movie","Great Vibes",250,0,120,{color:"accent",rotate:-5})],{colors:{main:"#FFFFFF",accent:"#E5483A"},shadow:28}),SW/2,SH*.6,1.12)]},
  /* ---- Valentine's (grp "val", 10 January – 15 February) ---- */
  {id:"vopen",grp:"val",name:"Open my heart",motion:"heart",bg:{type:"color",color:"#B0182B",dim:0},fx:{name:"none",amount:1,grain:true,vig:true},layers:[
    Object.assign(T(D("vo1","Story","Open my heart",[L("open my heart","Great Vibes",165,0,0,{rotate:-4})],{colors:{main:"#F6F0E6",accent:"#F6F0E6"}}),SW/2,400,1),{vt:1}),
    P("b:love2",SW/2,930,720,{frame:"heart",aspect:"10:9",rim:"#F6F0E6",shadow:true,pz:1.3,px:-.17,py:0,vh:1}),
    Object.assign(T(D("vo2","Story","Valentine's day",[L("HAPPY VALENTINE'S DAY","DM Mono",34,0,0,{spacing:18})],{colors:{main:"#F6F0E6",accent:"#F6F0E6"}}),SW/2,1365,1),{vt:2})]},
  {id:"vbooth",grp:"val",name:"Photo booth",motion:"booth",bg:{type:"color",color:"#B3141E",dim:0},fx:{name:"bw",amount:1,grain:true,vig:true},layers:[
    K("boothsign",SW/2,405,.4),
    T(D("pb1","Story","Booth sign",[L("PHOTOS","DM Sans",92,0,-74,{weight:700,spacing:10}),L("DELIVERED HERE","DM Sans",60,0,14,{weight:700,spacing:5}),L("WITH LOVE","DM Sans",60,0,86,{weight:700,spacing:5})],{colors:{main:"#23201D",accent:"#23201D"}}),SW/2,370,.58),
    K("boothslot",SW/2,1000,.27),
    K("boothstrip",SW/2,977,.1852,{bs:1}),
    P("b:love2",SW/2,696,172,{aspect:"1:1",frame:"none",shadow:false,bs:1,grpKey:"pb1",pz:1.5,px:.05}),P("b:love1",SW/2,878,172,{aspect:"1:1",frame:"none",shadow:false,bs:1,grpKey:"pb2",pz:1.3,py:-.1}),
    P("b:party",SW/2,1060,172,{aspect:"1:1",frame:"none",shadow:false,bs:1,grpKey:"pb3",pz:1.2,py:-.15}),P("b:love1",SW/2,1242,172,{aspect:"1:1",frame:"none",shadow:false,bs:1,grpKey:"pb4",pz:1.9,px:.08,py:-.25})]},
  {id:"vcard",grp:"val",name:"Lucky to have you",bg:{type:"color",color:"#F3ECDF",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("vc1","Story","Card corner",[L("A","Gloock",150,0,0),O("heart",62,0,110)],{colors:{main:"#B3141E",accent:"#B3141E"}}),140,330,1),
    Object.assign(T(D("vc1b","Story","Card corner 2",[L("A","Gloock",150,0,0),O("heart",62,0,110)],{colors:{main:"#B3141E",accent:"#B3141E"}}),940,1590,1),{rot:180}),
    P("b:love1",SW/2,870,660,{frame:"heart",aspect:"10:9",rim:"#B3141E",shadow:true,pz:1.35,px:-.62,py:.42}),
    T(D("vc2","Story","Lucky to have you",[L("Lucky to","Yellowtail",150,-50,-75,{rotate:-6}),L("Have You","Yellowtail",165,40,75,{rotate:-6})],{colors:{main:"#B3141E",accent:"#B3141E"}}),SW/2,1380,1)]},
  {id:"vlace",grp:"val",name:"Lace heart",bg:{type:"color",color:"#A8302D",dim:0},fx:{name:"bw",amount:1,grain:true,vig:true},layers:[
    T(D("vl1","Story","Be mine",[L("BE MINE","DM Mono",34,0,0,{spacing:22})],{colors:{main:"#F6F0E6",accent:"#F6F0E6"}}),SW/2,360,1),
    P("b:love2",SW/2,900,700,{frame:"heart",aspect:"10:9",rim:"#F6F0E6",shadow:true,pz:1.3,px:-.17,py:0}),
    T(D("vl2","Story","Forever yours",[L("forever yours","Great Vibes",130,0,0,{rotate:-4})],{colors:{main:"#F6F0E6",accent:"#F6F0E6"}}),SW/2,1460,1)]},
  {id:"vfall",grp:"val",name:"Falling for you",bg:{type:"color",color:"#A1161F",dim:0},fx:{name:"bw",amount:1,grain:true,vig:false},layers:[
    Object.assign(T(D("vf1","Story","Love script",[L("it's all","Mrs Saint Delafield",170,-300,-740,{rotate:-12}),L("falling","Mrs Saint Delafield",170,-270,-590,{rotate:-12}),L("into place","Mrs Saint Delafield",150,-210,-450,{rotate:-12}),
      L("i think","Mrs Saint Delafield",170,250,450,{rotate:-12}),L("about the","Mrs Saint Delafield",170,230,600,{rotate:-12}),L("love we share","Mrs Saint Delafield",150,170,740,{rotate:-12})],{colors:{main:"#E7A3A3",accent:"#E7A3A3"}}),SW/2,SH/2,1),{igbg:true}),
    P("b:love1",SW/2,620,690,{frame:"polaroid",aspect:"4:3",rot:-1.5,shadow:true}),K("tape",SW/2,290,.26,{rot:-3,shadow:false}),
    P("b:love2",SW/2+10,1310,690,{frame:"polaroid",aspect:"4:3",rot:1,shadow:true})]},
  {id:"vwish",grp:"val",name:"Valentine wishes",bg:{type:"color",color:"#F2EDE4",dim:0},fx:{name:"bw",amount:1,grain:true,vig:false},layers:[
    T(D("vw0","Story","Hearts",[O("heart",95,-390,-40,{rotate:-14}),O("heart",120,370,-60,{rotate:10,style:"outline"})],{colors:{main:"#C21E2B",accent:"#C21E2B"}}),SW/2,330,1),
    T(D("vw1","Story","Wishing you",[L("Wishing you a","Kaushan Script",120,0,-150,{rotate:-4}),L("delightful","Kaushan Script",120,0,-20,{rotate:-4}),L("Valentine's Day!","Kaushan Script",120,0,110,{rotate:-4})],{colors:{main:"#C21E2B",accent:"#C21E2B"}}),SW/2,560,1),
    T(D("vw2","Story","Wish note",[PR("Wishing you a day full of slow mornings, warm hands and the kind of love that makes ordinary days feel golden.","DM Sans",30,0,0,{width:640,lh:1.45}),L("@yourname","DM Mono",24,0,110,{spacing:8})],{colors:{main:"#4A3F3A",accent:"#4A3F3A"}}),SW/2,840,1),
    K("gridnote",SW/2-20,1330,.8,{rot:-3,shadow:true}),P("b:love2",SW/2+10,1345,660,{frame:"border",aspect:"4:3",rot:-1.5,shadow:true}),K("paperclip",250,1095,.07,{rot:-18})]},
  {id:"vromance",grp:"val",name:"Romancing your life",bg:{type:"color",color:"#4A0D16",dim:0},fx:{name:"bw",amount:1,grain:true,vig:true},layers:[
    P("b:love1",300,600,350,{frame:"stamp",aspect:"4:5",rot:-4,shadow:true}),P("b:coffee1",320,1000,350,{frame:"stamp",aspect:"4:5",rot:2,shadow:true}),
    P("b:love2",290,1400,350,{frame:"stamp",aspect:"4:5",rot:-3,shadow:true}),K("paperclip",330,380,.07,{rot:4}),
    T(D("vr1","Story","Romancing",[L("Romancing","Great Vibes",130,0,-60),L("Your Life","Great Vibes",130,70,65)],{colors:{main:"#F3E6DA",accent:"#F3E6DA"}}),760,560,1),
    T(D("vr2","Story","Little things",[L("find magic in the little things","Instrument Serif",40,0,0,{italic:true})],{colors:{main:"#E3C9BE",accent:"#E3C9BE"}}),760,750,1),
    K("loveletter",770,1330,.52,{rot:-9,f:{text:"yours, always"}})]},
  {id:"vwall",grp:"val",name:"I love you",bg:{type:"color",color:"#EFEBE6",dim:0},fx:{name:"bw",amount:1,grain:true,vig:false},layers:[
    Object.assign(T(D("vy1","Story","I love you wall",[L("i love you","Nanum Brush Script",290,-30,-470,{rotate:-8,bolder:.012}),L("i love you","Nanum Brush Script",290,40,-60,{rotate:-8,bolder:.012}),L("i love you","Nanum Brush Script",290,-30,350,{rotate:-8,bolder:.012}),L("i love you","Nanum Brush Script",290,40,760,{rotate:-8,bolder:.012})],{colors:{main:"#D2232A",accent:"#D2232A"},brush:.85,brushAngle:-8}),SW/2,SH/2,1.05),{igbg:true}),
    T(D("vy2","Story","Happy Valentine's",[L("HAPPY VALENTINE'S DAY","DM Mono",30,0,0,{spacing:18})],{colors:{main:"#D2232A",accent:"#D2232A"}}),SW/2,320,1),
    P("b:love1",SW/2,950,720,{frame:"polaroid",aspect:"1:1",rot:-3,shadow:true}),
    T(D("vy3","Story","Date",[L("02.14","DM Mono",70,0,0,{spacing:6})],{colors:{main:"#D2232A",accent:"#D2232A"}}),850,1545,1),
    T(D("vy4","Story","Little heart",[O("heart",80,0,0,{rotate:-12})],{colors:{main:"#D2232A",accent:"#D2232A"}}),200,1520,1)]},
  {id:"t4",name:"Four photos",bg:{type:"color",color:"#17110D",dim:0},fx:{name:"brownie",amount:.9,grain:true,vig:false},layers:[
    cell("b:agave",0,0),cell("b:golden",1,0),cell("b:pier",0,1),cell("b:xmas",1,1),
    T(D("tp2","Story","Four photos",[L("try this","Instrument Serif",120,0,-95),L("Cosy Season","Instrument Serif",235,0,45,{spacing:-4})],{colors:{main:"#EFE1CB",accent:"#FFFFFF"},shadow:30}),SW/2,SH/2,1)]},
  {id:"tbw",grp:"xmas",name:"B&W quote",bg:{type:"photo",photo:"b:pier",ph:true,dim:.13},fx:{name:"noir",amount:1,grain:true,vig:false},layers:[
    T(D("tp3","Story","B&W quote",[L("kinda magic to","Instrument Serif",150,0,-150,{spacing:-3}),L("slow down and","Instrument Serif",150,0,0,{spacing:-3}),L("enjoy december","Instrument Serif",150,0,150,{spacing:-3})],{colors:{main:"#F2C94C",accent:"#FFFFFF"},shadow:12}),SW/2,SH*.47,.95)]},
  {id:"tfilm",name:"Photo dump",bg:{type:"gradient",grad:8,dim:0},fx:{name:"warm",amount:.45,grain:true,vig:false},layers:[
    P("b:coffee1",SW/2,595,755,{frame:"film",aspect:"755:430",lock:true}),P("b:coffee2",SW/2,1085,755,{frame:"film",aspect:"755:430",lock:true}),P("b:coffee3",SW/2,1575,755,{frame:"film",aspect:"755:430",lock:true}),
    T(D("tp4","Story","Photo dump",[L("COFFEE","Archivo Black",170,0,-40,{spacing:8,color:"accent"}),L("PHOTO DUMP","DM Sans",48,0,72,{weight:700,spacing:14})],{colors:{main:"#F6E9D7",accent:"#E9B67F"}}),SW/2,210,.92)]},
  {id:"tpol",name:"Polaroids",bg:{type:"color",color:"#C9A57A",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:agave",SW*.35,SH*.4,SW*.5,{frame:"polaroid",aspect:"1:1",rot:-7,shadow:true,cap:"slow sunday"}),P("b:pool",SW*.65,SH*.73,SW*.5,{frame:"polaroid",aspect:"1:1",rot:6,shadow:true,cap:"best day"}),
    T(D("tp5","Story","Polaroids",[L("weekend notes","Caveat",190,0,0,{weight:700})],{colors:{main:"#2A1D14",accent:"#C4452F"}}),SW/2,SH*.17,.95)]},
  {id:"tmag",name:"Magazine",bg:{type:"photo",photo:"b:golden",ph:true,dim:.1,phy:.7},fx:{name:"warm",amount:.55,grain:false,vig:false},layers:[
    T(D("tp6","Story","Magazine",[L("WEEKEND","Gloock",200,0,0,{spacing:-3})],{colors:{main:"#FFFFFF",accent:"#F26B50"},shadow:12}),SW/2,SH*.12,.92),
    T(D("tp7","Story","Magazine line",[L("ISSUE 12  ·  SLOW MORNINGS & GOLDEN HOURS","DM Sans",38,0,0,{weight:700,spacing:6})],{colors:{main:"#FFFFFF",accent:"#F26B50"},shadow:15}),SW/2,SH*.9,.95)]},
  /* ---------- Everyday: paper notes, post & collage ---------- */
  {id:"gmorning",name:"Good morning",bg:{type:"photo",photo:"b:pier",ph:true,dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("gridnote",540,900,.8,{rot:-2}),K("paperclip",330,560,.075,{rot:-10}),
    T(D("tg1","Story","Good morning",[L("GOOD","DM Serif Display",150,0,-80),L("MORNING","DM Serif Display",150,0,60)],{colors:{main:"#22301F",accent:"#22301F"}}),SW/2,840,1),
    T(D("tg1b","Story","Morning line",[L("start your morning","Nothing You Could Do",54,0,-36),L("with a smile","Nothing You Could Do",54,0,34)],{colors:{main:"#333333",accent:"#333333"}}),SW/2,1080,1)]},
  {id:"gcoffee",name:"Coffee & stories",bg:{type:"color",color:"#1C1A14",dim:0},fx:{name:"warm",amount:.5,grain:true,vig:false},layers:[
    P("b:coffee1",SW/2,320,SW,{aspect:"1080:640",lock:true}),P("b:coffee4",SW/2,960,SW,{aspect:"1080:640",lock:true}),P("b:coffee3",SW/2,1600,SW,{aspect:"1080:640",lock:true}),
    T(D("tg2","Story","Coffee & stories",[L("coffee","Instrument Serif",250,30,-70,{italic:true}),L("&","Great Vibes",130,-275,62,{color:"accent"}),L("STORIES","Archivo Black",110,90,70)],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:20}),SW/2,960,1)]},
  {id:"gstudio",name:"Journal page",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:sunset",SW/2,300,SW,{aspect:"1080:600",lock:true}),K("star8",900,600,.24,{rot:8,shadow:false}),
    T(D("tg3","Story","Journal title",[PR("INSIDE\nTHE\nSTUDIO","Archivo Black",190,0,0,{width:900,lh:.9,align:"left"})],{colors:{main:"#2A1F1A",accent:"#2A1F1A"}}),SW/2,920,1),
    T(D("tg3b","Story","Journal text",[PR("November 28th. This autumn went by so fast. I've had my head down in a few projects I'm really excited about and can't wait to share soon.\n\nLately I've been thinking about how easy it is to follow what everyone else is doing, instead of just making my own thing.","DM Mono",27,-235,0,{width:430,lh:1.3,align:"left"}),PR("On the life front: a slow December at home, long walks and maybe a trip south in spring.\n\nSo that's where I'm at. A lot of work, a lot of curiosity and a full coffee cup on the desk.","DM Mono",27,235,-62,{width:430,lh:1.3,align:"left"})],{colors:{main:"#2A1F1A",accent:"#2A1F1A"}}),SW/2,1460,1),
    T(D("tg3c","Story","Signature",[L("Q.","Nothing You Could Do",60,0,0)],{colors:{main:"#2A1F1A",accent:"#2A1F1A"}}),640,1700,1),
    T(D("tg3d","Story","Footer",[L("STUDIO NOTES","DM Sans",22,0,0,{weight:700,spacing:10})],{colors:{main:"#2A1F1A",accent:"#2A1F1A"}}),170,1860,1)]},
  {id:"gstamp",name:"Stamp note",bg:{type:"photo",photo:"b:golden",ph:true,dim:.05},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    K("postback",770,900,.52,{rot:6}),P("b:coffee3",460,1130,600,{frame:"stamp",aspect:"4:5",rot:-3,shadow:true}),
    K("linednote",500,590,.7,{rot:-7,f:{text:"this could be us right now, tasting street food at the market"}}),K("paperclip",780,470,.075,{rot:10}),K("wavemark",560,1500,.5,{ink:"#FFFFFF",rot:-4,shadow:false}),
    T(D("tg4","Story","Stamp top",[L("TRAVEL NOTES","DM Sans",30,0,0,{weight:700,spacing:24})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:15}),SW/2,170,1)]},
  {id:"gpost",name:"Postcard",bg:{type:"photo",photo:"b:sunset",ph:true,dim:0,phy:.88},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("pcard",540,600,.88,{rot:-3,f:{title:"Postcard",from:"From the coast",msg:"golden hour every night,\nsalt in our hair,\nno plans at all"}}),
    P("b:pier",590,1220,700,{frame:"stamp",aspect:"4:3",rot:2,shadow:true}),K("handarrow",190,1520,.2,{rot:170,shadow:false}),
    T(D("tg5","Story","Postcard note",[L("best","Nothing You Could Do",50,0,-30),L("sunset ever","Nothing You Could Do",50,0,30)],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:15}),330,1720,1),
    T(D("tg5b","Story","Postcard note 2",[L("a must","Nothing You Could Do",46,0,-28),L("visit ♡","Nothing You Could Do",46,0,28)],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:15}),810,1040,1)]},
  {id:"gcollage",name:"Kraft collage",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("boarding",620,330,.8,{rot:-3}),K("kraftfolder",560,980,.84,{rot:-3}),K("mapbit",330,1330,.5,{rot:-6}),K("receipt",280,1560,.34,{rot:3}),
    P("b:sunset",610,920,620,{frame:"polaroid",aspect:"1:1",rot:3,shadow:true}),K("goldseal",250,560,.28),K("tape",930,560,.22,{rot:40,paper:"#E7B9B5",shadow:false}),K("paperclip",320,1760,.07,{rot:-4}),
    T(D("tg6","Story","Collage title",[L("wander","Kaushan Script",200,-20,-90,{rotate:-8}),L("more","Kaushan Script",200,60,80,{rotate:-8})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),610,860,1)]},
  {id:"gmood",name:"Cosy mood",bg:{type:"photo",photo:"b:golden",ph:true,dim:.05,phx:.91,phy:.556},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:coffee1",600,800,580,{frame:"torn",aspect:"4:3",rot:-1,shadow:true}),P("b:coffee4",400,1280,560,{frame:"torn",aspect:"5:4",rot:1,shadow:true}),P("b:coffee3",870,1300,250,{frame:"torn",aspect:"3:4",rot:3,shadow:true}),
    K("cardnote",300,700,.46,{rot:-3}),K("paperclip",470,560,.06,{rot:6}),K("daisy",120,640,.12),
    T(D("tm1","Story","Cosy mood top",[L("C","Great Vibes",330,-280,-10),L("OSY","Montserrat",210,90,0,{weight:800,spacing:-2})],{colors:{main:"#F7D15E",accent:"#F7D15E"},shadow:8}),SW/2,330,1),
    T(D("tm2","Story","Cosy mood bottom",[L("M","Great Vibes",330,-300,-10),L("OOD","Montserrat",210,90,0,{weight:800,spacing:-2})],{colors:{main:"#F7D15E",accent:"#F7D15E"},shadow:8}),SW/2,1640,1)]},
  {id:"gview",name:"Enjoy the view",bg:{type:"photo",photo:"b:canvas",dim:0},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    P("b:pier",SW/2,1000,900,{aspect:"900:740"}),
    T(D("tv1","Story","View title",[L("You will","DM Serif Display",200,-130,-110,{spacing:-6}),L("get there.","DM Serif Display",200,90,60,{spacing:-6}),O("line",560,130,160,{color:"main"})],{colors:{main:"#1C1A17",accent:"#1C1A17"}}),SW/2,560,1),
    T(D("tv2","Story","View line",[L("but right now, you are here.","DM Serif Display",78,0,-40,{spacing:-3}),L("enjoy the view.","DM Serif Display",78,0,40,{spacing:-3})],{colors:{main:"#1C1A17",accent:"#1C1A17"}}),SW/2,1500,1),
    K("pill",SW/2,1660,.26,{rot:0})]},
  {id:"gdare",name:"Dare to dream",bg:{type:"photo",photo:"b:agave",ph:true,dim:.15,phy:.8},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("td1","Story","Dare",[L("DREAMS","Playfair Display",210,0,-80,{weight:400,spacing:2}),L("DON'T","Montserrat",34,-330,50,{weight:400}),L("WORK","Montserrat",34,-330,92,{weight:400}),L("UNLESS","Montserrat",34,-330,134,{weight:400}),L("you dare to","Great Vibes",150,90,100,{rotate:-3})],{colors:{main:"#E6C766",accent:"#E6C766"},shadow:12}),SW/2,880,1),
    T(D("td2","Story","Dare footer",[L("YOUR STORY  ·  2026","Montserrat",30,0,0,{weight:400,spacing:12})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:15}),SW/2,1820,1)]},
  {id:"groad",name:"Road trip",bg:{type:"photo",photo:"b:canvas",dim:0},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    ...[0,1,2,3,4].map(i=>P(["b:pier","b:coffee1","b:agave","b:golden","b:coffee3"][i],215,192+i*384,340,{frame:"film",aspect:"340:357",lock:true})),
    T(D("tr1","Story","Road trip",[L("ROAD TRIP","Anton",150,0,0,{spacing:1})],{colors:{main:"#A8211F",accent:"#A8211F"}}),728,700,1),
    T(D("tr2","Story","Road trip text",[PR("Hit the road and let the journey surprise you. Open roads, wide views and spontaneous stops along the way. Here's to finding something new around every bend.","Montserrat",34,0,0,{width:560,lh:1.25,align:"justify",weight:400})],{colors:{main:"#A8211F",accent:"#A8211F"}}),728,930,1),
    T(D("tr3","Story","Road trip date",[L("Spring 2027","Montserrat",38,0,0,{weight:800})],{colors:{main:"#A8211F",accent:"#A8211F"}}),565,1150,1)]},
  {id:"gpeaks",name:"Mountains",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:golden",SW/2,330,SW,{aspect:"1080:700",lock:true}),P("b:pier",SW/2,1590,SW,{aspect:"1080:700",lock:true}),
    K("ripband",SW/2,560,1.06,{rot:180,paper:"#EFE7D6",ink:"#D8CDB6"}),K("ripband",SW/2,1360,1.06,{rot:0,paper:"#EFE7D6",ink:"#D8CDB6"}),
    T(D("tk1","Story","Mountains",[L("Some","Instrument Serif",64,0,-160),L("Mountains","Instrument Serif",230,0,-20,{spacing:-3}),L("are meant to be climbed slowly.","Instrument Serif",56,0,120,{italic:true})],{colors:{main:"#1C1A17",accent:"#1C1A17"}}),SW/2,960,1)]},
  {id:"gtrust",name:"Trust your vision",bg:{type:"photo",photo:"b:shade",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("tt1","Story","Trust",[L("TRUST","Gochi Hand",190,0,-190,{rotate:-2}),L("YOUR ·","Gochi Hand",190,10,0,{rotate:-2}),L("VISION","Gochi Hand",190,0,190,{rotate:-2})],{colors:{main:"#F4EFDC",accent:"#F4EFDC"},texture:.6}),SW/2,SH/2,1)]},
  {id:"grest",name:"Take a rest",bg:{type:"photo",photo:"b:agave",ph:true,dim:0,phy:.5},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("ripband",SW/2,292,1.3,{rot:0}),K("ripband",SW/2,SH-292,1.3,{rot:180}),
    T(D("tw1","Story","Rest title",[PR("Take a rest\nfor a moment","Montserrat",68,0,0,{width:640,lh:1.05,align:"left",weight:800})],{colors:{main:"#111111",accent:"#111111"}}),400,165,1),
    T(D("tw2","Story","Rest sub",[PR("a little pause from\nthe busy days","Montserrat",30,0,0,{width:640,lh:1.3,align:"left",weight:400})],{colors:{main:"#111111",accent:"#111111"}}),400,272,1),
    T(D("tw3","Story","Rest date",[L("28 11 26","Montserrat",44,0,0,{weight:800})],{colors:{main:"#111111",accent:"#111111"}}),870,1740,1),
    T(D("tw4","Story","Rest mark",[L("Archive","Montserrat",40,0,-20,{weight:700}),L("vintage","Great Vibes",44,0,30)],{colors:{main:"#111111",accent:"#111111"}}),SW/2,1830,1)]},
  {id:"gedit",name:"Editor's notes",bg:{type:"photo",photo:"b:scriptblue",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:coffee1",SW/2,600,560,{frame:"color",aspect:"4:3",rim:"#F2B940",shadow:true}),
    K("gridcard",SW/2,1110,.66,{rot:0}),K("papertag",SW/2,190,.78,{rot:-1}),K("paperclip",680,170,.06,{rot:-4,ink:"#E8B931"}),
    T(D("te1","Story","Editor title",[L("slow days","Playfair Display",86,0,-50,{weight:400}),L("& small things","Playfair Display",86,0,50,{italic:true,weight:400})],{colors:{main:"#1E1E1E",accent:"#1E1E1E"}}),SW/2,1060,1),
    K("infobar",SW/2,1800,.84,{rot:0})]},
  /* ---------- Workout ---------- */
  /* ---------- Christmas, more: polaroid wishes, script wall, film strip ---------- */
  {id:"xwish",grp:"xmas",name:"Three wishes",bg:{type:"color",color:"#561A1F",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:xmas",SW/2-6,390,500,{frame:"polaroid",aspect:"5:4",rot:-2,shadow:true,cap:"more cocoa"}),
    P("b:coffee1",SW/2+8,965,500,{frame:"polaroid",aspect:"5:4",rot:1.5,shadow:true,cap:"more laughter"}),
    P("b:golden",SW/2-4,1540,500,{frame:"polaroid",aspect:"5:4",rot:-1,shadow:true,cap:"more memories"}),
    K("glitstar",800,610,.16,{rot:12,shadow:false}),K("glitstar",270,1190,.17,{rot:-8,shadow:false}),K("glitstar",800,1775,.16,{rot:20,shadow:false}),
    T(D("tw1","Story","Wish date",[L("24","Newsreader",100,0,-80,{italic:true}),L("—","Newsreader",60,0,0),L("12","Newsreader",100,0,80,{italic:true})],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),118,230,1),
    Object.assign(T(D("tw2","Story","Wish side",[L("merry christmas to us","Great Vibes",104,0,0)],{colors:{main:"#F3E6CF",accent:"#F3E6CF"}}),975,1470,1),{rot:-90}),T(D("tw3","Story","Wish year",[L("CHRISTMAS 2026","Inter Tight",26,0,0,{weight:800,spacing:14})],{colors:{main:"#D9A9A2",accent:"#D9A9A2"}}),SW/2,1880,1)]},
  {id:"xwall",grp:"xmas",name:"Script wall",bg:{type:"color",color:"#ECEAE6",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    Object.assign(T(D("tl1","Story","Script wall",[L("Christmas","Nanum Brush Script",380,-40,-860,{rotate:-11,bolder:.012}),L("merry","Nanum Brush Script",380,250,-655,{rotate:-11,bolder:.012}),L("Christmas","Nanum Brush Script",380,-70,-450,{rotate:-11,bolder:.012}),L("merry","Nanum Brush Script",380,240,-245,{rotate:-11,bolder:.012}),L("Christmas","Nanum Brush Script",380,-60,-40,{rotate:-11,bolder:.012}),L("merry","Nanum Brush Script",380,260,165,{rotate:-11,bolder:.012}),L("Christmas","Nanum Brush Script",380,-50,370,{rotate:-11,bolder:.012}),L("merry","Nanum Brush Script",380,250,575,{rotate:-11,bolder:.012}),L("Christmas","Nanum Brush Script",380,-40,780,{rotate:-11,bolder:.012})],{colors:{main:"#8E1A1D",accent:"#8E1A1D"},brush:.85,brushAngle:-11}),SW/2,930,1.08),{igbg:true}),
    P("b:xmas",375,250,560,{frame:"polaroid",aspect:"4:3",rot:-1.5,shadow:true}),K("tape",250,-10,.27,{rot:-2,shadow:false}),
    P("b:coffee3",850,1060,500,{frame:"polaroid",aspect:"1:1",rot:2.5,shadow:true}),K("tape",860,795,.26,{rot:3,shadow:false}),
    P("b:golden",250,1450,500,{frame:"polaroid",aspect:"1:1",rot:-2,shadow:true}),K("tape",250,1185,.26,{rot:-3,shadow:false}),
    K("darknote",745,1760,.56,{rot:1})]},
  {id:"xstrip",grp:"xmas",name:"Our December",bg:{type:"color",color:"#A7432C",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("ts1","Story","Strip label",[L("HOME FOR CHRISTMAS","Inter Tight",30,0,0,{weight:800,spacing:14})],{colors:{main:"#F6E7D8",accent:"#F6E7D8"}}),300,250,1),T(D("ts1b","Story","Strip year",[L("No. 24","Newsreader",46,0,0,{italic:true})],{colors:{main:"#F6E7D8",accent:"#F6E7D8"}}),930,250,1),
    P("b:xmas",190,760,340,{aspect:"340:560",lock:true}),P("b:coffee3",540,760,340,{aspect:"340:560",lock:true}),P("b:golden",890,760,340,{aspect:"340:560",lock:true}),
    T(D("ts2","Story","Our December",[L("Our December","Sacramento",200,0,0)],{colors:{main:"#FBEFE2",accent:"#FBEFE2"}}),520,1130,1),
    T(D("ts3","Story","Strip text",[L("TWENTY-FOUR DAYS OF","Space Grotesk",38,0,-64,{weight:500,spacing:12}),L("COCOA, LIGHTS AND THE","Space Grotesk",38,0,0,{weight:500,spacing:12}),L("PEOPLE WE LOVE","Space Grotesk",38,0,64,{weight:500,spacing:12})],{colors:{main:"#F6E7D8",accent:"#F6E7D8"}}),680,1500,1)]},
  /* ---------- New Year (Pro preview; two go free after Christmas) ---------- */
  {id:"ncheers",grp:"ny",name:"Cheers to "+NY_Y,bg:{type:"color",color:"#2A1F1D",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:party",SW/2,470,SW,{aspect:"1080:940",lock:true}),
    K("partystars",SW/2,SH/2,1,{shadow:false}),
    P("b:party",457,1495,422,{aspect:"422:325",lock:true,cam:true}),K("digicam",545,1490,.66,{rot:0,shadow:true,f:{date:`31 12 ${NY_Y-1}  23:59`}}),
    K("cutword",310,770,.46,{f:{text:"cheers to"},rot:-6,shadow:true}),K("cutword",300,955,.5,{f:{text:String(NY_Y)},rot:-2,shadow:true}),
    K("cutword",735,1030,.56,{f:{text:"new year's eve"},rot:3,shadow:true}),K("cutword",300,1185,.42,{f:{text:"memories"},rot:-5,shadow:true})]},
  {id:"nposter",grp:"ny",name:"NYE poster",bg:{type:"photo",photo:"b:party",ph:true,dim:.32,phy:.8},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("np1","Story","NYE poster",[L("NEW","Archivo Condensed",430,-198,-380,{spacing:-10}),L("YEAR'S","Archivo Condensed",430,0,-10,{spacing:-10}),L("EVE","Archivo Condensed",430,235,360,{spacing:-10})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"}}),SW/2,760,1),
    T(D("np2","Story","NYE date",[L("31.12","Archivo Condensed",132,0,0,{spacing:-4})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"}}),840,470,1),
    T(D("np3","Story","NYE corner",[L("HAPPY","Inter Tight",38,0,-48,{weight:800,spacing:4}),L("NEW YEAR","Inter Tight",38,0,0,{weight:800,spacing:4}),L(String(NY_Y),"Inter Tight",38,0,48,{weight:800,spacing:4})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"}}),860,200,1),
    T(D("np4","Story","NYE footer",[L("OUR PLACE","Inter Tight",28,-330,0,{weight:800,spacing:6}),L("FROM 9 PM","Inter Tight",28,0,0,{weight:800,spacing:6}),L("BRING SPARKLES","Inter Tight",28,310,0,{weight:800,spacing:6})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"}}),SW/2,1840,1)]},
  {id:"nglitter",grp:"ny",name:"Glitter party",bg:{type:"color",color:"#0E0C0D",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("glitterdust",SW/2,SH/2,1,{shadow:false}),
    P("b:party",660,460,500,{frame:"border",aspect:"4:5",rot:0,shadow:true}),
    P("b:party",330,1000,470,{frame:"border",aspect:"4:5",rot:0,shadow:true}),
    K("glittertorn",SW/2,1780,1.04,{rot:0,shadow:false}),
    P("b:party",680,1430,500,{frame:"border",aspect:"4:5",rot:0,shadow:true}),K("pearlpin",680,1120,.09,{shadow:true}),
    T(D("ng1","Story","Glitter party",[L("PARTY AT","Special Elite",64,0,-40),L("OUR PLACE","Special Elite",64,0,40)],{colors:{main:"#F4F1EC",accent:"#F4F1EC"}}),200,420,1),
    T(D("ng2","Story","Glitter date",[L("DECEMBER 31.","Special Elite",54,0,0)],{colors:{main:"#F4F1EC",accent:"#F4F1EC"}}),210,1370,1)]},
  {id:"nhappy",grp:"ny",name:"Happy New Year",bg:{type:"color",color:"#F3EFE7",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("nh1","Story","Happy New Year",[L("HAPPY","Six Caps",720,0,-370,{spacing:6}),L("NEW YEAR","Six Caps",470,0,470,{spacing:5})],{colors:{main:"#C9532E",accent:"#C9532E"}}),SW/2,960,1),
    T(D("nh2","Story","Happy small",[L("HAPPY NEW YEAR","Courier Prime",40,0,0,{weight:700,spacing:4})],{colors:{main:"#C9532E",accent:"#C9532E"}}),380,190,1),
    T(D("nh3","Story","Happy small 2",[L("HAPPY NEW YEAR","Courier Prime",40,0,0,{weight:700,spacing:4})],{colors:{main:"#C9532E",accent:"#C9532E"}}),710,1780,1),
    K("asterisk",110,250,.13,{paper:"#C9532E",rot:8,shadow:false}),K("asterisk",960,1650,.13,{paper:"#C9532E",rot:-6,shadow:false}),
    P("b:party",SW/2,990,470,{frame:"polaroid",aspect:"1:1",rot:-9,shadow:true,rim:"#4A1714"})]},
  {id:"ngreen",grp:"ny",name:"Happy "+NY_Y,bg:{type:"color",color:"#2F4A37",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("ngr1","Story","Happy green",[L("Happy","Newsreader",160,-245,-80,{italic:true}),L(String(NY_Y),"Libre Caslon Display",190,235,-80),L("New Year","Libre Caslon Display",156,0,100)],{colors:{main:"#F4EFE6",accent:"#E2C27A"}}),SW/2,290,1),
    P("b:party",SW/2,880,700,{frame:"polaroid",aspect:"4:3",rot:0,shadow:true}),K("pearlpin",270,555,.07,{paper:"#D8B25A"}),K("pearlpin",810,555,.07,{paper:"#D8B25A"}),
    P("b:party",250,1330,330,{frame:"polaroid",aspect:"1:1",rot:-5,shadow:true}),K("pearlpin",250,1140,.06,{paper:"#D8B25A"}),
    P("b:party",820,1310,330,{frame:"polaroid",aspect:"1:1",rot:5,shadow:true}),K("pearlpin",820,1120,.06,{paper:"#D8B25A"}),
    K("cardnote",SW/2,1270,.3,{f:{text:"cheers, my friend!"},rot:0}),
    T(D("ngr2","Story","Green wish",[L("Wishing you a bright new year","Inter Tight",42,0,-30,{weight:500}),L("full of joy, love and good days","Inter Tight",42,0,30,{weight:500})],{colors:{main:"#F4EFE6",accent:"#F4EFE6"}}),SW/2,1720,1),
    K("star5",120,120,.045,{paper:"#C7322C"}),K("star5",960,180,.04,{paper:"#D8B25A"}),K("star5",980,1850,.05,{paper:"#D8B25A"}),K("star5",90,1600,.035,{paper:"#C7322C"})]},
  /* ---------- Wintersport: film-graded photos, real objects (gondolas, tickets, patches), falling snow ---------- */
  {id:"sdisc",grp:"ski",name:"Off to the mountains",bg:{type:"photo",photo:"b:piste",ph:true,dim:0,phy:.55},fx:{name:"alpine",amount:.9,grain:true,vig:false},layers:[
    K("haze",SW/2,330,1,{paper:"#EEF3F8"}),
    T(D("ws1","Story","Mountains poster",[L("OFF TO THE","Bebas Neue",150,0,-118,{spacing:6}),L("MOUNTAINS","Bebas Neue",260,0,70,{spacing:3})],{colors:{main:"#14243F",accent:"#14243F"}}),SW/2,280,1),
    K("labelbox",SW/2,545,.6,{f:{text:"Wintersport in the Alps"}}),
    K("snowfall",SW/2,SH/2,1),
    K("labelbox",SW/2,1735,.62,{f:{text:"See you on the slopes"}})]},
  {id:"slodge",grp:"ski",name:"Meet us at the lodge",place:{name:"Les Carroz",region:"Haute-Savoie",alt:"1140 m"},bg:{type:"photo",photo:"b:peaks",ph:true,dim:0,phy:.5},fx:{name:"alpine",amount:.85,grain:true,vig:false},layers:[
    K("gondolacab",250,300,.3,{rot:-5}),K("gondolacab",960,230,.22,{rot:4}),
    K("scriptbanner",SW/2,540,.62,{rot:-3,f:{text:"See you up there!"}}),
    T(D("ws2","Story","Lodge title",[PR("MEET US\nAT THE\nLODGE.","Instrument Serif",190,0,0,{width:900,lh:.86})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:11}),SW/2,960,1),
    P("b:skier",820,1450,400,{frame:"torn",aspect:"3:4",rot:5,shadow:true}),
    K("skiticket",240,1430,.21,{rot:-9}),K("keytag",500,1600,.21,{rot:7,f:{text:"Chalet\nkeys"}}),
    K("snowfall",SW/2,SH/2,1)]},
  {id:"scabin",grp:"ski",name:"Meet me at the cabin",bg:{type:"photo",photo:"b:ghost",dim:0},fx:{name:"alpine",amount:.7,grain:true,vig:false},layers:[
    P("b:piste",610,790,600,{aspect:"4:5",shadow:true}),
    K("gondolacab",470,560,.15,{rot:-3}),K("gondolacab",760,500,.12,{rot:-3}),
    K("labeltag",360,420,.4,{rot:-4,f:{text:"Top of the mountain"}}),
    K("kraftfolder",320,1290,.38,{rot:-2}),
    T(D("ws3","Story","Cabin",[PR("MEET\nME\nAT THE\nCABIN","Bebas Neue",128,0,0,{width:330,lh:.9,align:"left",spacing:5})],{colors:{main:"#3E5876",accent:"#3E5876"}}),305,1310,1),
    K("matchbook",790,1300,.32,{rot:-12,f:{text:"Chalet Bar",mono:"LC"}}),
    K("keytag",520,1590,.15,{rot:16,f:{text:"Room\n12"}})]},
  {id:"svint",grp:"ski",name:"Vintage ski postcard",place:{name:"Les Carroz",region:"Haute-Savoie",alt:"1140 m"},bg:{type:"color",color:"#EFE7D6",dim:0},fx:{name:"postcard",amount:.75,grain:true,vig:false},layers:[
    T(D("ws4","Story","Postcard title",[L("SOUVENIRS D'HIVER","DM Sans",34,0,-85,{weight:700,spacing:14,color:"accent"}),L("Les Carroz","Pinyon Script",150,0,30)],{colors:{main:"#23336B",accent:"#B4322B"}}),SW/2,250,1),
    P("b:piste",600,1030,780,{aspect:"3:4",shadow:true}),
    K("brochure",165,1170,.34,{rot:-4}),
    K("skipatch2",880,560,.3,{rot:9}),K("skipatch",1010,800,.22,{rot:-8}),
    T(D("ws5","Story","Postcard foot",[L("— 1140 M · HAUTE-SAVOIE —","DM Sans",28,0,0,{weight:700,spacing:10})],{colors:{main:"#23336B",accent:"#23336B"}}),SW/2,1700,1)]},
  {id:"smag",grp:"ski",name:"Snow journal",bg:{type:"color",color:"#F2EEE4",dim:0},fx:{name:"postcard",amount:.7,grain:true,vig:false},layers:[
    P("b:peaks",300,SH/2,600,{aspect:"600:1920",lock:true}),
    T(D("ws6","Story","Journal title",[PR("Ready for\nfirst tracks?","Instrument Serif",104,0,0,{width:540,lh:.96,align:"left"})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:12}),310,250,1),
    T(D("ws7","Story","Journal head 1",[L("First chair","Instrument Serif",56,0,0)],{colors:{main:"#1C1C1C",accent:"#1C1C1C"}}),840,150,1),
    P("b:skier",840,410,400,{aspect:"1:1"}),
    T(D("ws8","Story","Journal text 1",[PR("Fresh corduroy, cold air and\nnobody else on the piste.","Instrument Serif",30,0,0,{width:400,lh:1.2})],{colors:{main:"#2A2A2A",accent:"#2A2A2A"}}),840,690,1),
    T(D("ws9","Story","Journal head 2",[L("Après-ski","Instrument Serif",56,0,0)],{colors:{main:"#1C1C1C",accent:"#1C1C1C"}}),840,900,1),
    P("b:skisign",840,1110,400,{aspect:"4:3"}),
    T(D("ws10","Story","Journal text 2",[PR("Hot chocolate, tired legs and\nthe best view in town.","Instrument Serif",30,0,0,{width:400,lh:1.2})],{colors:{main:"#2A2A2A",accent:"#2A2A2A"}}),840,1350,1),
    K("redskis",240,1690,1.02,{rot:-34,f:{text:"snowdays."}}),
    T(D("ws11","Story","Journal mark",[L("snowdays.","Playfair Display",72,0,0,{weight:700}),L("a winter journal","Instrument Serif",30,0,55,{italic:true})],{colors:{main:"#1C1C1C",accent:"#1C1C1C"}}),860,1770,1)]},
  {id:"swindow",grp:"ski",name:"Window seat",bg:{type:"color",color:"#ECEAE5",dim:0},fx:{name:"alpine",amount:.6,grain:true,vig:false},layers:[
    K("knitband",SW/2,54,1),K("knitband",SW/2,SH-54,1),
    T(D("ws12","Story","Window title",[L("THE","DM Sans",40,0,-130,{weight:700,spacing:18}),L("Mountains","Pinyon Script",190,0,0,{color:"accent"}),L("ARE CALLING","DM Sans",40,0,130,{weight:700,spacing:18})],{colors:{main:"#1F4A35",accent:"#1F4A35"}}),SW/2,420,1),
    P("b:peaks",-40,1150,372,{aspect:"372:610",lock:true,clip:"pill"}),K("planewin",-40,1150,.5,{paper:"#ECEAE5"}),
    P("b:skisign",SW+40,1150,372,{aspect:"372:610",lock:true,clip:"pill"}),K("planewin",SW+40,1150,.5,{paper:"#ECEAE5"}),
    P("b:piste",SW/2,1150,372,{aspect:"372:610",lock:true,clip:"pill"}),K("planewin",SW/2,1150,.5,{paper:"#ECEAE5"}),
    T(D("ws13","Story","Window footer",[L("NEXT STOP: THE SLOPES","DM Sans",30,0,0,{weight:700,spacing:12})],{colors:{main:"#1F4A35",accent:"#1F4A35"}}),SW/2,1700,1)]},
  {id:"ssip",grp:"ski",name:"Après mood",bg:{type:"photo",photo:"b:peaks",ph:true,dim:0,phy:.5},fx:{name:"alpine",amount:.8,grain:true,vig:false,leak:true},layers:[
    P("b:skier",SW/2,1330,640,{frame:"polaroid",aspect:"1:1",rot:-4,shadow:true,cap:"best day ever"}),
    T(D("ws14","Story","Après title",[L("APRÈS-SKI MOOD","DM Sans",44,0,-250,{weight:700,spacing:12,color:"accent"}),L("SIP THE","Abril Fatface",240,0,-70),L("slopes","Yellowtail",300,60,150,{rotate:-9})],{colors:{main:"#FFFFFF",accent:"#F6B26B"},shadow:12}),SW/2,470,1),
    K("sunface",900,880,.18,{rot:8}),
    K("feltflag",880,1720,.36,{rot:-12,f:{text:"Après ski"}}),
    K("snowfall",SW/2,SH/2,1)]},
  {id:"ssun",grp:"ski",name:"Chase the sun",place:{name:"Les Carroz",region:"Haute-Savoie",alt:"1140 m"},bg:{type:"color",color:"#F3EAD8",dim:0},fx:{name:"postcard",amount:.85,grain:true,vig:false},layers:[
    P("b:piste",290,SH/2,580,{aspect:"580:1920",lock:true}),
    T(D("ws15","Story","Sun info",[PR("First lift at 8:30.\nLast run at sunset.","DM Sans",30,0,0,{width:420,lh:1.25,align:"left",weight:700})],{colors:{main:"#23336B",accent:"#23336B"}}),830,190,1),
    T(D("ws16","Story","Chase the sun",[L("chase","Bagel Fat One",230,0,-240),L("the","Bagel Fat One",230,40,-30),L("sun","Bagel Fat One",300,20,215)],{colors:{main:"#E0492F",accent:"#E0492F"}}),700,820,1),
    K("sunface",880,1300,.26,{rot:-6}),
    T(D("ws17","Story","Sun place",[L("Les Carroz","Rye",92,0,0),L("HAUTE-SAVOIE · 1140 M","DM Sans",26,0,70,{weight:700,spacing:10})],{colors:{main:"#23336B",accent:"#23336B"}}),830,1660,1)]},
  {id:"smast",grp:"ski",name:"Après-ski masthead",bg:{type:"color",color:"#F3EEE3",dim:0},fx:{name:"postcard",amount:.55,grain:true,vig:false},layers:[
    T(D("ws18","Story","Masthead",[L("APRÈS-SKI","Bodoni Moda",178,0,0,{weight:700,spacing:-2})],{colors:{main:"#111111",accent:"#111111"}}),SW/2,150,1),
    P("b:skisign",SW/2,1085,1000,{aspect:"1000:1610",lock:true}),
    K("pill",SW/2,1765,.42,{paper:"#F3EEE3",ink:"#23336B",f:{text:"see you up there"}})]},
  {id:"fwod",grp:"fit",name:"Today's workout",bg:{type:"photo",photo:"b:pool",ph:true,dim:.21,phy:.62},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("ft1","Story","Workout title",[L("TODAY'S","Anton",80,0,-150,{spacing:12,color:"accent"}),L("WORKOUT","Anton",210,0,10,{spacing:3})],{colors:{main:"#FFFFFF",accent:"#D9F24A"},shadow:10}),SW/2,340,1),
    K("receipt",770,1330,.4,{rot:4,f:{top:"Leg day",text:"Squats 4x10\nLunges 3x12\nDeadlift 3x8\nPlank 3x1min",bottom:"No pain, no gain"}}),
    K("flame",230,1560,.15,{rot:-6})]},
  {id:"frun",grp:"fit",name:"Run recap",bg:{type:"photo",photo:"b:pier",ph:true,dim:.18,phy:.5},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    T(D("ft2","Story","Run title",[L("RUN.","Archivo Black",330,0,0,{italic:true,spacing:-10}),L("every. single. day.","Caveat",90,80,150,{rotate:-4,weight:700,color:"accent"})],{colors:{main:"#FFFFFF",accent:"#D9F24A"},shadow:10}),SW/2,380,1),
    T(D("ft3","Story","Run stats",[L("10.2","Archivo Black",88,-340,0),L("KM","DM Sans",30,-340,75,{spacing:14,weight:700,color:"accent"}),L("52:14","Archivo Black",88,0,0),L("TIME","DM Sans",30,0,75,{spacing:14,weight:700,color:"accent"}),L("5'07","Archivo Black",88,340,0),L("PACE / KM","DM Sans",30,340,75,{spacing:14,weight:700,color:"accent"})],{colors:{main:"#FFFFFF",accent:"#D9F24A"},shadow:10}),SW/2,1600,1),
    K("triclub",890,1240,.22,{rot:6,f:{title:"Run club",bottom:"Sunday"}})]},
  {id:"fleg",grp:"fit",name:"Leg day",bg:{type:"color",color:"#D9F24A",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:agave",SW/2,1030,760,{frame:"border",aspect:"4:5",rot:-3,shadow:true}),
    T(D("ft4","Story","Leg day",[L("Leg","Archivo Black",270,-120,-60,{spacing:-6}),L("day","Great Vibes",250,130,70,{rotate:-8,cutout:10})],{colors:{main:"#111111",accent:"#111111"}}),SW/2,300,1),
    K("dymo",SW/2,1610,.5,{rot:-3,f:{text:"no excuses"}}),
    T(D("ft5","Story","Leg day footer",[L("TRAIN  ·  EAT  ·  SLEEP  ·  REPEAT","DM Sans",32,0,0,{spacing:10,weight:700})],{colors:{main:"#111111",accent:"#111111"}}),SW/2,1830,1)]},
  {id:"fprog",grp:"fit",name:"Progress",bg:{type:"color",color:"#141414",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:pier",280,930,500,{aspect:"5:8"}),P("b:agave",800,930,500,{aspect:"5:8"}),
    K("tapestrip",280,520,.32,{rot:-4,f:{text:"Day 1"}}),K("tapestrip",800,520,.32,{rot:3,f:{text:"Day 90"}}),
    T(D("ft6","Story","Progress",[L("PROGRESS","Anton",190,0,-60,{spacing:4}),L("not perfection","Great Vibes",130,60,75,{rotate:-5,color:"accent"})],{colors:{main:"#FFFFFF",accent:"#D9F24A"},shadow:10}),SW/2,1580,1)]},
  {id:"fsweat",grp:"fit",name:"Sweat now",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"warm",amount:.2,grain:true,vig:false},layers:[
    P("b:pool",SW/2,860,720,{frame:"polaroid",aspect:"4:5",rot:-4,shadow:true}),K("tape",SW/2,345,.3,{rot:-3,shadow:false}),
    T(D("ft7","Story","Sweat now",[L("sweat now,","Caveat",150,-70,-70,{rotate:-4,weight:700}),L("shine later","Caveat",150,90,70,{rotate:-4,weight:700,color:"accent"})],{colors:{main:"#1C1A17",accent:"#E2553A"}}),SW/2,1520,1),
    K("masking",760,1790,.5,{rot:-5,f:{text:"post-workout glow"}})]},
  {id:"frest",grp:"fit",name:"Rest day",bg:{type:"photo",photo:"b:golden",ph:true,dim:.12,phy:.5},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    T(D("ft8","Story","Rest day",[L("rest","Yellowtail",320,0,-50,{rotate:-6}),L("DAY","DM Sans",64,0,150,{spacing:70,weight:700})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:12}),SW/2,SH/2,1),
    K("pill",SW/2,1700,.5,{f:{text:"recovery mode"}})]},
  /* ---- Travel tips (grp "trip", 2.1): app-style bubbles to share where you go and what you'd tell a friend ---- */
  {id:"twhere",grp:"trip",name:"Where to?",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:valencia",ph:true,dim:.04,phy:.55},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    K("wherebubble",SW/2,760,.6,{f:{label:"Where to?",text:"Valencia, Spain"}}),
    T(D("tw1","Story","Save this trip",[L("SAVE THIS FOR YOUR NEXT TRIP","DM Sans",30,0,0,{weight:700,spacing:14})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),SW/2,1640,1)]},
  {id:"tstay",grp:"trip",name:"Check-in",place:{name:"Marrakech",region:"Morocco"},bg:{type:"photo",photo:"b:arch",ph:true,dim:.04,phy:.6},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    K("wherebubble",450,1060,.6,{f:{label:"Where to?",text:"Marrakech, Morocco"}}),
    K("datebubble",640,1240,.62,{f:{label:"Check-in → Check-out",text:"July 20 → July 25"}}),
    T(D("ts1","Story","Stay kicker",[L("OUT OF OFFICE","DM Sans",30,0,0,{weight:700,spacing:16})],{colors:{main:"#FBF6EE",accent:"#FBF6EE"},shadow:10}),SW/2,1640,1)]},
  {id:"tgoals",grp:"trip",name:"This week's goals",bg:{type:"photo",photo:"b:peaks",ph:true,dim:0,phy:.6},fx:{name:"alpine",amount:.5,grain:true,vig:false},layers:[
    K("emojibubble",SW/2,560,.86,{f:{label:"this week's goals",text:"⛷️ 🏔️ ☕ 🫕 🧘"}})]},
  {id:"tooo",grp:"trip",name:"Vacation mode",bg:{type:"photo",photo:"b:boat",ph:true,dim:.05,blur:22},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("alertcard",SW/2,960,.72),
    P("b:beach",SW/2,983,684,{aspect:"684:669",frame:"rounded"})]},
  {id:"tsearch",grp:"trip",name:"Hidden gems",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:tower",ph:true,dim:.22,phy:.4},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    K("searchbar",SW/2,520,.86,{f:{text:"hidden gems in Valencia",s1:"quiet streets in the old town",s2:"day trips from Valencia"}}),
    T(D("tq1","Story","Hidden gems",[L("Go where","DM Sans",130,0,-75,{weight:700,spacing:-3}),L("locals go.","DM Sans",130,0,65,{weight:700,spacing:-3})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),SW/2,860,1),
    P("b:alley",300,1340,420,{frame:"rounded",aspect:"4:5",rot:-3,shadow:true}),P("b:street",780,1340,420,{frame:"rounded",aspect:"4:5",rot:3,shadow:true}),
    K("wherebubble",300,1620,.4,{f:{label:"",text:"Old town"}}),K("wherebubble",780,1620,.4,{f:{label:"",text:"Shady streets"}})]},
  {id:"tcard",grp:"trip",name:"Trip card",bg:{type:"photo",photo:"b:street",ph:true,dim:.2,phy:.5},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    K("tripcard",SW/2,970,.68,{rot:0,f:{title:"Island days",text:"Best time: December to April\nPack reef-safe sunscreen\nBook boat trips early",tag:"TIP",num:"01"}}),
    P("b:umbrellas",SW/2,764,661,{aspect:"661:529"})]},
  {id:"tspy",grp:"trip",name:"Next escape",bg:{type:"color",color:"#0C0B0A",dim:0},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    P("b:boat",SW/2,860,1000,{aspect:"1000:600",clip:"bino"}),
    T(D("tb1","Story","Next escape",[L("FOUND YOUR NEXT","Playfair Display",64,0,-40,{weight:400,spacing:4}),L("ESCAPE YET?","Playfair Display",64,0,40,{weight:400,spacing:4})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"}}),SW/2,1300,1),
    T(D("tb2","Story","Escape line",[L("Coming sooner than you think.","Instrument Serif",54,0,0,{italic:true})],{colors:{main:"#E8E1D6",accent:"#E8E1D6"}}),SW/2,1450,1)]},
  {id:"ttips",grp:"trip",name:"Travel tips",bg:{type:"photo",photo:"b:farm",ph:true,dim:.22,phy:.5},fx:{name:"warm",amount:.35,grain:true,vig:false},layers:[
    T(D("tt1","Story","Tips kicker",[L("5 THINGS I WISH I KNEW","DM Sans",34,0,0,{weight:700,spacing:16})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:8}),SW/2,560,1),
    T(D("tt2","Story","Travel tips",[L("TRAVEL","Gloock",250,0,-120),L("TIPS","Gloock",250,0,110)],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),SW/2,860,1),
    K("pill",SW/2,1180,.42,{paper:"#FBF6EE",ink:"#2B2420",f:{text:"swipe for the list"}}),
    K("chatout",640,1560,.66,{f:{text:"Save this for your\nnext trip ✈️"}})]},
  {id:"tchat",grp:"trip",name:"Plan it with me",bg:{type:"photo",photo:"b:beach",ph:true,dim:.06,phy:.5},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("chatin",470,640,.8,{f:{text:"Can you help us plan\na trip to Italy?"}}),
    K("chatout",610,860,.8,{f:{text:"Already on it.\nSaving the best spots ✨"}}),
    P("b:italy",SW/2,1380,560,{frame:"rounded",aspect:"4:5",rot:-2,shadow:true})]},
  {id:"trecap",grp:"trip",name:"Trip recap",motion:"drop",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:kraft",dim:0},fx:{name:"warm",amount:.25,grain:true,vig:true},layers:[
    Object.assign(T(D("tr1","Story","Trip recap",[L("Valencia","Great Vibes",190,0,-30,{rotate:-4}),L("TRIP RECAP  ·  JULY '26","DM Sans",34,0,110,{weight:700,spacing:14})],{colors:{main:"#2B1E14",accent:"#2B1E14"}}),SW/2,350,1),{md:7}),
    ...[["valencia",310,770,-5,"the city"],["beach",770,750,4,"beach days"],["alley",300,1200,3,"old town"],["umbrellas",780,1180,-4,"umbrella rows"],["tower",320,1630,-3,"market square"],["boat",770,1620,5,"boat trip"]].map(([k,x,y,r,c],i)=>P("b:"+k,x,y,370,{frame:"polaroid",aspect:"1:1",rot:r,shadow:true,cap:c,md:i+1})).reverse()]},
  {id:"tenvelope",hidden:!/[?&]envtpl/.test(location.search),grp:"trip",name:"Open me",motion:"envelope",place:{name:"Valencia",region:"Spain"},bg:{type:"color",color:"#E7E1D7",dim:0},fx:{name:"warm",amount:.2,grain:true,vig:false},layers:[
    Object.assign(T(D("te0","Story","Open me",[L("postcards from my summer","Caveat",86,0,0,{weight:700})],{colors:{main:"#4A3626",accent:"#4A3626"}}),SW/2,430,1),{et:3}),
    K("envback",SW/2,1250,.82,{eb:1}),K("envflap",SW/2,754,.82,{ef:1}),
    ...[["valencia",360,770,-10],["tower",540,740,2],["beach",720,780,11]].map(([k,x,y,r],i)=>P("b:"+k,x,y,330,{frame:"polaroid",aspect:"4:5",rot:r,shadow:true,ep:i+1})),
    K("envfront",SW/2,1250,.82,{efr:1}),
    Object.assign(T(D("te1","Story","Greetings from",[L("GREETINGS FROM","DM Sans",30,0,-78,{weight:700,spacing:22}),L("Valencia","DM Serif Display",150,0,6,{spacing:3,upper:true}),L("SUMMER  ·  2026","DM Sans",26,0,92,{weight:700,spacing:18})],{colors:{main:"#2B1E14",accent:"#2B1E14"}}),SW/2,1400,1),{et:1})]},
  {id:"tfilmroll",grp:"trip",name:"Film roll",motion:"film",bg:{type:"photo",photo:"b:paper",dim:0},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    ...filmSet({X0:433.7,y:960,m:13.4286,keys:["street","umbrellas","boat","beach","italy","tower","alley"].map(k=>"b:"+k),ph:true}),
    K("canister",222,952.5,.3556,{fc:1,f:{side:"MOMENTS",title:"35mm Film",iso:"400"}}),
    Object.assign(T(D("tf1","Story","Moments",[L("moments","Caveat",170,0,0,{weight:700,rotate:-4})],{colors:{main:"#1E1A16",accent:"#1E1A16"}}),SW/2,450,1),{ft:1}),
    Object.assign(T(D("tf2","Story","Shot on film",[L("SHOT ON 35MM  ·  SUMMER '26","DM Mono",28,0,0,{spacing:6})],{colors:{main:"#4A4036",accent:"#4A4036"}}),SW/2,1440,1),{ft:2})]},
  /* Travel tips, postcard style */
  {id:"tview",grp:"trip",name:"Photo reel",motion:"reel",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:farm",ph:true,dim:.5,blur:8,phy:.5},fx:{name:"warm",amount:.3,grain:true,vig:true},layers:[
    T(D("tv1","Story","This is",[L("THIS IS","Playfair Display",50,0,-95,{weight:400,spacing:8}),L("Valencia","Playfair Display",190,0,40,{weight:400,upper:true})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:10}),SW/2,420,1),
    K("viewreel",SW/2,1060,.9,{mg:1,f:{top:"Travel edition",title:"Reels around\nValencia",sub:"7 places to see"}}),
    ...Array.from({length:14},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/14,k=["valencia","tower","alley","street","beach","umbrellas","boat"][i%7];return P("b:"+k,SW/2+Math.cos(a)*SW*.9*.37,1060+Math.sin(a)*SW*.9*.37,SW*.9*.115,{aspect:"1:1",frame:"rounded",rot:a*180/Math.PI+90,mg:1})}),
    T(D("tv2","Story","Reel line",[L("SUN, STREETS AND THE SEA","Playfair Display",38,0,0,{weight:400,spacing:4})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:8}),SW/2,1640,1)]},
  {id:"tpost",grp:"trip",name:"Could be us",bg:{type:"photo",photo:"b:street",ph:true,dim:.12,phy:.5},fx:{name:"warm",amount:.3,grain:true,vig:false},layers:[
    K("postback",810,960,.5,{rot:5}),
    P("b:alley",450,1080,620,{frame:"stamp",aspect:"3:4",rot:-2,shadow:true}),
    K("linednote",480,610,.7,{rot:-3,f:{text:"could have been us,\nin the old town"}}),K("paperclip",790,520,.075,{rot:8}),
    K("wavemark",520,1430,.56,{rot:-6,f:{date:"20 JUL 26"}})]},
  {id:"tcity",grp:"trip",name:"City card",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:tower",ph:true,dim:.35,blur:4,phy:.5},fx:{name:"warm",amount:.25,grain:true,vig:false},layers:[
    K("citycard",SW/2,960,.76),
    P("b:valencia",SW/2,656,722,{aspect:"722:460",frame:"rounded"})]},
  {id:"tposter",grp:"trip",name:"Poster card",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:farm",ph:true,dim:.1,phy:.5},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("postercard",SW/2,960,.84,{f:{title:"Spain",place:"Valencia",t1:"Old streets, long lunches and the sea at the end of every avenue.",t2:"Horchata at the market, a bike for every day and sunsets by the water.",date:"JUL 20 - JUL 25"}}),
    P("b:tower",SW/2,715,798,{aspect:"798:599"})]},
  {id:"tweek",grp:"trip",name:"A week in",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:boat",ph:true,dim:0,phy:.75},fx:{name:"none",amount:.7,grain:true,vig:false},layers:[
    K("spiraltop",SW/2,SW*.5,1,{f:{sub:"your name",title:"How I would\nspend a week\nin Valencia"}})]},
  {id:"tstamp",grp:"trip",name:"Some places",place:{name:"Valencia",region:"Spain"},bg:{type:"photo",photo:"b:beach",ph:true,dim:.14,phy:.4},fx:{name:"warm",amount:.2,grain:true,vig:false},layers:[
    T(D("tm1","Story","Travel archive",[L("[ TRAVEL ARCHIVE '26 ]","DM Mono",30,0,0,{spacing:4})],{colors:{main:"#FFFFFF",accent:"#FFFFFF"},shadow:8}),SW/2,330,1),
    K("ministamp",SW/2+20,880,.62,{rot:-4,f:{text:"Some places\ndeserve a stamp"}}),K("wavemark",330,690,.5,{rot:-12,f:{date:"20 JUL 26"}}),
    T(D("tm2","Story","Welcome to",[L("WELCOME TO","DM Mono",30,0,-22,{spacing:3}),L("Valencia, Spain","DM Mono",30,0,22,{spacing:3,upper:true})],{colors:{main:"#211A14",accent:"#211A14"}}),770,1240,1.15)]},
  /* first-run story: shown instead of an empty canvas; not in the templates list */
  {id:"welcome",hidden:true,name:"Welcome",bg:{type:"color",color:"#F1EADC",dim:0},fx:{name:"postcard",amount:.4,grain:true,vig:false},layers:[
    T(D("wl1","Story","Welcome kicker",[L("HOW IT WORKS","DM Sans",34,0,0,{weight:700,spacing:60})],{colors:{main:"#8A6F55",accent:"#8A6F55"}}),SW/2,300,1),
    T(D("wl2","Story","Welcome title",[L("Your story","DM Serif Display",170,0,-40),L("starts here","Caveat",130,60,95,{rotate:-4,weight:700,color:"accent"})],{colors:{main:"#1C1714",accent:"#E2553A"}}),SW/2,450,1),
    P("b:golden",SW/2+10,1080,480,{frame:"polaroid",aspect:"4:5",rot:3,shadow:true}),
    K("tape",SW/2+20,770,.26,{rot:-4,shadow:false}),
    K("masking",270,860,.42,{rot:-7,f:{text:"1 · pick a template"}}),
    K("pill",815,975,.4,{rot:5,paper:"#2B2420",ink:"#F1EADC",f:{text:"2 · tap + for photos"}}),
    K("dymo",300,1270,.5,{rot:-3,f:{text:"3 · TEXT & STICKERS"}}),
    K("labelbox",770,1385,.46,{rot:4,f:{text:"4 · Filters & effects"}}),
    K("papertag",470,1500,.56,{rot:-2,f:{text:"5 · save to your Story",sub:"THEN SHARE IT"}}),
    K("star5",165,1050,1,{w:58,paper:"#E2553A",ink:"#E2553A"}),K("star5",940,690,1,{w:44,paper:"#D9B45A",ink:"#D9B45A"}),K("star5",880,1110,1,{w:36,paper:"#D9B45A",ink:"#D9B45A"})]},
  ].map(t=>Object.assign(t,{layers:t.layers.filter(Boolean)}))}
/* Christmas templates are seasonal: shown from 15 November to Epiphany (6 January), back by themselves every year (?xmastpl previews them) */
/* New Year: shown from 1 December to 31 January; the year is the coming one in Nov/Dec */
const NY_Y=(n=>n.getMonth()>=10?n.getFullYear()+1:n.getFullYear())(new Date());
/* 2.0.1: after Christmas (25-31 Dec) New Year's Eve is promoted: its group comes first in Templates */
const nyePromo=(n=new Date())=>/[?&]nyepromo/.test(location.search)||(n.getMonth()===11&&n.getDate()>=25);
const nyTplSeason=(n=new Date())=>/[?&](nytpl|advent=all)/.test(location.search)||n.getMonth()===11||n.getMonth()===0;
/* Valentine's: shown from 10 January to 15 February (?valtpl previews them; TestFlight builds always show them) */
const valTplSeason=(n=new Date())=>{const m=n.getMonth(),d=n.getDate();return /[?&](valtpl|advent=all)/.test(location.search)||!!window.__TESTFLIGHT||(m===0&&d>=10)||(m===1&&d<=15)};
const xmasTplSeason=(n=new Date())=>{const m=n.getMonth(),d=n.getDate();return /[?&](xmastpl|advent=all)/.test(location.search)||(m===10&&d>=15)||m===11||(m===0&&d<=6)};
/* Free: "Build your own" plus 2 templates per collection. Every other template is Pro: try it freely, saving asks for Pro. */
const FREE_TPL=new Set(["twhere","tooo","vcard","vwall","xadvent","xscrap","xbright","sdisc","ssip","fwod","frun","t4","gmorning"]);
/* New Year: a Pro preview in December; two of them go free after Christmas (25 Dec) */
const NY_FREE=["ncheers","nhappy"],nyFree=()=>{const n=new Date();return n>=new Date(NY_Y-1,11,25)&&n<new Date(NY_Y,1,1)};
const tplPro=id=>!!id&&id!=="welcome"&&(String(id).startsWith("my:")||!FREE_TPL.has(id)&&!(nyFree()&&NY_FREE.includes(id)));
function storyNeedsPro(){return tplPro(S.tpl)||S.layers.some(L=>L.t==="title"&&L.d&&L.d.pro)}
let TPL=null;const sTpls=()=>TPL||(TPL=storyTemplates().filter(t=>!t.hidden&&(t.grp!=="xmas"||xmasTplSeason())&&(t.grp!=="ny"||nyTplSeason())&&(t.grp!=="val"||valTplSeason())));
function tplDoc(t,raw){const d=blank();Object.assign(d.bg,{type:"gradient",photo:null,blur:0,dim:0,z:1,ox:0,oy:0},clone(t.bg));Object.assign(d.fx,clone(t.fx));
  d.layers=t.layers.map(x=>Object.assign(clone(x),{id:uidS(),hidden:false,tp:1},x.t==="photo"&&!x.lock?{slot:true}:{}));d.tpl=t.id;d.place=t.place?clone(t.place):null;d.motion=t.motion||null;if(!raw)igFit(d,t.id);return d}
/* scale + move a template's design into Instagram's safe band (extents measured once, baked in IGFIT) */
const IGFIT={vopen:[316,1379],vbooth:[297,1449],tenvelope:[391,1542],tfilmroll:[382,1452],trecap:[204,1871],twhere:[663,1654],tstay:[963,1654],tgoals:[421,699],tooo:[431,1489],tsearch:[288,1685],tcard:[463,1477],tspy:[560,1480],ttips:[541,1681],tchat:[493,1740],tview:[302,1662],tpost:[394,1588],tcity:[377,1543],tposter:[361,1559],tstamp:[310,1284],vcard:[259,1661],vlace:[341,1549],vfall:[246,1660],vwish:[231,1732],vromance:[264,1653],vwall:[303,1568],"xadvent":[309,1476],"xscrap":[173,1887],"xoval":[184,1750],"xtree":[192,1738],"xbright":[179,1813],"xglow":[154,1766],"xsanta":[20,1779],"xspark":[517,1273],"t90":[688,1381],"t4":[806,1135],"tbw":[691,1113],"tfilm":[110,1820],"tpol":[253,1767],"tmag":[147,1745],"gmorning":[433,1295],"gcoffee":[640,1280],"gstudio":[454,1871],"gstamp":[153,1632],"gpost":[271,1766],"gcollage":[143,1876],"gmood":[113,1730],"gview":[360,1705],"gdare":[713,1835],"groad":[384,1536],"gpeaks":[769,1108],"gtrust":[689,1189],"grest":[91,1885],"gedit":[71,1891],"xwish":[99,1893],"xwall":[737,1868],"xstrip":[224,1578],"ncheers":[670,1721],"nposter":[132,1853],"nglitter":[130,1760],"nhappy":[171,1793],"ngreen":[96,1877],"sdisc":[92,1785],"slodge":[68,1760],"scabin":[349,1714],"svint":[145,1712],"smag":[119,1843],"swindow":[271,1713],"ssip":[191,1855],"ssun":[153,1740],"smast":[12,1890],"fwod":[143,1668],"frun":[252,1689],"fleg":[136,1843],"fprog":[479,1726],"fsweat":[294,1867],"frest":[778,1786],"welcome":[281,1571]}; // from STORY.igExtents() (raw templates); re-run after moving template layers
function igFit(d,id){const e=IGFIT[id];if(!e)return;const[y0,y1]=e,T=IG_T+10,Bt=IG_B-10-(d.motion?112:0); /* moving templates keep a band free for the free-video badge */if(y0>=T&&y1<=Bt)return;
  const k=Math.min(1,(Bt-T)/(y1-y0)),c0=(y0+y1)/2,c1=k<1?(T+Bt)/2:Math.min(Bt-(y1-y0)/2,Math.max(T+(y1-y0)/2,c0));
  d.layers.forEach(L=>{if(igSkip(L))return;L.x=SW/2+(L.x-SW/2)*k;L.y=c1+(L.y-c0)*k;if(L.t==="title")L.s*=k;else if(L.w)L.w*=k})}
function tplKeys(d){return[d.bg.type==="photo"&&d.bg.photo,...d.layers.filter(x=>x.t==="photo").map(x=>x.key)].filter(Boolean)}
function phSlots(){const out=[];if(S.bg.type==="photo"&&S.bg.ph)out.push("bg");S.layers.forEach(x=>{if(x.t==="photo"&&x.ph&&!x.hidden)out.push(x)});return out}
function syncSlot(){const b=$s("stSlot");if(!b)return;const n=phSlots().length;b.hidden=true; /* photos are added via the grey + on each slot */if(n)b.querySelector("span").textContent=n===1?"Add your photo":`Add your photos · ${n} to go`}
/* opens the photo picker straight from the tap (iOS needs the tap), then puts the photo in the first open slot or the one you tapped */
/* Pro templates: without Pro you can look and try the layout, but your own photos need Pro (no photos in, nothing worth a screenshot) */
function photoGate(){if(canUse()||!tplPro(S.tpl)||motionPlayable())return false;hapt("LIGHT");openPaywall("photos");return true}
function slotFill(target){if(photoGate())return;const slots=phSlots();const t=target||slots[0];if(!t)return;const pick=pickFile();
  pick.then(async f=>{if(!f)return;let k;try{k=await importFile(f)}catch(e){toast("Couldn't open that photo");return}snapS();
    if(t==="bg"){Object.assign(S.bg,{photo:k,ph:false,z:1,ox:0,oy:0})}else{t.key=k;t.ph=false;t.px=0;t.py=0}
    invalidate();changed();renderPanel();hapt("MEDIUM");const left=phSlots().length;if(left)toast(left===1?"One more photo to go":`${left} more photos to go`)})}
/* Build your own: an empty story to add a backdrop, photos, text and stickers to */
/* ---------- My templates (Pro): save your story's layout and reuse it ---------- */
let MYTPL=null;
async function myTpls(){if(MYTPL)return MYTPL;try{MYTPL=JSON.parse(await DB.get("mytpl")||"[]")}catch(e){MYTPL=[]}return MYTPL}
function myTplHtml(){const list=MYTPL||[];if(!MYTPL)myTpls().then(()=>{if(ST.tool==="tpl")renderPanel()});
  const empty=!S.layers.length&&S.bg.type!=="photo";
  /* after the templates: your saved templates, then the two quiet "your own" actions */
  return (list.length?`<div class="sTplGrp">My templates</div><div class="sTpls">${list.map(t=>`<div class="sTpl sMy${S.tpl==="my:"+t.id?" on":""}"><button class="sMyPick" data-my="${t.id}" aria-label="${t.name.replace(/"/g,"&quot;")}"><img src="${t.thumb}" alt=""></button><button class="sMyDel" data-mydel="${t.id}" aria-label="Delete template">&times;</button><span>${t.name.replace(/</g,"&lt;")}</span></div>`).join("")}</div>`:"")+
    `<div class="sTplGrp">Your own</div><div class="sOwnRow"><button class="sOwn${!S.tpl&&!S.layers.length?" on":""}" data-own="1">${svg("plus",2)}<span>Start empty</span></button>`+
    `<button class="sMySave"${empty?" disabled":""} data-mysave="1">${svg("layers",2)}<span>Save template</span>${canUse()?"":`<i class="sTplLock" aria-label="Pro">${svg("lock",2.2)}</i>`}</button></div>`}
async function storyThumb(){const blob=await renderExport();if(!blob)return"";const bm=await createImageBitmap(blob);const c=document.createElement("canvas");c.width=216;c.height=384;c.getContext("2d").drawImage(bm,0,0,216,384);return c.toDataURL("image/jpeg",.8)}
async function saveMyTpl(){if(!canUse()){openPaywall("mytpl");return}
  const list=await myTpls();if(list.length>=40){toast("You have 40 templates · delete one first");return}
  const d=JSON.parse(JSON.stringify(S));
  // your photos become photo slots again (the layout stays, the photos are yours to swap)
  d.layers.forEach(L=>{if(L.t==="photo"&&!L.cutout&&!L.lock&&!String(L.key).startsWith("b:")){L.ph=true;L.slot=true}if(L.t==="photo"&&L.lock&&!String(L.key).startsWith("b:"))L.ph=true});
  if(d.bg.type==="photo"&&d.bg.photo&&!String(d.bg.photo).startsWith("b:")&&d.bg.photo!=="copy")d.bg.ph=true;
  const tl=S.layers.find(L=>L.t==="title"&&L.d&&L.d.layers&&L.d.layers[0]&&L.d.layers[0].text);let name=tl?String(tl.d.layers[0].text).replace(/\s+/g," ").trim():"";
  if(!name||name.length<2)name="My story";if(name.length>22)name=name.slice(0,21)+"…";
  let thumb="";try{thumb=await storyThumb()}catch(e){}
  const t={id:uidS(),name,doc:d,thumb,at:Date.now()};list.unshift(t);await DB.set("mytpl",JSON.stringify(list)).catch(()=>{});
  S.tpl="my:"+t.id;changed();if(typeof track==="function")track("mytpl_save");hapt("MEDIUM");toast("Saved to My templates");renderPanel()}
async function applyMyTpl(id){const list=await myTpls(),t=list.find(x=>x.id===id);if(!t)return;
  const had=(S.layers.length||S.bg.type==="photo")&&!S.tpl;snapS();const d=JSON.parse(JSON.stringify(t.doc));d.layers.forEach(L=>L.id=uidS());d.tpl="my:"+id;
  S=Object.assign(blank(),d);S.bg=Object.assign(blank().bg,d.bg);S.fx=Object.assign(blank().fx,d.fx);ST.sel=null;invalidate();if(!wide())ST.tool=null;
  await Promise.all(tplKeys(S).map(k=>ensureImg(k).catch(()=>{})).concat([ensureFonts(STK_FONTS).catch(()=>{}),stkImgs()]));await Promise.all(S.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})));
  changed();renderPanel();if(had)toast("Template added · tap ↶ to get your story back")}
async function delMyTpl(id){const list=await myTpls();const i=list.findIndex(x=>x.id===id);if(i<0)return;list.splice(i,1);await DB.set("mytpl",JSON.stringify(list)).catch(()=>{});hapt();renderPanel()}
function buildOwn(){const had=S.layers.length||S.bg.type==="photo";snapS();S=blank();ST.sel=null;invalidate();if(!wide())ST.tool=null;changed();renderPanel();hapt();
  toast(had?"Empty story · tap ↶ to get yours back":"Add a backdrop, photos and text below")}
async function applyTpl(i){const t=sTpls()[i];if(!t)return;
  const had=(S.layers.length||S.bg.type==="photo")&&!S.tpl;snapS();S=tplDoc(t);ST.sel=null;invalidate();if(!wide())ST.tool=null;
  await Promise.all(tplKeys(S).map(k=>ensureImg(k).catch(()=>{})).concat([ensureFonts(STK_FONTS).catch(()=>{}),stkImgs()]));await Promise.all(S.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})));
  changed();renderPanel();if(had)toast("Template added · tap ↶ to get your story back");
  const b=$s("stSlot");if(b){b.classList.remove("nudge");void b.offsetWidth;b.classList.add("nudge")}
  /* a template that moves plays once right away, so you see it's an animation (and where the play button is) */
  if(motionPlayable()&&!ST.noAuto){setTimeout(()=>{if(ST.open&&!ST.playing&&S.tpl===t.id)playMotion()},450);let k=0;try{k=+localStorage.getItem("typoStudio.motionTip")||0}catch(e){}
    if(k<2){try{localStorage.setItem("typoStudio.motionTip",String(k+1))}catch(e){}setTimeout(()=>toast("This is a video template · tap Video to add your photos"),900)}
    if(wide()){ST.tool="photo";ST.lastTool="photo";renderPanel()}syncPlay()}}
const TPL_PREV=new Map();
async function tplThumbs(){const els=[...document.querySelectorAll("#stPanel canvas[data-tplth]")];
  for(const c of els){const i=+c.dataset.tplth,t=sTpls()[i];if(!t)continue;
    let url=TPL_PREV.get(t.id);
    if(!url){const d=tplDoc(t);await ensureFonts(STK_FONTS).catch(()=>{});stCache.clear();await Promise.all(tplKeys(d).map(k=>ensureImg(k).catch(()=>{})));await Promise.all(d.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})));
      const W=216,H=384,cv=document.createElement("canvas");cv.width=W;cv.height=H;const keep=S;try{S=d;render(cv.getContext("2d"),W,H)}finally{S=keep}
      invalidate();url=cv;TPL_PREV.set(t.id,url)}
    c.getContext("2d").drawImage(url,0,0,c.width,c.height)}
  draw()}


/* ---------- renderer ---------- */
let grainTile=null;
function grain(){if(grainTile)return grainTile;const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d"),d=x.createImageData(256,256);
  for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*190;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return grainTile=c}
function rrect(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
let PHUI=false;const BGB={y:.83};
/* the + for an empty backdrop goes where no title, photo or sticker sits (so it never covers the design) */
let BGSP={k:"",y:[.5,.5]};
function bgPhSpot(){const k=S.layers.map(L=>L.hidden?"":L.id+(L.x|0)+","+(L.y|0)+","+(L.w|0)+","+(L.s||0)).join("|")+(S.bg.phy||"");if(BGSP.k===k)return BGSP.y;
  const boxes=[];S.layers.forEach(L=>{if(L.hidden||L.t==="cut"||(L.t==="stk"&&STK[L.kind]&&STK[L.kind].overlay))return;let B;try{B=bounds(L,1)}catch(e){return}
    const a=(L.rot||0)*Math.PI/180,c=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),hw=B.hw*c+B.hh*si,hh=B.hw*si+B.hh*c,cx=L.x+B.dx,cy=L.y+B.dy;if(hw*2>SW*.9&&hh*2>SH*.8)return;boxes.push([cx-hw,cy-hh,cx+hw,cy+hh])});
  const ys=[S.bg.phy||BGB.y,.5,.42,.58,.34,.66,.74,.27,.8,.2,.88,.14].filter((v,i,a)=>a.indexOf(v)===i),cand=[];[.5,.28,.72].forEach(fx=>ys.forEach(fy=>cand.push([fx,fy])));let best=cand[0],bo=1e18;
  for(const[fx,fy]of cand){const x=SW*fx,y=SH*fy,r=[x-190,y-95,x+190,y+165];let o=0;boxes.forEach(b=>{const w=Math.min(r[2],b[2])-Math.max(r[0],b[0]),h=Math.min(r[3],b[3])-Math.max(r[1],b[1]);if(w>0&&h>0)o+=w*h});
    if(r[0]<20||r[2]>SW-20)o+=1e5;if(o<bo){bo=o;best=[fx,fy]}if(o===0)break}
  BGSP={k,y:best};return best} // where the + for an empty background sits
/* empty photo slot in the editor: greyed sample + a clear white + */
function phLook(x,X,Y,w,h){x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.globalCompositeOperation="saturation";x.fillStyle="#808080";x.fillRect(X,Y,w,h);x.globalCompositeOperation="source-over";x.fillStyle="rgba(214,214,214,.5)";x.fillRect(X,Y,w,h);x.restore()}
function phBadge(x,cx,cy,r){x.save();x.shadowColor="rgba(0,0,0,.3)";x.shadowBlur=r*.35;x.shadowOffsetY=r*.08;x.fillStyle="rgba(255,255,255,.96)";x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.shadowColor="transparent";x.strokeStyle="#3A3A3A";x.lineWidth=r*.13;x.lineCap="round";x.beginPath();x.moveTo(cx-r*.42,cy);x.lineTo(cx+r*.42,cy);x.moveTo(cx,cy-r*.42);x.lineTo(cx,cy+r*.42);x.stroke();x.restore()}
/* a photo with cam:true lives in the screen of the digital camera above it: follows its position, size and turn */
const CAM_SCR=[.0852,.669,.1653,.8542];
function camSync(d){d.layers.forEach((L,i)=>{if(L.t!=="photo"||!(L.cam||(d.tpl==="ncheers"&&(d.layers[i+1]||{}).kind==="digicam")))return;const C=d.layers.slice(i+1).find(x=>x.t==="stk"&&x.kind==="digicam");if(!C||!STK.digicam)return;
  const W=C.w,H=W*STK.digicam.r,[l,r,t,b]=CAM_SCR,sw=(r-l)*W,sh=(b-t)*H,ox=(l+r)/2*W-W/2,oy=(t+b)/2*H-H/2,a=(C.rot||0)*Math.PI/180;
  L.x=C.x+ox*Math.cos(a)-oy*Math.sin(a);L.y=C.y+ox*Math.sin(a)+oy*Math.cos(a);L.rot=C.rot||0;L.w=sw+6;L.aspect=Math.round(sw+6)+":"+Math.round(sh+6);L.lock=true;L.frame="none"})}
function render(ctx,W,H,o={}){PHUI=!!o.sel;camSync(o.doc||S);
  const k=W/SW,b=S.bg;ctx.save();ctx.clearRect(0,0,W,H);
  // background
  const bc=b.type==="photo"?drawBgPhoto(ctx,W,H):false;
  if(bc){}
  else if(b.type==="color"){ctx.fillStyle=b.color;ctx.fillRect(0,0,W,H)}
  else{const g=GRADS[b.grad]||GRADS[0],lg=ctx.createLinearGradient(0,0,W*.35,H);lg.addColorStop(0,g[0]);lg.addColorStop(1,g[1]);ctx.fillStyle=lg;ctx.fillRect(0,0,W,H)}
  if(b.dim>0&&(bc||b.type!=="color")){ctx.fillStyle=`rgba(0,0,0,${b.dim})`;ctx.fillRect(0,0,W,H)}
  if(PHUI&&bc&&b.ph&&!ST.editing){phLook(ctx,0,0,W,H);const r=Math.min(W,H)*.075;ctx.save();ctx.font=`600 ${r*.42}px system-ui,-apple-system,sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="rgba(255,255,255,.95)";ctx.shadowColor="rgba(0,0,0,.35)";ctx.shadowBlur=r*.3;const sp=b.phx?null:bgPhSpot(),px=b.phx||sp[0],py=b.phx?(S.bg.phy||BGB.y):sp[1];if(!b.phx)ctx.fillText((window.tr||String)("Tap + for your photo"),W*px,H*py+r*1.65);ctx.restore();phBadge(ctx,W*px,H*py,b.phx?r*.75:r)}
  // layers
  const late=[];
  const drawL=(L,mf)=>{ctx.save();if(mf){if(mf.clip){ctx.beginPath();ctx.rect(mf.clip[0]*k,mf.clip[1]*k,(mf.clip[2]-mf.clip[0])*k,(mf.clip[3]-mf.clip[1])*k);ctx.clip()}ctx.globalAlpha=mf.al;ctx.translate((mf.px+(mf.dx||0))*k,(mf.py+(mf.dy||0))*k);ctx.rotate((mf.rot||0)*Math.PI/180);ctx.scale(mf.sc*(mf.sx||1),mf.sc*(mf.sy||1));ctx.translate(-mf.px*k,-mf.py*k)}ctx.translate(L.x*k,L.y*k);ctx.rotate((L.rot||0)*Math.PI/180);
    if(L.t==="photo")drawPhoto(ctx,L,k);else if(L.t==="stk"){if(mf&&mf.paper){const op=L.paper,oi=L.ink;L.paper=mf.paper;L.ink=mf.ink||L.ink;drawStk(ctx,L,k);L.paper=op;L.ink=oi}else drawStk(ctx,L,k)}else drawTitle(ctx,L,k);
    if(mf&&mf.dev>0&&L.t==="photo"){const B=photoBox(L);ctx.shadowColor="transparent";ctx.fillStyle=`rgba(244,240,231,${mf.dev})`;ctx.fillRect((-B.W/2+B.l)*k,(-B.H/2+B.t)*k,B.w*k,B.h*k)}ctx.restore()};
  for(const L of S.layers){if(L.hidden)continue;if(L.t==="cut"){drawCut(ctx,L,W,H);continue}const mf=o.lfx&&o.lfx(L);if(mf&&mf.al<=0)continue;if(mf&&mf.late){late.push([L,mf]);continue}drawL(L,mf)}
  late.forEach(([L,mf])=>drawL(L,mf));
  if(o.over)o.over(ctx,W,H,k);
  // finishing
  if(S.fx.leak){const g=ctx.createRadialGradient(W*.05,H*.08,0,W*.05,H*.08,W*.95);g.addColorStop(0,"rgba(255,140,60,.55)");g.addColorStop(.45,"rgba(255,90,60,.18)");g.addColorStop(1,"rgba(255,90,60,0)");ctx.globalCompositeOperation="screen";ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation="source-over"}
  if(S.fx.vig){const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.56);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.32)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(S.fx.grain){const p=ctx.createPattern(grain(),"repeat"),sc=Math.max(.6,k*1.6);ctx.save();ctx.globalAlpha=.16;ctx.globalCompositeOperation="overlay";ctx.scale(sc,sc);ctx.fillStyle=p;ctx.fillRect(0,0,W/sc,H/sc);ctx.restore()}
  // editor-only overlays
  if(o.sel&&!ST.editing){const badge=(cx,cy,r)=>{ctx.save();ctx.fillStyle="rgba(20,14,10,.55)";ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle="#FFF6E6";ctx.lineWidth=r*.12;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(cx-r*.4,cy);ctx.lineTo(cx+r*.4,cy);ctx.moveTo(cx,cy-r*.4);ctx.lineTo(cx,cy+r*.4);ctx.stroke();ctx.restore()};
    }
  if(o.sel&&ST.editing){const L=layerById(ST.editing);if(L)drawLineSel(ctx,L,k,o.dpr)}
  else if(o.sel){const L=selL();if(L&&!L.hidden){const B=bounds(L,k),p=10*(o.dpr||1);ctx.save();ctx.translate(L.x*k,L.y*k);ctx.rotate((L.rot||0)*Math.PI/180);
    const X=(B.dx-B.hw)*k-p,Y=(B.dy-B.hh)*k-p,w=B.hw*2*k+2*p,h=B.hh*2*k+2*p;ctx.lineWidth=1.5*(o.dpr||1);ctx.setLineDash([6*(o.dpr||1),5*(o.dpr||1)]);
    ctx.strokeStyle="rgba(0,0,0,.5)";ctx.strokeRect(X+1,Y+1,w,h);ctx.strokeStyle="#fff";ctx.strokeRect(X,Y,w,h);ctx.restore()}}
  if(o.guideX){ctx.save();ctx.strokeStyle="rgba(242,107,80,.95)";ctx.lineWidth=1.5*(o.dpr||1);ctx.beginPath();ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();ctx.restore()}
  if(o.safe){ctx.save();ctx.setLineDash([5*(o.dpr||1),6*(o.dpr||1)]);ctx.strokeStyle="rgba(246,233,215,.42)";ctx.lineWidth=1*(o.dpr||1);[IG_T/SH,IG_B/SH].forEach(f=>{ctx.beginPath();ctx.moveTo(0,H*f);ctx.lineTo(W,H*f);ctx.stroke()});ctx.restore()}
  ctx.restore()}
/* paper cut-out: an even, solid paper-white line around the person (the silhouette grown by r, in the cut-out's own pixels) */
const PAPER=new WeakMap();
function paperEdge(pc,r){r=Math.max(1,Math.round(r));const h=PAPER.get(pc);if(h&&h.r===r)return h;
  // solid mask first: faint, half-transparent specks around the person must not grow into blobs
  const m=document.createElement("canvas");m.width=pc.width;m.height=pc.height;const mg=m.getContext("2d");mg.drawImage(pc,0,0);
  try{const d=mg.getImageData(0,0,m.width,m.height),p=d.data;for(let i=3;i<p.length;i+=4)p[i]=p[i]>140?255:0;mg.putImageData(d,0,0)}catch(e){}
  const c=document.createElement("canvas");c.width=pc.width+2*r;c.height=pc.height+2*r;const g=c.getContext("2d");
  for(const f of[1,.75,.5,.25])for(let i=0;i<48;i++){const a=i/48*Math.PI*2;g.drawImage(m,r+Math.cos(a)*r*f,r+Math.sin(a)*r*f)}
  g.globalCompositeOperation="source-in";g.fillStyle="#FCFAF5";g.fillRect(0,0,c.width,c.height);
  c.r=r;PAPER.set(pc,c);return c}
/* photo clip shapes (frame "none"): pill, arch (window), bino (binoculars: two overlapping circles) */
function clipP(x,c,X,Y,W,H){if(c==="arch"){const r=W/2;x.moveTo(X,Y+H);x.lineTo(X,Y+r);x.arc(X+r,Y+r,r,Math.PI,0);x.lineTo(X+W,Y+H);x.closePath()}
  else if(c==="bino"){const r=Math.min(H/2,W*.29);x.arc(X+W/2-r*.72,Y+H/2,r,0,Math.PI*2);x.moveTo(X+W/2+r*.72+r,Y+H/2);x.arc(X+W/2+r*.72,Y+H/2,r,0,Math.PI*2)}
  else rrect(x,X,Y,W,H,Math.min(W,H)/2)}
function drawPhoto(x,L,k){const B=photoBox(L),Wf=B.W*k,Hf=B.H*k,X=-Wf/2,Y=-Hf/2;
  if(L.shadow){x.shadowColor="rgba(0,0,0,.16)";x.shadowBlur=18*k;x.shadowOffsetY=4*k}
  const inner=[X+B.l*k,Y+B.t*k,B.w*k,B.h*k];
  if(L.frame==="polaroid"||L.frame==="border"){x.fillStyle=L.frame==="polaroid"?(L.rim||"#F7F1E6"):"#FFFFFF";x.fillRect(X,Y,Wf,Hf);x.save();x.shadowColor="transparent";const pg=x.createLinearGradient(X,Y,X+Wf,Y+Hf);pg.addColorStop(0,"rgba(255,255,255,.10)");pg.addColorStop(1,"rgba(0,0,0,.07)");x.fillStyle=pg;x.fillRect(X,Y,Wf,Hf);x.restore()}
  else if(L.frame==="film"){x.fillStyle="#141210";x.fillRect(X,Y,Wf,Hf)}
  else if(L.frame==="torn"){const sd=hashS(L.id);x.fillStyle="#E9E5DC";x.beginPath();tornP(x,X,Y,Wf,Hf,sd,B.w*k*.022);x.fill();x.shadowColor="transparent";x.fillStyle="#FBFAF6";x.beginPath();tornP(x,X+B.w*k*.006,Y+B.w*k*.006,Wf-B.w*k*.012,Hf-B.w*k*.012,sd+7,B.w*k*.02);x.fill()}
  else if(L.frame==="color"){x.fillStyle=L.rim||"#F2B940";x.beginPath();rrect(x,X,Y,Wf,Hf,B.w*k*.06);x.fill()}
  else if(L.frame==="stamp"){x.fillStyle="#F6EFE2";x.beginPath();perfPath(x,X,Y,Wf,Hf,B.w*k*.022);x.fill()}
  const pc=photoCanvas(L,inner[2],inner[3]);
  if(L.frame==="heart"){const [ix,iy,iw,ih]=inner,bd=B.l*k,rim=heartRim(iw,ih,bd,L.rim||"#F6F0E6");x.drawImage(rim,ix-bd,iy-bd,iw+2*bd,ih+2*bd);x.shadowColor="transparent";
    x.save();heartP(x,ix+iw/2,iy+ih/2,iw,ih);x.clip();if(pc)x.drawImage(pc,...inner);else{x.fillStyle="#3a2a1f";x.fillRect(...inner)}
    if(L.lock&&S.bg.dim>0&&pc){x.fillStyle=`rgba(0,0,0,${S.bg.dim})`;x.fillRect(...inner)}if(PHUI&&L.ph){phLook(x,...inner);phBadge(x,0,iy+ih*.45,Math.max(14,Math.min(iw,ih)*.13))}x.restore();return}
  if(L.frame==="oval"){const [ix,iy,iw,ih]=inner;x.save();x.beginPath();x.ellipse(ix+iw/2,iy+ih/2,iw/2,ih/2,0,0,7);if(L.shadow){x.fillStyle="#000";x.fill()}x.shadowColor="transparent";x.clip();if(pc)x.drawImage(pc,...inner);else{x.fillStyle="#3a2a1f";x.fillRect(...inner)}
    if(L.lock&&S.bg.dim>0&&pc){x.fillStyle=`rgba(0,0,0,${S.bg.dim})`;x.fillRect(...inner)}if(PHUI&&L.ph){phLook(x,...inner);phBadge(x,0,0,Math.max(14,Math.min(inner[2],inner[3])*.13))}x.restore();
    x.strokeStyle=L.rim||"#F3E6CF";x.lineWidth=Math.max(1,B.w*k*.006);x.beginPath();x.ellipse(0,0,Wf/2-x.lineWidth,Hf/2-x.lineWidth,0,0,7);x.stroke();return}
  if(L.frame==="torn"||L.frame==="color"){x.save();x.shadowColor="transparent";x.beginPath();if(L.frame==="torn")tornP(x,...inner,hashS(L.id)+3,B.w*k*.012);else rrect(x,...inner,B.w*k*.035);x.clip();if(pc)x.drawImage(pc,...inner);else{x.fillStyle="#3a2a1f";x.fillRect(...inner)}
    if(L.lock&&S.bg.dim>0&&pc){x.fillStyle=`rgba(0,0,0,${S.bg.dim})`;x.fillRect(...inner)}if(PHUI&&L.ph){phLook(x,...inner);phBadge(x,inner[0]+inner[2]/2,inner[1]+inner[3]/2,Math.max(14,Math.min(inner[2],inner[3])*.13))}x.restore();return}
  if(L.frame==="rounded"){x.save();rrect(x,...inner,B.w*k*.06);if(L.shadow){x.fillStyle="#000";x.fill()}x.shadowColor="transparent";x.clip();if(pc)x.drawImage(pc,...inner);x.restore()}
  else{if(L.cutout&&L.paper&&pc){const f=pc.width/inner[2],r=Math.max(3,B.w*k*.018),e=paperEdge(pc,r*f);x.drawImage(e,inner[0]-r,inner[1]-r,inner[2]+2*r,inner[3]+2*r)}
    else if(L.frame==="none"&&L.shadow&&pc){if(L.clip){x.beginPath();clipP(x,L.clip,...inner);x.fillStyle="#000";x.fill()}else x.drawImage(pc,...inner)}x.shadowColor="transparent";if(L.clip){x.save();x.beginPath();clipP(x,L.clip,...inner);x.clip()}if(pc)x.drawImage(pc,...inner);else{x.fillStyle="#3a2a1f";x.fillRect(...inner)}if(L.clip)x.restore()}
  x.shadowColor="transparent";
  if(PHUI&&L.ph&&L.frame!=="oval"){x.save();if(L.clip){x.beginPath();clipP(x,L.clip,...inner);x.clip()}phLook(x,...inner);x.restore();phBadge(x,inner[0]+inner[2]/2,inner[1]+inner[3]/2,Math.max(14,Math.min(inner[2],inner[3])*.13))}
  if(L.lock&&S.bg.dim>0&&pc){x.fillStyle=`rgba(0,0,0,${S.bg.dim})`;x.fillRect(...inner)}
  if(L.frame==="film"){x.fillStyle="#E9DCC6";const n=Math.max(4,Math.round(B.H/90)),hw=B.l*k*.42,hh=hw*.72;for(let i=0;i<n;i++){const yy=Y+(i+.5)*Hf/n-hh/2;rrect(x,X+B.l*k*.29,yy,hw,hh,hh*.25);x.fill();rrect(x,X+Wf-B.r*k*.29-hw,yy,hw,hh,hh*.25);x.fill()}}
  if(L.frame==="polaroid"&&L.cap){x.fillStyle=L.capc||"#3a2a1f";x.textAlign="center";x.textBaseline="middle";const fs=B.w*k*.085;x.font=`${fs}px Yellowtail, cursive`;x.fillText(L.cap,0,Y+Hf-B.b*k*.5,B.w*k*.92)}}
/* heart photo frame: the photo is clipped to a heart, the rim is a scalloped lace band with punched holes (colour = L.rim) */
const HEART=(()=>{const p=[];for(let i=0;i<240;i++){const t=i/240*Math.PI*2,s=Math.sin(t);p.push([16*s*s*s,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))])}
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;p.forEach(([a,b])=>{x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)});
  return p.map(([a,b])=>[(a-x0)/(x1-x0)-.5,(b-y0)/(y1-y0)-.5])})();
function heartP(x,cx,cy,w,h){x.beginPath();HEART.forEach(([a,b],i)=>i?x.lineTo(cx+a*w,cy+b*h):x.moveTo(cx+a*w,cy+b*h));x.closePath()}
const rimCache=new Map();
function heartRim(iw,ih,bd,col){const key=[Math.round(iw),Math.round(ih),Math.round(bd),col].join("|");let c=rimCache.get(key);if(c)return c;
  c=document.createElement("canvas");c.width=Math.max(4,Math.ceil(iw+2*bd));c.height=Math.max(4,Math.ceil(ih+2*bd));const x=c.getContext("2d"),cx=c.width/2,cy=c.height/2;
  x.fillStyle=x.strokeStyle=col;x.lineJoin="round";heartP(x,cx,cy,iw,ih);x.lineWidth=bd*1.1;x.fill();x.stroke();
  const pts=HEART.map(([a,b])=>[cx+a*iw,cy+b*ih]),n=pts.length,acc=[0];for(let i=1;i<=n;i++)acc.push(acc[i-1]+Math.hypot(pts[i%n][0]-pts[i-1][0],pts[i%n][1]-pts[i-1][1]));
  const per=acc[n],at=(s,off)=>{let i=0;while(i<n-1&&acc[i+1]<s)i++;const p=pts[(i+1)%n],q=pts[(i-1+n)%n],tx=p[0]-q[0],ty=p[1]-q[1],l=Math.hypot(tx,ty)||1;return[pts[i][0]+ty/l*off,pts[i][1]-tx/l*off]};
  const rS=bd*.3,nS=Math.round(per/(rS*1.8)),sc=[...Array(nS)].map((_,j)=>at(j/nS*per,bd*.62));
  sc.forEach(([a,b])=>{x.beginPath();x.arc(a,b,rS,0,7);x.fill()});
  x.globalCompositeOperation="destination-out";sc.forEach(([a,b])=>{x.beginPath();x.arc(a,b,rS*.3,0,7);x.fill()});
  const nH=Math.round(per/(bd*.3));for(let j=0;j<nH;j++){const [a,b]=at((j+.5)/nH*per,bd*.28);x.beginPath();x.arc(a,b,bd*.07,0,7);x.fill()}
  x.globalCompositeOperation="source-over";if(rimCache.size>12)rimCache.clear();rimCache.set(key,c);return c}
function hashS(t){let h=7;for(const c of String(t||""))h=(h*31+c.charCodeAt(0))%2147483647;return h||1}
function tornP(x,X,Y,W,H,seed,j){let s=seed%2147483646+1;const r=()=>(s=(s*16807)%2147483647)/2147483647,per=2*(W+H),n=Math.max(24,Math.round(per/(j*1.6)));
  for(let i=0;i<n;i++){const d=i/n*per;let px,py;if(d<W){px=X+d;py=Y}else if(d<W+H){px=X+W;py=Y+d-W}else if(d<2*W+H){px=X+W-(d-W-H);py=Y+H}else{px=X;py=Y+H-(d-2*W-H)}
    const ox=(px===X?1:px===X+W?-1:0),oy=(py===Y?1:py===Y+H?-1:0),q=r()*j;i?x.lineTo(px+ox*q,py+oy*q):x.moveTo(px+ox*q,py+oy*q)}x.closePath()}
function perfPath(x,X,Y,W,H,r){ // postage-stamp edge: rectangle with round bites
  const side=(x0,y0,x1,y1)=>{const len=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(len/(r*3.1))),dx=(x1-x0)/len,dy=(y1-y0)/len,step=len/n,a0=Math.atan2(dy,dx);
    for(let i=0;i<n;i++){const cx=x0+dx*(i+.5)*step,cy=y0+dy*(i+.5)*step;x.lineTo(cx-dx*r,cy-dy*r);x.arc(cx,cy,r,a0+Math.PI,a0,true)}x.lineTo(x1,y1)};
  x.moveTo(X,Y);side(X,Y,X+W,Y);side(X+W,Y,X+W,Y+H);side(X+W,Y+H,X,Y+H);side(X,Y+H,X,Y);x.closePath()}
function drawTitle(x,L,k){fontsFor(L);const px=L.s*SW*k/FRAME,t=titleBitmap(L,px),f=px/t.px,a=[t.c,t.ox*f,t.oy*f,t.c.width*f,t.c.height*f];
  if(L.glow){x.save();x.shadowColor=L.glow;x.shadowOffsetX=x.shadowOffsetY=0;x.shadowBlur=px*60;x.globalAlpha=.9;x.drawImage(...a);x.shadowBlur=px*18;x.drawImage(...a);x.restore()}
  x.drawImage(...a)}

/* ---------- on-screen canvas ---------- */
let rq=false,guide=false;
function draw(){if(rq||!ST.open||ST.playing)return;rq=true;requestAnimationFrame(()=>{rq=false;const cv=$s("stCanvas"),wrap=$s("stCanvasWrap");if(!cv||!wrap)return;
  const r=wrap.getBoundingClientRect();if(r.width<10||r.height<10)return;
  let cw=r.width,ch=cw*16/9;if(ch>r.height){ch=r.height;cw=ch*9/16}cw=Math.floor(cw);ch=Math.floor(ch);
  cv.style.width=cw+"px";cv.style.height=ch+"px";
  const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(cw*dpr),H=Math.round(ch*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const box=$s("stCanvasBox");box.style.width=cw+"px";box.style.height=ch+"px";
  render(cv.getContext("2d"),W,H,{sel:true,dpr,guideX:guide,safe:ST.tool===null&&!ST.gesture&&!ST.sel});syncPlay();syncMotionEd();
  placeChrome(cw,ch,dpr)})}
const fontReady=new Set();
function fontsFor(L){const k=L.id+"|"+JSON.stringify(L.d);if(fontReady.has(k))return true;
  ensureFonts(L.d).then(()=>{if(fontReady.has(k))return;fontReady.add(k);ttCache.delete(L.id);draw()}).catch(()=>{});return false}
function placeChrome(cw,ch,dpr){const L=selL(),del=$s("stDel"),mini=$s("stMini");if(!del)return;updTop();
  if(!L||L.hidden||ST.editing||ST.picking){del.hidden=true;mini.hidden=true;return}
  const k=cw/SW,B=bounds(L,k*dpr),a=(L.rot||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),p=10/k;
  const cx=B.dx+B.hw+p,cy=B.dy-B.hh-p;const X=(L.x+cx*co-cy*si)*k,Y=(L.y+cx*si+cy*co)*k;
  del.hidden=false;del.style.left=clamp(X,14,cw-14)+"px";del.style.top=clamp(Y,14,ch-14)+"px";
  // floating mini toolbar: just above the dock (iPhone / cover screen) or at the top of the canvas (Duo open)
  renderMini(L);const panelOpen=!!ST.tool&&!wide();mini.hidden=ST.gesture||panelOpen;del.hidden=!mini.hidden;if(mini.hidden)return;
  // too wide for the screen (narrow phones, Dutch labels): only the first button keeps its label, then none do
  {const room=(wide()?innerWidth*.7:Math.min(cw,innerWidth-24))-12;mini.classList.remove("tight","tight2");if(mini.offsetWidth>room)mini.classList.add("tight");if(mini.offsetWidth>room)mini.classList.add("tight2")}
  const mh=mini.offsetHeight||46,mw=mini.offsetWidth||220,box=$s("stCanvasBox").getBoundingClientRect();
  let my=10;if(!wide()){const d=$s("stDock").getBoundingClientRect();my=Math.min(ch-mh-10,d.top-box.top-mh-12)}
  // keep clear of the selected layer. Duo open / iPad: sit right above it (or below). iPhone: above the dock, else just above/below the layer
  const ys=[];for(const[px,py]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const qx=B.dx+px*B.hw,qy=B.dy+py*B.hh;ys.push((L.y+qx*si+qy*co)*k)}
  const top=Math.min(...ys)-8,bot=Math.max(...ys)+8,free=y=>y+mh<=top||y>=bot;
  if(wide())my=top-mh-6>=6?top-mh-6:bot+6+mh<=ch-6?bot+6:10;
  if(!free(my)){const lo=wide()?ch-mh-10:my,opts=[top-mh-4,bot+4,10,lo].filter(y=>y>=6&&y+mh<=Math.max(lo+mh,ch-6));my=opts.find(free)??my}
  mini.style.top=my+"px";mini.style.left=clamp((cw-mw)/2,6,cw-mw-6)+"px"}

/* ---------- lines inside a title (while editing it) ---------- */
function toDesign(L,px,py){const a=-(L.rot||0)*Math.PI/180,dx=px-L.x,dy=py-L.y,u=L.s*SW/FRAME;return{x:(dx*Math.cos(a)-dy*Math.sin(a))/u,y:(dx*Math.sin(a)+dy*Math.cos(a))/u}}
function lineAt(L,px,py){const t=ttCache.get(L.id);if(!t||!t.boxes)return -1;const p=toDesign(L,px,py),d=L.d;
  for(let i=d.layers.length-1;i>=0;i--){const Ly=d.layers[i],B=t.boxes[i];if(!B)continue;const a=-(Ly.rotate||0)*Math.PI/180,x=p.x-Ly.x,y=p.y-Ly.y,lx=x*Math.cos(a)-y*Math.sin(a),ly=x*Math.sin(a)+y*Math.cos(a),pad=24;
    if(lx>=-B.l-pad&&lx<=B.r+pad&&ly>=-B.t-pad&&ly<=B.b+pad)return i}return -1}
function drawLineSel(ctx,L,k,dpr){const t=ttCache.get(L.id),i=sel,Ly=L.d.layers[i],B=t&&t.boxes&&t.boxes[i];if(!Ly||!B)return;const u=L.s*SW/FRAME*k,p=8*(dpr||1);
  ctx.save();ctx.translate(L.x*k,L.y*k);ctx.rotate((L.rot||0)*Math.PI/180);ctx.translate(Ly.x*u,Ly.y*u);ctx.rotate((Ly.rotate||0)*Math.PI/180);
  ctx.lineWidth=1.5*(dpr||1);ctx.setLineDash([6*(dpr||1),5*(dpr||1)]);ctx.strokeStyle="rgba(0,0,0,.5)";ctx.strokeRect(-B.l*u-p+1,-B.t*u-p+1,(B.l+B.r)*u+2*p,(B.t+B.b)*u+2*p);
  ctx.strokeStyle="#fff";ctx.strokeRect(-B.l*u-p,-B.t*u-p,(B.l+B.r)*u+2*p,(B.t+B.b)*u+2*p);ctx.restore()}

/* ---------- hit test & gestures ---------- */
function hit(px,py){const cv=$s("stCanvas"),k=cv.clientWidth/SW;
  const over=(L,pad)=>{const B=bounds(L,k*Math.min(2,window.devicePixelRatio||1)),a=-(L.rot||0)*Math.PI/180,dx=px-L.x,dy=py-L.y,lx=dx*Math.cos(a)-dy*Math.sin(a)-B.dx,ly=dx*Math.sin(a)+dy*Math.cos(a)-B.dy;return Math.abs(lx)<=B.hw+pad&&Math.abs(ly)<=B.hh+pad};
  const can=L=>!(L.hidden||L.t==="cut"||(L.t==="stk"&&STK[L.kind]&&STK[L.kind].overlay)||motionPart(L));
  // the layer you're working on keeps the tap, so you can always move it again
  const sel=ST.sel&&S.layers.find(L=>L.id===ST.sel);if(sel&&can(sel)&&sel.t!=="photo"&&over(sel,18))return sel;
  // the grey + of an empty photo slot wins over the template's own text and stickers, but not over things you added on top of it
  for(let i=S.layers.length-1;i>=0;i--){const L=S.layers[i];if(L.hidden||L.t!=="photo"||!L.ph)continue;const B=photoBox(L),r=Math.max(70,Math.min(B.w,B.h)*.2);if(Math.hypot(px-L.x,py-L.y)>r)continue;
    if(S.layers.slice(i+1).some(o=>!o.tp&&o.t!=="photo"&&can(o)&&over(o,0)))break;return L}
  for(let i=S.layers.length-1;i>=0;i--){const L=S.layers[i];if(!can(L))continue;if(over(L,18))return L}return null}
function gestures(){const cv=$s("stCanvas"),pts=new Map();let g=null,lastTap={t:0,id:null};
  const unit=e=>{const r=cv.getBoundingClientRect(),k=SW/r.width;return{x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k}};
  const two=()=>{const [a,b]=[...pts.values()];return{d:Math.hypot(b.x-a.x,b.y-a.y),a:Math.atan2(b.y-a.y,b.x-a.x),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2}};
  cv.addEventListener("pointerdown",e=>{e.preventDefault();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);const u=unit(e);pts.set(e.pointerId,u);
    if(pts.size===1){const L=hit(u.x,u.y);
      if(ST.editing&&(!L||L.id!==ST.editing)){finishEdit();g=null;return}
      if(ST.editing){const i=lineAt(L,u.x,u.y);if(i>=0){if(i!==sel){sel=i;selShown=true;renderLayerChips();renderTool();hapt()}const Ly=L.d.layers[i],q=toDesign(L,u.x,u.y);
          g={mode:"line",L,Ly,sx:q.x,sy:q.y,ox:Ly.x,oy:Ly.y,moved:false,hs:false};draw();return}g=null;return}
      if(!L){const had=!!ST.sel;ST.reframe=null;if(had){ST.sel=null;renderPanel();draw()}
        g=bgSource()&&!ST.editing?{mode:"bg",sx:u.x,sy:u.y,ox:S.bg.ox||0,oy:S.bg.oy||0,snap:JSON.stringify(S),moved:false}:null;return}
      const now=Date.now();if(L.t==="title"&&lastTap.id===L.id&&now-lastTap.t<320){lastTap={t:0,id:null};editTitle(L.id,u);ST.focusText=true;return}
      if(L.t==="photo"&&!L.lock&&!L.ph&&lastTap.id===L.id&&now-lastTap.t<320){lastTap={t:0,id:null};setReframe(ST.reframe===L.id?null:L.id);return}lastTap={t:now,id:L.id};
      if(ST.reframe&&ST.reframe!==L.id)ST.reframe=null;
      if(ST.sel!==L.id){ST.sel=L.id;if(/^(stk|photo|cut)$/.test(L.t)&&ST.tool&&!/^(photo|layers)$/.test(ST.tool))ST.tool="photo";renderPanel()}g=inFrame(L)?{mode:"pan",L,sx:u.x,sy:u.y,px0:L.px||0,py0:L.py||0,snap:JSON.stringify(S),moved:false}:{mode:"drag",L,sx:u.x,sy:u.y,ox:L.x,oy:L.y,snap:JSON.stringify(S),moved:false};ST.gesture=false;draw()}
    else if(pts.size===2){if((g&&g.mode==="bg")||(!selL()&&bgSource()&&!ST.editing)){const t=two();g={mode:"bgpinch",d0:t.d,cx:t.cx,cy:t.cy,z0:S.bg.z||1,ox:S.bg.ox||0,oy:S.bg.oy||0,snap:g?g.snap:JSON.stringify(S),moved:true};ST.gesture=true;return}
      const L=selL()||(g&&g.L);if(!L)return;const t=two();
      // a fixed cell (or a photo being repositioned): pinch zooms the photo inside its frame
      if(inFrame(L)){if(L.ph)return;g={mode:"pzoom",L,d0:t.d,pz0:L.pz||1,snap:g?g.snap:JSON.stringify(S),moved:true};ST.gesture=true;return}
      if(L.lock)return;g={mode:"pinch",L,d0:t.d,a0:t.a,cx:t.cx,cy:t.cy,ox:L.x,oy:L.y,w0:L.w,s0:L.s,r0:L.rot||0,snap:g?g.snap:JSON.stringify(S),moved:true};ST.gesture=true}});
  cv.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const u=unit(e);pts.set(e.pointerId,u);if(!g)return;
    if(g.mode==="line"&&pts.size===1){const q=toDesign(g.L,u.x,u.y),dx=q.x-g.sx,dy=q.y-g.sy;if(!g.moved&&Math.hypot(dx,dy)*g.L.s*SW/FRAME<6)return;if(!g.moved){g.moved=true;snap()}
      g.Ly.x=Math.round(g.ox+dx);g.Ly.y=Math.round(g.oy+dy);ttCache.delete(g.L.id);draw();return}
    if(g.mode==="bg"&&pts.size===1){const dx=u.x-g.sx,dy=u.y-g.sy;if(!g.moved&&Math.hypot(dx,dy)<6)return;g.moved=true;ST.gesture=true;S.bg.ox=g.ox+dx;S.bg.oy=g.oy+dy;draw();return}
    if(g.mode==="bgpinch"&&pts.size===2){const t=two();S.bg.z=clamp(g.z0*t.d/g.d0,1,5);S.bg.ox=g.ox+(t.cx-g.cx);S.bg.oy=g.oy+(t.cy-g.cy);draw();return}
    if(g.mode==="pzoom"&&pts.size===2){const t=two();g.L.pz=clamp(g.pz0*t.d/g.d0,1,3);draw();return}
    if(g.mode==="pan"&&pts.size===1){const dx=u.x-g.sx,dy=u.y-g.sy;if(!g.moved&&Math.hypot(dx,dy)<6)return;g.moved=true;ST.gesture=true;const o=IMG.get(g.L.key),B=photoBox(g.L);
      if(o){const f=Math.max(B.w/o.w,B.h/o.h)*(g.L.pz||1),mx=(o.w*f-B.w)/2,my=(o.h*f-B.h)/2;g.L.px=mx>1?clamp(g.px0+dx/mx,-1,1):0;g.L.py=my>1?clamp(g.py0+dy/my,-1,1):0}draw();return}
    if(g.mode==="drag"&&pts.size===1){const dx=u.x-g.sx,dy=u.y-g.sy;if(!g.moved&&Math.hypot(dx,dy)<6)return;g.moved=true;ST.gesture=true;let nx=g.ox+dx;guide=Math.abs(nx-SW/2)<14;if(guide)nx=SW/2;g.L.x=clamp(nx,-SW*.3,SW*1.3);g.L.y=clamp(g.oy+dy,-SH*.2,SH*1.2);draw()}
    else if(g.mode==="pinch"&&pts.size===2){const t=two(),f=clamp(t.d/g.d0,.15,8);
      if(g.L.t!=="title")g.L.w=clamp(g.w0*f,SW*.08,SW*2.2);else g.L.s=clamp(g.s0*f,.12,3.2);
      let r=g.r0+(t.a-g.a0)*180/Math.PI;r=((r+180)%360+360)%360-180;for(const s of[0,90,-90,180,-180])if(Math.abs(r-s)<4)r=s;g.L.rot=r;
      g.L.x=g.ox+(t.cx-g.cx);g.L.y=g.oy+(t.cy-g.cy);draw()}});
  const end=e=>{pts.delete(e.pointerId);if(ST.focusText){ST.focusText=false;focusWords()}if(pts.size===0&&g&&g.L&&g.L.ph&&!g.moved&&(g.mode==="pan"||g.mode==="drag")){const L=g.L;g=null;slotFill(L);return}if(pts.size===0&&g&&g.mode==="bg"&&!g.moved&&S.bg.ph&&S.bg.type==="photo"&&(sp=>Math.hypot(g.sx-SW*sp[0],g.sy-SH*sp[1])<SW*.16)(S.bg.phx?[S.bg.phx,S.bg.phy||BGB.y]:bgPhSpot())){g=null;slotFill("bg");return}if(pts.size===0&&g&&g.mode==="line"){if(g.moved){renderTool(true);updTop()}g=null;draw();return}if(pts.size===0){if(g&&g.moved){if(g.mode==="bg"||g.mode==="bgpinch")clampBg();ST.hist.push(g.snap);if(ST.hist.length>60)ST.hist.shift();ST.fut=[];ST.gesture=false;guide=false;changed();
      if(ST.tool)renderPanel()}g=null;ST.gesture=false;guide=false;draw()}
    else if(pts.size===1&&g&&g.mode==="bgpinch"){const [u]=[...pts.values()];g={mode:"bg",sx:u.x,sy:u.y,ox:S.bg.ox,oy:S.bg.oy,snap:g.snap,moved:true}}
    else if(pts.size===1&&g&&g.mode==="pzoom"){const [u]=[...pts.values()];g={mode:"pan",L:g.L,sx:u.x,sy:u.y,px0:g.L.px||0,py0:g.L.py||0,snap:g.snap,moved:true}}
    else if(pts.size===1&&g&&g.mode==="pinch"){const [u]=[...pts.values()];g={mode:"drag",L:g.L,sx:u.x,sy:u.y,ox:g.L.x,oy:g.L.y,snap:g.snap,moved:true}}};
  cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);
  cv.addEventListener("wheel",e=>{const L=selL();if(!L){if(!bgSource())return;e.preventDefault();S.bg.z=clamp((S.bg.z||1)*Math.exp(-e.deltaY*.0015),1,5);draw();clearTimeout(ST.wt);ST.wt=setTimeout(()=>{clampBg();changed()},300);return}e.preventDefault();const f=Math.exp(-e.deltaY*.0015);if(L.t!=="title")L.w=clamp(L.w*f,SW*.08,SW*2.2);else L.s=clamp(L.s*f,.12,3.2);draw();clearTimeout(ST.wt);ST.wt=setTimeout(()=>changed(),300)},{passive:false})}

/* ---------- UI ---------- */
function build(){if($s("storyEd"))return;
  const el=document.createElement("div");el.className="storyEd hidden";el.id="storyEd";el.setAttribute("role","dialog");el.setAttribute("aria-label","Story editor");
  el.innerHTML=`
  <div class="sStageCol"><div class="sCanvasWrap" id="stCanvasWrap"><div class="sCanvasBox" id="stCanvasBox"><canvas id="stCanvas" aria-label="Your story"></canvas><button class="sPlay hidden" id="stPlay" aria-label="Play animation">${svg("play",2.2)}</button><button class="sMAdd hidden" id="stMAdd">${svg("photo",2)}<span>Add your photos</span></button>
    <button class="sDel" id="stDel" hidden aria-label="Delete layer"><svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>
    <div class="sMini" id="stMini" hidden role="toolbar" aria-label="Layer tools"></div>
    <button class="sSlotBtn" id="stSlot" hidden>${svg("plus",2.4)}<span>Add your photo</span></button>
    <button class="sEmpty" id="stEmpty" hidden><span class="sEmptyIc">${svg("photo",1.7)}</span><b>Add your photo</b><small>It fills your whole story, just like in Instagram</small></button>
  </div></div></div>
  <div class="sSide">
    <header class="sTop">
      <div class="sSeg sGlass" role="tablist" aria-label="Mode"><button role="tab" aria-selected="false" id="stToSticker"><span class="lg">Typo Templates</span><span class="sm">Typo</span></button><button role="tab" aria-selected="true" class="on"><span class="lg">Story Builder</span><span class="sm">Story</span></button></div>
      <span class="sFlex"></span>
      <button class="sBtn sGlass" id="stUndo" aria-label="Undo" disabled>${svg("undo",2.1)}</button>
      <button class="proPill sPro" id="stPro" aria-label="Get Studio Typo Pro"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="3.5" cy="8" r="1.75"/><circle cx="12" cy="4.6" r="1.75"/><circle cx="20.5" cy="8" r="1.75"/><path d="M3.3 9.2Q6.3 12.9 8.2 12.5Q9.7 12.2 12 6.2Q14.3 12.2 15.8 12.5Q17.7 12.9 20.7 9.2L18.9 16.4Q18.7 17.3 17.8 17.3H6.2Q5.3 17.3 5.1 16.4Z"/><rect x="5.6" y="18.7" width="12.8" height="2.5" rx=".7"/></svg><span class="sProL" id="stProL">GET PRO</span></button>
      <button class="sSave" id="stSave" aria-label="Save story">${svg("down",2.2)}<span class="sSaveL">Save</span><i class="sLock" id="stLock">${svg("lock",2.6)}</i></button>
    </header>
    <div class="sGrab" id="stGrab" hidden aria-hidden="true"></div>
    <section class="sPanel" id="stPanel" hidden></section>
    <section class="sPanel sEdit" id="stEdit" hidden aria-label="Edit text"><div class="sEdChips" id="stEdChips" hidden></div><div class="sEdBody" id="stEdBody"></div></section>
    <div class="sEdTip" id="stEdTip" hidden>Tap a line on your story, then pick a tool</div>
    <section class="sPanel sLib" id="stLib" hidden aria-label="Library"><div class="sHead"><b>Add a design</b><button class="sChip" id="stLibClose">Close</button></div><div id="stLibHost"></div></section>
    <nav class="sDock sGlass" id="stDock" aria-label="Story tools">
      <div class="sDockTools">${[["tpl","Templates"],["bg","Background","Backdrop"],["photo","Stickers"],["text","Text"],["fx","Effects"],["layers","Layers"]].map(([k,l,sm])=>`<button data-tool="${k}" aria-pressed="false" aria-label="${l}">${svg(k==="photo"?"stk":k)}<span class="lg">${l}</span><span class="sm">${sm||l}</span></button>`).join("")}</div>
      <div class="sDockEdit" id="stDockEdit" hidden><button class="sDone" id="stDone">${svg("check",2.4)}<span>Done</span></button><div class="sEdNav" id="stEdNav"></div></div>
    </nav>
  </div>`;
  document.body.appendChild(el);
  $s("stToSticker").onclick=close;$s("stUndo").onclick=undoS;
  $s("stDone").onclick=()=>{hapt();finishEdit()};$s("stLibClose").onclick=()=>{hapt();stopPick()};
  $s("stEdNav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();if(b.dataset.gk){hapt();setToolGrp(b.dataset.gk);renderPanel();draw()}});
  $s("stSave").onclick=()=>exportStory("save");$s("stPro").onclick=()=>{hapt("LIGHT");openPaywall()};$s("stPlay").onclick=e=>{e.stopPropagation();playMotion()};$s("stMAdd").onclick=e=>{e.stopPropagation();hapt("LIGHT");setTool("photo")};
  $s("stDock").addEventListener("click",e=>{const b=e.target.closest("button[data-tool]");if(!b)return;hapt();setTool(ST.tool===b.dataset.tool&&!wide()?null:b.dataset.tool)});
  $s("stDel").addEventListener("click",e=>{e.stopPropagation();const L=selL();if(!L)return;snapS();S.layers=S.layers.filter(x=>x!==L);ST.sel=null;toast("Deleted · tap ↶ to undo");changed();renderPanel()});
  $s("stEmpty").onclick=addBgPhoto;$s("stSlot").onclick=e=>{e.stopPropagation();hapt();slotFill()};
  $s("stMini").addEventListener("click",e=>{const b=e.target.closest("button[data-a]");if(!b)return;e.stopPropagation();miniAction(b.dataset.a)});
  $s("stPanel").addEventListener("click",panelClick);$s("stPanel").addEventListener("input",panelInput);$s("stPanel").addEventListener("change",panelChange);
  gestures();grabber();
  if(window.ResizeObserver)new ResizeObserver(()=>draw()).observe($s("stCanvasWrap"));
  WIDE.addEventListener&&WIDE.addEventListener("change",()=>{if(ST.open){if(wide()&&!ST.tool)ST.tool="bg";renderPanel();draw()}});
}
const wide=()=>WIDE.matches;
function updTop(){if(!$s("stUndo"))return;$s("stUndo").disabled=ST.editing?!hist.length:!ST.hist.length;$s("stLock").hidden=canUse()||!storyNeedsPro();const pb=$s("stPro");if(pb){const pro=isPro();pb.classList.toggle("isPro",pro);$s("stProL").textContent=(window.tr||String)(pro?"PRO":"GET PRO");pb.setAttribute("aria-label",(window.tr||String)(pro?"Studio Typo Pro is active":"Get Studio Typo Pro"))}}
function syncEmpty(){syncSlot();const e=$s("stEmpty");if(e)e.hidden=!!bgSource()||S.layers.some(L=>L.t==="photo")||S.bg.type!=="gradient"||!!ST.editing}
function setTool(t){ST.tool=t;setTimeout(syncSlot);if(t)ST.lastTool=t;renderPanel();draw()}
function renderMini(L){const m=$s("stMini");const key=L.id+L.t+(L.shadow?1:0)+(L.glow?1:0)+(L.paper?1:0)+(L.kind||"")+(ST.reframe===L.id?"r":"")+(L.ph?"p":"");if(m.dataset.k===key)return;m.dataset.k=key;
  // labels translated here (not later by the i18n observer), so the bar is measured at its real width
  const b=(a,ic,l,on)=>`<button data-a="${a}"${on?' class="on"':""}>${svg(ic)}<span>${(window.tr||String)(l)}</span></button>`;
  const i=(a,ic,l)=>`<button data-a="${a}" class="io" aria-label="${l}">${svg(ic)}</button>`;
  if(L.t==="stk"){m.innerHTML=b("sedit","edit",STK[L.kind]&&Object.keys(STK[L.kind].f).length?"Edit":"Colour")+b("shadow","shadow","Shadow",L.shadow)+i("dup","copy","Duplicate")+i("front","front","Bring to front")+i("back","back","Send to back")+DEL_B();return}
  m.innerHTML=L.t==="photo"&&L.cutout?b("paper","cut","Paper edge",!!L.paper)+b("shadow","shadow","Shadow",L.shadow)+i("front","front","Bring to front")+i("back","back","Send to back")
    :L.t==="photo"?b("frame","frame","Frame")+b("crop","crop","Crop")+(L.lock||L.ph||L.cutout?"":b("reframe",ST.reframe===L.id?"check":"move",ST.reframe===L.id?"Done":L.slot?"Move frame":"Move",ST.reframe===L.id))+b("shadow","shadow","Shadow",L.shadow)+i("front","front","Bring to front")+(L.lock||L.ph?i("back","back","Send to back"):"")
    :b("edit","edit","Edit text")+b("glow","glow","Glow",!!L.glow)+i("dup","copy","Duplicate")+i("front","front","Bring to front")+i("back","back","Send to back");m.innerHTML+=DEL_B()}
/* delete sits in the tool bar (so the bar never covers it); the red corner × only shows while the bar is hidden */
const DEL_B=()=>`<button data-a="del" class="io del" aria-label="Delete layer">${svg("trash")}</button>`;
function miniAction(a){const L=selL();if(!L)return;hapt();
  if(a==="del"){$s("stDel").click();return}
  if(a==="frame"||a==="crop"){setTool("photo");setTimeout(()=>{const s=$s("stPanel").querySelector(a==="crop"?"[data-sec=aspect]":"[data-sec=frame]");s&&s.scrollIntoView({block:"nearest"})},30);return}
  if(a==="reframe"){setReframe(ST.reframe===L.id?null:L.id);return}
  if(a==="edit"){editTitle(L.id);return}
  if(a==="sedit"){setTool("photo");return}
  snapS();
  if(a==="shadow"){L.shadow=!L.shadow;$s("stMini").dataset.k=""}
  if(a==="paper"){L.paper=!L.paper;$s("stMini").dataset.k=""}
  if(a==="glow"){L.glow=L.glow?null:"#FFC982";$s("stMini").dataset.k=""}
  else if(a==="front"){S.layers=S.layers.filter(x=>x!==L);S.layers.push(L)}
  else if(a==="back"){S.layers=S.layers.filter(x=>x!==L);S.layers.unshift(L)}
  else if(a==="dup"){const n=JSON.parse(JSON.stringify(L));n.id=uidS();n.x+=40;n.y+=60;S.layers.push(n);ST.sel=n.id}
  changed();renderPanel()}

function thumbOf(key){const o=IMG.get(key);if(!o)return"";if(!o.thumb){const c=cover(o.src,o.w,o.h,96,128);o.thumb=c.toDataURL("image/jpeg",.7)}return o.thumb}
function row(label,inner,sec){return`<div class="sRow"${sec?` data-sec="${sec}"`:""}>${label?`<div class="sLabel">${label}</div>`:""}${inner}</div>`}
function chip(l,on,attrs){return`<button class="sChip${on?" on":""}" ${attrs}>${l}</button>`}
const hex6=c=>/^#[0-9a-f]{6}$/i.test(c||"")?c.toLowerCase():/^#[0-9a-f]{3}$/i.test(c||"")?("#"+[...c.slice(1)].map(x=>x+x).join("")).toLowerCase():"#ffffff";
const pickDot=(k,v)=>`<label class="sDot pick" aria-label="Pick any colour"><input type="color" value="${hex6(v)}" data-k="${k}"></label>`;
function slider(label,name,v,min,max,step,fmt){return`<label class="sSlide"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-k="${name}"><output>${fmt(v)}</output></label>`}
function openSheet(){return["stPanel","stEdit","stLib"].map($s).find(x=>x&&!x.hidden)}
function placeGrab(){const g=$s("stGrab");if(!g)return;const el=openSheet();if(!el||wide()){g.hidden=true;return}
  if(ST.sheetH){el.style.height=ST.sheetH+"px";el.style.maxHeight="none"}else{el.style.height="";el.style.maxHeight="";if(el.id==="stPanel")fitTplPanel(el)}
  g.hidden=false;requestAnimationFrame(()=>{const r=el.getBoundingClientRect(),o=$s("storyEd").getBoundingClientRect();g.style.top=(r.top-o.top)+"px";g.style.left=(r.left-o.left)+"px";g.style.width=r.width+"px"})}
/* drag the panel by its grabber (or its title row): taller, shorter, or all the way down to close */
function grabber(){const ed=$s("storyEd");let d=null;
  const start=(e,el)=>{d={y:e.clientY,h:el.getBoundingClientRect().height,el,id:e.pointerId,moved:false};ed.classList.add("dragging")};
  $s("stGrab").addEventListener("pointerdown",e=>{const el=openSheet();if(!el)return;e.preventDefault();e.currentTarget.setPointerCapture&&e.currentTarget.setPointerCapture(e.pointerId);start(e,el)});
  ed.addEventListener("pointerdown",e=>{if(d||wide())return;const head=e.target.closest(".sHead,.sEdHead");if(!head||e.target.closest("button,input,textarea,select,label"))return;const el=openSheet();if(!el||!el.contains(head))return;start(e,el)});
  const max=()=>{const top=$s("stDock")?($s("stDock").getBoundingClientRect().top-12):innerHeight-100,hd=document.querySelector("#storyEd .sTop"),hb=hd?hd.getBoundingClientRect().bottom+10:80;return Math.max(220,top-hb)};
  ed.addEventListener("pointermove",e=>{if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y;if(!d.moved&&Math.abs(dy)<4)return;d.moved=true;
    const h=Math.min(max(),Math.max(60,d.h-dy));d.el.style.height=h+"px";d.el.style.maxHeight="none";placeGrab.raf||(placeGrab.raf=requestAnimationFrame(()=>{placeGrab.raf=0;const g=$s("stGrab"),r=d&&d.el.getBoundingClientRect(),o=ed.getBoundingClientRect();if(r)g.style.top=(r.top-o.top)+"px"}))},{passive:true});
  const end=e=>{if(!d||e.pointerId!==d.id)return;const el=d.el,moved=d.moved;d=null;ed.classList.remove("dragging");if(!moved)return;
    const h=el.getBoundingClientRect().height;
    if(h<130){ST.sheetH=0;el.style.height="";el.style.maxHeight="";if(ST.editing)finishEdit();else if(ST.picking)stopPick();else setTool(null);hapt();return}
    const snaps=[.4,.65,1].map(f=>Math.round(max()*f));ST.sheetH=snaps.reduce((a,b)=>Math.abs(b-h)<Math.abs(a-h)?b:a);hapt();placeGrab()};
  ed.addEventListener("pointerup",end);ed.addEventListener("pointercancel",end)}
/* a re-render rebuilds the panel HTML: keep every sideways list (photos, colours, chips) where it was scrolled to */
function renderPanel(){if(window.colorPickerIn&&colorPickerIn($s("stPanel"))){whenColorClosed(renderPanel);return}const p=$s("stPanel"),key=e=>e.className+"|"+(e.id||""),was=new Map(),tool=ST.tool;
  if(p)p.querySelectorAll("*").forEach(e=>{if(e.scrollLeft>0){const k=key(e),a=was.get(k)||[];a.push(e.scrollLeft);was.set(k,a)}});
  renderPanel0();try{syncPlay()}catch(e){}if(!p||!was.size||ST.tool!==tool)return;const seen=new Map();
  p.querySelectorAll("*").forEach(e=>{const k=key(e);if(!was.has(k))return;const i=seen.get(k)||0;seen.set(k,i+1);const v=was.get(k)[i];if(v)e.scrollLeft=v})}
/* iPhone and Duo closed (not Duo open, not iPad): templates scroll sideways in one row (the next tile peeks in, so you see there is more); the category label follows the scroll */
const STRIP=matchMedia("(max-width: 599px) and (max-aspect-ratio: 1/1)"),strip=()=>STRIP.matches&&!wide();
STRIP.addEventListener&&STRIP.addEventListener("change",()=>{if(ST.open&&ST.tool==="tpl")renderPanel()});
function tplStrip(p){if(!strip())return;const grs=[...p.children].filter(e=>e.classList.contains("sTplGrp"));if(!grs.length)return;
  // the category in view sits next to the "Templates" title (one line instead of two), so the story keeps more room
  const lbl=document.createElement("div"),row=document.createElement("div");lbl.className="sTplGrp sTplLbl";row.className="sTplRow";const hd=p.querySelector(":scope>.sHead");
  if(hd&&hd.querySelector("b")){hd.classList.add("sHeadTpl");hd.querySelector("b").after(lbl);grs[0].before(row)}else grs[0].before(lbl,row);
  for(const g of grs){const n=g.nextElementSibling;
    if(n&&n.classList.contains("sTpls"))n.classList.add("sTplSet");
    else if(n&&n.classList.contains("sOwnRow")){n.className="sTplSet sOwnSet";n.querySelectorAll("button").forEach(b=>b.classList.add("sOwnTile"))}
    else continue;
    n.dataset.gl=g.textContent;if(g.dataset.g!=null)n.dataset.g=g.dataset.g;row.appendChild(n);g.remove()}
  const sync=()=>{const x=row.getBoundingClientRect().left+row.clientWidth*.34;let cur=row.firstElementChild;for(const c of row.children)if(c.getBoundingClientRect().left<=x)cur=c;if(cur&&lbl.textContent!==cur.dataset.gl)lbl.textContent=cur.dataset.gl;row.classList.toggle("atEnd",row.scrollLeft+row.clientWidth>=row.scrollWidth-4)};
  lbl.textContent=row.firstElementChild?row.firstElementChild.dataset.gl:"";row.addEventListener("scroll",sync,{passive:true})}
/* iPhone (narrow, floating sheet): the Templates sheet shows one row of three, so more of the story stays visible (drag the grabber up for more) */
function fitTplPanel(p){p=p||$s("stPanel");if(!p||p.hidden)return;const row=p.querySelector(".sTplRow");if(row&&row.clientWidth>0)row.style.setProperty("--tw",Math.floor((row.clientWidth-36)/3.28*100)/100+"px");if(ST.sheetH)return;p.style.maxHeight="";if(ST.tool!=="tpl"||wide()||innerWidth>=600)return;const b=p.querySelector(".sTpl");if(!b)return;
  const cs=getComputedStyle(p),top=p.getBoundingClientRect().top-p.scrollTop,h=Math.floor(b.getBoundingClientRect().bottom-top+Math.min(parseFloat(cs.paddingBottom)||0,parseFloat(getComputedStyle(b.parentNode).rowGap)||10));if(h>120)p.style.maxHeight=h+"px"}
addEventListener("resize",()=>{if(ST.open&&ST.tool==="tpl")fitTplPanel()});
/* 2.1 tool bar: a pill slides to the chosen tool (floating dock only) */
function movePill(){const tools=document.querySelector("#storyEd .sDockTools");if(!tools)return;let pill=tools.querySelector(".sDockPill");
  if(!pill){pill=document.createElement("i");pill.className="sDockPill";pill.setAttribute("aria-hidden","true");tools.prepend(pill)}
  const b=tools.querySelector("button.on"),use=!wide();tools.classList.toggle("pill",use);if(!use||!b||tools.hidden){pill.classList.remove("show");return}
  const first=!pill.classList.contains("show");if(first)pill.style.transition="none";
  pill.style.width=b.offsetWidth+"px";pill.style.transform=`translateX(${b.offsetLeft}px)`;pill.classList.add("show");if(first){void pill.offsetWidth;pill.style.transition=""}}
addEventListener("resize",()=>{const pl=document.querySelector("#storyEd .sDockPill");if(pl)pl.classList.remove("show");if(ST.open)movePill()});
/* reopening Templates: go back to where you were scrolled, and make sure the template you picked is in view */
function tplRestore(p){const row=p.querySelector(".sTplRow"),pos=ST.tplPos||{},on=p.querySelector(".sTpl.on");
  if(row&&pos.left)row.scrollLeft=pos.left;if(pos.top)p.scrollTop=pos.top;
  if(on){const sc=row&&row.contains(on)?row:p,r=on.getBoundingClientRect(),q=sc.getBoundingClientRect();
    if(sc===row){if(r.left<q.left||r.right>q.right)row.scrollLeft+=r.left-q.left-(q.width-r.width)/2}
    else if(r.top<q.top||r.bottom>q.bottom)p.scrollTop+=r.top-q.top-12}
  const save=()=>{if(ST.tool==="tpl")ST.tplPos={top:p.scrollTop,left:row?row.scrollLeft:0}};save();
  if(row)row.addEventListener("scroll",save,{passive:true});if(!p._tplSave){p._tplSave=1;p.addEventListener("scroll",()=>{if(ST.tool==="tpl"&&p.querySelector(".sTpl"))ST.tplPos=Object.assign(ST.tplPos||{},{top:p.scrollTop})},{passive:true})}}
function renderPanel0(){setTimeout(()=>{placeGrab();if(typeof syncGlass==="function")syncGlass()});const p=$s("stPanel");if(!p)return;
  const ed=!!ST.editing;if(wide()&&!ed&&!ST.picking&&!ST.tool)ST.tool=ST.lastTool||"bg";$s("stEdit").dataset.g=toolGrp||"";$s("stEdit").hidden=!ed||(!wide()&&!toolGrp);$s("stEdTip").hidden=!ed||wide()||!!toolGrp;$s("stDockEdit").hidden=!ed;document.querySelector("#storyEd .sDockTools").hidden=ed;$s("stLib").hidden=!ST.picking;syncEmpty();
  if(ed||ST.picking){p.hidden=true;return}
  document.querySelectorAll("#stDock button").forEach(b=>{const on=b.dataset.tool===ST.tool;if(on&&!b.classList.contains("on")&&b.dataset.tool){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});movePill();
  if(!ST.tool){p.hidden=true;return}p.hidden=false;p.style.maxHeight="";let h="";const t=ST.tool,L=selL();
  if(t==="tpl"){h+=`<div class="sHead"><b>Templates</b><span class="sSub">Tap one to start your story</span></div>${placeRow()}${[["val","Valentine's"]].concat(nyePromo()?[["ny","New Year\u2019s Eve"],["xmas","Christmas"]]:[["xmas","Christmas"],["ny","New Year"]],[["trip","Travel tips"],["ski","Wintersport"],["fit","Workout"],["","Everyday"]]).filter(([g])=>sTpls().some(x=>(x.grp||"")===g)).map(([g,gl])=>`<div class="sTplGrp" data-g="${g}">${gl}</div><div class="sTpls">${sTpls().map((x,i)=>(x.grp||"")!==g?"":`<button class="sTpl${S.tpl===x.id?" on":""}" data-tpl="${i}"><canvas width="216" height="384" data-tplth="${i}"></canvas>${x.drop?`<i class="sTplNew">New</i>`:""}${x.motion?`<i class="sTplMove">${svg("play",2)}Video</i>`:""}${tplPro(x.id)&&!canUse()?`<i class="sTplLock" aria-label="Pro">${svg("lock",2.2)}</i>`:""}<span>${x.name}</span></button>`).join("")}</div>`).join("")}${myTplHtml()}`;
    // keep the templates you were looking at in place (the Place row appears/disappears above them)
    const fresh=!p.querySelector(".sTpl");
    const pr=p.getBoundingClientRect().top,vis=[...p.querySelectorAll(".sTpl")].find(b=>b.getBoundingClientRect().bottom>pr+4),aid=vis&&vis.dataset.tpl,aoff=vis?vis.getBoundingClientRect().top-pr:0;
    p.innerHTML=h;tplStrip(p);fitTplPanel(p);if(aid!=null){const nb=p.querySelector(`.sTpl[data-tpl="${aid}"]`);if(nb)p.scrollTop+=nb.getBoundingClientRect().top-p.getBoundingClientRect().top-aoff}
    if(fresh)tplRestore(p);
    const keep=p.scrollTop,back=()=>{if(ST.tool==="tpl"&&Math.abs(p.scrollTop-keep)>2)p.scrollTop=keep};requestAnimationFrame(back);setTimeout(back,120);tplThumbs();return}
  if(t==="bg"){const b=S.bg;h+=`<div class="sHead"><b>Background</b><div class="sChips">${chip("Photo",b.type==="photo",'data-bgt="photo"')}${chip("Colour",b.type==="color",'data-bgt="color"')}${chip("Gradient",b.type==="gradient",'data-bgt="gradient"')}</div></div>`;
    if(b.type==="photo"){const fp=firstPhoto();let th="";
      if(fp)th+=`<button class="sThumb${b.photo==="copy"?" on":""}" data-bgp="copy" aria-label="Blurred copy of your photo"><img src="${thumbOf(fp.key)}" alt=""><i>Blur copy</i></button>`;
      [...new Set([S.bg.photo,...S.layers.filter(x=>x.t==="photo").map(x=>x.key)])].filter(k=>k&&k!=="copy"&&!k.startsWith("b:")&&IMG.has(k)).forEach(k=>{th+=`<button class="sThumb${b.photo===k?" on":""}" data-bgp="${k}"><img src="${thumbOf(k)}" alt=""></button>`});
      BUNDLED.forEach(n=>{th+=`<button class="sThumb${b.photo==="b:"+n?" on":""}" data-bgp="b:${n}"><img src="/img/th-${n}.jpg?v=3" alt=""></button>`});
      th=`<button class="sThumb add" data-act="bgUpload" aria-label="Upload your photo">${svg("plus",2)}</button>`+th;
      h+=row("",`<div class="sStrip">${th}</div>`)+slider("Blur","blur",b.blur,0,40,1,v=>v)+slider("Dim","dim",Math.round(b.dim*100),0,70,1,v=>v+"%")}
    else if(b.type==="color"){h+=row("",`<div class="sSw">${COLORS.map(c=>`<button class="sDot${b.color===c?" on":""}" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}<label class="sDot pick" aria-label="Pick a colour"><input type="color" value="${b.color}" data-k="color"></label></div>`)}
    else{h+=row("",`<div class="sSw">${GRADS.map((g,i)=>`<button class="sDot gr${b.grad===i?" on":""}" data-grad="${i}" style="background:linear-gradient(160deg,${g[0]},${g[1]})" aria-label="Gradient ${i+1}"></button>`).join("")}</div>`)+slider("Dim","dim",Math.round(b.dim*100),0,70,1,v=>v+"%")}}
  else if(t==="photo"&&L&&L.t==="stk"){const def=STK[L.kind];
    h+=`<div class="sHead"><b>${def.name}</b><div class="sChips">${chip(svg("plus",2)+"Add",false,'data-act="stkAll"')}${chip(svg("copy")+"Duplicate",false,'data-act="dupS"')}${chip(svg("trash")+"Delete",false,'data-act="del" class="warn"')}</div></div>`;
    Object.keys(def.f).forEach(n=>{const v=String(L.f[n]==null?"":L.f[n]).replace(/&/g,"&amp;").replace(/</g,"&lt;");const big=def.big.includes(n)||/\n/.test(L.f[n]);
      h+=row(STK_FIELDS[n]||n,big?`<textarea class="sInp sTa" rows="${n==="text"&&L.kind==="note"?4:2}" data-k="f:${n}">${v}</textarea>`:`<input class="sInp sTx" maxlength="60" value="${v.replace(/"/g,"&quot;")}" data-k="f:${n}">`)});
    const sw=(a,b,c)=>[...new Set([b,c,...a].filter(Boolean))];if(def.paper)h+=row(L.kind==="tape"?"Colour":"Paper",`<div class="sSw">${sw(PAPERS,def.paper,L.paper).map(c=>`<button class="sDot${L.paper===c?" on":""}" data-paper="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}${pickDot("paper",L.paper)}</div>`);
    if(!def.noInk&&!["frame","tape"].includes(L.kind))h+=row("Ink",`<div class="sSw">${sw(INKS,def.ink,L.ink).map(c=>`<button class="sDot${L.ink===c?" on":""}" data-ink="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}${pickDot("ink",L.ink)}</div>`);
    h+=`<div class="sRow sTogRow"><span>${svg("shadow")}Shadow</span><button class="sTog${L.shadow?" on":""}" role="switch" aria-checked="${L.shadow}" data-act="shadow" aria-label="Shadow"><i></i></button></div>`}
  else if(t==="photo"&&motionPlayable()){h+=motionPanel()}
  else if(t==="photo"){
    if(L&&L.t==="photo"){h+=`<div class="sHead"><b>Photo sticker</b><div class="sChips">${nativeCut()&&!L.cutout?chip(svg("cut")+(ST.cutting?"Cutting…":"Cut out"),false,'data-act="cutSel"'):""}${chip(svg("swap")+"Replace",false,'data-act="replace"')}${chip(svg("trash")+"Delete",false,'data-act="del" class="warn"')}</div></div>`;
      if(L.cutout)h+=`<p class="sHint">Cut-out: only the person is kept. Pinch to resize, twist to rotate, and move it up or down under Layers.</p><div class="sRow sTogRow"><span>${svg("cut")}Paper edge</span><button class="sTog${L.paper?" on":""}" role="switch" aria-checked="${!!L.paper}" data-act="paper" aria-label="Paper edge"><i></i></button></div>`;
      if(!L.cutout&&!L.lock)h+=row("Frame",`<div class="sFrames">${FRAMES.map(([v,l])=>`<button class="sFrame f-${v}${L.frame===v?" on":""}" data-frame="${v}"><span><img src="${thumbOf(L.key)}" alt=""></span>${l}</button>`).join("")}</div>`,"frame");
      if(!L.cutout&&!L.lock)h+=row("Crop",`<div class="sChips wrap">${ASPECTS.map(([v,l])=>chip(l,(L.aspect||"orig")===v,`data-asp="${v}"`)).join("")}</div>`,"aspect");
      if(!L.ph&&!L.cutout){const rf=ST.reframe===L.id;h+=row("Photo in frame",`<div class="sChips wrap">${L.lock?"":chip(svg(rf?"check":"move")+(rf?"Done":L.slot?"Move frame":"Reposition"),rf,'data-act="reframe"')}${chip("Reset",false,'data-act="reframe0"')}</div>${L.slot||L.lock?(rf?'<p class="sHint">Drag to move the whole frame.</p>':'<p class="sHint">Drag to position your photo, pinch or use Zoom to zoom in.</p>'):(rf?'<p class="sHint">Drag the photo to move it inside the frame.</p>':"")}`+slider("Zoom","pz",Math.round((L.pz||1)*100),100,300,5,v=>v+"%"),"reframe")}
      h+=`<div class="sRow sTogRow"><span>${svg("shadow")}Shadow</span><button class="sTog${L.shadow?" on":""}" role="switch" aria-checked="${L.shadow}" data-act="shadow" aria-label="Shadow"><i></i></button></div>`;
      if(L.frame==="color"||L.frame==="oval"||L.frame==="heart"){const cur=L.rim||(L.frame==="oval"?"#F3E6CF":L.frame==="heart"?"#F6F0E6":"#F2B940");h+=row("Frame colour",`<div class="sSw">${[...new Set([cur,"#F2B940","#F3E6CF","#FFFFFF","#111111","#C4452F","#23704A","#23336B","#F09AA3"])].map(c=>`<button class="sDot${cur===c?" on":""}" data-rim="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}${pickDot("rim",cur)}</div>`)}
      if(L.frame==="polaroid")h+=row("Caption",`<input class="sInp" maxlength="40" placeholder="Write on the polaroid…" value="${(L.cap||"").replace(/"/g,"&quot;")}" data-k="cap">`)}
    else{const ph=S.layers.filter(x=>x.t==="photo");h+=`<div class="sHead"><b>Stickers</b><span class="sSub">Stickers and extra photos on your story</span></div>`;
      /* 2.1: the sticker catalog is back (it was hidden in 2.0), on this tab, now called Stickers; photo stickers come first */
      if(SHOW_STK_CATALOG){if(ST.stkCat!=="photos"&&!STK_CATS.some(([c])=>c===ST.stkCat))ST.stkCat="photos";h+=`<div class="sChips sCats">${chip("Photos",ST.stkCat==="photos",`data-stkcat="photos"`)}${STK_CATS.map(([c,l])=>chip(l,ST.stkCat===c,`data-stkcat="${c}"`)).join("")}</div>`}
      h+=`<div class="sLabel sStkSec" data-sec="photos">Photo stickers</div>`;
      h+=`<div class="sStrip">${ph.map(x=>`<button class="sThumb" data-selp="${x.id}"><img src="${thumbOf(x.key)}" alt=""></button>`).join("")}<button class="sThumb add big" data-act="addPhoto">${svg("plus",2)}<i>Photo sticker</i></button>${nativeCut()?`<button class="sThumb add big" data-act="addCut">${svg(ST.cutting?"check":"cut",2)}<i>${ST.cutting?"Cutting out…":"Cut-out sticker"}</i></button>`:""}</div>`;
      h+=`<p class="sHint">${ph.length?"Tap a photo sticker on your story to frame, crop or move it. Pinch to resize, twist to rotate.":"Add an extra photo on top of your story, like a sticker. Your main photo is set under Background."}${nativeCut()?" A cut-out sticker keeps only the person, so you can stand in front of the text.":""}</p>`;
      if(SHOW_STK_CATALOG)h+=STK_CATS.map(([c,l])=>`<section class="sStkSec" data-sec="${c}"><div class="sLabel">${l}</div><div class="sStk">${stkOf(c).map(k=>`<button class="sStkBtn" data-stk="${k}"><span data-stkth="${k}"></span><i>${STK[k].name}</i></button>`).join("")}</div></section>`).join("")}}
  else if(t==="text"){h+=`<div class="sHead"><b>Text</b></div>`;
    if(L&&L.t==="title")h+=`<div class="sBig"><button class="sBigBtn pri" data-act="editT">${svg("edit")}<span><b>Edit this text</b><small>Change words, fonts and colours</small></span></button><button class="sBigBtn" data-act="dupT">${svg("copy")}<span><b>Duplicate</b><small>Use it twice</small></span></button></div>`;
    h+=`<div class="sBig"><button class="sBigBtn" data-act="addCur"><span class="sCurTh" id="stCurTh"></span><span><b>Add current design</b><small>${(cur.name||"Your design").replace(/</g,"&lt;")}</small></span></button><button class="sBigBtn" data-act="pickLib">${svg("lib")}<span><b>Choose from Library</b><small>230+ designs</small></span></button></div>`;
    const cx=ctxTitles();if(cx.length)h+=`<div class="sLabel">${CTX_LBL[ctxGroup()]}</div><div class="sStrip sTitles">${cx.map((d,i)=>`<button class="sTitleBtn" data-ctt="${i}" aria-label="${d.name||""}"><span data-cttth="${i}"></span>${d.pro&&!canUse()?proLabel():""}</button>`).join("")}</div>`;
    h+=`<div class="sLabel">${cx.length?"More titles":"Story titles"}</div><div class="sStrip sTitles">${sTitles().map((d,i)=>`<button class="sTitleBtn" data-stt="${i}" aria-label="${d.name}"><span data-sttth="${i}"></span></button>`).join("")}</div>`;
    h+=`<p class="sHint sHintX">Tip: double-tap a title on your story to edit its text.</p>`}
  else if(t==="fx"){const f=S.fx,src=firstPhoto()||bgSource()&&{key:bgSource().key};
    h+=`<div class="sHead"><b>Effects</b><span class="sSub">On your photos &amp; background</span></div>`;
    h+=slider("Darken","dim",Math.round(S.bg.dim*100),0,70,1,v=>v+"%")+`<p class="sHint sHintX" style="margin-top:-4px">Makes your photo darker so titles stand out.</p>`;
    h+=`<div class="sStrip fx">${FX.map(([v,l])=>`<button class="sFx${f.name===v?" on":""}" data-fx="${v}"><canvas width="96" height="128" data-fxprev="${v}"></canvas><span>${l}</span></button>`).join("")}</div>`;
    if(f.name!=="none")h+=slider("Amount","amount",Math.round(f.amount*100),0,100,1,v=>v);
    h+=`<div class="sChips">${chip(svg("grain")+"Grain",f.grain,'data-fxt="grain"')}${chip(svg("vig")+"Vignette",f.vig,'data-fxt="vig"')}${chip(svg("sun")+"Light leak",f.leak,'data-fxt="leak"')}</div>`;
    p.innerHTML=h;fxPreviews(src&&src.key);return}
  else if(t==="layers"){h+=`<div class="sHead"><b>Layers</b><span class="sSub">Top to bottom</span></div><div class="sLayers">`;
    [...S.layers].reverse().forEach(x=>{const nm=x.t==="title"?(x.d.name||firstText(x.d)||"Title"):x.t==="stk"?(STK[x.kind]||{}).name:x.t==="cut"?"Person in front":"Photo",sub=x.t==="title"?"Title":x.t==="stk"?"Sticker":x.t==="cut"?"Cut-out":(FRAMES.find(f=>f[0]===x.frame)||[0,""])[1]+" photo";
      h+=`<div class="sLay${ST.sel===x.id?" on":""}" data-lay="${x.id}"><span class="sLayTh${x.t==="title"?" t":""}">${x.t==="photo"||x.t==="cut"?`<img src="${thumbOf(x.key)}" alt="">`:x.t==="stk"?`<span data-lstk="${x.kind}"></span>`:`<canvas width="88" height="88" data-tth="${x.id}"></canvas>`}</span>
        <span class="sLayTx"><b>${String(nm).replace(/</g,"&lt;")}</b><small>${sub}</small></span>
        <button data-lup="${x.id}" aria-label="Move up">${svg("up")}</button><button data-ldn="${x.id}" aria-label="Move down">${svg("dn")}</button>
        <button data-lvis="${x.id}" aria-label="${x.hidden?"Show":"Hide"}">${svg(x.hidden?"eyeOff":"eye")}</button></div>`});
    h+=`</div><button class="sReset" data-act="reset">Start a new story</button>`;p.innerHTML=h;layerThumbs();p.querySelectorAll("[data-lstk]").forEach(el=>el.appendChild(stkThumb(el.dataset.lstk)));return}
  p.innerHTML=h;if(t==="text"){curThumb();titleThumbs()}if(t==="photo"&&!motionPlayable()){stkThumbs();stkGallery()}}
let stkIO=null;
function stkThumbs(){const p=$s("stPanel"),els=[...document.querySelectorAll("#stPanel [data-stkth]")];if(!els.length)return;
  const fill=el=>{if(el.dataset.done)return;el.dataset.done="1";el.innerHTML="";el.appendChild(stkThumb(el.dataset.stkth))};
  const go=()=>{if(stkIO)stkIO.disconnect();if(!("IntersectionObserver" in window)){els.forEach(fill);return}
    stkIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fill(e.target);stkIO.unobserve(e.target)}}),{root:p,rootMargin:"300px 0px"});els.forEach(el=>stkIO.observe(el))};
  stkFonts();ensureFonts(STK_FONTS).then(go,go)}
// one long list: sticky category chips jump to a section and follow the scroll
function stkGallery(){const p=$s("stPanel"),bar=p.querySelector(".sCats");if(!bar)return;const secs=[...p.querySelectorAll(".sStkSec")];
  const top=el=>el.getBoundingClientRect().top-p.getBoundingClientRect().top+p.scrollTop-bar.offsetHeight-10;
  const mark=c=>{if(ST.stkCat===c&&bar.querySelector(".on")?.dataset.stkcat===c)return;ST.stkCat=c;bar.querySelectorAll("[data-stkcat]").forEach(b=>{const on=b.dataset.stkcat===c;b.classList.toggle("on",on);if(on)bar.scrollTo({left:b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2,behavior:"smooth"})})};
  stkGallery.jump=(c,smooth)=>{const sec=secs.find(x=>x.dataset.sec===c);if(!sec)return;p.scrollTo({top:Math.max(0,top(sec)),behavior:smooth?"smooth":"auto"});mark(c)};
  let raf=0;p.onscroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(!p.contains(bar))return;let cur=secs[0];for(const x of secs){if(top(x)<=p.scrollTop+4)cur=x}if(p.scrollTop+p.clientHeight>=p.scrollHeight-4)cur=secs[secs.length-1];mark(cur.dataset.sec)})};
  if(ST.stkCat&&ST.stkCat!==(secs[0]&&secs[0].dataset.sec))stkGallery.jump(ST.stkCat,false)}
function titleThumbs(){document.querySelectorAll("#stPanel [data-cttth]").forEach(el=>{const d=ctxTitles()[+el.dataset.cttth];if(!d)return;ensureFonts(d).then(()=>{try{const c=drawExport(d,.07);el.innerHTML="";el.appendChild(c)}catch(e){}})});document.querySelectorAll("#stPanel [data-sttth]").forEach(el=>{const d=sTitles()[+el.dataset.sttth];if(!d)return;ensureFonts(d).then(()=>{try{const c=drawExport(d,.07);el.innerHTML="";el.appendChild(c)}catch(e){}})})}
function firstText(d){const l=(d.layers||[]).find(x=>x.text);return l?l.text:""}
function curThumb(){const el=$s("stCurTh");if(!el)return;ensureFonts(cur).then(()=>{try{const c=drawExport(cur,.06);el.innerHTML="";el.appendChild(c)}catch(e){}})}
function layerThumbs(){document.querySelectorAll("#stPanel canvas[data-tth]").forEach(c=>{const L=layerById(c.dataset.tth);if(!L)return;ensureFonts(L.d).then(()=>{try{const e=drawExport(L.d,.05),x=c.getContext("2d"),f=Math.min(88/e.width,88/e.height);x.clearRect(0,0,88,88);x.drawImage(e,(88-e.width*f)/2,(88-e.height*f)/2,e.width*f,e.height*f)}catch(err){}})})}
function fxPreviews(key){const o=key&&IMG.get(key);document.querySelectorAll("#stPanel canvas[data-fxprev]").forEach(c=>{const x=c.getContext("2d");
  if(o){const cv=cover(o.src,o.w,o.h,96,128);applyMatrix(cv,fxMatrix(c.dataset.fxprev,c.dataset.fxprev==="none"?0:.85));x.drawImage(cv,0,0)}
  else{const g=x.createLinearGradient(0,0,96,128);g.addColorStop(0,"#E9B77C");g.addColorStop(1,"#3B2416");x.fillStyle=g;x.fillRect(0,0,96,128);const m=fxMatrix(c.dataset.fxprev,.85);if(m)applyMatrix(c,m)}})}

async function panelClick(e){const b=e.target.closest("button,[data-lay]");if(!b)return;const L=selL(),d=b.dataset;hapt();if(d.mslot!=null)return motionReplace(+d.mslot);
  if(d.own)return buildOwn();
  if(d.mysave)return saveMyTpl();
  if(d.mydel){const t=b;if(!t.classList.contains("sure")){t.classList.add("sure");t.textContent="Delete";setTimeout(()=>{if(t.isConnected){t.classList.remove("sure");t.innerHTML="&times;"}},2600);return}return delMyTpl(d.mydel)}
  if(d.my)return applyMyTpl(d.my);
  if(d.tpl!=null)return applyTpl(+d.tpl);
  if(d.bgt){snapS();S.bg.type=d.bgt;if(d.bgt==="photo"&&!bgSource()){if(firstPhoto())S.bg.photo="copy";else{renderPanel();changed();return addBgPhoto()}}changed();renderPanel();return}
  if(d.bgp){if(!String(d.bgp).startsWith("b:")&&photoGate())return;snapS();S.bg.photo=d.bgp;S.bg.ph=false;S.bg.z=1;S.bg.ox=0;S.bg.oy=0;if(d.bgp!=="copy")await ensureImg(d.bgp).catch(()=>toast("Couldn't load that photo"));changed();renderPanel();return}
  if(d.col){snapS();S.bg.color=d.col;changed();renderPanel();return}
  if(d.grad!=null){snapS();S.bg.grad=+d.grad;changed();renderPanel();return}
  if(d.frame&&L){snapS();L.frame=d.frame;$s("stMini").dataset.k="";changed();renderPanel();return}
  if(d.asp&&L){snapS();L.aspect=d.asp;changed();renderPanel();return}
  if(d.stkcat){stkGallery.jump&&stkGallery.jump(d.stkcat,true);return}
  if(d.stk){snapS();const n=newStk(d.stk);n.y=SH*(.42+((S.layers.filter(x=>x.t==="stk").length%3)*.08));S.layers.push(n);ST.sel=n.id;if(!wide())ST.tool=null;changed();renderPanel();toast(STK[d.stk].name+" added");return}
  if(d.paper&&L){snapS();L.paper=d.paper;changed();renderPanel();return}
  if(d.ink&&L){snapS();L.ink=d.ink;changed();renderPanel();return}
  if(d.rim&&L){snapS();L.rim=d.rim;changed();renderPanel();return}
  if(d.ctt!=null){const tt=ctxTitles()[+d.ctt];if(!tt)return;if(tt.pro&&!canUse()){hapt("LIGHT");openPaywall("save");return}snapS();const n=newTitle(tt);n.y=S.layers.some(x=>x.t==="title")?SH*.72:SH*.22;S.layers.push(n);ST.sel=n.id;if(!wide())ST.tool=null;changed();renderPanel();toast("Added to your story");return}
  if(d.stt!=null){const tt=sTitles()[+d.stt];if(!tt)return;snapS();const n=newTitle(tt);n.y=S.layers.some(x=>x.t==="title")?SH*.72:SH*.22;S.layers.push(n);ST.sel=n.id;if(!wide())ST.tool=null;changed();renderPanel();toast("Added to your story");return}
  if(d.selp){ST.sel=d.selp;renderPanel();draw();return}
  if(d.fx){snapS();S.fx.name=d.fx;changed();renderPanel();return}
  if(d.fxt){snapS();S.fx[d.fxt]=!S.fx[d.fxt];changed();renderPanel();return}
  if(d.lup||d.ldn){const id=d.lup||d.ldn,i=S.layers.findIndex(x=>x.id===id),j=i+(d.lup?1:-1);if(j<0||j>=S.layers.length)return;snapS();[S.layers[i],S.layers[j]]=[S.layers[j],S.layers[i]];changed();renderPanel();return}
  if(d.lvis){const x=layerById(d.lvis);snapS();x.hidden=!x.hidden;changed();renderPanel();return}
  if(d.lay){ST.sel=d.lay;renderPanel();draw();return}
  switch(d.act){
    case"addPhoto":return addPhoto();
    case"addCut":return addCutout();
    case"cutSel":return L&&cutSelected(L);
    case"placeLoc":return placeFromLocation();
    case"mpick":return motionPick();
    case"bgUpload":return addBgPhoto();
    case"replace":{if(!L||photoGate())return;const f=await pickFile();if(!f)return;const k=await importFile(f);if(L.cutout){ST.cutting=true;renderPanel();const ck=await visionCut(IMG.get(k));ST.cutting=false;if(!ck){renderPanel();toast("No person found in this photo");return}snapS();L.key=ck;invalidate();changed();renderPanel();return}snapS();L.key=k;L.ph=false;L.px=0;L.py=0;invalidate();changed();renderPanel();return}
    case"del":{if(!L)return;snapS();S.layers=S.layers.filter(x=>x!==L);ST.sel=null;changed();renderPanel();return}
    case"shadow":{if(!L)return;snapS();L.shadow=!L.shadow;$s("stMini").dataset.k="";changed();renderPanel();return}
    case"paper":{if(!L)return;snapS();L.paper=!L.paper;$s("stMini").dataset.k="";changed();renderPanel();return}
    case"reframe":{if(!L)return;setReframe(ST.reframe===L.id?null:L.id);return}
    case"reframe0":{if(!L)return;snapS();L.px=0;L.py=0;L.pz=1;changed();renderPanel();draw();return}
    case"stkAll":{ST.sel=null;renderPanel();draw();return}
    case"dupS":{if(!L)return;snapS();const n=JSON.parse(JSON.stringify(L));n.id=uidS();n.x+=40;n.y+=60;S.layers.push(n);ST.sel=n.id;changed();renderPanel();return}
    case"editT":return L&&editTitle(L.id);
    case"dupT":{if(!L)return;snapS();const n=JSON.parse(JSON.stringify(L));n.id=uidS();n.y+=160;S.layers.push(n);ST.sel=n.id;changed();renderPanel();return}
    case"addCur":{snapS();const n=newTitle(cur);n.y=S.layers.some(x=>x.t==="title")?SH*.78:SH*.2;S.layers.push(n);ST.sel=n.id;if(!wide())ST.tool=null;changed();renderPanel();toast("Added to your story");return}
    case"pickLib":return startPick();
    case"reset":{if(!confirm("Start a new story? Your current story will be cleared."))return;snapS();const keep=S.layers.find(x=>x.t==="title");S=blank();S.layers.push(keep?Object.assign(JSON.parse(JSON.stringify(keep)),{x:SW/2,y:SH*.2,rot:0}):newTitle(cur));ST.sel=null;invalidate();changed();renderPanel();return}
  }}
let inpT=0,inpSnap=null;
function panelInput(e){const t=e.target,k=t.dataset.k;if(!k)return;if(!inpSnap)inpSnap=JSON.stringify(S);const L=selL();
  if(k==="blur"){S.bg.blur=+t.value}else if(k==="dim"){S.bg.dim=+t.value/100}else if(k==="amount"){S.fx.amount=+t.value/100}
  else if(k==="place"){const v=t.value.trim();if(v)swapPlace({name:v})}else if(k==="cap"&&L){L.cap=t.value}else if(k==="pz"&&L){L.pz=+t.value/100}else if(k.startsWith("f:")&&L&&L.f){L.f[k.slice(2)]=t.value}else if(k==="color"){S.bg.color=t.value}else if((k==="paper"||k==="ink"||k==="rim")&&L){L[k]=t.value.toUpperCase()}
  const o=t.parentElement&&t.parentElement.querySelector("output");if(o)o.textContent=k==="dim"||k==="pz"?t.value+"%":t.value;
  draw();clearTimeout(inpT);inpT=setTimeout(commitInput,500)}
// colour inputs: re-render only after the iOS colour picker closed (removing an open picker's input crashes the app)
function panelChange(e){const k=e.target.dataset.k;if(!k)return;commitInput();if(k==="paper"||k==="ink"||k==="rim"||k==="color")(window.whenColorClosed||(f=>f()))(renderPanel)}
function commitInput(){clearTimeout(inpT);if(inpSnap){ST.hist.push(inpSnap);if(ST.hist.length>60)ST.hist.shift();ST.fut=[];inpSnap=null;changed()}}

async function addBgPhoto(){if(photoGate())return;const f=await pickFile();if(!f)return;let k;try{k=await importFile(f)}catch(e){toast("Couldn't open that photo");return}
  snapS();Object.assign(S.bg,{type:"photo",photo:k,ph:false,blur:0,dim:0,z:1,ox:0,oy:0});invalidate();changed();renderPanel();hapt("MEDIUM")}
async function addPhoto(){if(photoGate())return;const f=await pickFile();if(!f)return;let k;try{k=await importFile(f)}catch(e){toast("Couldn't open that photo");return}
  snapS();const L=newPhoto(k);
  // photo stickers go under the titles
  S.layers.push(L);
  ST.sel=L.id;invalidate();changed();if(ST.tool==="photo"||wide())setTool("photo");else renderPanel();hapt("MEDIUM")}

/* ---------- titles: edit them right here, with the editor's own tools moved into the story ---------- */
const HOME=new Map();
function mount(id,host){const n=$(id);if(!n||!host)return;if(!HOME.has(id))HOME.set(id,{p:n.parentNode,nx:n.nextSibling,hid:n.classList.contains("hidden")});n.classList.remove("hidden");host.appendChild(n)}
function unmount(id){const h=HOME.get(id),n=$(id);if(!h||!n)return;h.p.insertBefore(n,h.nx&&h.nx.parentNode===h.p?h.nx:null);if(h.hid)n.classList.add("hidden");HOME.delete(id)}
function startPick(){stopEdit();ST.picking=true;ST.tool=null;mount("tab-lib",$s("stLibHost"));if(typeof renderLibrary==="function")renderLibrary();$s("stLib").hidden=false;$s("stPanel").hidden=true;renderPanel();draw()}
function stopPick(){if(!ST.picking)return;ST.picking=false;unmount("tab-lib");$s("stLib").hidden=true;renderPanel();draw()}
function addPicked(d){if(!canUse()&&d.pro){openPaywall("save");return true}stopPick();snapS();const n=newTitle(d);n.y=S.layers.some(x=>x.t==="title")?SH*.78:SH*.2;S.layers.push(n);ST.sel=n.id;if(!wide())ST.tool=null;changed();renderPanel();toast("Added to your story");return true}
/* at = the point you double-tapped: that line opens with its words ready to type */
function editTitle(id,at){const L=layerById(id);if(!L)return;stopPick();if(ST.editing)finishEdit();snapS();
  ST.editing=id;ST.sel=id;ST.ed={cur,sel,tab,hist,toolGrp,selShown};
  cur=L.d;sel=firstTextLayer();if(at){const i=lineAt(L,at.x,at.y);if(i>=0&&cur.layers[i]&&cur.layers[i].text!=null)sel=i}selShown=true;hist=[];tab="edit";toolGrp=null;
  mount("layerChips",$s("stEdChips"));mount("toolBody",$s("stEdBody"));mount("toolNav",$s("stEdNav"));
  if(wide()||at)toolGrp="text";renderLayerChips();renderTool();if(wide()||at){toolGrp=null;setToolGrp("text")}ST.tool=null;renderPanel();draw();if(at)focusWords()}
function focusWords(){const t=document.getElementById("tText");if(!t)return;try{t.focus({preventScroll:true});const n=t.value.length;t.setSelectionRange(0,n)}catch(e){}}
function finishEdit(){if(!ST.editing)return;const L=layerById(ST.editing);if(L){L.d=cur;ttCache.delete(L.id)}
  unmount("layerChips");unmount("toolBody");unmount("toolNav");
  const e=ST.ed||{};cur=e.cur||cur;sel=e.sel||0;tab=e.tab||"lib";hist=e.hist||[];toolGrp=e.toolGrp||null;selShown=e.selShown!==false;ST.editing=null;ST.ed=null;
  try{updUndo();if(tab==="edit"){renderLayerChips();renderTool()}schedulePreview()}catch(err){}
  changed();renderPanel()}
function stopEdit(){if(ST.editing)finishEdit()}
// the editor's tools call schedulePreview(); while a story title is being edited, redraw the story too
if(typeof schedulePreview==="function"){const sp=schedulePreview;schedulePreview=function(n){sp(n);if(ST.editing&&ST.open){const L=layerById(ST.editing);if(L){L.d=cur;ttCache.delete(L.id)}draw()}}}

/* ---------- motion (2.1): templates with motion:"reel" play an animation and can be saved as a video ----------
   reel: the photo reel spins in, then every photo (each different photo once) shows as a slide, then the story settles. */
const easeO=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3),easeIO=t=>{t=Math.min(1,Math.max(0,t));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const MCACHE=new Map();
function reelParts(){const piv=S.layers.find(L=>L.mg&&L.t==="stk"&&!L.hidden),seen=new Set(),ph=[];S.layers.forEach(L=>{if(L.mg&&L.t==="photo"&&!L.hidden&&IMG.get(L.key)&&!seen.has(L.key)){seen.add(L.key);ph.push(L)}});return{piv,ph}}
const MOTION={reel:{intro:1.7,hold:.5,step:1.05,outro:1.3,
  dur(){const n=Math.max(1,reelParts().ph.length);return this.intro+this.hold+n*this.step+this.outro},
  frame(ctx,W,H,t){const M=this,{piv,ph}=reelParts(),n=Math.max(1,ph.length),T0=M.intro+M.hold,Tend=T0+n*M.step;
    const e=easeO(t/M.intro),rot=-240*(1-e),sc=.55+.45*e,al=Math.min(1,t/.45);
    const lfx=L=>L.mg&&piv?{px:piv.x,py:piv.y,rot,sc,al}:null;
    render(ctx,W,H,{lfx,over:(x,W,H,k)=>{if(t<T0-.25||t>Tend+.6||!ph.length)return;
      const din=easeIO((t-(T0-.25))/.35),dout=1-easeIO((t-Tend)/.6),da=Math.min(din,dout);x.save();x.fillStyle=`rgba(12,9,7,${.72*da})`;x.fillRect(0,0,W,H);
      const gl=x.createRadialGradient(W/2,H*.46,0,W/2,H*.46,W*.85);gl.addColorStop(0,`rgba(255,236,200,${.16*da})`);gl.addColorStop(1,"rgba(255,236,200,0)");x.fillStyle=gl;x.fillRect(0,0,W,H);
      const m=W*.8,win=m*.8;ph.forEach((L,i)=>{const s0=T0+i*M.step,s=t-s0;if(s<-.05||s>M.step+.35)return;const last=i===n-1;
        let dx=0,r=(i%2?-2.2:2.4);if(s<.32){const q=easeO(s/.32);dx=(1-q)*W*1.05;r+=(1-q)*9}else if(!last&&s>M.step){const q=easeIO((s-M.step)/.32);dx=-q*W*1.1;r-=q*7}else if(last&&s>M.step){const q=easeIO((s-M.step)/.35);x.globalAlpha=Math.max(0,1-q)}
        const key=L.id+"|"+Math.round(win)+"|"+L.key+"|"+(L.px||0)+(L.py||0)+(L.pz||1)+S.fx.name+S.fx.amount;let pc=MCACHE.get(key);if(!pc){pc=photoCanvas(L,win,win);if(MCACHE.size>40)MCACHE.clear();MCACHE.set(key,pc)}
        x.save();x.translate(W/2+dx,H*.47);x.rotate(r*Math.PI/180);x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=W*.05;x.shadowOffsetY=W*.02;x.fillStyle="#F2EDE3";rrect(x,-m/2,-m/2,m,m*1.08,m*.035);x.fill();x.shadowColor="transparent";
        x.save();rrect(x,-win/2,-m/2+m*.09,win,win,m*.02);x.clip();if(pc)x.drawImage(pc,-win/2,-m/2+m*.09,win,win);x.restore();
        x.fillStyle="#6B5F52";x.font=`${m*.03}px "DM Mono", monospace`;x.textAlign="left";x.textBaseline="middle";const pl=(S.place&&S.place.name?String(S.place.name).toUpperCase()+"  ·  ":"");x.fillText(pl+"NO. "+String(i+1).padStart(2,"0"),-win/2,m/2+m*.0);
        x.textAlign="right";x.fillText(String(i+1)+"/"+n,win/2,m/2);x.restore();
        if(s>.3&&s<.42){x.fillStyle=`rgba(255,250,240,${.22*(1-(s-.3)/.12)})`;x.fillRect(0,0,W,H)}});x.restore()}})}}};
/* drop: layers with md:1..n fall in one by one (photos land and develop like instant film), titles with md stamp in at the end */
MOTION.drop={gap:.55,fall:.5,lead:.35,
  items(){return S.layers.filter(L=>L.md&&!L.hidden).sort((a,b)=>a.md-b.md)},
  dur(){const n=this.items().length;return this.lead+n*this.gap+1.9},
  frame(ctx,W,H,t){const M=this,its=M.items(),idx=new Map(its.map((L,i)=>[L.id,i])),back=q=>{q=Math.min(1,Math.max(0,q));const c1=1.4,c3=c1+1;return 1+c3*Math.pow(q-1,3)+c1*Math.pow(q-1,2)};
    render(ctx,W,H,{lfx:L=>{if(!idx.has(L.id))return null;const i=idx.get(L.id),t0=M.lead+i*M.gap,q=(t-t0)/M.fall;if(q<0)return{px:L.x,py:L.y,rot:0,sc:1,al:0};
      if(L.t==="title"){const e=easeO(q*1.4);return{px:L.x,py:L.y,rot:0,sc:1+.5*(1-e),al:Math.min(1,q*3)}}
      const e=back(q),dev=L.t==="photo"?Math.max(0,1-(t-t0-M.fall*.8)/1.5):0,sd=((L.md*37)%11-5);return{px:L.x,py:L.y,dx:0,dy:-(SH*.75)*(1-e),rot:sd*(1-Math.min(1,e)),sc:1+.12*(1-Math.min(1,e)),al:Math.min(1,q*4),dev:Math.min(.92,dev)}}})}};
/* free users can save moving templates as a video, with a "Made with Studio Typo" badge at the bottom (Pro: no badge) */
const BADGE_ICON=(()=>{const i=new Image();i.src="/icons/icon-192.png";return i})();
function madeWith(ctx,W,H){const k=W/SW,w=330*k,h=88*k,x=(W-w)/2,y=1482*k;ctx.save();ctx.shadowColor="rgba(0,0,0,.25)";ctx.shadowBlur=18*k;ctx.fillStyle="#000";rrect(ctx,x,y,w,h,22*k);ctx.fill();ctx.shadowColor="transparent";
  ctx.strokeStyle="#A6A6A6";ctx.lineWidth=Math.max(1,2*k);rrect(ctx,x+k,y+k,w-2*k,h-2*k,21*k);ctx.stroke();const s=56*k,ix=x+17*k,iy=y+(h-s)/2;
  if(BADGE_ICON.complete&&BADGE_ICON.naturalWidth){ctx.save();rrect(ctx,ix,iy,s,s,13*k);ctx.clip();ctx.drawImage(BADGE_ICON,ix,iy,s,s);ctx.restore()}
  ctx.fillStyle="#FFFFFF";ctx.textAlign="left";ctx.textBaseline="alphabetic";const tx=ix+s+15*k;
  ctx.font=`500 ${21*k}px -apple-system, "SF Pro Text", "DM Sans", sans-serif`;ctx.fillText((window.tr||String)("Made with"),tx,y+38*k);
  ctx.font=`600 ${35*k}px -apple-system, "SF Pro Display", "DM Sans", sans-serif`;ctx.fillText("Studio Typo",tx,y+72*k,w-(tx-x)-16*k);ctx.restore()}
/* Pro users can still choose to show the badge on their videos (remembered) */
function badgeWanted(){try{return localStorage.getItem("typoStudio.madeWith")==="1"}catch(e){return false}}
function motionDraw(ctx,W,H,t){const M=MOTION[S.motion];if(!M)return;M.frame(ctx,W,H,t);if(!canUse()||ST.badge)madeWith(ctx,W,H)}
/* envelope: the envelope slides up, the flap opens, the photos come out one by one, the words appear */
MOTION.envelope={dur(){const n=S.layers.filter(L=>L.ep&&!L.hidden).length;return 1.75+n*.45+2},
  frame(ctx,W,H,t){const back=q=>{q=Math.min(1,Math.max(0,q));const c1=1.3,c3=c1+1;return 1+c3*Math.pow(q-1,3)+c1*Math.pow(q-1,2)},inE=easeO(t/.75),fl=easeIO((t-.9)/.75),n=S.layers.filter(L=>L.ep&&!L.hidden).length,tt=1.75+n*.45+.2;
    render(ctx,W,H,{lfx:L=>{if(L.eb||L.efr)return{px:L.x,py:L.y,dy:720*(1-inE),al:Math.min(1,t*3)};
      if(L.ef){const h=L.w*(STK[L.kind]?STK[L.kind].r:.46),hy=L.y+h/2,sy=-1+2*fl;return Object.assign({px:L.x,py:hy,dy:720*(1-inE),sx:1,sy:Math.abs(sy)<.02?.02*Math.sign(sy||1):sy,sc:1,al:Math.min(1,t*3),late:sy<0},sy<0?{paper:"#C49B70",ink:"#C49B70"}:{})}
      if(L.ep){const q=(t-1.75-(L.ep-1)*.45)/.6;if(q<=0)return{px:L.x,py:L.y,al:0};const e=back(q);return{px:L.x,py:L.y,dy:520*(1-e),rot:-(L.rot||0)*(1-Math.min(1,e)),sc:1,al:1}}
      if(L.et){const q=(t-tt-(L.et-1)*.25)/.5;if(q<=0)return{px:L.x,py:L.y,al:0};const e=easeO(q);return{px:L.x,py:L.y,dy:24*(1-e),sc:1,al:Math.min(1,q*1.5)}}
      return null}})}};
/* heart (Valentine's): a closed heart box pops in and beats twice, its two halves swing open on their hinges, a burst of hearts flies out, the words appear.
   The burst is seeded by index only (never by pixel size), so it is the same at every size. */
const HBURST=(()=>{const r=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)},cols=["#FF4D63","#FFC4CE","#F6F0E6","#E0263C","#FF8FA3","#F7B9C4"],out=[];
  for(let i=0;i<56;i++)out.push({a:(-90+(r(i)-.5)*240)*Math.PI/180,v:650+r(i+99)*1350,s:24+r(i+7)*78,c:cols[i%cols.length],d:r(i+3)*.5,rot:(r(i+5)-.5)*70,spin:(r(i+11)-.5)*240,wob:r(i+13)*6.28,line:i%6===3});
  // a gentle rain of small hearts that keeps falling after the burst
  for(let i=0;i<46;i++)out.push({rain:1,x:40+r(i+501)*1000,t0:2.5+r(i+503)*3.6,v:200+r(i+507)*150,s:16+r(i+509)*34,c:cols[(i+2)%cols.length],rot:(r(i+511)-.5)*60,spin:(r(i+513)-.5)*160,wob:r(i+517)*6.28,line:i%5===2});return out})();
MOTION.heart={T_IN:.75,T_OPEN:1.8,OPEN:.85,T_BURST:1.95,dur(){return 8.2},
  frame(ctx,W,H,t){const M=this,hp=S.layers.find(L=>L.vh&&!L.hidden),cl=q=>Math.min(1,Math.max(0,q)),back=q=>{q=cl(q);const c1=1.5,c3=c1+1;return 1+c3*Math.pow(q-1,3)+c1*Math.pow(q-1,2)};
    const bump=(u,c)=>Math.exp(-Math.pow((u-c)/.07,2)),u=(t-M.T_IN)/(M.T_OPEN-M.T_IN),beat=t>M.T_IN&&t<M.T_OPEN?.06*(bump(u,.3)+bump(u,.62)):0;
    const o=easeIO((t-M.T_OPEN)/M.OPEN),pop=t>M.T_OPEN+M.OPEN*.5?.035*Math.exp(-(t-M.T_OPEN-M.OPEN*.5)*5)*Math.sin((t-M.T_OPEN)*18):0,sc=(.5+.5*back(t/M.T_IN))*(1+beat+pop);
    render(ctx,W,H,{lfx:L=>{if(L===hp)return{px:L.x,py:L.y,sc,al:Math.min(1,t*4)};
      if(L.vt){const q=(t-2.75-(L.vt-1)*.35)/.55;if(q<=0)return{px:L.x,py:L.y,al:0};const e=easeO(q);return{px:L.x,py:L.y,sc:1+.25*(1-e),al:Math.min(1,q*2)}}return null},
    over:(x,W,H,k)=>{if(!hp)return;const B=photoBox(hp),iw=B.w*1.04,ih=B.h*1.04;
      // the closed lid, in two halves hinged at their outer edges
      if(o<1){x.save();x.translate(hp.x*k,hp.y*k);x.rotate((hp.rot||0)*Math.PI/180);x.scale(sc,sc);x.globalAlpha=Math.min(1,t*4);
        // the two halves open from the bottom tip outwards, like a heart opening up, then drift away and fade
        for(const side of[-1,1]){const tipY=ih*.5*k,ang=side*o*34*Math.PI/180,dx=side*o*iw*.42*k,dy=-o*ih*.06*k;x.save();x.globalAlpha=Math.min(1,t*4)*(1-cl((o-.55)/.45));
          x.translate(dx,dy);x.translate(0,tipY);x.rotate(ang);x.translate(0,-tipY);x.beginPath();x.rect(side<0?-iw*k:0,-ih*k,iw*k,2*ih*k);x.clip();
          heartP(x,0,0,iw*k,ih*k);const g=x.createLinearGradient(-iw/2*k,-ih/2*k,iw/2*k,ih/2*k);g.addColorStop(0,"#F2445C");g.addColorStop(.55,"#D21E3A");g.addColorStop(1,"#9C0D25");x.fillStyle=g;x.fill();
          const hl=x.createRadialGradient(-iw*.2*k,-ih*.24*k,0,-iw*.2*k,-ih*.24*k,iw*.45*k);hl.addColorStop(0,"rgba(255,255,255,.38)");hl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=hl;x.fill();
          x.save();heartP(x,0,ih*.01*k,iw*.88*k,ih*.88*k);x.setLineDash([9*k,8*k]);x.lineWidth=3.2*k;x.strokeStyle="rgba(246,240,230,.75)";x.stroke();x.restore();
          x.fillStyle="#F6F0E6";x.textAlign="center";x.textBaseline="middle";x.font=`${iw*.13*k}px "Great Vibes", cursive`;x.fillText("for you",0,ih*.14*k);
          heartP(x,0,-ih*.07*k,iw*.12*k,iw*.11*k);x.fillStyle="#E9C07A";x.fill();x.lineWidth=2*k;x.strokeStyle="#B88A43";x.stroke();
          x.strokeStyle="rgba(70,0,12,.45)";x.lineWidth=2.4*k;x.beginPath();x.moveTo(0,-ih*.45*k);x.lineTo(0,ih*.5*k);x.stroke();
          if(o>0){x.fillStyle=`rgba(40,0,8,${.25*o})`;heartP(x,0,0,iw*k,ih*k);x.fill()}x.restore()}
        x.restore()}
      // a soft glow when it opens
      const gq=(t-M.T_OPEN-.25)/1.1;if(gq>0&&gq<1){const R=Math.max(iw,ih)*1.1*k,g=x.createRadialGradient(hp.x*k,hp.y*k,0,hp.x*k,hp.y*k,R);g.addColorStop(0,`rgba(255,236,236,${.35*(1-gq)})`);g.addColorStop(1,"rgba(255,236,236,0)");x.fillStyle=g;x.fillRect(0,0,W,H)}
      // the burst
      // the burst flies out, slows down and then the hearts float down like confetti; everything fades out before the last frame
      const cx=hp.x,cy=hp.y-ih*.08,C=1.6,G=430,endA=cl((M.dur()-t)/1.1);HBURST.forEach(p=>{let tt,px,py,s2;
        if(p.rain){tt=t-p.t0;if(tt<0)return;px=p.x+Math.sin(tt*1.8+p.wob)*34;py=-80+p.v*tt;s2=p.s}
        else{tt=t-M.T_BURST-p.d*.5;if(tt<0)return;const e=1-Math.exp(-C*tt),vx=Math.cos(p.a)*p.v,vy=Math.sin(p.a)*p.v;
          px=cx+vx*e/C+Math.sin(tt*2.2+p.wob)*22*Math.min(1,tt);py=cy+vy*e/C+G/C*tt-G/(C*C)*e;s2=p.s*Math.min(1,tt/.16)*(1+.12*Math.sin(tt*6+p.wob))}
        if(py>SH+120)return;
        x.save();x.globalAlpha=endA;x.translate(px*k,py*k);x.rotate((p.rot+p.spin*tt*(p.rain?1:.6))*Math.PI/180);heartP(x,0,0,s2*k,s2*.92*k);
        if(p.line){x.lineWidth=Math.max(1,3.5*k);x.strokeStyle=p.c;x.stroke()}else{x.fillStyle=p.c;x.fill()}x.restore()})}})}};
/* booth (Valentine's): a closed red curtain with a heart spotlight and a title card, the curtain opens slowly, the booth flashes,
   then the photo strip slides out of the slot and every photo develops. Curtain, spotlight and title card are drawn in "over" (not layers). */
function curtainDraw(x,k,o,t){const cl=q=>Math.min(1,Math.max(0,q)),e=easeIO(o),sway=Math.sin(Math.PI*e),N=7,cols=["#C61F2E","#94101D","#42050B","#94101D"];
  for(const side of[-1,1]){const base=SW/2-side*16+side*e*(SW/2+130),xe=y=>base-side*58*sway*Math.pow(y/SH,1.6)+side*Math.sin(y/170+t*1.3)*4*(1-e*.6);
    x.save();x.beginPath();x.moveTo(side<0?-10*k:(SW+10)*k,0);for(let y=0;y<=SH;y+=40)x.lineTo(xe(y)*k,y*k);x.lineTo(side<0?-10*k:(SW+10)*k,SH*k);x.closePath();
    const x0=side<0?0:xe(SH*.5),x1=side<0?xe(SH*.5):SW,g=x.createLinearGradient(x0*k,0,x1*k,0);for(let j=0;j<=N*4;j++)g.addColorStop(j/(N*4),cols[j%4]);x.fillStyle=g;x.fill();
    x.clip();const v=x.createLinearGradient(0,0,0,SH*k);v.addColorStop(0,"rgba(0,0,0,.45)");v.addColorStop(.25,"rgba(0,0,0,0)");v.addColorStop(.8,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.4)");x.fillStyle=v;x.fillRect(0,0,SW*k,SH*k);
    const ie=xe(SH*.5),ig=x.createLinearGradient(ie*k,0,(ie-side*70)*k,0);ig.addColorStop(0,"rgba(20,0,4,.55)");ig.addColorStop(1,"rgba(20,0,4,0)");x.fillStyle=ig;x.fillRect(0,0,SW*k,SH*k);x.restore()}
  // the valance with a gold trim, rising away
  const vy=-e*300;x.save();x.translate(0,vy*k);x.beginPath();x.moveTo(0,0);x.lineTo(SW*k,0);x.lineTo(SW*k,140*k);for(let i=6;i>=0;i--){const cx=(i+.5)*SW/6.5;x.quadraticCurveTo((cx+SW/13)*k,200*k,cx*k,150*k)}x.lineTo(0,150*k);x.closePath();
  const vg=x.createLinearGradient(0,0,0,200*k);vg.addColorStop(0,"#5A0710");vg.addColorStop(1,"#A3121F");x.fillStyle=vg;x.fill();x.strokeStyle="#D9AE55";x.lineWidth=5*k;x.stroke();x.restore()}
MOTION.booth={SEEK:2.8,T_OPEN:4.6,OPEN:2.9,T_STRIP:7.8,STRIP:4.2,ZOOM:2.4,dur(){return this.T_STRIP+this.STRIP+.6+this.ZOOM+2},
  frame(ctx,W,H,t){const M=this,cl=q=>Math.min(1,Math.max(0,q)),o=cl((t-M.T_OPEN)/M.OPEN),strip=S.layers.find(L=>L.bs&&L.t==="stk"&&!L.hidden),slot=S.layers.find(L=>L.kind==="boothslot"&&!L.hidden);
    const top=slot?slot.y-slot.w*STK.boothslot.r/2+slot.w*.07+slot.w*.042:593,sh=strip?strip.w*STK.boothstrip.r:762,travel=sh+16;
    const pull=q=>{q=cl(q);const a=.18;return q<a?q*q/(2*a*(1-a)):q>1-a?1-(1-q)*(1-q)/(2*a*(1-a)):(q-a/2)/(1-a)},dyAt=tt=>-travel*(1-pull((tt-M.T_STRIP)/M.STRIP)),cur=dyAt(t);
    const outAt=y=>{let a=M.T_STRIP,b=M.T_STRIP+M.STRIP;if(y+dyAt(a)>=top)return a;for(let i=0;i<24;i++){const c=(a+b)/2;if(y+dyAt(c)>=top)b=c;else a=c}return b};
    // at the end the camera slowly zooms in on the strip (the photo save stays the full story)
    const zq=easeIO((t-M.T_STRIP-M.STRIP-.6)/M.ZOOM),z=1+.5*zq,kk=W/SW,fx=strip?strip.x:SW/2,fy=strip?strip.y:SH/2;
    ctx.save();if(zq>0){const ty=H/2+(H*.43-H/2)*zq;ctx.translate(W/2,ty);ctx.scale(z,z);ctx.translate(-(W/2+(fx*kk-W/2)*zq),-(H/2+(fy*kk-H/2)*zq))}
    render(ctx,W,H,{lfx:L=>{if(!L.bs)return null;const r={px:L.x,py:L.y,dy:cur,dx:Math.sin(t*1.4)*1.5*(cur<0?1:0),sc:1,al:1,clip:[0,top,SW,SH]};
        if(L.t==="photo"){const te=outAt(L.y+L.w/2*.6);r.dev=Math.max(0,Math.min(.92,.92-(t-te)/1.5))}return r},
      over:(x,W,H,k)=>{
        if(o>=1)return;curtainDraw(x,k,o,t);
        // heart spotlight + title card on the closed curtain, fading as it opens
        // a searching heart spotlight sweeps over the curtain, then settles in the middle
        const la=Math.min(1,t/.5)*(1-cl(o*2.2));if(la<=0)return;const u=easeIO(t/M.SEEK),bz=(a,b,c,d)=>(1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*c+u**3*d,
          hx=bz(.2,.86,.18,.5)*SW,hy=bz(.26,.34,.66,.43)*SH,hs=.72+.28*u+.03*Math.sin(t*5)*(1-u);
        x.save();x.globalAlpha=la;x.globalCompositeOperation="screen";x.shadowColor="rgba(255,150,165,.75)";x.shadowBlur=90*k;x.shadowOffsetX=SW*3*k;heartP(x,(hx-SW*3)*k,hy*k,930*hs*k,860*hs*k);x.fillStyle="rgba(255,150,165,.75)";x.fill();x.restore();
        const ta=Math.min(1,cl((t-M.SEEK+.3)/.8))*(1-cl(o*3));if(ta<=0)return;x.save();x.globalAlpha=ta;x.fillStyle="#FBEDE8";x.textAlign="center";x.textBaseline="middle";x.shadowColor="rgba(80,0,15,.45)";x.shadowBlur=14*k;
        x.font=`700 ${30*k}px "DM Sans", sans-serif`;spaced(x,"A VALENTINE'S STORY",SW/2*k,SH*.33*k,9*k);x.font=`${190*k}px "Great Vibes", cursive`;x.fillText("Our love story",SW/2*k,SH*.42*k);
        x.font=`700 ${34*k}px "DM Sans", sans-serif`;spaced(x,"STARRING YOU & ME",SW/2*k,SH*.52*k,9*k);
        for(const[a,b,c]of[[.2,.3,0],[.8,.34,1],[.16,.55,2],[.85,.56,3]]){const tw=.6+.4*Math.sin(t*4+c*1.7),r=18*k*tw,cx=a*SW*k,cy=b*SH*k;x.beginPath();for(let i=0;i<8;i++){const ang=i*Math.PI/4,q=i%2?r*.28:r;x.lineTo(cx+Math.cos(ang)*q,cy+Math.sin(ang)*q)}x.closePath();x.fill()}x.restore()}});ctx.restore()}};
/* film: the canister drops in, the strip unrolls and every frame develops, then the words appear */
/* film strip as 38 mm pieces: a lead piece (inside the cassette), one frame per photo, the tongue; X0 = left of the frame next to the cassette.
   Photos come first-picked = farthest out, so photo 1 leaves the cassette first. */
function filmSet(o){const {X0,y,m,keys}=o,n=keys.length,edge=o.edge||"STUDIO TYPO 400",out=[];
  const seg=(j,ff,fi)=>{const k=newStk("filmframe");Object.assign(k,{x:X0+(j*38+19)*m,y,w:38*m,rot:0,shadow:false,fs:1});k.f=Object.assign(clone(STK.filmframe.f),{edge,ff,fi});return k};
  out.push(seg(-1,"lead",0));for(let j=0;j<n;j++)out.push(seg(j,"frame",n-1-j));out.push(seg(n,"tongue",0));
  keys.forEach((key,i)=>{const j=n-1-i;out.push({id:uidS(),t:"photo",key,x:X0+(j*38+19)*m,y,w:36*m,rot:0,frame:"none",aspect:"3:2",shadow:false,cap:"",ph:!!o.ph,fs:i+2})});return out}
function filmFit(keys){const fr=S.layers.find(L=>L.kind==="filmframe"&&L.fs&&L.f&&L.f.ff==="frame");if(!fr)return;const m=fr.w/38,j0=S.layers.filter(L=>L.kind==="filmframe"&&L.fs&&L.f&&L.f.ff==="frame").length-1-(+fr.f.fi||0),
    X0=fr.x-(j0*38+19)*m,y=fr.y,edge=fr.f.edge,at=S.layers.findIndex(L=>L.fs);const keep=S.layers.filter(L=>!L.fs);keep.splice(at,0,...filmSet({X0,y,m,keys,edge}));S.layers=keep}
/* film: a big cassette drops in, the long strip slowly slides out of the light trap so every frame passes by and develops, the words appear; no camera moves */
MOTION.film={len(){const cn=S.layers.find(L=>L.fc&&!L.hidden),r=Math.max(0,...S.layers.filter(L=>L.fs&&!L.hidden).map(L=>L.x+L.w/2));return cn&&r?r-(cn.x+cn.w*.4)+20:1200},
  T1(){return 1+Math.max(3,this.len()/330)},dur(){return this.T1()+2.1},
  frame(ctx,W,H,t){const back=q=>{q=Math.min(1,Math.max(0,q));const c1=1.2,c3=c1+1;return 1+c3*Math.pow(q-1,3)+c1*Math.pow(q-1,2)},cl=q=>Math.min(1,Math.max(0,q)),
    cn=S.layers.find(L=>L.fc&&!L.hidden),slot=cn?cn.x+cn.w*.4:222,len=this.len(),T0=1,T1=this.T1(),
    pull=q=>{q=cl(q);const a=.08;return q<a?q*q/(2*a*(1-a)):q>1-a?1-(1-q)*(1-q)/(2*a*(1-a)):(q-a/2)/(1-a)},dx=tt=>-len*(1-pull((tt-T0)/(T1-T0))),cur=dx(t);
    const outAt=need=>{if(need<=dx(T0))return T0;let a=T0,b=T1;for(let i=0;i<26;i++){const c=(a+b)/2;if(dx(c)>=need)b=c;else a=c}return b};
    render(ctx,W,H,{lfx:L=>{if(L.fc){const q=back(t/.9),pulling=t>T0&&t<T1?Math.sin(t*17):0;return{px:L.x,py:L.y,dy:-900*(1-q),dx:pulling*1.2,rot:-6*(1-Math.min(1,q))+pulling*.3,sc:1,al:Math.min(1,t*3)}}
      if(L.fs){const r={px:L.x,py:L.y,dx:cur,sc:1,al:1,clip:[slot,0,SW+L.w+400,SH]};if(L.t==="photo"){const tr=outAt(slot-(L.x+L.w/2));r.dev=Math.max(0,Math.min(.9,.9-(t-tr)/1.0))}return r}
      if(L.ft){const q=(t-T1-.1-(L.ft-1)*.3)/.5;if(q<=0)return{px:L.x,py:L.y,al:0};const e2=easeO(q);return{px:L.x,py:L.y,sc:1+.35*(1-e2),al:Math.min(1,q*2)}}
      return null}})}};
/* simple editing for moving templates: pick photos, the template places them; titles stay editable; no stickers or layers */
const MFLAGS=["mg","md","ep","eb","ef","efr","fs","fc","vh","bs"];
function motionPart(L){return motionPlayable()&&L.t!=="title"&&MFLAGS.some(f=>L[f])}
function motionSlots(){return S.layers.filter(L=>L.t==="photo"&&!L.hidden&&MFLAGS.some(f=>L[f]))}
function motionGroups(){const g=[],seen=new Map();motionSlots().forEach(L=>{const k=L.grpKey||L.key;if(!seen.has(k)){seen.set(k,g.length);g.push([])}g[seen.get(k)].push(L)});return g}
function pickFiles(limit){if(nativePick())return new Promise(res=>{const id="m"+Date.now();
    window.__photosPicked=(i,arr)=>{if(i!==id)return;window.__photosPicked=null;Promise.all((arr||[]).map(d=>fetch(d).then(r=>r.blob()).catch(()=>null))).then(b=>res(b.filter(Boolean)))};
    try{nativePick().postMessage({id,limit})}catch(e){res([])}});
  return new Promise(res=>{const old=$s("stFileIn");if(old)old.remove();const i=document.createElement("input");i.type="file";i.accept="image/*";i.multiple=true;i.id="stFileIn";
    i.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none";document.body.appendChild(i);
    i.onchange=()=>{const f=[...(i.files||[])].slice(0,limit);i.remove();res(f)};i.addEventListener("cancel",()=>{i.remove();res([])});i.click()})}
/* film roll and viewmaster take 4 to 14 photos and reshape themselves around them */
const MDYN={film:[4,14],reel:[4,14]};
function motionDyn(){return MDYN[S.motion]||null}
function motionList(){if(Array.isArray(S.mPhotos)&&S.mPhotos.length)return S.mPhotos.slice();const out=[];motionSlots().forEach(L=>{if(!out.includes(L.key))out.push(L.key)});return out}
function motionApply(keys){S.mPhotos=keys.slice();const n=keys.length;
  if(S.motion==="film")filmFit(keys);
  else{motionSlots().forEach((L,j)=>{L.grpKey=L.grpKey||L.key;L.key=keys[j%n];L.ph=false;L.px=0;L.py=0;L.pz=1});
    const reel=S.layers.find(L=>L.kind==="viewreel");if(reel&&reel.f&&/^\d+ places to see$/.test(reel.f.sub||""))reel.f.sub=`${n} places to see`}}
async function motionPick(){const dyn=motionDyn(),groups=motionGroups(),slots=motionSlots();if(!slots.length)return;const files=await pickFiles(dyn?dyn[1]:slots.length);if(!files.length)return;
  if(dyn&&files.length<dyn[0]){toast(`Choose at least ${dyn[0]} photos`);return}snapS();
  let keys=[];for(const f of files){try{keys.push(await importFile(f))}catch(e){}}if(!keys.length){toast("Couldn't open that photo");return}
  if(dyn)motionApply(keys);
  else{const put=(L,key)=>{L.grpKey=L.grpKey||L.key;L.key=key;L.ph=false;L.px=0;L.py=0;L.pz=1};
    if(keys.length>groups.length)slots.forEach((L,j)=>put(L,keys[j%keys.length]));else groups.forEach((g,i)=>{if(keys[i])g.forEach(L=>put(L,keys[i]))})}
  invalidate();changed();renderPanel();draw();hapt("MEDIUM");setTimeout(()=>{if(motionPlayable()&&!ST.playing)playMotion()},350)}
function motionPanel(){const dyn=motionDyn(),groups=motionGroups(),slots=motionSlots(),n=dyn?dyn[0]:groups.length,max=dyn?dyn[1]:slots.length,list=dyn?motionList():groups.map(g=>g[0].key);
  return `<div class="sHead"><b>Your video</b><span class="sSub">${n===max?(n===1?"Pick 1 photo":`Pick ${n} photos`):`Pick ${n} to ${max} photos`} · the template does the rest</span></div>
  <ol class="sMSteps"><li><b>1</b>Choose your photos</li><li><b>2</b>Tap ▶ to watch</li><li><b>3</b>Save it as a video</li></ol>
  <button class="sMotionPick" data-act="mpick">${svg("photo",2)}<span>Choose photos</span></button>
  <div class="sMotionThumbs">${list.map((k,i)=>`<button data-mslot="${i}" aria-label="Photo ${i+1}"><img src="${thumbOf(k)}" alt=""><i>${i+1}</i></button>`).join("")}</div>
  <p class="sHint">Tap a photo to change only that one. Tap a title on your story to change the words.</p>`}
async function motionReplace(i){const g=motionDyn()?[]:motionGroups()[i];if(!g)return;const f=await pickFile();if(!f)return;snapS();let key;try{key=await importFile(f)}catch(e){toast("Couldn't open that photo");return}
  if(motionDyn()){const list=motionList();if(i>=list.length)return;list[i]=key;motionApply(list);invalidate();changed();renderPanel();draw();return}
  g.forEach(L=>{L.grpKey=L.grpKey||L.key;L.key=key;L.ph=false;L.px=0;L.py=0;L.pz=1});invalidate();changed();renderPanel();draw()}
function syncMotionEd(){const on=motionPlayable(),r=document.documentElement;if(r.classList.contains("motionEd")===on)return;r.classList.toggle("motionEd",on);
  const b=document.querySelector('#storyEd .sDockTools [data-tool="photo"]');if(b){const ic=b.querySelector("svg");if(ic)ic.outerHTML=svg(on?"video":"stk");b.querySelectorAll(".lg,.sm").forEach(e=>e.textContent=on?"Video":"Stickers");b.setAttribute("aria-label",on?"Video":"Stickers");if(on){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}}
  if(on&&(ST.tool==="layers"))ST.tool=null;if(typeof syncGlass==="function")setTimeout(syncGlass,0)}
function motionPlayable(){return !!(S.motion&&MOTION[S.motion])}
function syncPlay(){const b=$s("stPlay");if(b)b.classList.toggle("hidden",!motionPlayable()||ST.editing);if(b)b.classList.toggle("on",!!ST.playing);
  // while a video template still has the sample photos, a chip on the story says where your photos go
  const a=$s("stMAdd");if(a)a.classList.toggle("hidden",!motionPlayable()||ST.editing||ST.tool==="photo"||!motionSlots().some(L=>L.ph))}
async function playMotion(){if(ST.playing){ST.stop=true;return}const M=MOTION[S.motion];if(!M)return;const cv=$s("stCanvas");if(!cv)return;ST.sel=null;ST.playing=true;ST.stop=false;syncPlay();
  const x=cv.getContext("2d"),D=M.dur(),t0=performance.now(),doc=S;await new Promise(res=>{const step=()=>{const t=(performance.now()-t0)/1000;if(ST.stop||!ST.open||t>D||S!==doc||!motionPlayable()){res();return}motionDraw(x,cv.width,cv.height,t);requestAnimationFrame(step)};requestAnimationFrame(step)});
  ST.playing=false;ST.stop=false;syncPlay();draw()}
/* ---------- smooth video: draw every frame, then encode it at a fixed 30 fps (WebCodecs) ----------
   Real-time MediaRecorder drops frames whenever a frame takes longer than 33 ms to draw, so the video stutters.
   Here each frame gets its own timestamp, so the video is smooth however slow the phone draws. Falls back to MediaRecorder. */
function mp4Mux(samples,avcC,W,H,FPS){
  const TS=FPS*1000,DUR=1000,N=samples.length;
  const u32=v=>[v>>>24&255,v>>>16&255,v>>>8&255,v&255],u16=v=>[v>>8&255,v&255],str=s=>[...s].map(c=>c.charCodeAt(0));
  const box=(type,...parts)=>{const body=[];parts.forEach(p=>{if(p instanceof Uint8Array)body.push(...p);else body.push(...p)});return[...u32(8+body.length),...str(type),...body]};
  const full=(type,v,f,...parts)=>box(type,[v,...u32(f).slice(1)],...parts);
  const matrix=[0x10000,0,0,0,0x10000,0,0,0,0x40000000].flatMap(u32);
  const total=N*DUR,mvDur=Math.round(total/TS*1000);
  // decode order = output order; presentation time from each chunk's timestamp
  const pts=samples.map(s=>Math.round(s.ts*TS/1e6)),offs=pts.map((p,i)=>p-i*DUR),needCtts=offs.some(o=>o!==0);
  const sizes=samples.map(s=>s.b.length),dataLen=sizes.reduce((a,b)=>a+b,0);
  const ftyp=box("ftyp",str("isom"),u32(512),str("isomiso2avc1mp41"));
  const mdatOff=ftyp.length+8;
  const avc1=box("avc1",[0,0,0,0,0,0],u16(1),new Array(16).fill(0),u16(W),u16(H),u32(0x480000),u32(0x480000),u32(0),u16(1),new Array(32).fill(0),u16(0x18),u16(0xffff),box("avcC",avcC));
  const stbl=box("stbl",
    full("stsd",0,0,u32(1),avc1),
    full("stts",0,0,u32(1),u32(N),u32(DUR)),
    needCtts?full("ctts",1,0,u32(N),offs.flatMap(o=>[...u32(1),...u32(o>>>0)])):[],
    full("stss",0,0,u32(samples.filter(s=>s.key).length),samples.flatMap((s,i)=>s.key?u32(i+1):[])),
    full("stsc",0,0,u32(1),u32(1),u32(N),u32(1)),
    full("stsz",0,0,u32(0),u32(N),sizes.flatMap(u32)),
    full("stco",0,0,u32(1),u32(mdatOff)));
  const moov=box("moov",
    full("mvhd",0,0,u32(0),u32(0),u32(1000),u32(mvDur),u32(0x10000),u16(0x100),new Array(10).fill(0),matrix,new Array(24).fill(0),u32(2)),
    box("trak",
      full("tkhd",0,3,u32(0),u32(0),u32(1),u32(0),u32(mvDur),new Array(8).fill(0),u16(0),u16(0),u16(0),u16(0),matrix,u32(W<<16),u32(H<<16)),
      box("mdia",
        full("mdhd",0,0,u32(0),u32(0),u32(TS),u32(total),u16(0x55c4),u16(0)),
        full("hdlr",0,0,u32(0),str("vide"),new Array(12).fill(0),str("VideoHandler"),[0]),
        box("minf",full("vmhd",0,1,new Array(8).fill(0)),box("dinf",full("dref",0,0,u32(1),full("url ",0,1))),stbl))));
  const out=new Uint8Array(ftyp.length+8+dataLen+moov.length);let o=0;
  out.set(ftyp,o);o+=ftyp.length;out.set([...u32(8+dataLen),...str("mdat")],o);o+=8;
  samples.forEach(s=>{out.set(s.b,o);o+=s.b.length});out.set(moov,o);return out}
async function encodeMotion(prog){
  if(typeof VideoEncoder==="undefined"||typeof VideoFrame==="undefined")return null;
  const M=MOTION[S.motion],D=M.dur(),FPS=30,N=Math.ceil((D+.2)*FPS);
  const base={width:SW,height:SH,bitrate:10e6,framerate:FPS,latencyMode:"quality",avc:{format:"avc"}};let cfg=null;
  for(const codec of["avc1.640028","avc1.4d0028","avc1.42e028","avc1.640033"]){try{const r=await VideoEncoder.isConfigSupported(Object.assign({},base,{codec}));if(r&&r.supported){cfg=r.config||Object.assign({},base,{codec});break}}catch(e){}}
  if(!cfg)return null;
  await Promise.all(S.layers.filter(L=>L.t==="title").map(L=>ensureFonts(L.d)).concat([ensureFonts(STK_FONTS)]));stCache.clear();
  const samples=[];let avcC=null,err=null;
  const enc=new VideoEncoder({output:(chunk,meta)=>{if(meta&&meta.decoderConfig&&meta.decoderConfig.description&&!avcC){const d=meta.decoderConfig.description;avcC=new Uint8Array(d.buffer?d.buffer.slice(d.byteOffset||0,(d.byteOffset||0)+d.byteLength):d)}
    const b=new Uint8Array(chunk.byteLength);chunk.copyTo(b);samples.push({b,key:chunk.type==="key",ts:chunk.timestamp})},error:e=>{err=e}});
  enc.configure(cfg);
  const c=document.createElement("canvas");c.width=SW;c.height=SH;const x=c.getContext("2d");
  const cv=$s("stCanvas"),cx=cv&&cv.getContext("2d");ST.sel=null;ST.playing=true;syncPlay();
  try{for(let k=0;k<N;k++){if(err)throw err;
      motionDraw(x,SW,SH,Math.min(k/FPS,D));
      const f=new VideoFrame(c,{timestamp:Math.round(k*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(f,{keyFrame:k%(FPS*2)===0});f.close();
      if(cx&&k%3===0)try{cx.drawImage(c,0,0,cv.width,cv.height)}catch(e){}
      if(prog)prog(k/N);
      while(enc.encodeQueueSize>3&&!err)await new Promise(r=>setTimeout(r,4));
      if(k%2===0)await new Promise(r=>setTimeout(r,0))}
    await enc.flush()}
  finally{try{enc.close()}catch(e){}ST.playing=false;syncPlay();draw()}
  if(err)throw err;if(!avcC||!samples.length)return null;
  return new Blob([mp4Mux(samples,avcC,SW,SH,FPS)],{type:"video/mp4"})}
async function recordMotion(prog){try{const v=await encodeMotion(prog);if(v&&v.size)return v}catch(e){console.warn("encodeMotion",e)}
  const M=MOTION[S.motion];await Promise.all(S.layers.filter(L=>L.t==="title").map(L=>ensureFonts(L.d)).concat([ensureFonts(STK_FONTS)]));stCache.clear();
  const types=["video/mp4;codecs=avc1.640028","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"],type=window.MediaRecorder&&MediaRecorder.isTypeSupported?types.find(t=>MediaRecorder.isTypeSupported(t)):null;if(!type)throw new Error("novideo");
  const c=document.createElement("canvas");c.width=SW;c.height=SH;c.style.cssText="position:fixed;left:-30000px;top:0;width:9px;height:16px;pointer-events:none";document.body.appendChild(c);const x=c.getContext("2d");
  const cv=$s("stCanvas"),cx=cv&&cv.getContext("2d"),D=M.dur();ST.sel=null;ST.playing=true;syncPlay();motionDraw(x,SW,SH,0);
  const stream=c.captureStream(30),rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:12e6}),chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};const stopped=new Promise(r=>rec.onstop=r);rec.start(500);
  try{const t0=performance.now();await new Promise(res=>{const step=()=>{const t=(performance.now()-t0)/1000;if(prog)prog(Math.min(1,t/(D+.2)));motionDraw(x,SW,SH,Math.min(t,D));if(cx)try{cx.drawImage(c,0,0,cv.width,cv.height)}catch(e){}if(t<D+.2)requestAnimationFrame(step);else res()};requestAnimationFrame(step)})}
  finally{rec.stop();await stopped;stream.getTracks().forEach(t=>t.stop());c.remove();ST.playing=false;syncPlay();draw()}
  return new Blob(chunks,{type:type.split(";")[0]})}
function askFormat(){return new Promise(r=>{const w=document.createElement("div");w.className="sSaved";w.innerHTML=`<div class="sSavedBox sAsk"><div><b>Save your story</b><span>${!canUse()?"Free videos carry a small “Made with Studio Typo” badge. Pro saves them without it.":"This template moves. Save it as a video for your Story, or as a photo."}</span>${canUse()?`<label class="sAskOpt"><input type="checkbox" id="stAskB"${badgeWanted()?" checked":""}><span>Add “Made with Studio Typo” to the video</span></label>`:""}<div class="sSavedBtns"><button class="pri" id="stAskV">${svg("play",2)}Video</button><button id="stAskP">Photo${!canUse()&&storyNeedsPro()?svg("lock",2.2):""}</button></div></div></div>`;
  document.body.appendChild(w);const done=v=>{w.remove();r(v)};w.onclick=e=>{if(e.target===w)done(null)};$s("stAskV").onclick=()=>{const b=$s("stAskB");if(b){ST.badge=b.checked;try{localStorage.setItem("typoStudio.madeWith",b.checked?"1":"0")}catch(e){}}done("video")};$s("stAskP").onclick=()=>done("photo")})}
/* while a video is made: a sheet with a progress bar (recording runs in real time, so it takes as long as the animation) */
function recSheet(){const w=document.createElement("div");w.className="sSaved sRec";w.id="stRec";
  w.innerHTML=`<div class="sSavedBox sRecBox"><div class="sRecTop"><b id="stRecT">Making your video…</b><span class="sRecPct" id="stRecP">0%</span></div><div class="sRecBar"><i id="stRecI"></i></div><span>Keep the app open until it's done.</span></div>`;
  document.body.appendChild(w);let last=-1;
  return{set(p){const v=Math.round(p*100);if(v===last)return;last=v;const i=$s("stRecI"),t=$s("stRecP");if(i)i.style.transform=`scaleX(${p})`;if(t)t.textContent=v+"%"},
    saving(){this.set(1);const t=$s("stRecT");if(t)t.textContent=(window.tr||String)("Saving to Photos…");w.classList.add("saving")},close(){w.remove()}}}
async function saveVideo(){const btn=$s("stSave");if(btn.classList.contains("busy"))return;btn.classList.add("busy");const rs=recSheet();
  try{const blob=await recordMotion(p=>rs.set(p));rs.saving();if(!blob||!blob.size)throw new Error("rec");const ext=/mp4/.test(blob.type)?"mp4":"webm",name=`studio-typo-story-${Date.now().toString(36)}.${ext}`;if(typeof track==="function")track("video");
    if(NATIVE&&NP.Filesystem){const w=await NP.Filesystem.writeFile({path:name,data:await blobToBase64(blob),directory:"CACHE"});
      try{await NP.Media.saveVideo({path:w.uri});hapt("MEDIUM");rs.close();savedVideo(blob,()=>NP.Share.share({files:[w.uri]}))}catch(e){await NP.Share.share({files:[w.uri]}).catch(()=>{})}}
    else{rs.close();const file=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
      else{const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);savedVideo(blob,null,"Downloaded ✓")}}}
  catch(e){rs.close();toast(e&&e.message==="novideo"?"Video isn't supported on this device yet.":"Couldn't save your video. Please try again.")}
  finally{rs.close();ST.badge=false;btn.classList.remove("busy")}}
function savedVideo(blob,share,title){const u=URL.createObjectURL(blob);const w=document.createElement("div");w.className="sSaved";w.id="stSaved";
  w.innerHTML=`<div class="sSavedBox"><video src="${u}" autoplay loop muted playsinline></video><div><b>${title||"Saved to Photos ✓"}</b><span>Your video is ready to post.</span>
    <div class="sSavedBtns">${share?`<button id="stShare">${svg("share",2)}Share</button>`:""}<button class="pri" id="stSavedOk">Done</button></div></div></div>`;
  document.body.appendChild(w);const done=()=>{w.remove();URL.revokeObjectURL(u)};w.onclick=e=>{if(e.target===w)done()};$s("stSavedOk").onclick=done;if(share)$s("stShare").onclick=()=>{done();share()}}

/* ---------- export ---------- */
async function renderExport(){await Promise.all(S.layers.filter(L=>L.t==="title").map(L=>ensureFonts(L.d)).concat([ensureFonts(STK_FONTS)]));stCache.clear();
  const c=document.createElement("canvas");c.width=SW;c.height=SH;ttCache.clear();render(c.getContext("2d"),SW,SH,{});ttCache.clear();
  return new Promise(r=>c.toBlob(b=>r(b),"image/jpeg",.93))}
async function exportStory(mode){
  if(motionPlayable()&&mode==="save"){if($s("stSave").classList.contains("busy"))return;
    // tapping Save while the preview plays: stop the preview first, then still offer Video / Photo
    if(ST.playing){ST.stop=true;for(let i=0;i<40&&ST.playing;i++)await new Promise(r=>setTimeout(r,25))}
    const f=await askFormat();if(!f)return;if(f==="video")return saveVideo()}
  if(!canUse()&&storyNeedsPro()){ST.pending=mode;openPaywall(tplPro(S.tpl)?"story":"save");return}
  const btn=$s("stSave");if(btn.classList.contains("busy"))return;btn.classList.add("busy");
  try{const blob=await renderExport();if(!blob)throw new Error("render");const name=`studio-typo-story-${Date.now().toString(36)}.jpg`;
    if(NATIVE&&NP.Filesystem){const w=await NP.Filesystem.writeFile({path:name,data:await blobToBase64(blob),directory:"CACHE"});
      if(mode==="share"){await NP.Share.share({files:[w.uri]})}
      else{try{await NP.Media.savePhoto({path:w.uri});hapt("MEDIUM");saved(blob)}catch(e){await NP.Share.share({files:[w.uri]}).catch(()=>{})}}}
    else{const file=new File([blob],name,{type:"image/jpeg"});
      if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
      else{const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);saved(blob,"Downloaded ✓")}}}
  catch(e){toast("Couldn't save your story. Please try again.")}
  finally{btn.classList.remove("busy")}}
function saved(blob,title){const u=URL.createObjectURL(blob);const w=document.createElement("div");w.className="sSaved";w.id="stSaved";
  w.innerHTML=`<div class="sSavedBox"><img src="${u}" alt="Your story"><div><b>${title||"Saved to Photos ✓"}</b><span>Your story is ready to post.</span>
    <div class="sSavedBtns"><button class="pri" id="stOpenIg">${typeof IG_READY!=="undefined"&&IG_READY?"Post to Story":"Open Instagram"}</button><button id="stShare">${svg("share",2)}Share</button><button id="stSavedOk">Done</button></div></div></div>`;
  document.body.appendChild(w);const done=()=>{w.remove();URL.revokeObjectURL(u)};
  w.onclick=e=>{if(e.target===w)done()};$s("stSavedOk").onclick=done;$s("stShare").onclick=()=>{done();exportStory("share")};
  $s("stOpenIg").onclick=async()=>{done();if(typeof IG_READY!=="undefined"&&IG_READY){igShare({background:await blobToBase64(blob)});return}if(NATIVE)window.location.href="instagram://story-camera";else window.open("https://www.instagram.com/","_blank","noopener")}}

/* ---------- open / close ---------- */
function show(){const el=$s("storyEd");el.classList.remove("hidden");ST.open=true;document.documentElement.classList.add("storyOpen");if(typeof syncGlass==="function")syncGlass();updTop();syncEmpty();renderPanel();draw()}
function hide(){const el=$s("storyEd");if(el)el.classList.add("hidden");ST.open=false;document.documentElement.classList.remove("storyOpen");if(typeof syncGlass==="function")syncGlass()}
async function welcomeDoc(){const t=storyTemplates().find(x=>x.id==="welcome");if(!t)return;S=tplDoc(t);if(window.LANG==="nl"&&window.tr)S.layers.forEach(L=>{if(L.f)for(const k in L.f)L.f[k]=tr(L.f[k]);if(L.t==="title")(L.d.layers||[]).forEach(x=>{if(x.text)x.text=tr(x.text)})});ST.sel=null;invalidate();
  await Promise.all(tplKeys(S).map(k=>ensureImg(k).catch(()=>{})).concat([ensureFonts(STK_FONTS).catch(()=>{}),stkImgs()]));await Promise.all(S.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})));changed()}
async function open(){if(typeof track==="function")track("story");build();await loadDoc();if(!S.layers.length&&S.bg.type!=="photo"&&!S.tpl)await welcomeDoc();ST.sel=null;ST.sheetH=0;ST.tool="tpl";ST.lastTool="tpl";show();
  coachMaybe()}
/* First-time guide: arrows to the mode switch, Save, the story itself and the tools. Once, and never on top of another popup. */
const COACH_KEY="typoStudio.storyCoach";
function coachSeen(){try{return !!localStorage.getItem(COACH_KEY)}catch(e){return true}}
function coachBlocked(){return !!document.querySelector("#onb:not(.hidden),.news:not(.hidden),#tnews:not(.hidden),#paywall:not(.hidden),#howto:not(.hidden),.pw:not(.hidden)")}
let coachT=0;
function coachMaybe(force){clearTimeout(coachT);force=force||/[?&]coach/.test(location.search);if(!force&&coachSeen())return;
  const tick=(n)=>{if(!ST.open)return;if(coachBlocked()||ST.picking){if(n<400)coachT=setTimeout(()=>tick(n+1),600);return}coach()};
  coachT=setTimeout(()=>tick(0),700)}
/* Apple-style welcome sheet ("What's New"): what you can change, and where */
const COACH_ROWS=[["tpl","Start from a template","Pick a ready-made story and swap in your own photos."],
  ["photo","Add stickers and photos","Tap Stickers to add one. Drag, pinch and twist to place anything."],
  ["text","Write your own words","Add text in any Studio Typo style, then change font and colour."],
  ["fx","Backdrop, effects and layers","Change the background, add a film look, and reorder everything."],
  ["down","Save and share","Save the finished story to Photos, ready for your Story."]];
function coach(){if($s("stCoach"))return;
  const o=document.createElement("div");o.id="stCoach";o.className="sWelcome";
  o.innerHTML=`<div class="sWelSheet" role="dialog" aria-modal="true" aria-labelledby="stWelT">
    <div class="sWelScroll"><h2 id="stWelT">Welcome to<br><span>Story Builder</span></h2>
      <ul>${COACH_ROWS.map(([ic,t,d])=>`<li><span class="sWelIc">${svg(ic,1.8)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join("")}</ul></div>
    <div class="sWelFoot"><p>Switch to <b>Typo Templates</b> at the top for lettering only.</p><button class="sWelGo" type="button">Continue</button></div></div>`;
  $s("storyEd").appendChild(o);requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add("in")));if(typeof syncGlass==="function")syncGlass();
  const done=()=>{try{localStorage.setItem(COACH_KEY,"1")}catch(e){}o.classList.remove("in");o.classList.add("out");setTimeout(()=>{o.remove();if(typeof syncGlass==="function")syncGlass()},420);hapt()};
  o.querySelector(".sWelGo").onclick=done}
function close(){stopEdit();stopPick();hide();persist();hapt()}
function onPro(){updTop();if(isPro()&&ST.pending&&ST.open){const m=ST.pending;ST.pending=null;setTimeout(()=>exportStory(m),450)}}

const stkImgs=()=>Promise.all(Object.values(STK).filter(d=>d.img).map(d=>d.img.decode?d.img.decode().catch(()=>{}):null));
async function tplShot(i,W=540){const t=sTpls()[i];if(!t)return null;const d=tplDoc(t);await stkImgs();await ensureFonts(STK_FONTS).catch(()=>{});stCache.clear();await Promise.all(tplKeys(d).map(k=>ensureImg(k).catch(()=>{})));await Promise.all(d.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})));
  const H=Math.round(W*SH/SW),cv=document.createElement("canvas");cv.width=W;cv.height=H;const keep=S;try{S=d;render(cv.getContext("2d"),W,H)}finally{S=keep}invalidate();return cv.toDataURL("image/jpeg",.9)}
/* Instagram's profile bar (top) and reply bar (bottom) cover the story there: templates keep their design inside IG_T..IG_B.
   Backgrounds are exempt: full-bleed and locked layout photos, overlays, edge textures and pattern text (igbg). */
const IG_T=250,IG_B=1580,IG_EDGE=new Set(["knitband","ripband","glittertorn","spiraltop"]);
function igSkip(L){if(L.hidden||L.t==="cut"||L.igbg)return true;if(L.t==="stk"&&STK[L.kind]&&(STK[L.kind].overlay||IG_EDGE.has(L.kind)))return true;
  if(L.t==="photo"){const B=photoBox(L);if(L.y-B.H/2<=6||L.y+B.H/2>=SH-6)return true}   // photo bleeding off the top/bottom = background
  if(L.t==="stk"){try{const y=igYs(L);if(y[0]<-4||y[1]>SH+4)return true}catch(e){}}        // tape/garland hanging off the edge
  return false}
function igYs(L){const B=bounds(L,1),a=(L.rot||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),ys=[];for(const[px,py]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const qx=B.dx+px*B.hw,qy=B.dy+py*B.hh;ys.push(L.y+qx*si+qy*co)}return[Math.min(...ys),Math.max(...ys)]}
async function igPrep(d){await ensureFonts(STK_FONTS).catch(()=>{});await Promise.all(d.layers.filter(x=>x.t==="title").map(x=>ensureFonts(x.d).catch(()=>{})))}
/* test hooks: layers that reach into the bars, and each template's design extent (to bake IGFIT) */
async function igAudit(){const out=[];for(const t of sTpls()){const d=tplDoc(t);await igPrep(d);
    for(const L of d.layers){if(igSkip(L))continue;let y;try{y=igYs(L)}catch(e){continue}if(y[0]<IG_T-2||y[1]>IG_B+2)out.push({tpl:t.id,t:L.t,what:L.t==="title"?(L.d.layers[0]||{}).text:L.t==="stk"?L.kind:L.key,y0:Math.round(y[0]),y1:Math.round(y[1])})}}return out}
async function igExtents(){const out={};for(const t of storyTemplates()){const d=tplDoc(t,true);await igPrep(d);let y0=1e9,y1=-1e9;
    for(const L of d.layers){if(igSkip(L))continue;let y;try{y=igYs(L)}catch(e){continue}y0=Math.min(y0,y[0]);y1=Math.max(y1,y[1])}if(y1>y0)out[t.id]=[Math.round(y0),Math.round(y1)]}return out}
/* test hooks for store screenshots: a template with its sample photos shown as real photos, panel state, selection */
async function shotTpl(id){ST.noAuto=true;await applyTpl(sTpls().findIndex(t=>t.id===id));ST.noAuto=false;S.layers.forEach(L=>{if(L.t==="photo")L.ph=false});if(S.bg)S.bg.ph=false;ST.sel=null;invalidate();draw()}
function shotState(tool,selPhoto){ST.tool=tool||null;if(tool)ST.lastTool=tool;ST.sel=selPhoto?(S.layers.find(L=>L.t==="photo")||{}).id||null:null;renderPanel();show()}
/* the advent designs can arrive after the template list was built (first launch): rebuild it so "Today's sticker" shows up */
function refreshTpl(){TPL=null;if(ST.open&&ST.tool==="tpl")renderPanel()}
/* open Templates on one group (key = grp: "val", "ny", "xmas", "trip", …); used by the New Year splash and by deep links */
async function showGrp(k){await open();ST.tool="tpl";ST.lastTool="tpl";show();setTimeout(()=>{const p=document.getElementById("stPanel");const r=p&&p.querySelector(".sTplRow"),s=r&&[...r.children].find(x=>x.dataset.g===k);if(s){r.scrollLeft+=s.getBoundingClientRect().left-r.getBoundingClientRect().left-14;return}const g=p&&[...p.querySelectorAll(".sTplGrp")].find(x=>x.dataset.g===k);if(g)p.scrollTop=g.offsetTop-8},120)}
function showNY(){return showGrp("ny")}
window.STORY={selKind:(t,tool)=>{ST.sel=(S.layers.find(L=>L.t===t)||{}).id||null;ST.tool=tool||null;renderPanel();draw();return !!ST.sel},motionFrame:(t,w=540)=>{const M=MOTION[S.motion];if(!M)return null;const c=document.createElement("canvas");c.width=w;c.height=Math.round(w*16/9);motionDraw(c.getContext("2d"),c.width,c.height,t);return c.toDataURL("image/jpeg",.85)},motionDur:()=>MOTION[S.motion]?MOTION[S.motion].dur():0,recordMotion:async()=>{const b=await recordMotion();return{size:b.size,type:b.type,url:URL.createObjectURL(b)}},refreshTpl,showNY,showGrp,get doc(){return S},redraw(){invalidate();draw()},shotTpl,shotState,igAudit,igExtents,coach:()=>coach(),tplShot,get tplIds(){return sTpls().map(t=>t.id)},open,close,get picking(){return ST.picking&&ST.open},addPicked,get open_(){return ST.open},onPro,
  stkPreview(kind,w){const L=newStk(kind);L.id="pv_"+kind;const t=stkBitmap(L,w);return t&&t.c},
  sheet(cat,bg){return ensureFonts(STK_FONTS).then(()=>{const ks=cat?stkOf(cat):STK_ORDER,cols=4,cw=300,c=document.createElement("canvas");c.width=cols*cw;c.height=Math.ceil(ks.length/cols)*cw;const x=c.getContext("2d");x.fillStyle=bg||"#7a5a40";x.fillRect(0,0,c.width,c.height);
    ks.forEach((k,i)=>{const L=newStk(k),d=STK[k],W=200,H=W*d.r,sc=Math.min(1,240/H);x.save();x.translate((i%cols)*cw+cw/2,Math.floor(i/cols)*cw+cw/2-10);x.scale(sc,sc);x.rotate((L.rot||0)*Math.PI/180);if(L.shadow){x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=12;x.shadowOffsetY=5}const t=document.createElement("canvas");t.width=W;t.height=H;d.draw(t.getContext("2d"),W,H,L);x.drawImage(t,-W/2,-H/2);x.restore();x.fillStyle="#fff";x.font="14px sans-serif";x.textAlign="center";x.fillText(d.name,(i%cols)*cw+cw/2,Math.floor(i/cols)*cw+cw-8)});return c.toDataURL("image/png")})}};
if(typeof PW_REASON==="object")PW_REASON.story="Saving stories is part of Studio Typo Pro";
})();
