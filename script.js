(() => {
 const dialog=document.querySelector('#lightbox'), large=document.querySelector('#large'), close=document.querySelector('#close'), prev=document.querySelector('#previous'), next=document.querySelector('#next'), mode=document.querySelector('#mode'), quick=document.querySelector('#quick-menu');
 let active=[],index=0,trigger=null;
 function update(){const item=active[index];if(!item)return;large.src=item.getAttribute('href');large.alt='';prev.hidden=next.hidden=active.length<2;}
 function move(step){if(active.length){index=(index+step+active.length)%active.length;update();}}
 function open(item){const panel=item.closest('.panel');const readable=document.body.classList.contains('read-mode');const source=readable?'.reading [data-photo]':'.artwork [data-photo]';active=Array.from(panel.querySelectorAll(source));index=active.findIndex(a=>a.dataset.photo===item.dataset.photo);if(index<0){active=[item];index=0;}trigger=item;update();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');document.body.classList.add('locked');close.focus();}
 function shut(){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');document.body.classList.remove('locked');} }
 document.addEventListener('click',e=>{const a=e.target.closest('[data-photo]');if(a){e.preventDefault();open(a);return;}if(quick.open&&!e.target.closest('#quick-menu'))quick.open=false;});
 close.addEventListener('click',shut);prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));dialog.addEventListener('click',e=>{if(e.target===dialog)shut();});dialog.addEventListener('close',()=>{document.body.classList.remove('locked');large.removeAttribute('src');if(trigger&&trigger.matches(':focus-visible'))trigger.focus();});
 document.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}if(e.key==='ArrowRight'){e.preventDefault();move(1);}if(e.key==='Escape'&&typeof dialog.close!=='function')shut();});
 let touchX=null;dialog.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;},{passive:true});dialog.addEventListener('touchend',e=>{if(touchX===null)return;let delta=e.changedTouches[0].clientX-touchX;if(Math.abs(delta)>50)move(delta<0?1:-1);touchX=null;},{passive:true});
 let isRead=false;try{isRead=sessionStorage.getItem('portfolio-reading')==='true';}catch(e){}function setMode(on,save){document.body.classList.toggle('read-mode',on);mode.textContent=on?'Desain asli':'Mode baca';mode.setAttribute('aria-pressed',String(on));if(save)try{sessionStorage.setItem('portfolio-reading',String(on));}catch(e){}}
 const scrollState=()=>document.body.classList.toggle("scrolled",window.scrollY>80);window.addEventListener("scroll",scrollState,{passive:true});scrollState();setMode(isRead,false);mode.addEventListener('click',()=>{const panel=Array.from(document.querySelectorAll('.panel')).find(p=>p.getBoundingClientRect().bottom>80);setMode(!document.body.classList.contains('read-mode'),true);if(panel)panel.scrollIntoView({behavior:'instant'});});
})();

// Repeat on return and when navigating to a panel already in view.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const panels = document.querySelectorAll('.panel');
  for (const panel of panels) {
    for (const selector of ['.hotspot[href^="#"]', '.reading :is(.btn,.menu-card,.actions a)']) {
      panel.querySelectorAll(selector).forEach((link, i) => {
        link.style.setProperty('--menu-delay', (100 + 75 * Math.min(i, 5)) + 'ms');
      });
    }
  }
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('entering', entry.isIntersecting);
    }
  }, {rootMargin: '0px 0px -8% 0px'});
  panels.forEach(panel => reveal.observe(panel));

  let pending, timer;
  function scheduleArrival() {
    if (!pending) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const panel = pending;
      pending = null;
      const bounds = panel.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
      if (panel.getAnimations?.({subtree:true}).some(a => a.animationName === 'enter-panel')) return;
      panel.classList.remove('entering');
      void panel.offsetWidth;
      panel.classList.add('entering');
    }, 110);
  }
  function navigate(hash) {
    clearTimeout(timer);
    pending = document.getElementById(hash.slice(1));
    if (!pending?.matches('.panel')) pending = null;
    scheduleArrival();
  }
  window.addEventListener('hashchange', () => navigate(location.hash));
  window.addEventListener('scroll', scheduleArrival, {passive:true});
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) navigate(link.hash);
  });
}
