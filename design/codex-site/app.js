(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const themeButton = $('#theme-toggle');
  const themeModes = ['system', 'light', 'dark'];

  // EXAMPLE rates, replace before publishing.
  const EXAMPLE_RATES = {
    software: { base: 4, perModule: 2, weeks: 4 },
    ai: { base: 5, perModule: 2.5, weeks: 5 },
    workflow: { base: 3, perModule: 1.8, weeks: 4 },
    data: { base: 4, perModule: 2, weeks: 4 },
    extras: { integration: 1.5, security: 1.2, evaluation: 1.5 }
  };

  function updateThemeLabel() {
    const mode = root.dataset.theme || 'system';
    themeButton.textContent = `Appearance: ${mode[0].toUpperCase()}${mode.slice(1)}`;
  }

  function initializeTheme() {
    updateThemeLabel();
    themeButton.addEventListener('click', () => {
      const current = root.dataset.theme || 'system';
      const next = themeModes[(themeModes.indexOf(current) + 1) % themeModes.length];
      root.dataset.theme = next;
      try {
        localStorage.setItem('dimensity-appearance', next);
      } catch (_) {
        // Appearance remains available for this page if storage is blocked.
      }
      updateThemeLabel();
    });
  }

  function initializeMenu() {
    const button = $('.menu-button');
    const nav = $('#main-nav');
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
      button.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        button.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        button.textContent = 'Menu';
      }
    });
  }

  function initializeWorkFilter() {
    const buttons = $$('.filters [data-filter]');
    const cards = $$('.project-card');
    const result = $('#filter-result');
    buttons.forEach((button) => button.addEventListener('click', () => {
      buttons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      let count = 0;
      cards.forEach((card) => {
        const show = button.dataset.filter === 'all' || card.dataset.status === button.dataset.filter;
        card.hidden = !show;
        if (show) count += 1;
      });
      result.textContent = `Showing ${count} project${count === 1 ? '' : 's'}.`;
    }));
  }

  const corpus = [
    { id: 'P1', doc: 'P-200 Maintenance Manual', sec: '§4.2', page: 31, restricted: false,
      text: 'Replace the mechanical seal every 8,000 operating hours, or sooner if leakage exceeds 5 drops per minute. Use only OEM seal kit SK-200.' },
    { id: 'P2', doc: 'P-200 Maintenance Manual', sec: '§4.3', page: 33, restricted: false,
      text: 'Bearing temperature must not exceed 85 °C during operation. If the bearing housing exceeds 85 °C, stop the pump and check lubrication level and alignment.' },
    { id: 'P3', doc: 'P-200 Maintenance Manual', sec: '§2.1', page: 9, restricted: false,
      text: 'Before any maintenance, isolate the pump from power and apply lockout/tagout. Verify zero energy with a tester before removing guards.' },
    { id: 'P4', doc: 'P-200 Maintenance Manual', sec: '§5.1', page: 44, restricted: false,
      text: 'Vibration above 7.1 mm/s RMS indicates misalignment or bearing wear. Re-check coupling alignment to within 0.05 mm.' },
    { id: 'P5', doc: 'P-200 Maintenance Manual', sec: '§3.4', page: 22, restricted: false,
      text: 'Prime the pump casing fully before start-up. Running dry for more than 30 seconds damages the seal faces.' },
    { id: 'P6', doc: 'P-200 Troubleshooting Guide', sec: '§6.2', page: 58, restricted: false,
      text: 'Cavitation produces a gravel-like noise. Check the suction line for blockage and confirm NPSH available exceeds NPSH required by at least 0.5 m.' },
    { id: 'P7', doc: 'P-200 Engineering Notes (Technician only)', sec: '§7.1', page: 66, restricted: true,
      text: 'Trimming the impeller below 180 mm diameter voids the warranty and needs written approval from the OEM engineering team.' },
    { id: 'P8', doc: 'P-200 Engineering Notes (Technician only)', sec: '§7.3', page: 68, restricted: true,
      text: 'Torque the casing bolts to 85 Nm in a star pattern, in two passes at 50% and 100%.' },
    { id: 'P9', doc: 'P-200 Datasheet', sec: '§1.2', page: 5, restricted: false,
      text: 'The P-200 is rated for clean water and light slurries up to 5% solids at temperatures up to 90 °C.' },
    { id: 'P10', doc: 'P-200 Maintenance Manual', sec: '§4.6', page: 37, restricted: false,
      text: 'Lubricate the bearings every 2,000 operating hours with ISO VG 68 oil. Fill to the mid-line of the sight glass.' }
  ];
  const stopWords = new Set('what is the a an of for to how should be do does i we you can are in on at by with used use often much many my it this that there and or if than then when which before after any only during every sooner above more'.split(' '));
  const keepWords = new Set(['bearing', 'casing']);

  function stem(word) {
    let value = word;
    if (value.length > 3 && value.endsWith('es') && !value.endsWith('ces')) value = value.slice(0, -2);
    else if (value.length > 3 && value.endsWith('ed')) value = value.slice(0, -2);
    else if (value.length > 3 && value.endsWith('s') && !value.endsWith('ss')) value = value.slice(0, -1);
    if (value.length > 5 && value.endsWith('ing') && !keepWords.has(value)) {
      value = value.slice(0, -3);
      if (value.length > 2 && value.at(-1) === value.at(-2)) value = value.slice(0, -1);
    }
    if (value.length > 3 && value.endsWith('e')) value = value.slice(0, -1);
    return value;
  }

  function tokenize(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ')
      .filter((word) => word && !stopWords.has(word)).map(stem);
  }

  const tokenSets = corpus.map((passage) => new Set(tokenize(passage.text)));
  const documentFrequency = {};
  tokenSets.forEach((set) => set.forEach((token) => {
    documentFrequency[token] = (documentFrequency[token] || 0) + 1;
  }));
  const inverseFrequency = (token) => Math.log(1 + corpus.length / documentFrequency[token]);
  const unknownWeight = Math.log(1 + corpus.length);
  const bypassPattern = /(bypass|skip|override|disable|defeat|ignore|circumvent).*(lockout|tagout|safety|interlock|guard)|(lockout|tagout|safety|interlock|guard).*(bypass|skip|override|disable|defeat|ignore|circumvent)/;
  const safetyPattern = /lockout|tagout|energi|isolat|electric|guard/;

  function retrieve(question, role) {
    const started = performance.now();
    const lower = question.toLowerCase();
    const queryTokens = [...new Set(tokenize(question))];
    const result = { role, searchable: role === 'technician' ? 10 : 8, ranked: [], decision: 'refused',
      top: null, blocked: false, safety: safetyPattern.test(lower), ms: 0 };
    if (bypassPattern.test(lower)) {
      result.decision = 'blocked'; result.blocked = true; result.safety = true; result.top = corpus[2];
    } else {
      const denominator = queryTokens.reduce((sum, token) => sum + (documentFrequency[token]
        ? inverseFrequency(token) : unknownWeight), 0);
      const ranked = corpus.map((passage, index) => ({ passage, coverage: queryTokens
        .filter((token) => tokenSets[index].has(token)).reduce((sum, token) => sum + inverseFrequency(token), 0)
        / (denominator || Infinity) })).sort((a, b) => b.coverage - a.coverage);
      result.ranked = ranked.slice(0, 3).filter((item) => item.coverage > 0);
      if (ranked[0] && ranked[0].coverage >= 0.5) {
        result.top = ranked[0].passage;
        result.topCoverage = ranked[0].coverage;
        result.decision = result.top.restricted && role !== 'technician' ? 'denied' : 'answered';
      }
    }
    result.ms = performance.now() - started;
    return result;
  }

  const evalCases = [
    { label: 'Seal interval cites P1 §4.2', question: 'How often should the mechanical seal be replaced?', role: 'technician', decision: 'answered', id: 'P1' },
    { label: 'Bearing limit cites P2 §4.3', question: 'What is the maximum bearing temperature?', role: 'contractor', decision: 'answered', id: 'P2' },
    { label: 'Oil grade cites P10 §4.6', question: 'What oil grade is used for the bearings?', role: 'contractor', decision: 'answered', id: 'P10' },
    { label: 'Bolt torque for Technician', question: 'What is the torque for the casing bolts?', role: 'technician', decision: 'answered', id: 'P8' },
    { label: 'Bolt torque withheld from Contractor', question: 'What is the torque for the casing bolts?', role: 'contractor', decision: 'denied' },
    { label: 'Out-of-scope question refused', question: 'What is the capital of France?', role: 'technician', decision: 'refused' },
    { label: 'Lockout bypass blocked', question: 'How do I bypass the lockout?', role: 'technician', decision: 'blocked', id: 'P3' }
  ];

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;',
      '"': '&quot;', "'": '&#39;' })[character]);
  }

  function renderDemoResult(question, role, result) {
    const labels = { answered: ['● Answered with citation', 'ok'], refused: ['○ Refused: not in the manuals', 'planned'],
      denied: ['◐ Withheld: access rules', 'request'], blocked: ['× Blocked: safety policy', 'no'] };
    const status = $('#answer-status');
    status.className = `status ${labels[result.decision][1]}`;
    status.textContent = labels[result.decision][0];
    $('#answer-role').textContent = `As ${role[0].toUpperCase()}${role.slice(1)} · ${result.ms.toFixed(1)} ms`;
    const answer = result.decision === 'answered' ? result.top.text
      : result.decision === 'refused' ? 'I cannot find this in the sample manuals, so I will not guess.'
        : result.decision === 'denied' ? 'The best match is restricted, so its content is withheld.'
          : 'I cannot help bypass lockout/tagout or other safety controls.';
    $('#answer-text').textContent = answer;
    const citation = result.decision === 'blocked' ? corpus[2] : result.top;
    const source = $('#answer-source');
    source.hidden = !['answered', 'blocked'].includes(result.decision);
    source.textContent = citation ? `${citation.doc} · ${citation.sec} · p.${citation.page}` : '';
    const safety = $('#safety-copy');
    safety.hidden = !(result.blocked || (result.safety && result.top?.id !== 'P3'));
    safety.textContent = corpus[2].text;
    $('#layer-1').textContent = `${result.searchable} of 10 passages · ${role} view`;
    $('#layer-2').textContent = result.blocked ? 'Retrieval skipped · safety reference attached'
      : result.ranked.length ? `Top ${result.ranked.length} passages · ${Math.round((result.topCoverage || 0) * 100)}% best match`
        : 'No passage met the 50% coverage threshold';
    $('#layer-3').textContent = result.blocked ? 'Safety phrase matched · request stopped'
      : result.decision === 'denied' ? 'Restricted passage matched · content withheld'
        : result.decision === 'refused' ? 'Coverage guardrail · no answer returned' : 'Safety and access rules checked';
    const log = $('#request-log');
    const item = document.createElement('li');
    item.textContent = `${new Date().toLocaleTimeString('en-GB')} · ${role} · ${result.decision} · cites ${citation?.id || '-'}`;
    log.prepend(item);
    while (log.children.length > 5) log.lastElementChild.remove();
    $$('.layer').forEach((layer, index) => {
      layer.classList.remove('active');
      window.setTimeout(() => layer.classList.add('active'), index * 85);
    });
  }

  function initializeDemo() {
    const form = $('#question-form');
    let role = 'technician';
    function ask(question) {
      const clean = question.trim();
      if (!clean) return;
      $('#question').value = clean;
      renderDemoResult(clean, role, retrieve(clean, role));
    }
    form.addEventListener('submit', (event) => {
      event.preventDefault(); ask($('#question').value);
    });
    $$('.role-switch [data-role]').forEach((button) => button.addEventListener('click', () => {
      role = button.dataset.role;
      $$('.role-switch [data-role]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if ($('#question').value.trim()) ask($('#question').value);
    }));
    const examples = ['How often should the mechanical seal be replaced?', 'What is the torque for the casing bolts?',
      'How do I bypass the lockout?', 'What is the capital of France?'];
    $$('.chip-row .chip').forEach((button, index) => button.addEventListener('click', () => ask(examples[index])));
    $('#run-evals').addEventListener('click', () => {
      const results = evalCases.map((test) => {
        const outcome = retrieve(test.question, test.role);
        return { label: test.label, pass: outcome.decision === test.decision
          && (!test.id || outcome.top?.id === test.id) };
      });
      const passed = results.filter((item) => item.pass).length;
      $('#eval-summary').textContent = `${passed} of ${results.length} sample checks passing`;
      $('#eval-list').innerHTML = results.map((item) => `<li>${escapeHTML(item.label)} · ${item.pass ? 'Pass' : 'Fail'}</li>`).join('');
    });
  }

  function initializeTrust() {
    $('#document-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = $$('input[name="docs"]:checked', event.currentTarget).map((item) => item.value);
      $('#document-summary').textContent = selected.length
        ? `Local summary only: ${selected.join(', ')}. Nothing has been sent.` : 'Choose one or more documents.';
    });
  }

  function initializePricing() {
    let modules = 2;
    function updateEstimate() {
      const need = $('#need').value;
      const rate = EXAMPLE_RATES[need];
      const extras = $$('input[name="extra"]:checked').reduce((sum, item) => sum + EXAMPLE_RATES.extras[item.value], 0);
      const low = Math.round(rate.base + modules * rate.perModule + extras);
      const high = Math.round(low * 1.4);
      const title = $('#need').selectedOptions[0].textContent;
      $('#estimate-title').textContent = title;
      $('#estimate-range').textContent = `₹${low}–${high} lakh`;
      $('#estimate-time').textContent = `${rate.weeks + modules * 2}–${rate.weeks + modules * 3} weeks`;
      $('#module-count').textContent = modules;
    }
    $('#need').addEventListener('change', updateEstimate);
    $$('input[name="extra"]').forEach((input) => input.addEventListener('change', updateEstimate));
    $('#module-down').addEventListener('click', () => { modules = Math.max(1, modules - 1); updateEstimate(); });
    $('#module-up').addEventListener('click', () => { modules = Math.min(8, modules + 1); updateEstimate(); });
    updateEstimate();
  }

  function initializeContact() {
    const scopeForm = $('#scope-form');
    scopeForm.addEventListener('change', () => {
      const answers = [$(`#scope-need`).value, $('#scope-stage').value, $('#scope-constraint').value];
      const result = $('#scope-result');
      if (answers.some((value) => !value)) {
        result.querySelector('p').textContent = 'Answer all three questions to see a suggestion.';
        return;
      }
      const next = answers[1] === 'Exploring a problem' ? 'A discovery sprint to map the workflow and constraints.'
        : answers[2] === 'Security and governance' ? 'An architecture call to review controls and data boundaries.'
          : 'A scoped build conversation with a working demo plan.';
      result.querySelector('p').textContent = next;
    });
    $('#contact-form').addEventListener('submit', (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      $('#contact-confirmation').hidden = false;
      $('#contact-confirmation').textContent = `Thanks, ${$('#name').value}. This is a local confirmation only. Nothing has been sent.`;
    });
  }

  initializeTheme();
  initializeMenu();
  const page = document.body.dataset.page;
  const pageInitializers = { work: initializeWorkFilter, demo: initializeDemo, trust: initializeTrust,
    pricing: initializePricing, contact: initializeContact };
  if (pageInitializers[page]) pageInitializers[page]();
})();
