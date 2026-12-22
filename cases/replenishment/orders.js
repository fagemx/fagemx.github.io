(() => {
  const scene = document.getElementById('delivery');
  const group = scene.querySelector('.demand');
  const buttons = [...group.querySelectorAll('button')];
  const descriptions = {
    hot: ['現貨賣完', '缺貨一天', '先問供應商能不能提前送一部分', '多訂幾箱，貨一樣要等到 6 日。眼前要補的是 5 日沒貨可賣的那一天。'],
    normal: ['還有現貨', '供貨正常', '先重看新訂單，還需要訂這麼多嗎？', '現貨足夠撐到 6 日，原來那批貨也會在 11 日上架。趁新單還沒送出，先確認會不會買太多。']
  };
  function select(button) {
    const choice = button.dataset.choice;
    scene.dataset.current = choice;
    for (const item of buttons) item.setAttribute('aria-pressed', String(button === item));
    const fields = scene.querySelectorAll('[data-label], .decision, .why');
    fields.forEach((field, i) => { field.textContent = descriptions[choice][i]; });
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  group.hidden = false;
  // Keep the way back to the entry this reader came from.
  const via = new URLSearchParams(location.search).get('via');
  if (['home', 'fde', 'en'].includes(via)) {
    for (const link of document.querySelectorAll('[data-try]')) {
      const url = new URL(link.href);
      url.searchParams.set('via', via);
      link.href = url.href;
    }
  }
})();
