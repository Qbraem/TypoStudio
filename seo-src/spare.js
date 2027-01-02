(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// film
const v=document.getElementById('film'),b=document.getElementById('pp'),I=p=>p?'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3.500 2v12L14 8z"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="3.500" height="12" rx="1"/><rect x="9.500" y="2" width="3.500" height="12" rx="1"/></svg>';
const show=()=>{b.innerHTML=I(v.paused);b.setAttribute('aria-label',v.paused?b.dataset.play:b.dataset.pause)};let stopped=calm;
if(calm){v.removeAttribute('autoplay');v.pause()}v.onplay=v.onpause=show;show();b.onclick=()=>{stopped=!v.paused;v.paused?v.play():v.pause()};
new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!stopped)v.play().catch(()=>{})}else v.pause()}).observe(v);
// viewfinder: the same swipe as in the app, with a line where one look meets the next
const R=document.getElementById('vf'),L=JSON.parse(R.dataset.looks),N=JSON.parse(R.dataset.notes),P=R.querySelector('.pic'),S=R.querySelector('.names div'),T=R.querySelector('.under span'),sc=['cof','yard'];let s=0,p=6,an=0,lastI=-1;
P.innerHTML='<img alt="" draggable="false"><img alt="" draggable="false"><i></i>';const [A,B]=P.querySelectorAll('img'),line=P.querySelector('i');
L.forEach((n,i)=>{const q=document.createElement('button');q.type='button';q.textContent=n;q.onclick=()=>go(i);S.append(q)});
const src=i=>`/SpareCamera/img/${sc[s]}-${L[i].toLowerCase()}.webp`,set=(im,i)=>{const u=src(i);if(im.dataset.u!==u){im.dataset.u=u;im.src=u}};
const draw=()=>{const i=Math.min(Math.floor(p+1e-6),L.length-1),f=p-i,j=Math.min(i+1,L.length-1),x=(1-f)*100;
 set(A,i);set(B,j);B.style.clipPath=`inset(0 0 0 ${f>.001?x:100}%)`;line.style.left=x+'%';line.style.opacity=f>.001&&f<.999?1:0;
 const k=S.children,o=k[i].offsetLeft+(k[j].offsetLeft-k[i].offsetLeft)*f;S.style.transform=`translateX(${-o}px)`;
 [...k].forEach((e,n)=>e.style.opacity=.3+.7*Math.max(0,1-Math.abs(n-p)));
 const r=Math.round(p);if(r!==lastI){lastI=r;T.textContent=N[r];P.setAttribute('aria-valuenow',r+1);P.setAttribute('aria-valuetext',L[r]);for(const d of[-1,1,2])if(L[r+d])(new Image).src=src(r+d)}};
const go=to=>{cancelAnimationFrame(an);to=Math.max(0,Math.min(L.length-1,to));const a=p,t0=performance.now(),d=calm?1:380;const st=t=>{const q=Math.min(1,(t-t0)/d);p=a+(to-a)*(1-(1-q)**3);if(q<1)an=requestAnimationFrame(st);else p=to;draw()};an=requestAnimationFrame(st)};
let g=null;P.onpointerdown=e=>{cancelAnimationFrame(an);g={x:e.clientX,p:Math.round(p),t:performance.now()};P.setPointerCapture(e.pointerId)};
P.onpointermove=e=>{if(!g)return;const d=(g.x-e.clientX)/P.clientWidth;p=Math.max(0,Math.min(L.length-1,g.p+Math.max(-1,Math.min(1,d))));draw()};
P.onpointerup=P.onpointercancel=e=>{if(!g)return;const d=(g.x-e.clientX)/P.clientWidth,fast=performance.now()-g.t<260&&Math.abs(d)>.05,to=e.type==='pointercancel'?Math.round(p):Math.abs(d)>.3||fast?g.p+Math.sign(d):g.p;g=null;go(to)};
P.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();go(Math.round(p)+d)}};
R.querySelector('.under button').onclick=()=>{s=1-s;draw()};
draw();document.fonts&&document.fonts.ready.then(draw);addEventListener('resize',draw);
// once, show that the picture can be swiped
if(!calm)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();setTimeout(()=>{if(!g&&p===6)go(7)},700)},{threshold:.6}).observe(P)})();
