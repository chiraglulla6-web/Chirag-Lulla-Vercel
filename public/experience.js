(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),loader=document.getElementById('arrival-loader');let done=false;
  const quotes=['A little curiosity.','A world still to discover.','Endless possibilities.'];let quote=0;
  const timer=setInterval(()=>{if(done)return;quote=Math.min(quote+1,quotes.length-1);document.getElementById('loader-quote').textContent=quotes[quote];},750);
  const enter=()=>{if(done)return;done=true;clearInterval(timer);document.documentElement.classList.remove('is-loading');loader.setAttribute('aria-hidden','true');setTimeout(()=>{loader.hidden=true;},800);};
  document.getElementById('skip-arrival').onclick=enter;
  const avatar=document.getElementById('globe-avatar'),assets=Promise.allSettled([document.fonts?.ready,avatar.decode()]);
  Promise.all([Promise.race([assets,new Promise(r=>setTimeout(r,3200))]),new Promise(r=>setTimeout(r,reduced.matches?0:2300))]).then(enter);
  addEventListener('pageshow',e=>{if(e.persisted)enter();});
  const form=document.getElementById('contact-form'),status=document.getElementById('contact-status'),submit=form.querySelector('[type="submit"]');let sending=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(sending||!form.reportValidity())return;
    const values=Object.fromEntries(new FormData(form));if(values._honey)return;
    sending=true;submit.disabled=true;submit.textContent='Sending…';status.textContent='';
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
    try{
      values._url=window.location.href;values._subject=`${values.name} sent a message: ${values.subject}`;values._replyto=values.email;
      const response=await fetch('https://formsubmit.co/ajax/chiraglulla6@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(values),signal:controller.signal});
      const result=await response.json();if(!response.ok||!(result.success===true||result.success==='true'))throw Error('Submission failed');
      const needsActivation=/activat|confirm.*email/i.test(result.message||'');
      status.textContent=needsActivation?'The contact form is temporarily unavailable. Please try again later.':'Your message was submitted. Thanks for reaching out!';
      status.dataset.state=needsActivation?'error':'success';if(!needsActivation)form.reset();
    }catch(error){status.dataset.state='error';status.textContent='Your message couldn’t be confirmed. Your text is still here—please try again.';}
    finally{clearTimeout(timeout);sending=false;submit.disabled=false;submit.textContent='Send message ↗';}
  });
})();
