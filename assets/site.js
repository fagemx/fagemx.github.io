// Old links used route names and project slugs in the fragment.
(() => {
  const body = document.body;
  const root = body.dataset.root;
  const view = body.dataset.view;
  const landings = ['fde','rd','fullstack'];
  function path(name) {
    return root + (name ? name + '/' : '') + (location.protocol === 'file:' ? 'index.html' : '');
  }
  function redirect() {
    const hash = location.hash;
    const oldCase = hash.match(/^#case-(edda|gstack|pgs)$/);
    if (oldCase) {
      const slug = {edda:'edda', gstack:'gstack-game', pgs:'pgs-mis'}[oldCase[1]];
      if (view !== slug) location.replace(path('cases/' + slug));
      return;
    }
    const legacy = hash.match(/^#\/(fde|rd|fullstack)\/?$/);
    const role = legacy ? legacy[1] : new URLSearchParams(location.search).get('route');
    if (landings.includes(role) && view !== role) {
      location.replace(path(role) + (legacy ? '' : hash));
    }
  }
  const selector = document.querySelector('.version');
  if (selector) {
    document.addEventListener('click', e => {
      if (!selector.contains(e.target)) selector.open = false;
    });
    selector.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        selector.open = false;
        selector.querySelector('summary').focus();
      }
    });
    selector.addEventListener('focusout', e => {
      if (e.relatedTarget && !selector.contains(e.relatedTarget)) selector.open = false;
    });
  }
  redirect();
  window.addEventListener('hashchange', redirect);
  const isLanding = view === 'home' || landings.includes(view);
  if (isLanding) {
    try { sessionStorage.setItem('portfolio-route',view); } catch {}
  } else {
    let last = '';
    try { last = sessionStorage.getItem('portfolio-route'); } catch {}
    const origin = new URLSearchParams(location.search).get('via');
    if (landings.includes(origin)) last = origin;
    if (landings.includes(last)) {
      document.querySelectorAll('[data-return]').forEach(link => {
        link.href = path(last) + link.dataset.return;
      });
    }
  }
  const sim = document.querySelector('.sim');
  if (!sim) return;
  // Example revisions, independent of the actual source files or schedule.
  const examples = [
    [[8,8,7,7],'同事改完製作表，本機也收到第 8 版。儀表板還在讀第 7 版，按重新整理也一樣。下一次排程才會把新內容整理進去。'],
    [[8,8,8,8],'排程讀到第 8 版，整理後發布。儀表板和代理現在都能查到新編號。'],
    [[8,7,7,7],'排程複製成功，讀到的卻是舊版。第一個差異出現在本機副本，先核對同步狀態，再用新增的素材編號驗收。']
  ];
  const buttons = sim.querySelectorAll('button');
  function select(index) {
    const [versions, explanation] = examples[index];
    sim.querySelectorAll('dd').forEach((item, n) => {
      item.textContent = 'v' + versions[n];
      item.parentElement.classList.toggle('stale', versions[n] !== versions[0]);
    });
    buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === index)));
    document.getElementById('outcome').textContent = explanation;
  }
  buttons.forEach((button, n) => button.addEventListener('click', () => select(n)));
  sim.querySelector('.actions').hidden = false;
  select(0);
})();
