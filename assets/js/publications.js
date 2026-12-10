// Filter publications by type. Runs only in the page; stores nothing and contacts no server.
(function () {
  var bar = document.querySelector('.filters');
  if (!bar) return;
  bar.hidden = false;
  var buttons = bar.querySelectorAll('button');
  function show(type) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === type)); });
    document.querySelectorAll('.pub').forEach(function (p) {
      p.hidden = type !== 'all' && p.dataset.type !== type;
    });
    document.querySelectorAll('[data-year]').forEach(function (g) {
      g.hidden = !g.querySelector('.pub:not([hidden])');
    });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.type); }); });
})();
