/* About page: globe pointer parallax and the "Overlap by agreement" tooltip. */
(function () {
  'use strict';

  var figure = document.getElementById('globe-fig');
  var tip = document.getElementById('globe-tip');
  var arcs = document.getElementById('globe-arcs');
  if (!figure) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Gentle parallax: the graticule shifts with the pointer ---- */
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    figure.addEventListener('pointermove', function (event) {
      var box = figure.getBoundingClientRect();
      var x = (event.clientX - box.left) / box.width - 0.5;
      var y = (event.clientY - box.top) / box.height - 0.5;
      figure.style.setProperty('--gx', (x * 2).toFixed(3));
      figure.style.setProperty('--gy', (y * 2).toFixed(3));
    });
    figure.addEventListener('pointerleave', function () {
      figure.style.setProperty('--gx', '0');
      figure.style.setProperty('--gy', '0');
    });
  }

  /* ---- Tooltip on hover or keyboard focus of the connecting lines ---- */
  if (!tip || !arcs) return;

  function show() { tip.classList.add('is-visible'); }
  function hide() { tip.classList.remove('is-visible'); }

  arcs.addEventListener('pointerenter', show);
  arcs.addEventListener('pointerleave', hide);
  arcs.addEventListener('focus', show);
  arcs.addEventListener('blur', hide);
})();
