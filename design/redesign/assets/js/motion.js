/* Motion: word reveals, scroll reveals, counters, magnetic buttons, card tilt, custom cursor.
   Everything is progressive: without JavaScript or with reduced motion, content is just visible. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

  // Run a function once the loader (if any) has finished.
  function whenReady(fn) {
    if (!root.classList.contains('has-loader')) {
      fn();
    } else {
      document.addEventListener('dl:ready', fn, { once: true });
    }
  }

  /* ---- Split headings into words so they can rise in one by one ---- */
  function splitWords(el) {
    var index = 0;

    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
              return;
            }
            var outer = document.createElement('span');
            var inner = document.createElement('span');
            outer.className = 'word';
            inner.textContent = part;
            inner.style.setProperty('--i', index++);
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }

    walk(el);
  }

  document.querySelectorAll('[data-split]').forEach(splitWords);

  /* ---- Reveal on scroll ---- */
  function startReveals() {
    var targets = document.querySelectorAll('[data-reveal], [data-split]');
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ---- Counters (final numbers are already in the HTML) ---- */
  function animateCount(el) {
    var end = parseFloat(el.getAttribute('data-count'));
    var from = parseFloat(el.getAttribute('data-from') || '0');
    var suffix = el.getAttribute('data-suffix') || '';
    if (end === from) return;
    var duration = 1400;
    var start = null;

    function tick(time) {
      if (start === null) start = time;
      var t = Math.min((time - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (end - from) * eased) + (t === 1 ? suffix : '');
      if (t < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  function startCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (reduced || !('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { observer.observe(el); });
  }

  whenReady(function () {
    startReveals();
    startCounters();
  });

  if (reduced) return;

  /* ---- Magnetic buttons ---- */
  if (finePointer) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (event) {
        var box = el.getBoundingClientRect();
        var dx = event.clientX - (box.left + box.width / 2);
        var dy = event.clientY - (box.top + box.height / 2);
        el.style.transform = 'translate(' + dx * 0.22 + 'px,' + dy * 0.3 + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---- 3D tilt on cards ---- */
  if (finePointer) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var box = card.getBoundingClientRect();
        var x = (event.clientX - box.left) / box.width - 0.5;
        var y = (event.clientY - box.top) / box.height - 0.5;
        card.style.setProperty('--tx', (-y * 7).toFixed(2) + 'deg');
        card.style.setProperty('--ty', (x * 7).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--tx', '0deg');
        card.style.setProperty('--ty', '0deg');
      });
    });
  }

  /* ---- Custom cursor: a dot and a lagging ring, fine pointers only ---- */
  if (finePointer) {
    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    var mouse = { x: -100, y: -100 };
    var pos = { x: -100, y: -100 };

    root.classList.add('has-cursor');

    window.addEventListener('pointermove', function (event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      dot.style.transform = 'translate(' + mouse.x + 'px,' + mouse.y + 'px)';
    }, { passive: true });

    document.addEventListener('pointerover', function (event) {
      var hot = event.target.closest('a, button, [data-tilt], input, textarea, select, summary');
      ring.classList.toggle('is-hover', !!hot);
    });

    (function follow() {
      pos.x += (mouse.x - pos.x) * 0.16;
      pos.y += (mouse.y - pos.y) * 0.16;
      ring.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px)';
      window.requestAnimationFrame(follow);
    })();
  }
})();
