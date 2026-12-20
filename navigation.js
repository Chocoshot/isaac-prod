// Mobile navigation: progressive enhancement, desktop links remain unchanged.
(()=>{
 'use strict';
 const header=document.querySelector('.header');
 const nav=document.getElementById('main-navigation');
 const toggle=header?.querySelector('.mobile-menu-toggle');
 if(!header||!nav||!toggle)return;
 const mobile=window.matchMedia('(max-width: 768px)');
 let open=false;
 function update(next,returnFocus=false){
  open=mobile.matches&&next;
  header.classList.toggle('menu-open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  // Inert prevents hidden links from receiving keyboard or screen-reader focus.
  nav.inert=mobile.matches&&!open;
  if(mobile.matches&&!open)nav.setAttribute('aria-hidden','true');
  else nav.removeAttribute('aria-hidden');
  if(returnFocus&&mobile.matches)toggle.focus();
 }
 toggle.addEventListener('click',event=>{
  update(!open);
  if(open&&event.detail===0)nav.querySelector('a')?.focus();
 });
 nav.addEventListener('click',event=>{
  if(event.target.closest('a'))update(false);
 });
 document.addEventListener('pointerdown',event=>{
  if(open&&!header.contains(event.target))update(false);
 });
 document.addEventListener('focusin',event=>{
  if(open&&!header.contains(event.target))update(false);
 });
 document.addEventListener('keydown',event=>{
  if(open&&event.key==='Escape'){event.preventDefault();update(false,true)}
 });
 const resize=()=>update(false);
 if(mobile.addEventListener)mobile.addEventListener('change',resize);
 else mobile.addListener(resize);
 window.addEventListener('pagehide',()=>update(false));
 window.addEventListener('pageshow',()=>update(false));
 header.classList.add('menu-enabled');
 update(false);
})();
