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
})();
