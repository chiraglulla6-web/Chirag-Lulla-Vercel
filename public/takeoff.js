(() => {
  const section=document.getElementById('aviation'),stage=section.querySelector('.takeoff-stage'),canvas=document.getElementById('takeoff-canvas'),ctx=canvas.getContext('2d'),label=document.getElementById('flight-phase');if(!ctx)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),plane=new Image();plane.src='graphics/emirates-a380.png';let groups=[],w=0,h=0,start=0,travel=1,progress=0,target=0,raf=0,last=0,visible=false;
  const clamp=x=>Math.max(0,Math.min(1,x));
  function measure(){const header=0;w=innerWidth;h=Math.max(450,innerHeight-header);travel=h*2.8;section.style.height=h+travel+'px';stage.style.height=h+'px';stage.style.top=header+'px';start=section.getBoundingClientRect().top+scrollY-header;const dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);update();}
  function update(){target=clamp((scrollY-start)/travel);if(!raf&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(draw);}}
  function draw(now){raf=0;if(!visible||document.hidden)return;const dt=Math.min((now-last)/1000,.04)||.016;last=now;progress=reduce.matches?target:progress+(target-progress)*(1-Math.exp(-dt*13));const p=progress,lift=clamp((p-.2)/.8);ctx.clearRect(0,0,w,h);
    // Perspective projection of runway edge lights and centerline onto the ground plane.
    const horizon=h*.73,vanish=w*.15;ctx.fillStyle='#c7ad76';
    for(let row=0;row<72;row++){const z=(row/72+p*.45)%1,depth=z*z,y=horizon+depth*h*.31;ctx.globalAlpha=.15+depth*.6;const spread=depth*w*.65;for(const lane of [-1,0,1]){if(lane===0&&row%3===0)continue;const x=vanish+depth*w*.48+lane*spread;ctx.beginPath();ctx.arc(x,y,.6+depth*1.8,0,Math.PI*2);ctx.fill();}}
    ctx.globalAlpha=1;
    const size=w<700?w*1.05:Math.min(w*.8,1250),x=w*(.92-p*1.34),y=h*(.65-.5*lift*lift),angle=-.1+lift*.19;
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);const zoom=1-lift*.16;ctx.scale(zoom,zoom);
    if(plane.complete&&plane.naturalWidth){ctx.globalAlpha=.20;ctx.drawImage(plane,-size*.5,-size*.25,size,size*.5);ctx.globalAlpha=1;}
    const step=w<700?2:1;
    for(const group of groups){ctx.fillStyle=group.color;ctx.beginPath();for(let i=0;i<group.points.length;i+=step){const v=group.points[i],px=v[0]*size,py=v[1]*size;ctx.moveTo(px+1.05,py);ctx.arc(px,py,w<700?.9:1.1,0,Math.PI*2);}ctx.fill();}ctx.restore();
    label.textContent=p<.2?'CLEARED FOR TAKEOFF':p<.75?'LEAVING THE FAMILIAR':'ENDLESS POSSIBILITIES';section.style.setProperty('--flight-copy-opacity',1-clamp((p-.6)/.3));
    if(Math.abs(target-progress)>.0001)raf=requestAnimationFrame(draw);
  }
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)update();else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'100px'}).observe(section);
  fetch('graphics/a380-points.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(points=>{const map=new Map();for(const v of points){const color=`rgb(${v[2]},${v[3]},${v[4]})`;if(!map.has(color))map.set(color,[]);map.get(color).push(v);}groups=[...map].map(([color,points])=>({color,points}));update();}).catch(()=>{if(plane.complete)update();});plane.onload=update;
  addEventListener('scroll',update,{passive:true});addEventListener('resize',measure);addEventListener('load',measure);addEventListener('journeylayout',measure);document.addEventListener('visibilitychange',update);reduce.addEventListener('change',update);measure();
})();
