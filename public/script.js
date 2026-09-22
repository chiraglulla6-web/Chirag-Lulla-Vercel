document.getElementById('year').textContent = new Date().getFullYear();
const navigation = document.querySelectorAll('nav a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navigation.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-10% 0px -55% 0px' });
  document.querySelectorAll('#roots, #work, #films, #contact').forEach(section => observer.observe(section));
}
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.scroll-progress');
function updateProgress(){const height=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(height>0?scrollY/height:0)+')';}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
if ('IntersectionObserver' in window && !motionPreference.matches) {
  document.body.classList.add('motion-ready');
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.section-heading,.project,.career-card,.film-card,.tech-grid article,.about-heading,.about-content').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!motionPreference.matches){document.querySelectorAll('.project-aside').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(800px) rotateX(${-y*9}deg) rotateY(${x*9}deg)`;card.style.boxShadow=`${-x*15}px ${15-y*10}px 45px #0006`;});card.addEventListener('pointerleave',()=>{card.style.transform='';card.style.boxShadow='';});});}
