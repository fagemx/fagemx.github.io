(() => {
  const choices = document.querySelector('.ad-options');
  const timeline = document.querySelector('.ad-scale');
  const slots = [...timeline.querySelectorAll('.ad-track span')];
  const pin = timeline.querySelector('.ad-pin');
  const result = document.querySelector('.ad-result');
  // An independent illustration. The media file and the screenshots never change.
  const cuts = {
    original: [2, 2, 2, 2],
    hold: [2, 2, 2.5, 1.5],
    longer: [2, 2.5, 2, 1.5],
    replace: [2, 2, 2, 2],
    remove: [2, 2, 0, 2]
  };
  const buttons = [...choices.querySelectorAll('button')];
  function example(key) {
    const durations = cuts[key];
    const offset = 0.45;
    const start = durations[0] + durations[1];
    const at = start + Math.min(offset, durations[2]);
    const length = durations.reduce((total, t) => total + t, 0);
    timeline.dataset.state = key;
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.mark === key));
    slots.forEach((el, index) => {
      el.hidden = durations[index] === 0;
      el.style.flex = durations[index] + ' 1 0';
    });
    pin.hidden = !durations[2];
    pin.style.left = (at * 100 / length) + '%';
    const stamp = at.toFixed(2) + ' 秒';
    pin.textContent = stamp;
    result.textContent = {
      original: '第三鏡從第 4 秒開始，圈選落在第 ' + stamp + '。',
      hold: '取畫多留半秒，空牆縮短半秒。第三鏡的起點沒變，圈選仍在第 ' + stamp + '。',
      longer: '第二鏡多留半秒，空牆縮短半秒。第三鏡從第 4.5 秒開始，標記跟著移到第 ' + stamp + '。',
      replace: '時間標記仍在第 ' + stamp + '。第三鏡換了素材，原來的圈選只留在舊截圖上，供剪輯者對照。',
      remove: '新版已沒有第三鏡。標記留在舊版，避免把取畫的修改意見移到空牆上。'
    }[key];
  }
  buttons.forEach(b => b.addEventListener('click', () => example(b.dataset.mark)));
  choices.hidden = false;
  example('original');

  const modal = document.querySelector('#ad-zoom');
  if (typeof modal.showModal !== 'function') return;
  const image = modal.querySelector('img');
  const viewport = modal.querySelector('.ad-viewport');
  const zoom = modal.querySelector('.ad-toggle');
  function setZoom(enlarge, x = 0.5, y = 0.5) {
    viewport.dataset.zoomed = String(enlarge);
    zoom.textContent = enlarge ? '符合視窗' : '原始尺寸';
    viewport.scrollLeft = image.clientWidth * x - viewport.clientWidth / 2;
    viewport.scrollTop = image.clientHeight * y - viewport.clientHeight / 2;
  }
  document.querySelectorAll('a[data-detail]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      modal.querySelector('b').textContent = link.dataset.detail;
      image.src = link.href;
      image.alt = link.closest('figure').querySelector('img').alt;
      modal.showModal();
      setZoom(false);
    });
  });
  zoom.addEventListener('click', () => setZoom(viewport.dataset.zoomed !== 'true'));
  image.addEventListener('click', e => {
    const bounds = image.getBoundingClientRect();
    const ratio = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const x = (e.clientX - bounds.left - bounds.width / 2) / (ratio * image.naturalWidth) + 0.5;
    const y = (e.clientY - bounds.top - bounds.height / 2) / (ratio * image.naturalHeight) + 0.5;
    setZoom(viewport.dataset.zoomed !== 'true', x, y);
  });
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
  });
})();
