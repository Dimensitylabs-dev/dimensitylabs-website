/* First-visit logo loader. Shown once per session, skippable, never blocks content. */
(function () {
  'use strict';

  var root = document.documentElement;
  var loader = document.getElementById('loader');

  function finish() {
    if (!root.classList.contains('has-loader')) return;
    try { sessionStorage.setItem('dimensity-loaded', '1'); } catch (e) { /* ignore */ }
    if (loader) loader.classList.add('is-done');
    // Wait for the fade, then tell the rest of the page it may start its entrance animations.
    window.setTimeout(function () {
      root.classList.remove('has-loader');
      document.dispatchEvent(new CustomEvent('dl:ready'));
    }, 520);
  }

  if (!loader || !root.classList.contains('has-loader')) return;

  window.setTimeout(finish, 1300);          // normal path
  window.setTimeout(finish, 4000);          // safety net
  loader.addEventListener('click', finish); // skip
  document.addEventListener('keydown', finish, { once: true });
})();
