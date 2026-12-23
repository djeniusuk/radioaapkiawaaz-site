// One community section instead of two: the certificates and the photos in a single sliding row, with a filter.
// The pictures and their pop-ups are the ones app.js builds from the site settings; this only arranges them.
(function () {
  var $ = function (id) { return document.getElementById(id); }, mix = $('mix'); if (!mix) return;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var C = window.SITE_CONFIG, certs = [].slice.call($('award-list').children), photos = [].slice.call($('photo-list').children);
  certs.forEach(function (li) { var i = li.querySelector('img'); li.style.setProperty('--ar', (i.getAttribute('width') / i.getAttribute('height')).toFixed(4)); });
  photos.forEach(function (li, i) { var cap = (C.PHOTOS[i] || {}).caption; if (cap) { var c = el('span', 'cap'); c.appendChild(el('span', 'ttl', cap)); li.firstChild.appendChild(c); } });
  // the first two photos with a certificate after each, then the other certificates, then the other photos in order
  var order = []; photos.slice(0, 2).forEach(function (p, i) { order.push(p); if (certs[i]) order.push(certs[i]); });
  order = order.concat(certs.slice(Math.min(2, photos.length)), photos.slice(2));
  order.forEach(function (li) { mix.appendChild(li); });

  [['', 'Everything'], ['award', 'Certificates'], ['photo', 'Photos']].forEach(function (f, i) {
    var b = el('button', '', f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(!i));
    b.addEventListener('click', function () {
      [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      order.forEach(function (li) { li.hidden = !!f[0] && !li.classList.contains(f[0]); });
      mix.scrollTo({ left: 0 }); mix.dispatchEvent(new Event('scroll'));
    });
    $('mix-filter').appendChild(b);
  });
})();
