(() => {
  const cards=[...document.querySelectorAll('.role-card')];
  const search=document.querySelector('#search');
  const track=document.querySelector('#track');
  const verification=document.querySelector('#verification');
  const savedOnly=document.querySelector('#savedOnly');
  const key='career-research-preview-saved-v1';
  const validIds=new Set(cards.map(c=>c.dataset.id));
  let saved=new Set(), persistent=true;
  try {
    const parsed=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(parsed))saved=new Set(parsed.filter(id=>typeof id==='string'&&validIds.has(id)));
  } catch { persistent=false; }
  const normalize=s=>String(s).toLocaleLowerCase().replaceAll(/\s+/g,' ').trim();
  function filter(){
    const q=normalize(search.value);
    let count=0,interns=0,full=0;
    for(const card of cards){
      const match=(!q||normalize(card.dataset.search).includes(q))&&
        (track.value==='all'||card.dataset.track===track.value)&&
        (verification.value==='all'||card.dataset.verification===verification.value)&&
        (!savedOnly.checked||saved.has(card.dataset.id));
      card.hidden=!match;
      if(match){count++;if(card.dataset.type==='intern')interns++;else full++;}
    }
    document.querySelector('#count').textContent=count+' of '+cards.length+' roles shown / '+saved.size+' saved';
    document.querySelector('#intern-empty').hidden=interns!==0;
    for(const group of document.querySelectorAll('[data-intern-group]'))group.hidden=![...group.querySelectorAll('.role-card')].some(card=>!card.hidden);
    document.querySelector('#full-empty').hidden=full!==0;
  }
  function updateButton(button){
    const id=button.dataset.save,on=saved.has(id);
    const card=cards.find(c=>c.dataset.id===id);
    button.hidden=false;
    button.textContent=on?'Saved':'Save';
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',(on?'Unsave ':'Save ')+card.querySelector('.company').textContent+' '+card.querySelector('h4').textContent);
  }
  const buttons=[...document.querySelectorAll('[data-save]')];
  for(const button of buttons){
    updateButton(button);
    button.addEventListener('click',()=>{
      const id=button.dataset.save;
      if(saved.has(id))saved.delete(id);else saved.add(id);
      try{localStorage.setItem(key,JSON.stringify([...saved]));}
      catch{persistent=false;}
      if(!persistent)document.querySelector('#save-note').textContent='Saving is available for this visit only because browser storage is unavailable.';
      updateButton(button);
      filter();
    });
  }
  function reset(){search.value='';track.value='all';verification.value='all';savedOnly.checked=false;filter();}
  search.addEventListener('input',filter);
  track.addEventListener('change',filter);
  verification.addEventListener('change',filter);
  savedOnly.addEventListener('change',filter);
  document.querySelector('#reset').addEventListener('click',()=>{reset();search.focus();});
  function revealHash(){
    const id=decodeURIComponent(location.hash.slice(1));
    const card=cards.find(c=>c.id===id);
    if(!card)return;
    reset();
    card.querySelector('details').open=true;
    card.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',revealHash);
  if(!persistent)document.querySelector('#save-note').textContent='Browser storage is unavailable. Saved roles will last for this visit only.';
  document.querySelector('#filters').hidden=false;
  filter();revealHash();
})();


(() => {
 const button=document.querySelector('.menu-toggle'), nav=document.querySelector('#research-nav');
 if(!button||!nav)return;
 const mobile=window.matchMedia('(max-width:760px)');
 function setOpen(open){button.setAttribute('aria-expanded',String(open));nav.hidden=mobile.matches&&!open;}
 function sync(){button.hidden=!mobile.matches;setOpen(false);}
 button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(mobile.matches&&e.target.closest('a')){setOpen(false);const target=document.getElementById(e.target.closest('a').hash.slice(1));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&button.getAttribute('aria-expanded')==='true'){setOpen(false);button.focus();}});
 mobile.addEventListener('change',sync);sync();
})();
