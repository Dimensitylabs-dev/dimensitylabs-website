/* Hero glass sculpture: eased pointer parallax. The float and glow are pure CSS. */
(function () {
  'use strict';

  var sculpture = document.getElementById('sculpture');
  if (!sculpture) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  var target = { x: 0, y: 0 };
  var current = { x: 0, y: 0 };
  var visible = true;
  var running = false;

  window.addEventListener('pointermove', function (event) {
    // Normalised pointer position from -1 to 1 across the window.
    target.x = (event.clientX / window.innerWidth - 0.5) * 2;
    target.y = (event.clientY / window.innerHeight - 0.5) * 2;
    start();
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }).observe(sculpture);
  }

  function start() {
    if (running || !visible) return;
    running = true;
    window.requestAnimationFrame(step);
  }

  function step() {
    current.x += (target.x - current.x) * 0.07;
    current.y += (target.y - current.y) * 0.07;
    sculpture.style.setProperty('--rx', (current.x * 9).toFixed(3));
    sculpture.style.setProperty('--ry', (current.y * 7).toFixed(3));

    var settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
    if (settled || !visible) {
      running = false;
      return;
    }
    window.requestAnimationFrame(step);
  }
})();
