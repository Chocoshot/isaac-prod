(()=>{
 'use strict';
 const key='ip-audio';
 let enabled=false,inserting=false;
 try{enabled=localStorage.getItem(key)==='1'}catch{}
 const samples={};
 for(const [name,volume] of Object.entries({select:.38,insert:.52,click:.22})){
  const sound=new Audio('assets/sfx/'+name+'.wav');sound.preload='auto';sound.volume=volume;samples[name]=sound;
 }
 const control=document.createElement('button');
 control.className='sound-toggle';control.type='button';
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" class="sound-wave"/></svg>';
 function display(){control.innerHTML=icon;control.setAttribute('aria-pressed',String(enabled));control.setAttribute('aria-label',(enabled?'Mute':'Enable')+' website sound effects');control.title=(enabled?'Mute':'Enable')+' sound effects';if(!enabled)control.querySelector('.sound-wave').setAttribute('d','m16 9 6 6m0-6-6 6')}
 function stop(){for(const a of Object.values(samples)){a.pause();a.currentTime=0}}
 function play(name){if(!enabled)return;const a=samples[name];if(!a)return;a.pause();a.currentTime=0;a.play().catch(()=>{})}
 control.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'1':'0')}catch{}display();if(enabled)play('click');else stop()});
 document.addEventListener('click',e=>{
  if(e.target.closest('.sound-toggle,video'))return;
  const b=e.target.closest('button,a,summary');if(!b||!enabled||b.disabled||inserting)return;
  if(b.matches('#insert,#load,[aria-label="Play tape"]')){stop();inserting=true;play('insert');setTimeout(()=>inserting=false,1100)}
  else if(b.matches('#library button,[aria-label^="Preset "],[aria-label="Next tape"],[aria-label="Previous tape"]')){stop();play('select')}
  else play('click');
 },true);
 display();
 const theme=document.getElementById('theme');
 if(theme){const group=document.createElement('div');group.className='header-controls';theme.before(group);group.append(control,theme)}
 else document.body.append(control);
 addEventListener('pagehide',()=>{stop();inserting=false});
 addEventListener('pageshow',()=>{try{enabled=localStorage.getItem(key)==='1'}catch{}display();inserting=false});
})();
