(() => {
  // Index links work as ordinary anchors, including in the offline preview.
  const links = [...document.querySelectorAll('.game-index nav a')];
  const entries = links.map(link => document.querySelector(link.hash));
  function markEntry() {
    let current = 0;
    entries.forEach((entry, index) => {
      if (entry.getBoundingClientRect().top <= innerHeight * 0.35) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  let frame;
  function scheduleMark() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      markEntry();
      frame = null;
    });
  }
  window.addEventListener('scroll', scheduleMark, { passive: true });
  window.addEventListener('pageshow', scheduleMark);
  window.addEventListener('resize', scheduleMark);
  markEntry();

  const videos = document.querySelectorAll('.game-pages video');
  videos.forEach(video => {
    const figure = video.closest('figure');
    const start = figure.querySelector('.run-start');
    const cues = figure.querySelector('.cues');
    if (!start || !cues || !video.canPlayType('video/mp4')) return;
    const duration = start.textContent.split(' · ').pop();
    function playFrom(time) {
      video.currentTime = time;
      video.play().catch(() => {
        // Native playback controls and the source link remain available.
        if (video.error) start.textContent = '開啟錄影檔';
      });
    }
    start.addEventListener('click', event => {
      if (video.error || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      playFrom(0);
    });
    video.addEventListener('play', () => {
      videos.forEach(other => { if (other !== video && !other.paused) other.pause(); });
      start.textContent = '從頭播放 · ' + duration;
    });
    video.addEventListener('ended', () => { start.textContent = '再看一次 · ' + duration; });
    cues.hidden = false;
    cues.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => playFrom(Number(button.dataset.time)));
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting && !video.paused && !document.pictureInPictureElement && !document.fullscreenElement) video.pause();
      }).observe(video);
    }
  });

  // Without scripts both originals are visible, with independent captions.
  document.querySelectorAll('[data-switch]').forEach(group => {
    const controls = group.querySelector('.switch-bar');
    const buttons = [...controls.querySelectorAll('button')];
    const views = [...group.querySelectorAll('figure')];
    function show(selected) {
      views.forEach((view, index) => {
        view.hidden = selected !== index;
        buttons[index].setAttribute('aria-pressed', String(index === selected));
      });
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
    show(0);
    controls.hidden = false;
  });

  const viewer = document.querySelector('.game-viewer');
  if (!viewer.showModal) return;
  const full = viewer.querySelector('img');
  document.querySelectorAll('a.zoom').forEach(link => {
    const image = link.querySelector('img');
    link.setAttribute('aria-haspopup','dialog');
    link.setAttribute('aria-label', '放大查看，' + image.alt);
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      full.src = link.href;
      full.alt = image.alt;
      viewer.querySelector('strong').textContent = link.closest('article').querySelector('h2').textContent;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
})();
