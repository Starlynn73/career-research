(()=> {
const toc=document.getElementById('context-nav');
if(!toc)return;
const links=Array.from(toc.querySelectorAll('a'));
const entries=links.map(a=>({a,node:document.getElementById(a.getAttribute('href').slice(1))})).filter(x=>x.node);
const mobile=window.matchMedia('(max-width:1050px)');
const menus=Array.from(document.querySelectorAll('.journal-menu,.journal-toc'));
let pending=false;
function mark(a){links.forEach(l=>{if(l===a)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});}
function update(){pending=false;const line=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)+30;const sorted=entries.slice().sort((a,b)=>a.node.getBoundingClientRect().top-b.node.getBoundingClientRect().top);let active=sorted[0];for(const item of sorted){if(item.node.getBoundingClientRect().top<=line)active=item;}if(window.scrollY>0&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)active=sorted[sorted.length-1];if(active)mark(active.a);}
function schedule(){if(!pending){pending=true;window.requestAnimationFrame(update);}}
function responsive(){menus.forEach(d=>{d.open=!mobile.matches});schedule();}
entries.forEach(({a,node})=>a.addEventListener('click',e=>{e.preventDefault();if(mobile.matches)menus[1].open=false;const disclosure=node.closest('details');if(disclosure)disclosure.open=true;history.pushState(null,'',a.getAttribute('href'));node.scrollIntoView({block:'start',behavior:'instant'});mark(a);}));
if(mobile.addEventListener)mobile.addEventListener('change',responsive);else mobile.addListener(responsive);
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);responsive();
})();