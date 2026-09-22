(() => {
'use strict';
const canvas=document.getElementById('ambient-background'),ctx=canvas.getContext('2d'),halo=document.getElementById('cursor-halo');if(!ctx)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
let width=innerWidth,height=innerHeight,time=0,last=0,raf=0,shapes={},ranges=[],active='field',intensity=.25;
let mouse={x:width/2,y:height/2},cursor={...mouse},seen=false;
const count=innerWidth<700?1450:2400;
const points=Array.from({length:count},(_,i)=>({x:0,y:0,u:((i*137.73)%997)/997,v:((i*231.19)%991)/991,z:.35+(i%13)/18,ready:false}));
function measure(){ranges=[...document.querySelectorAll('[data-shape]')].map(el=>{const r=el.getBoundingClientRect();return {start:r.top+scrollY,end:r.bottom+scrollY,size:r.height,name:el.dataset.shape};});}
function resize(){width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);measure();}
resize();addEventListener('resize',resize);if(document.fonts)document.fonts.ready.then(measure);addEventListener('load',measure);addEventListener('journeylayout',measure);
function choose(){if(window.particleTimeline){active=window.particleTimeline.from;return window.particleTimeline;}const focus=scrollY+height*.52;let match=null;for(const r of ranges){if(focus>=r.start&&focus<r.end&&(!match||r.size<match.size))match=r;}active=match?match.name:'field';return match;}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mouse={x:e.clientX,y:e.clientY};if(!seen){cursor={...mouse};seen=true;}halo.style.opacity='1';const el=e.target.closest('a,button,summary,#globe');halo.classList.toggle('over-control',!!el);let label='';if(el?.matches('#globe'))label='DRAG';else if(el?.matches('.film-card'))label='VIEW';else if(el?.hasAttribute('data-dialog'))label='OPEN';halo.textContent=label;halo.classList.toggle('has-label',!!label);},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>halo.style.opacity='0');addEventListener('pointerdown',()=>halo.classList.add('pressed'),{passive:true});addEventListener('pointerup',()=>halo.classList.remove('pressed'),{passive:true});addEventListener('blur',()=>{halo.style.opacity='0';halo.classList.remove('pressed');});
function render(now){raf=0;if(document.hidden)return;const dt=Math.min((now-last)/1000,.035)||.016;last=now;if(!reduce.matches)time+=dt;choose();const shape=shapes[active],morph=window.particleTimeline,shapeTo=morph?shapes[morph.to]:null,mix=morph?morph.mix:0,mobile=width<700;
const desired=shape?.85:active==='scatter'?.42:.23;intensity+=(desired-intensity)*(1-Math.exp(-dt*3));
const initial=active==='initial';const cx=initial?width*.5:mobile?width*.5:width*.73,cy=initial?height*.5:mobile?height*.73:height*.55;const scale=initial?Math.min(width*.9,height*.72):mobile?Math.min(width*.84,height*.42):Math.min(width*.52,height*.78);
ctx.clearRect(0,0,width,height);
const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(width,height)*.55);glow.addColorStop(0,'rgba(66,48,22,.16)');glow.addColorStop(1,'rgba(9,9,9,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
for(let i=0;i<count;i++){const p=points[i];let x,y;if(shape){const v=shape[Math.floor(i*shape.length/count)],v2=shapeTo?shapeTo[Math.floor(i*shapeTo.length/count)]:v;x=cx+(v[0]*(1-mix)+v2[0]*mix)*scale;y=cy+(v[1]*(1-mix)+v2[1]*mix)*scale;if(!reduce.matches){x+=Math.sin(time*.55+p.u*12)*1.7;y+=Math.cos(time*.45+p.v*13)*1.7;}}else{x=p.u*width+Math.sin(time*.1+p.v*10)*35;y=((p.v*height-time*(1+p.z)-scrollY*.04*p.z)%height+height)%height;}
if(seen&&fine.matches&&!reduce.matches){const dx=x-mouse.x,dy=y-mouse.y,d=Math.hypot(dx,dy);if(d<100&&d>0){const push=(1-d/100)*(shape?12:28);x+=dx/d*push;y+=dy/d*push;}}
if(!p.ready||reduce.matches){p.x=x;p.y=y;p.ready=true;}else{const speed=3.7+p.z*2;const ease=1-Math.exp(-dt*speed);p.x+=(x-p.x)*ease;p.y+=(y-p.y)*ease;}
const alpha=intensity*(.42+p.z*.58);ctx.fillStyle=active==='camera'?`rgba(223,186,156,${alpha})`:`rgba(220,190,128,${alpha})`;ctx.beginPath();ctx.arc(p.x,p.y,shape?(mobile?1.1:1.35)*(p.z+.5):(.65+p.z*.7),0,Math.PI*2);ctx.fill();}
if(seen&&fine.matches&&!reduce.matches){const e=1-Math.exp(-dt*20);cursor.x+=(mouse.x-cursor.x)*e;cursor.y+=(mouse.y-cursor.y)*e;halo.style.transform=`translate3d(${cursor.x}px,${cursor.y}px,0)`;}
if(!reduce.matches)raf=requestAnimationFrame(render);
}
function start(){if(raf)cancelAnimationFrame(raf);raf=0;if(!document.hidden){last=performance.now();raf=requestAnimationFrame(render);}}
addEventListener('particleframe',()=>{if(reduce.matches)start();});reduce.addEventListener('change',start);document.addEventListener('visibilitychange',start);addEventListener('scroll',()=>{if(reduce.matches)start();},{passive:true});
fetch('graphics/morph-points.json').then(r=>{if(!r.ok)throw Error('Particle data unavailable');return r.json();}).then(data=>{shapes=data;start();}).catch(()=>{canvas.dataset.shapeError='true';});start();
})();
