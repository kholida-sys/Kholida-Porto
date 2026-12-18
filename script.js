'use strict';
document.documentElement.classList.add('js');
const toggle=document.querySelector('.nav-toggle'), nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Buka menu');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
const photos=[...document.querySelectorAll('a.zoom')],dialog=document.querySelector('#lightbox'),large=document.querySelector('#large-photo'),caption=document.querySelector('#photo-caption'),count=document.querySelector('#photo-count'),prev=document.querySelector('#prev-photo'),next=document.querySelector('#next-photo'),close=document.querySelector('#close-photo');
let current=0,opener=null;
function show(index){current=(index+photos.length)%photos.length;const a=photos[current];large.src=a.href;large.alt=a.querySelector('img').alt;caption.textContent=a.dataset.caption||large.alt;count.textContent=`${current+1} / ${photos.length}`;prev.disabled=next.disabled=photos.length<2;}
if(typeof dialog.showModal==='function'){
 photos.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();opener=a;show(i);dialog.showModal();close.focus();}));
 prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('keydown',e=>{if(photos.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));}});
 dialog.addEventListener('close',()=>{large.removeAttribute('src');opener?.focus();});
}
