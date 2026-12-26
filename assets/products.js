// Product screenshots are local files. Without JavaScript each one remains a direct link.
(() => {
  // In long prose comparisons, reuse the native headers as visible row labels on phones.
  // Keep scope and explicit roles so screen readers still navigate the stacked table.
  const proseTables = ':is(#partial,#split,#reveal,#concurrency,#verification,#ledger,[data-view="inference"] #results) .data-grid table';
  for (const table of document.querySelectorAll(proseTables)) {
    const heads = table.tHead?.rows[0]?.cells;
    const body = table.tBodies[0];
    if (!heads || !body || ![...body.rows].every(r => r.cells.length === heads.length && r.cells[0].scope === 'row')) continue;
    table.classList.add('prose-table');
    table.setAttribute('role', 'table');
    table.tHead.setAttribute('role', 'rowgroup');
    body.setAttribute('role', 'rowgroup');
    for (const row of table.rows) row.setAttribute('role', 'row');
    for (const head of heads) head.setAttribute('role', 'columnheader');
    for (const header of body.querySelectorAll('th')) header.setAttribute('role', 'rowheader');
    for (const cell of body.querySelectorAll('td')) {
      cell.setAttribute('role', 'cell');
      const label = document.createElement('span');
      label.className = 'cell-label';
      label.setAttribute('aria-hidden', 'true');
      label.textContent = heads[cell.cellIndex].textContent;
      cell.prepend(label);
    }
  }

  const dialog = document.getElementById('product-zoom');
  if (dialog && typeof dialog.showModal === 'function') {
    const viewport = dialog.querySelector('div');
    const image = viewport.querySelector('img');
    const size = dialog.querySelector('[data-size]');
    function setZoom(zoom, x=.5, y=.5) {
      viewport.classList.toggle('original', zoom);
      size.textContent = zoom ? '符合視窗' : '原始尺寸';
      viewport.scrollLeft = image.clientWidth * x - viewport.clientWidth / 2;
      viewport.scrollTop = image.clientHeight * y - viewport.clientHeight / 2;
    }
    size.addEventListener('click', () => setZoom(!viewport.classList.contains('original')));
    image.addEventListener('click', e => setZoom(!viewport.classList.contains('original'),
      e.offsetX / image.clientWidth, e.offsetY / image.clientHeight));
    dialog.addEventListener('click', e => {
      if (e.target === dialog || e.target === viewport) dialog.close();
    });
    for (const link of document.querySelectorAll('.product-shot')) {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) return;
        e.preventDefault();
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        dialog.querySelector('span').textContent = link.closest('figure').dataset.viewName;
        dialog.showModal();
        setZoom(false);
      });
    }
  }

  for (const group of document.querySelectorAll('[data-views]')) {
    const panels = [...group.querySelectorAll('figure')];
    const bar = document.createElement('div');
    bar.className = 'product-tabs';
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label',group.dataset.views);
    function show(i) {
      panels.forEach((pane,n) => {
        pane.hidden = i !== n;
        bar.children[n].setAttribute('aria-pressed',String(n === i));
      });
    }
    panels.forEach((panel,i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = panel.dataset.viewName;
      b.addEventListener('click', () => show(i));
      bar.append(b);
    });
    group.prepend(bar);
    show(0);
  }
  for (const group of document.querySelectorAll('.product-tabs, .k-steps, .lot-scenes, .k-scenes, .growth-switch')) {
    const buttons = [...group.querySelectorAll('button')];
    group.addEventListener('keydown', e => {
      const index = buttons.indexOf(e.target);
      if (index < 0) return;
      const next = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:buttons.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const b = buttons[(next + buttons.length) % buttons.length];
      b.focus();
      b.click();
    });
  }

  // An incoming résumé link should open the actual section, including nested screenshots.
  const library = document.getElementById('game-library');
  if (library && !['creative','game-dev'].includes(document.body.dataset.entry)) library.open = false;
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    if (target.id === 'games' && library) library.open = true;
    let parent = target.closest('details');
    while (parent) {
      parent.open = true;
      parent = parent.parentElement.closest('details');
    }
    if (target.matches('[data-screen]')) return; // growth.js selects the corresponding tab.
    if (target.closest('.product-drawer') || target === library || target.id === 'games') {
      target.scrollIntoView({block:'start'});
    }
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash && !e.defaultPrevented) reveal();
  });
})();
