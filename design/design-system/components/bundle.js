/* @ds-bundle: {"format":4,"namespace":"Dimensity","components":[{"name":"Button"},{"name":"StatusPill"},{"name":"Card"},{"name":"MetricTile"},{"name":"Field"},{"name":"Callout"}]} */
(function () {
  var h = window.React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }

  /* Button: primary | secondary | quiet. Renders <a> when href is given. */
  function Button(p) {
    var variant = p.variant || 'primary';
    var cls = cx('dm-btn', 'dm-btn--' + variant, p.className);
    var kids = [p.children];
    if (p.arrow) kids.push(h('span', { key: 'a', 'aria-hidden': 'true' }, '→'));
    if (p.href) return h('a', { className: cls, href: p.href }, kids);
    return h('button', { className: cls, type: p.type || 'button', disabled: p.disabled, onClick: p.onClick }, kids);
  }

  /* StatusPill: inplace | onrequest | planned | notheld. Always a word plus a shape. */
  var STATUS = {
    inplace: { label: 'In place', shape: 'circle' },
    onrequest: { label: 'On request', shape: 'half' },
    planned: { label: 'Planned', shape: 'ring' },
    notheld: { label: 'Not held', shape: 'cross' }
  };
  function StatusShape(props) {
    var s = props.shape;
    var kids;
    if (s === 'circle') kids = [h('circle', { key: 1, cx: 6, cy: 6, r: 5, fill: 'currentColor' })];
    else if (s === 'half') kids = [h('circle', { key: 1, cx: 6, cy: 6, r: 4.25, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }), h('path', { key: 2, d: 'M6 1.75a4.25 4.25 0 0 1 0 8.5z', fill: 'currentColor' })];
    else if (s === 'ring') kids = [h('circle', { key: 1, cx: 6, cy: 6, r: 4.25, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 })];
    else kids = [h('path', { key: 1, d: 'M2.5 2.5l7 7M9.5 2.5l-7 7', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'square', fill: 'none' })];
    return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': 'true', focusable: 'false' }, kids);
  }
  function StatusPill(p) {
    var key = STATUS[p.status] ? p.status : 'planned';
    var def = STATUS[key];
    return h('span', { className: cx('dm-pill', 'dm-pill--' + key, p.className) },
      h(StatusShape, { shape: def.shape }), p.label || def.label);
  }

  /* Card: optional eyebrow (with marigold marker) and title. */
  function Card(p) {
    var kids = [];
    if (p.eyebrow) kids.push(h('div', { key: 'e', className: 'dm-eyebrow' }, p.eyebrow));
    if (p.title) kids.push(h('h3', { key: 't', className: 'dm-card__title' }, p.title));
    kids.push(h('div', { key: 'b', className: 'dm-card__body' }, p.children));
    return h('section', { className: cx('dm-card', p.className) }, kids);
  }

  /* MetricTile: a figure that always names its source. */
  function MetricTile(p) {
    return h('figure', { className: cx('dm-metric', p.className) },
      h('div', { className: 'dm-metric__value' }, p.value),
      h('figcaption', { className: 'dm-metric__label' }, p.label),
      h('div', { className: 'dm-metric__source' }, 'Source: ' + (p.source || '[add source]')));
  }

  /* Field: labelled text input with hint and error. */
  function Field(p) {
    var id = p.id || ('dm-' + String(p.label || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    var hintId = id + '-hint';
    var errId = id + '-err';
    var describedBy = [];
    if (p.hint) describedBy.push(hintId);
    if (p.error) describedBy.push(errId);
    var kids = [
      h('label', { key: 'l', className: 'dm-field__label', htmlFor: id }, p.label),
      h('input', {
        key: 'i', id: id, className: 'dm-field__input', type: p.type || 'text', placeholder: p.placeholder,
        defaultValue: p.defaultValue, disabled: p.disabled, 'aria-invalid': p.error ? 'true' : undefined,
        'aria-describedby': describedBy.length ? describedBy.join(' ') : undefined
      })
    ];
    if (p.hint) kids.push(h('div', { key: 'h', id: hintId, className: 'dm-field__hint' }, p.hint));
    if (p.error) kids.push(h('div', { key: 'x', id: errId, className: 'dm-field__error' }, h(StatusShape, { shape: 'cross' }), p.error));
    return h('div', { className: cx('dm-field', p.className) }, kids);
  }

  /* Callout: note | caution. The kind is always spoken as a word. */
  function Callout(p) {
    var kind = p.kind === 'caution' ? 'caution' : 'note';
    return h('aside', { className: cx('dm-callout', 'dm-callout--' + kind, p.className) },
      h('div', { className: 'dm-callout__kind' }, kind === 'caution' ? 'Caution' : 'Note'),
      h('div', { className: 'dm-callout__body' }, p.children));
  }

  window.Dimensity = { Button: Button, StatusPill: StatusPill, Card: Card, MetricTile: MetricTile, Field: Field, Callout: Callout };
})();
