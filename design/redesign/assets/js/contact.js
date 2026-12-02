/* Contact page: inline validation, success state and copy buttons.
   This is a demo form: nothing is sent. Wire submitForm() to a real endpoint later. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  var success = document.getElementById('success');
  if (!form) return;

  var summary = document.getElementById('form-summary');
  var DESCRIPTION_MIN = 20;
  var DESCRIPTION_MAX = 800;

  /* ---- Rules: each returns an error message, or '' when the value is fine ---- */
  var rules = {
    name: function (v) {
      return v.trim() ? '' : 'Enter your name.';
    },
    email: function (v) {
      var value = v.trim();
      if (!value) return 'Enter your email address.';
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      return ok ? '' : 'Enter a valid email address, for example name@company.com.';
    },
    type: function (v) {
      return v ? '' : 'Choose the kind of project.';
    },
    description: function (v) {
      var value = v.trim();
      if (!value) return 'Tell us about the product, the constraint and the deadline.';
      return value.length >= DESCRIPTION_MIN
        ? ''
        : 'Add a little more detail, at least ' + DESCRIPTION_MIN + ' characters.';
    }
  };

  function fieldFor(control) {
    return control.closest('.field');
  }

  function showError(control, message) {
    var field = fieldFor(control);
    var box = field.querySelector('.error');
    field.classList.toggle('has-error', !!message);
    control.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (box) box.textContent = message;
  }

  function validate(control) {
    var rule = rules[control.name];
    if (!rule) return true;
    var message = rule(control.value);
    showError(control, message);
    return !message;
  }

  /* Validate a field when the user leaves it, and re-check while they fix an error. */
  form.querySelectorAll('.control').forEach(function (control) {
    control.addEventListener('blur', function () { validate(control); });
    control.addEventListener('input', function () {
      if (fieldFor(control).classList.contains('has-error')) validate(control);
    });
  });

  /* ---- Description counter ---- */
  var description = form.elements.description;
  var counter = document.getElementById('counter');

  function updateCounter() {
    if (counter) counter.textContent = description.value.length + ' / ' + DESCRIPTION_MAX;
  }

  description.setAttribute('maxlength', String(DESCRIPTION_MAX));
  description.addEventListener('input', updateCounter);
  updateCounter();

  /* ---- Submit ---- */
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var firstInvalid = null;

    form.querySelectorAll('.control').forEach(function (control) {
      if (!validate(control) && !firstInvalid) firstInvalid = control;
    });

    if (firstInvalid) {
      summary.textContent = 'Please fix the highlighted fields.';
      firstInvalid.focus();
      return;
    }

    summary.textContent = '';
    submitForm({
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      company: form.elements.company.value.trim(),
      type: form.elements.type.value,
      description: form.elements.description.value.trim()
    });
  });

  // Demo only. Replace the body with a real request, for example
  // fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) }).
  function submitForm(data) {
    var first = data.name.split(' ')[0];
    document.getElementById('success-name').textContent = first;
    form.closest('.form-card').querySelector('.form-wrap').hidden = true;
    success.hidden = false;
    // Next frame, so the drawing animation starts after the panel is visible.
    window.requestAnimationFrame(function () {
      success.classList.add('is-shown');
      var heading = success.querySelector('h2');
      if (heading) heading.focus();
    });
  }

  var again = document.getElementById('send-another');
  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      form.querySelectorAll('.control').forEach(function (control) { showError(control, ''); });
      updateCounter();
      success.classList.remove('is-shown');
      success.hidden = true;
      form.closest('.form-card').querySelector('.form-wrap').hidden = false;
      form.elements.name.focus();
    });
  }

  /* ---- Copy buttons ---- */
  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var original = button.textContent;

      function done() {
        button.textContent = 'Copied';
        button.classList.add('is-done');
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('is-done');
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { /* blocked: keep silent */ });
      }
    });
  });
})();
