(() => {
  let previousFocus=null, previousOverflow='';
  document.querySelectorAll('[data-dialog]').forEach(button=>{
    button.addEventListener('click',()=>{
      const dialog=document.getElementById(button.dataset.dialog);
      if(!dialog)return;
      previousFocus=button;previousOverflow=document.body.style.overflow;
      const iframe=dialog.querySelector('iframe[data-src]');
      if(iframe)iframe.src=iframe.dataset.src;
      dialog.showModal();document.body.style.overflow='hidden';
      dialog.querySelector('.dialog-close').focus();
    });
  });
  document.querySelectorAll('.story-dialog').forEach(dialog=>{
    dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>{const frame=dialog.querySelector('iframe');if(frame)frame.removeAttribute('src');document.body.style.overflow=previousOverflow;if(previousFocus)previousFocus.focus();});
  });
})();
