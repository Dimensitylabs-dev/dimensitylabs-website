/* Work page: tier filter and the in-card case study panels. */
(function () {
  'use strict';

  var buttons = document.querySelectorAll('.filter');
  var items = document.querySelectorAll('.work-item');
  var count = document.getElementById('work-count');
  var empty = document.getElementById('work-empty');

  /* ---- Filter by tier ---- */
  function applyFilter(tier) {
    var shown = 0;

    items.forEach(function (item) {
      var match = tier === 'all' || item.getAttribute('data-tier') === tier;
      var wasHidden = item.hidden;
      item.hidden = !match;
      item.classList.remove('is-showing');
      if (match) {
        shown += 1;
        item.classList.add('is-in'); // visible immediately, no scroll wait
        if (wasHidden) {
          void item.offsetWidth; // restart the entrance animation
          item.classList.add('is-showing');
        }
      }
    });

    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-tier') === tier ? 'true' : 'false');
    });

    if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
    if (empty) empty.classList.toggle('is-visible', shown === 0);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-tier'));
    });
  });

  /* ---- Case study panels ---- */
  document.querySelectorAll('.wk-toggle').forEach(function (toggle) {
    var panel = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!panel) return;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('is-open', open);
      var label = toggle.querySelector('.label');
      if (label) label.textContent = open ? 'Hide Case Study' : 'View Case Study';
    });
  });
})();
