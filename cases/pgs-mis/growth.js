// Keep all examples readable as static HTML. Each set of controls only changes its own screenshots.
(() => {
  // site.js resolves the incoming portfolio section before this script runs.
  for (const link of document.querySelectorAll('[data-growth-try]')) {
    const url = new URL(link.href);
    url.searchParams.set('via', document.body.dataset.entry || 'fde');
    link.href = url.href;
  }
  const groups = [];
  for (const gallery of document.querySelectorAll('.growth-gallery')) {
    const figures = [...gallery.querySelectorAll('figure[data-screen]')];
    const controls = document.createElement('div');
    controls.className = 'growth-switch';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '切換' + gallery.getAttribute('aria-label'));
    function select(active) {
      figures.forEach((figure, i) => {
        figure.hidden = figure !== active;
        controls.children[i].setAttribute('aria-pressed', String(figure === active));
      });
    }
    for (const figure of figures) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = figure.dataset.screen;
      button.addEventListener('click', () => select(figure));
      controls.append(button);
    }
    gallery.prepend(controls);
    select(figures[0]);
    groups.push({figures, select});
  }

  const modal = document.getElementById('growth-zoom');
  if (!modal) return;
  const cost = document.getElementById('cost');
  function revealSection() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    let parent = target.closest('details');
    while (parent) {
      parent.open = true;
      parent = parent.parentElement.closest('details');
    }
    for (const {figures, select} of groups) {
      if (figures.includes(target)) {
        select(target);
        target.closest('.growth-pair').scrollIntoView();
      }
    }
  }
  window.addEventListener('hashchange', revealSection);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#screen-"]');
    if (link && link.hash === location.hash && !e.defaultPrevented) revealSection();
  });
  document.querySelector('a[href="#cost"]').addEventListener('click', () => { cost.open = true; });
  revealSection();

  if (typeof modal.showModal !== 'function') return;
  const image = modal.querySelector('img');
  const viewport = modal.querySelector('.growth-viewport');
  const size = modal.querySelector('.growth-size');
  function zoom(actual, x = .5, y = .5) {
    viewport.dataset.actual = String(actual);
    size.textContent = actual ? '符合視窗' : '原始尺寸';
    viewport.scrollLeft = image.clientWidth * x - viewport.clientWidth / 2;
    viewport.scrollTop = image.clientHeight * y - viewport.clientHeight / 2;
  }
  for (const link of document.querySelectorAll('.growth-gallery a')) {
    link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
      event.preventDefault();
      const figure = link.closest('figure');
      const source = figure.querySelector('img');
      modal.querySelector('strong').textContent = figure.dataset.screen + ' · 示意資料';
      image.alt = source.alt;
      image.src = source.src;
      modal.showModal();
      zoom(false);
    });
  }
  size.addEventListener('click', () => zoom(viewport.dataset.actual !== 'true'));
  image.addEventListener('click', event => {
    zoom(viewport.dataset.actual !== 'true', event.offsetX / image.clientWidth, event.offsetY / image.clientHeight);
  });
  modal.querySelector('.growth-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
})();
