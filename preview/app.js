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
  let current = '', scheduled = false;
  function mark(nav, id) {
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === '#' + id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  function update() {
    scheduled = false;
    const header = document.querySelector('.site-header');
    const line = header.getBoundingClientRect().bottom + 48;
    let index = 0;
    sections.forEach(([id], i) => {
      if (document.getElementById(id).getBoundingClientRect().top <= line) index = i;
    });
    const [id, entries] = sections[index];
    if (current !== id) {
      current = id;
      mark(primary,id);
      context.replaceChildren(...entries.map(([target,label]) => {
        const a = document.createElement('a');
        a.href = '#' + target;
        a.textContent = label;
        return a;
      }));
    }
    let active = entries[0][0];
    for (const [target] of entries) {
      if (document.getElementById(target).getBoundingClientRect().top <= line) active = target;
    }
    mark(context,active);
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  function responsive() {
    menu.open = toc.open = !mobile.matches;
    schedule();
  }
  for (const [nav, disclosure] of [[primary,menu],[context,toc]]) {
    nav.addEventListener('click', e => {
      const link = e.target.closest('a');
      if (!link) return;
      if (mobile.matches) disclosure.open = false;
      schedule();
    });
    disclosure.addEventListener('toggle', schedule);
    disclosure.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobile.matches && disclosure.open) {
        disclosure.open = false;
        disclosure.querySelector('summary').focus();
      }
    });
  }
  mobile.addEventListener('change', responsive);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('hashchange', schedule);
  document.addEventListener('toggle', schedule, true);
  responsive();
  update();
})();
