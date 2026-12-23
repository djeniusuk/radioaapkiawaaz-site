// One community section instead of two: the certificates and the photos together, in three layouts to compare.
// The pictures and their pop-ups are the ones app.js builds from the site settings; this only arranges them.
(function () {
  var sec = document.getElementById('community'); if (!sec) return;
  var $ = function (id) { return document.getElementById(id); };
  var smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var C = window.SITE_CONFIG, certs = [].slice.call($('award-list').children), photos = [].slice.call($('photo-list').children);
  certs.forEach(function (li) { var i = li.querySelector('img'); li.style.setProperty('--ar', (i.getAttribute('width') / i.getAttribute('height')).toFixed(4)); });
  photos.forEach(function (li, i) { var cap = (C.PHOTOS[i] || {}).caption; if (cap) { var c = el('span', 'cap'); c.appendChild(el('span', 'ttl', cap)); li.firstChild.appendChild(c); } });
  // a certificate after each of the first few pictures, then the rest
  var mixed = []; photos.forEach(function (p, i) { mixed.push(p); if (certs[i]) mixed.push(certs[i]); }); certs.slice(photos.length).forEach(function (c) { mixed.push(c); });

  // ---- row: everything in one sliding line, with a filter
  var chips = $('mix-filter'), mix = $('mix');
  [['', 'Everything'], ['award', 'Certificates'], ['photo', 'Photos']].forEach(function (f, i) {
    var b = el('button', '', f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(!i));
    b.addEventListener('click', function () {
      [].forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      mixed.forEach(function (li) { li.hidden = !!f[0] && !li.classList.contains(f[0]); });
      mix.scrollTo({ left: 0 }); mix.dispatchEvent(new Event('scroll'));
    });
    chips.appendChild(b);
  });

  // ---- stage: one picture at a time, its colours glowing behind it, with a strip of small ones below
  var track = $('stage-track'), strip = $('stage-strip'), glow = $('stage-glow'), at = -1, thumbs = [];
  mixed.forEach(function (li, i) {
    var src = li.querySelector('img'), slide = el('li', 'slide'), b = el('button'), im = el('img'), t = el('button'), ti = el('img');
    b.type = t.type = 'button';
    im.src = src.getAttribute('src'); im.alt = src.alt; im.width = +src.getAttribute('width'); im.height = +src.getAttribute('height'); im.loading = i < 2 ? 'eager' : 'lazy'; im.decoding = 'async'; slide.style.setProperty('--ar', (src.getAttribute('width') / src.getAttribute('height')).toFixed(4));
    b.setAttribute('aria-label', src.alt + ': view bigger'); b.appendChild(im); slide.appendChild(b); track.appendChild(slide);
    b.addEventListener('click', function () { li.querySelector('a').click(); });
    ti.src = im.src; ti.alt = ''; ti.width = im.width; ti.height = im.height; ti.loading = 'lazy'; ti.decoding = 'async';
    t.setAttribute('aria-label', 'Show ' + src.alt); t.appendChild(ti); strip.appendChild(t); thumbs.push(t);
    t.addEventListener('click', function () { go(i); });
  });
  function go(i) { i = (i + mixed.length) % mixed.length; track.scrollTo({ left: i * track.clientWidth, behavior: Math.abs(i - at) > 3 ? 'auto' : smooth }); }
  function settle() {
    if (!track.clientWidth) return;
    var i = Math.round(track.scrollLeft / track.clientWidth); if (i === at) return; at = i;
    var li = mixed[i], cap = $('stage-cap'), q = function (s) { var x = li.querySelector(s); return x ? x.textContent : ''; };
    cap.textContent = '';
    if (q('.ttl')) cap.appendChild(el('strong', '', q('.ttl')));
    if (q('.what')) cap.appendChild(el('span', '', q('.what')));
    $('stage-num').textContent = (i + 1) + ' of ' + mixed.length;
    var g = el('img'); g.alt = ''; g.src = li.querySelector('img').getAttribute('src'); glow.appendChild(g);
    requestAnimationFrame(function () { requestAnimationFrame(function () { [].forEach.call(glow.children, function (x) { x.classList.toggle('on', x === g); }); }); });
    setTimeout(function () { while (glow.children.length > 1 && glow.firstChild !== g) glow.removeChild(glow.firstChild); }, 900);
    thumbs.forEach(function (t, n) { if (n === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
    [i - 1, i + 1].forEach(function (n) { var s = track.children[n]; if (s) s.querySelector('img').loading = 'eager'; });
    var t = thumbs[i]; strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: smooth });
  }
  track.addEventListener('scroll', settle, { passive: true });
  new ResizeObserver(function () { var i = Math.max(0, at); track.scrollTo({ left: i * track.clientWidth }); settle(); }).observe(track);
  $('stage-prev').addEventListener('click', function () { go(at - 1); }); $('stage-next').addEventListener('click', function () { go(at + 1); });
  track.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(at + (e.key === 'ArrowLeft' ? -1 : 1)); } });

  // ---- list: who thanked us, beside the photos. Pointing at a name shows its certificate in the picture's place
  var peek = $('peek');
  if (matchMedia('(hover: hover) and (min-width: 960px)').matches) certs.forEach(function (li) {
    var a = li.querySelector('a'), im = li.querySelector('img');
    function show() { if (sec.getAttribute('data-view') !== 'list') return; peek.firstChild.src = im.getAttribute('src'); peek.classList.add('on'); }
    function hide() { peek.classList.remove('on'); }
    a.addEventListener('pointerenter', show); a.addEventListener('pointerleave', hide); a.addEventListener('focus', function () { if (a.matches(':focus-visible')) show(); }); a.addEventListener('blur', hide);
  });

  function view(name) {
    if (['row', 'stage', 'list'].indexOf(name) < 0) name = 'row';
    sec.setAttribute('data-view', name); sec.classList.toggle('card', name !== 'row');
    mixed.forEach(function (li) { li.hidden = false; });
    if (name === 'row') { mixed.forEach(function (li) { mix.appendChild(li); }); chips.children[0].click(); }
    else { certs.forEach(function (li) { $('award-list').appendChild(li); }); photos.forEach(function (li) { $('photo-list').appendChild(li); }); }
    document.querySelectorAll('[data-community]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-community') === name)); });
  }
  document.querySelectorAll('[data-community]').forEach(function (b) {
    b.addEventListener('click', function () { var n = b.getAttribute('data-community'), u = new URL(location.href); u.searchParams.set('community', n); history.replaceState(null, '', u); view(n); });
  });
  view(new URLSearchParams(location.search).get('community') || 'row');
})();
