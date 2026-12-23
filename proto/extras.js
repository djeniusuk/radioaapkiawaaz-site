// Prototype extras shared by the three looks (the player, form, schedule and dialogs live in app.js, unchanged from the live site)
(function () {
  var root = document.body, listen = document.getElementById('listen');
  function sync() {
    root.classList.toggle('live', listen.classList.contains('on'));
    root.classList.toggle('tuning', listen.classList.contains('wait'));
  }
  new MutationObserver(sync).observe(listen, { attributes: true, attributeFilter: ['class'] });
  sync();
  // ?demo shows the "playing" look without the stream (for screenshots)
  if (/[?&]demo\b/.test(location.search)) { listen.classList.add('on'); document.getElementById('listen-label').textContent = 'Pause'; }

  if (document.getElementById('schedule').hidden) root.classList.add('no-schedule');

  // "English, Urdu, Punjabi, Hindi and Bulgarian", from the site settings
  var names = (window.SITE_CONFIG.LANGUAGES || []).map(function (l) { return l.name || l; });
  document.querySelectorAll('[data-langs]').forEach(function (el) { el.textContent = names.join(', ').replace(/, ([^,]*)$/, ' and $1'); });

  // carousel arrows
  document.querySelectorAll('.arrows').forEach(function (box) {
    var row = document.getElementById(box.getAttribute('data-for')), b = box.querySelectorAll('button');
    if (!row) return;
    function step(d) { row.scrollBy({ left: d * row.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    function ends() { b[0].disabled = row.scrollLeft < 8; b[1].disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; }
    b[0].addEventListener('click', function () { step(-1); });
    b[1].addEventListener('click', function () { step(1); });
    row.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(row); ends();
  });

  // phone menu closes when a link is chosen
  var menu = document.getElementById('menu');
  if (menu && menu.hidePopover) menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.hidePopover(); });
})();
