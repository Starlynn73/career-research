(() => {
  const primary = document.querySelector('#research-nav');
  const context = document.querySelector('#context-nav');
  const menu = document.querySelector('.journal-menu');
  const toc = document.querySelector('.journal-toc');
  const mobile = matchMedia('(max-width: 1050px)');
  const sections = [
    ['overview-title', [['page-title','Introduction'],['scope-title','Research scope'],['overview-title','Research overview']]],
    ['paths', [['career-01','Forward Deployed Engineering'],['career-02','Cybersecurity']]],
    ['internships', [['role-coinbase','Coinbase'],['role-pal-intern','Palantir'],['role-walmart','Walmart'],['role-langan','Langan'],['role-appian','Appian'],['role-astera','Astera Labs']]],
    ['fulltime', [['role-pal-grad','Palantir'],['role-anduril','Anduril Industries']]],
    ['comparison', [['compare-table','Career comparison table'],['compare-findings','Understanding the findings'],['compare-limitations','Research limitations']]],
    ['skills', [['skills-fde','Forward Deployed Engineering'],['skills-cyber','Cybersecurity'],['skills-professional','Professional skills'],['skills-academic','Academic foundation'],['skills-development','Technical development'],['skills-resources','Learning resources'],['skills-plan','Preparation plan']]],
    ['direction', [['direction-academic','Academic background'],['direction-learning','What I have learned'],['direction-education','Education and career'],['direction-portfolio','Professional portfolio'],['direction-ahead','Looking ahead']]],
    ['sources', [['sources-employers','Employer sources'],['sources-availability','Source availability'],['sources-method','Research methodology'],['sources-resources','Supporting resources'],['sources-ai','AI assistance and verification'],['sources-docs','Project documentation']]]
  ];
  const main = document.querySelector('#main');
  const groups = sections.map(([id, entries], i) => ({
    id, entries, nodes: i === 0 ? [...main.querySelectorAll(':scope > .hero, :scope > .overview')] : [document.getElementById(id)]
  }));
  const opportunities = document.getElementById('opportunities');
  const shared = [...opportunities.children].filter(el => !['internships','fulltime'].includes(el.id));
  let current = null, scheduled = false;
  function mark(nav,id) {
    for (const a of nav.querySelectorAll('a')) {
      if (a.hash === '#' + id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  function groupFor(target) {
    if (!target) return groups[0];
    if (target === opportunities || shared.some(n => n.contains(target))) return groups[2];
    return groups.find(g => g.nodes.some(n => n && n.contains(target))) || groups[0];
  }
  function show(group) {
    if (current === group) return;
    current = group;
    for (const g of groups) for (const n of g.nodes) n.hidden = g !== group;
    opportunities.hidden = !['internships','fulltime'].includes(group.id);
    for (const n of shared) n.hidden = group.id !== 'internships';
    mark(primary,group.id);
    context.replaceChildren(...group.entries.map(([id,label]) => {
      const a = document.createElement('a'); a.href = '#' + id; a.textContent = label; return a;
    }));
    document.documentElement.classList.add('journal-paged');
  }
  function update() {
    scheduled = false;
    if (!current) return;
    const line = document.querySelector('.site-header').getBoundingClientRect().bottom + (mobile.matches ? 110 : 55);
    const entries = current.entries.map(([id]) => document.getElementById(id)).filter(Boolean).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
    let active = entries[0];
    for (const n of entries) if (n.getBoundingClientRect().top <= line) active = n;
    if (entries.length && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = entries[entries.length-1];
    if (active) mark(context,active.id);
  }
  function schedule() { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } }
  function route(hash = location.hash) {
    let id; try { id = decodeURIComponent(hash.slice(1)); } catch { id = ''; }
    const target = document.getElementById(id);
    const group = groups.find(g => g.id === id) || groupFor(target);
    const changed = current !== group;
    show(group);
    if (mobile.matches) { menu.open = false; toc.open = false; }
    mark(context, group.entries.some(([key]) => key === id) ? id : group.entries[0][0]);
    requestAnimationFrame(() => {
      if (!target || id === 'main' || (changed && id === group.id)) window.scrollTo({top:0,behavior:'auto'});
      else { const disclosure = target.closest('details'); if(disclosure) disclosure.open = true; target.scrollIntoView({block:'start',behavior:'auto'}); }
      schedule();
    });
  }
  function responsive() { menu.open = toc.open = !mobile.matches; schedule(); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.hash !== location.hash) history.pushState(null,'',a.hash);
    route(a.hash);
  });
  for (const d of [menu,toc]) {
    d.addEventListener('toggle',schedule);
    d.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&d.open){d.open=false;d.querySelector('summary').focus();}});
  }
  mobile.addEventListener('change',responsive);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('hashchange',()=>route());
  addEventListener('popstate',()=>route());
  document.addEventListener('toggle',schedule,true);
  responsive(); route();
})();
