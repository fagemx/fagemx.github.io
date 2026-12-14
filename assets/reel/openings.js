(() => {
  const clips = [...document.querySelectorAll('.film-stage video')];
  for (const player of clips) {
    const stage = player.closest('.film-stage');
    const start = stage.querySelector('.film-start');
    const fallback = stage.nextElementSibling;
    function reset() {
      player.controls = false;
      start.hidden = false;
    }
    function failed() {
      fallback.hidden = false;
      stage.classList.add('failed');
    }
    reset();
    start.addEventListener('click', () => {
      const byKeyboard = start.matches(':focus-visible');
      player.controls = true;
      start.hidden = true;
      if (player.ended) player.currentTime = 0;
      if (byKeyboard) player.focus({preventScroll:true});
      player.play().catch(error => {
        if (error.name === 'NotSupportedError') failed();
        else player.controls = true;
      });
    });
    player.addEventListener('play', () => {
      player.controls = true;
      start.hidden = true;
    });
    player.addEventListener('ended', () => {
      player.load();
      reset();
    });
    player.addEventListener('error', failed);
  }
  // The separate five-clip screening dialog shares the same audio output.
  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLVideoElement)) return;
    for (const other of document.querySelectorAll('video')) {
      if (other !== event.target && !other.paused) other.pause();
    }
  }, true);
  window.addEventListener('pagehide', () => clips.forEach(video => video.pause()));
})();
