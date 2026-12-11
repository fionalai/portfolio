/* Case-study clips: play only while on screen, with a pause button. Honours reduced motion. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var icon = {
    pause: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1"/><rect x="8.5" y="1" width="3.5" height="12" rx="1"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.2v11.6a.6.6 0 0 0 .92.5l9-5.8a.6.6 0 0 0 0-1L3.92.7A.6.6 0 0 0 3 1.200z"/></svg>'
  };

  document.querySelectorAll('video.clip-video').forEach(function (video) {
    var stopped = reduce, visible = false;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'clip-toggle';
    video.removeAttribute('controls');
    video.parentNode.appendChild(btn);

    function label() {
      btn.innerHTML = stopped ? icon.play : icon.pause;
      btn.setAttribute('aria-label', (stopped ? 'Play' : 'Pause') + ' clip: ' + video.getAttribute('aria-label'));
    }
    function sync() {
      if (visible && !stopped) { var p = video.play(); if (p) p.catch(function () {}); }
      else video.pause();
    }
    btn.addEventListener('click', function () { stopped = !stopped; label(); sync(); });
    label();

    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    }, { threshold: 0.35 }).observe(video);
  });
})();
