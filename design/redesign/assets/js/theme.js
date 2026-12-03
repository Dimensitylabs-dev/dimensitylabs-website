/* Appearance: cycles System, Light, Dark and remembers the choice. */
(function () {
  'use strict';

  var MODES = ['system', 'light', 'dark'];
  var LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');

  function read() {
    try {
      var saved = localStorage.getItem('dimensity-appearance');
      return MODES.indexOf(saved) > -1 ? saved : 'system';
    } catch (e) {
      return 'system';
    }
  }

  function apply(mode) {
    root.setAttribute('data-theme', mode);
    try { localStorage.setItem('dimensity-appearance', mode); } catch (e) { /* ignore */ }
    if (button) {
      var text = 'Appearance: ' + LABELS[mode];
      button.setAttribute('aria-label', text + '. Click to change.');
      button.setAttribute('title', text);
    }
  }

  apply(read());

  if (button) {
    button.addEventListener('click', function () {
      var next = MODES[(MODES.indexOf(read()) + 1) % MODES.length];
      apply(next);
    });
  }
})();
