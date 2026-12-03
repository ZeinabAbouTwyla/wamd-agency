/* WAMD extras: spark glow that follows the pointer on the hero */
(function () {
  var hook = document.querySelector('.hook-pin');
  if (!hook || !window.matchMedia || !matchMedia('(hover:hover)').matches) return;
  var glow = document.createElement('div');
  glow.className = 'spark-glow';
  glow.setAttribute('aria-hidden', 'true');
  hook.insertBefore(glow, hook.firstChild);
  var raf = 0, x = 0, y = 0;
  hook.addEventListener('pointermove', function (e) {
    var r = hook.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; glow.style.setProperty('--mx', x + 'px'); glow.style.setProperty('--my', y + 'px'); glow.style.opacity = '1'; });
  });
  hook.addEventListener('pointerleave', function () { glow.style.opacity = '0'; });
})();
