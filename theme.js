const $=id=>document.getElementById(id);
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
let override=null;
function readOverride(){try{const saved=localStorage.getItem('ip-theme-override');return saved==='1'?true:saved==='0'?false:null}catch{return override}}
function theme(night){document.documentElement.classList.toggle('night',night);document.body.classList.toggle('night',night);$('logo').src='assets/logo-'+(night?'night':'day')+'.svg';$('theme').setAttribute('aria-pressed',String(night));$('theme').setAttribute('aria-label',night?'Switch to day mode':'Switch to night mode')}
function syncTheme(){override=readOverride();theme(override??systemTheme.matches)}
syncTheme();
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('theme-initializing')));
systemTheme.addEventListener?.('change',()=>{if(override===null)theme(systemTheme.matches)});
window.addEventListener('pageshow',syncTheme);
window.addEventListener('storage',e=>{if(e.key==='ip-theme-override'||e.key===null)syncTheme()});
$('theme').onclick=()=>{override=!document.body.classList.contains('night');theme(override);try{localStorage.setItem('ip-theme-override',override?'1':'0')}catch{}};
const social=document.createElement('nav');social.className='fixed-social';social.setAttribute('aria-label','Social profiles');
const svg=(d)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const links=[
['Instagram','https://www.instagram.com/isaac_choco/',svg('<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.8" r="1" fill="currentColor"/>')],
['GitHub','https://github.com/Chocoshot',svg('<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.69 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>')]
];
for(const [label,url,shape] of links){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',label);a.title=label;a.innerHTML=shape;social.append(a)}document.body.append(social);
const arrow=document.querySelector('.scroll-down');if(arrow){const fade=()=>arrow.style.opacity=Math.max(0,1-scrollY/120);fade();addEventListener('scroll',fade,{passive:true})}
