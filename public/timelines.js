(() => {
  const sections=[...document.querySelectorAll('[data-timeline]')];
  if(!sections.length)return;
  const header=document.querySelector('header'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let layouts=[],queued=false;
  document.documentElement.classList.add('timeline-enhanced');
  function schedule(section,stage){
    const n=section.querySelectorAll('.timeline-slide').length,route=section.dataset.timeline==='locations';let cursor=0;
    const stops=Array.from({length:n},(_,i)=>{const at=cursor,hold=stage*(i===0?(route?1.15:.6):i===n-1?.65:.45);cursor+=hold;const end=cursor;if(i<n-1)cursor+=stage*.95;return {at,end};});return {stops,travel:cursor};
  }
  function measure(){
    const headerHeight=0,stage=Math.max(470,innerHeight-headerHeight);
    document.documentElement.style.setProperty('--timeline-header',headerHeight+'px');
    sections.forEach(section=>{const vertical=innerWidth<=700&&section.dataset.timeline==='education';section.classList.toggle('vertical-education',vertical);const {travel}=schedule(section,stage);section.style.setProperty('--stage-height',stage+'px');section.style.height=vertical?'auto':stage+travel+'px';});
    layouts=sections.map(section=>({...schedule(section,stage),section,slides:[...section.querySelectorAll('.timeline-slide')],start:section.getBoundingClientRect().top+scrollY-headerHeight,window:section.querySelector('.timeline-window'),track:section.querySelector('.timeline-track'),buttons:[...section.querySelectorAll('[data-step]')],index:-1,vertical:innerWidth<=700&&section.dataset.timeline==='education'}));
    update();dispatchEvent(new Event('journeylayout'));
  }
  function update(){queued=false;let particleState=null;
    layouts.forEach(t=>{if(t.vertical){
        const focus=innerHeight*.4;let nearest=0,distance=Infinity;const rect=t.section.getBoundingClientRect();
        t.track.style.transform='none';
        t.slides.forEach((slide,i)=>{const r=slide.getBoundingClientRect(),d=Math.abs(r.top+Math.min(r.height*.35,220)-focus);if(d<distance){distance=d;nearest=i;}const strength=Math.max(0,1-d/(innerHeight*.75));slide.style.setProperty('--reading-opacity',.22+.78*strength);slide.style.setProperty('--reading-blur',(1-strength)*2+'px');slide.setAttribute('aria-hidden','false');slide.inert=false;});
        t.index=nearest;t.slides.forEach((slide,i)=>slide.classList.toggle('reading',i===nearest));
        if(rect.top<focus&&rect.bottom>focus){const shape=t.slides[nearest].dataset.frameShape;particleState={from:shape,to:shape,mix:0};}
        return;
      }const offset=clamp(scrollY-t.start,0,t.travel);let position=t.slides.length-1;
      for(let i=0;i<t.stops.length;i++){const stop=t.stops[i];if(offset<=stop.end){position=i;break;}const next=t.stops[i+1];if(next&&offset<next.at){const u=(offset-stop.end)/(next.at-stop.end);position=i+u*u*(3-2*u);break;}}
      const index=Math.round(position),progress=position/(t.slides.length-1);t.track.style.transform=`translate3d(${-position*t.window.clientWidth}px,0,0)`;t.section.querySelector('.rail-line i').style.transform=`scaleX(${progress})`;
      if(t.index!==index){t.index=index;t.buttons.forEach((b,i)=>{b.classList.toggle('current',i===index);b.setAttribute('aria-current',i===index?'step':'false');});t.slides.forEach((s,i)=>{s.setAttribute('aria-hidden',String(i!==index));s.inert=i!==index;});t.section.querySelector('.current-chapter').textContent=String(index+1).padStart(2,'0');t.section.querySelector('.timeline-next').textContent=index===t.slides.length-1?'CONTINUE DOWN ↓':'KEEP SCROLLING →';}
      if(scrollY>=t.start-2&&scrollY<=t.start+t.travel+2){const from=Math.floor(position),to=Math.min(from+1,t.slides.length-1);particleState={from:t.slides[from].dataset.frameShape,to:t.slides[to].dataset.frameShape,mix:position-from};}
    });window.particleTimeline=particleState;dispatchEvent(new Event('particleframe'));
  }
  function go(section,index){const t=layouts.find(x=>x.section===section);if(!t)return;index=clamp(index,0,t.slides.length-1);window.scrollTo({top:t.vertical?t.slides[index].getBoundingClientRect().top+scrollY:t.start+t.stops[index].at,behavior:reduced.matches?'instant':'smooth'});}
  sections.forEach(section=>{section.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>go(section,Number(button.dataset.step))));section.querySelector('.timeline-window').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const t=layouts.find(x=>x.section===section);go(section,e.key==='Home'?0:e.key==='End'?t.slides.length-1:t.index+(e.key==='ArrowRight'?1:-1));}});});
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',measure);addEventListener('load',measure);if(document.fonts)document.fonts.ready.then(measure);measure();
})();
