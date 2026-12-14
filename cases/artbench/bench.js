// Static screenshots and test replays stay readable without JavaScript.
(() => {
  for (const group of document.querySelectorAll('[data-switch]')) {
    const items = [...group.children].filter(el => el.hasAttribute('data-choice'));
    const nav = document.createElement('div');
    nav.className = group.dataset.switch;
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label',group.dataset.label);
    function show(current) {
      items.forEach((item, i) => {
        item.hidden = current !== i;
        nav.children[i].setAttribute('aria-pressed', String(current === i));
      });
    }
    items.forEach((item,i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = item.dataset.choice;
      btn.addEventListener('click', () => show(i));
      nav.append(btn);
    });
    group.prepend(nav);
    show(0);
    const showHash = () => {
      const i = items.findIndex(item => item.id && '#' + item.id === location.hash);
      if (i >= 0) {
        show(i);
        group.scrollIntoView({block:'start'});
      }
    };
    // Selecting another tab keeps the URL, so the same anchor can be used again.
    items.forEach((item, i) => {
      if (!item.id) return;
      for (const link of document.querySelectorAll('a[href="#' + item.id + '"]')) {
        link.addEventListener('click', e => {
          if (!e.altKey && !e.ctrlKey && !e.shiftKey && !e.metaKey) show(i);
        });
      }
    });
    showHash();
    window.addEventListener('hashchange',showHash);
  }
  const modal = document.querySelector('#bench-zoom');
  if (!modal || typeof modal.showModal !== 'function') return;
  const viewport = modal.querySelector('.bench-scroll');
  const photo = viewport.querySelector('img');
  const scale = modal.querySelector('[data-scale]');
  function resize(actual, x = .5, y = .5) {
    viewport.dataset.actual = String(actual);
    scale.textContent = actual ? '符合視窗' : '原始尺寸';
    viewport.scrollLeft = photo.clientWidth * x - viewport.clientWidth/2;
    viewport.scrollTop = photo.clientHeight * y - viewport.clientHeight/2;
  }
  for (const el of document.querySelectorAll('.bench-view a')) {
    el.addEventListener('click', e => {
      if (e.altKey || e.ctrlKey || e.shiftKey || e.metaKey) return;
      e.preventDefault();
      const figure = el.closest('figure');
      const src = figure.querySelector('img');
      modal.querySelector('strong').textContent = figure.dataset.choice + ' · 示意資料';
      photo.src = src.src;
      photo.alt = src.alt;
      modal.showModal();
      resize(false);
    });
  }
  scale.addEventListener('click', () => resize(viewport.dataset.actual !== 'true'));
  photo.addEventListener('click',e => resize(viewport.dataset.actual !== 'true', e.offsetX/photo.clientWidth, e.offsetY/photo.clientHeight));
  modal.querySelector('[data-close]').addEventListener('click',()=> modal.close());
  modal.addEventListener('click',e=>{ if(e.target === modal) modal.close(); });
})();
