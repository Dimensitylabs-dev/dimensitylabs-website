/* Services page: accordion, process timeline progress, stack grid illumination, icon draw-in. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Accordion ---- */
  var items = document.querySelectorAll('.acc-item');

  function setOpen(item, open) {
    var trigger = item.querySelector('.acc-trigger');
    item.classList.toggle('is-open', open);
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  items.forEach(function (item, index) {
    var trigger = item.querySelector('.acc-trigger');
    if (!trigger) return;
    setOpen(item, index === 0); // first service starts open
    trigger.addEventListener('click', function () {
      setOpen(item, !item.classList.contains('is-open'));
    });
  });

  /* ---- Timeline: the line fills as the section scrolls through the viewport ---- */
  var timeline = document.querySelector('.timeline');
  var steps = timeline ? timeline.querySelectorAll('.step') : [];

  function updateTimeline() {
    var box = timeline.getBoundingClientRect();
    var anchor = window.innerHeight * 0.62;
    var progress = reduced ? 1 : Math.min(Math.max((anchor - box.top) / box.height, 0), 1);

    timeline.style.setProperty('--p', progress.toFixed(3));
    steps.forEach(function (step, i) {
      var threshold = i / steps.length;
      step.classList.toggle('is-active', progress > threshold + 0.02 || reduced);
    });
  }

  if (timeline) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateTimeline();
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateTimeline();
  }

  /* ---- Stack grid: light follows the pointer inside each cell ---- */
  document.querySelectorAll('.stack-cell').forEach(function (cell) {
    cell.addEventListener('pointermove', function (event) {
      var box = cell.getBoundingClientRect();
      cell.style.setProperty('--mx', event.clientX - box.left + 'px');
      cell.style.setProperty('--my', event.clientY - box.top + 'px');
    });
    cell.addEventListener('focus', function () {
      cell.style.setProperty('--mx', '50%');
      cell.style.setProperty('--my', '50%');
    });
  });

  /* ---- Integrity icons draw in when they enter the viewport ---- */
  var cards = document.querySelectorAll('.int-card');
  if (reduced || !('IntersectionObserver' in window)) {
    cards.forEach(function (card) { card.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    cards.forEach(function (card) { observer.observe(card); });
  }
})();
