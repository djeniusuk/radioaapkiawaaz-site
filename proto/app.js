// PROTOTYPE COPY of the script in index.html (settings, player, schedule, form). index.html stays the source of truth.
/* =====================================================================
   SITE SETTINGS: edit this block only.

   Anything left blank ('') is simply not shown. (A value containing
   REPLACE would show on preview links only, never on the live site.)
   ===================================================================== */
window.SITE_CONFIG = {

  // Public contact details, shown as clickable links in Contact and the footer.
  CONTACT_EMAIL: 'shabir@radioapniawaz.com',
  // Phone lines, in the order shown. Write numbers how you want them shown; UK 0... numbers are dialled as +44.
  CONTACT_PHONES: [
    { label: 'Studio',      number: '0121 682 8142' },
    { label: 'Enquiries',   number: '01274 053336' },
    { label: 'Advertising', number: '07944 808141' }
  ],

  // Another way to listen, shown under the Listen Live button. Blank ('') hides it.
  ALSO_ON: 'DAB+ via Radio Apni Awaz',

  // WhatsApp studio line for live requests and dedications (opens a chat).
  // Digits with country code, no + or spaces, e.g. '447700900123'.
  WHATSAPP_NUMBER: '',

  // Where the contact form sends to.
  //  '/api/contact' = this site's own Vercel function (api/contact.js), which emails CONTACT_TO
  //                   via Resend. Set RESEND_API_KEY, CONTACT_TO and CONTACT_FROM in Vercel.
  //                   Until those are set, the live site hides the form and shows only the
  //                   email and phone numbers; the form appears by itself once they are set.
  //  A Formspree form URL (https://formspree.io/f/xxxxxxx) also works if you'd rather use that.
  FORM_ENDPOINT: '/api/contact',

  // Optional link to a privacy notice page, shown under the form.
  PRIVACY_URL: '',

  // Social profiles. Leave any blank ('') to hide that icon.
  SOCIAL_LINKS: {
    facebook:  'https://www.facebook.com/0vasilicaIkramFirdous',
    instagram: '',   // e.g. 'https://www.instagram.com/yourname'
    youtube:   '',   // e.g. 'https://www.youtube.com/@yourname'
    tiktok:    '',   // e.g. 'https://www.tiktok.com/@yourname'
    x:         '',   // e.g. 'https://x.com/yourname'
    whatsapp:  ''    // a WhatsApp Channel link (one-way updates); the chat number goes in WHATSAPP_NUMBER
  },

  // Broadcast languages, shown as tags. `native` is optional (the name in its own script).
  // CONFIRM this list. Add e.g. { name: 'Pahari-Pothwari' } or Punjabi's script
  // (Gurmukhi ਪੰਜਾਬੀ and/or Shahmukhi پنجابی) as suits your audience.
  LANGUAGES: [
    { name: 'English' },
    { name: 'Urdu',    native: 'اردو',   lang: 'ur', dir: 'rtl' },
    { name: 'Punjabi' },
    { name: 'Hindi',   native: 'हिन्दी', lang: 'hi' },
    { name: 'Bulgarian', native: 'Български', lang: 'bg' }
  ],

  // Awards and thank-you certificates, newest first. Each picture lives in the awards folder;
  // w and h are its size in pixels. Remove them all ([]) to hide the section and its menu link.
  AWARDS: [
    { year: '2026', title: 'Pak Watan TV', what: 'Certificate thanking Radio Aapki Awaaz for its support, 25 September 2026.',
      image: 'awards/pak-watan-tv-2026.webp', w: 800, h: 596 },
    { year: '2026', title: 'Melody Masters International', what: 'Certificate of Appreciation for supporting Melody Masters International CIC.',
      image: 'awards/melody-masters-2026.webp', w: 900, h: 611 },
    { year: '2023', title: 'Nusrat Fateh Ali Khan Tribute Concert', what: 'Presented to broadcaster Ikram Mirza for taking part in the tribute concert.',
      image: 'awards/nusrat-tribute-2023.webp', w: 900, h: 635 },
    { year: '2020', title: 'Minhaj Welfare Foundation', what: 'Certificate of Appreciation to Ikram Mirza for supporting the Qurbani Campaign 2020.',
      image: 'awards/minhaj-welfare-2020.webp', w: 610, h: 900 }
  ],

  // Photo gallery ("Out in the community"). Each picture is in the photos folder exactly as it was
  // sent, and always shows whole. photos/sm holds a smaller .webp copy of the same name for the page.
  // w and h are the picture's size in pixels. caption is optional; alt describes a picture that has
  // no caption (for screen readers). Past 16 pictures, the rest go behind "Show all photos".
  // Remove them all ([]) to hide the section and its menu link.
  PHOTOS: [
    { image: 'photos/bhangra-awards-2025-a.jpg', w: 1080, h: 805, caption: 'UK Bhangra Awards 2025' },
    { image: 'photos/bhangra-awards-2025-b.jpg', w: 1080, h: 820, caption: 'UK Bhangra Awards 2025' },
    { image: 'photos/trophy-shelf.jpg', w: 1600, h: 1200, caption: 'Trophies and certificates, including Chief Guest at the Birmingham Mega Mela 2025' },
    { image: 'photos/portrait.jpg', w: 2048, h: 1623, caption: '', alt: 'Printed photo of a man and a woman standing side by side' },
    { image: 'photos/board-01.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: interviews with guests, a community meeting and the MMI ambassador announcement' },
    { image: 'photos/board-02.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: award and certificate presentations' },
    { image: 'photos/board-03.jpg', w: 1530, h: 1678, caption: '', alt: 'Photo board: nights at the Bhangra Awards and with guests' },
    { image: 'photos/board-04.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: charity collections, studio guests and community events' },
    { image: 'photos/board-05.jpg', w: 1451, h: 2040, caption: '', alt: 'Photo board: studio guests, presentations and street visits' },
    { image: 'photos/board-06.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: guests in the studio' },
    { image: 'photos/board-07.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: musicians, guests and community gatherings' },
    { image: 'photos/board-08.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: studio guests and certificates' },
    { image: 'photos/board-09.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: dinners, awards and Melody Masters events' },
    { image: 'photos/board-10.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: Bhangra Awards, MMI Awards and Melody Masters' },
    { image: 'photos/board-11.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: awards, dinners and community events' },
    { image: 'photos/board-12.jpg', w: 1530, h: 2040, caption: '', alt: 'Photo board: interviews, awards and community events' }
  ],

  // Weekly programme schedule. Times are UK local time (24h), so they stay right through GMT/BST.
  // day: 'Mon'..'Sun', a range like 'Mon-Fri', 'Daily', or a list like ['Sat', 'Sun'].
  // A show that ends after midnight is fine, e.g. start '22:00', end '01:00'.
  // While SAMPLE_SCHEDULE is true the shows below are made up: the live site hides the whole
  // schedule (and its menu link), and preview links show it with a "sample line-up" note.
  // Put the real shows in and set it to false to switch the schedule on.
  SAMPLE_SCHEDULE: true,
  SCHEDULE: [
    { day: 'Mon-Fri', start: '07:00', end: '10:00', show: 'Breakfast Show',        presenter: 'Presenter TBC', language: 'English & Urdu' },
    { day: 'Mon-Fri', start: '10:00', end: '13:00', show: 'Mid-Morning Mehfil',    presenter: 'Presenter TBC', language: 'Hindi & Urdu' },
    { day: 'Mon-Fri', start: '13:00', end: '16:00', show: 'Community Hour',        presenter: 'Presenter TBC', language: 'Punjabi' },
    { day: 'Mon-Fri', start: '16:00', end: '19:00', show: 'Drive Time',            presenter: 'Presenter TBC', language: 'English' },
    { day: 'Mon-Fri', start: '19:00', end: '22:00', show: 'Evening Show',          presenter: 'Presenter TBC', language: 'Urdu' },
    { day: 'Sat',     start: '09:00', end: '12:00', show: 'Weekend Breakfast',     presenter: 'Presenter TBC', language: 'Punjabi' },
    { day: 'Sat',     start: '12:00', end: '15:00', show: 'Bollywood Classics',    presenter: 'Presenter TBC', language: 'Hindi' },
    { day: 'Sat',     start: '20:00', end: '00:00', show: 'Saturday Night Bhangra', presenter: 'Presenter TBC', language: 'Punjabi' },
    { day: 'Sun',     start: '08:00', end: '10:00', show: 'Sunday Spiritual Hour', presenter: 'Presenter TBC', language: 'Urdu & Punjabi' },
    { day: 'Sun',     start: '10:00', end: '13:00', show: 'Family Request Show',   presenter: 'Presenter TBC', language: 'English & Urdu' },
    { day: 'Sun',     start: '18:00', end: '21:00', show: 'Ghazal Night',          presenter: 'Presenter TBC', language: 'Urdu' }
  ]
};
/* ======================= end of site settings ======================= */

// Live radio player (Citrus3 stream)
(function () {
  var STREAM = 'https://s3.citrus3.com:2000/8760/stream';
  var btn = document.getElementById('listen');
  var label = document.getElementById('listen-label');
  var note = document.getElementById('listen-note');
  var audio = document.getElementById('radio');
  var timer;
  function set(state, msg) {
    btn.classList.toggle('on', state === 'on');
    btn.classList.toggle('wait', state === 'wait');
    btn.setAttribute('aria-pressed', state === 'on' ? 'true' : 'false');
    label.textContent = state === 'on' ? 'Pause' : state === 'wait' ? 'Connecting' : 'Listen live';
    note.textContent = msg || '';
    window.radioPlaying = state === 'on';
  }
  function start() {
    set('wait');
    // fresh URL each time so we join the live broadcast, not stale buffer
    audio.src = STREAM + '?t=' + Date.now();
    clearTimeout(timer);
    timer = setTimeout(function () { if (btn.classList.contains('wait')) { stop(); note.textContent = 'Stream offline, try again shortly'; } }, 15000);
    var p = audio.play();
    if (p && p.catch) p.catch(function (e) {
      if (e.name === 'AbortError') return;
      clearTimeout(timer);
      set('off', e.name === 'NotAllowedError' ? 'Tap again to play' : 'Stream offline, try again shortly');
    });
  }
  function stop() {
    clearTimeout(timer);
    audio.pause();
    audio.removeAttribute('src');
    audio.load(); // drops the connection so it stops downloading
    set('off');
  }
  btn.addEventListener('click', function () { (audio.paused || !audio.src) ? start() : stop(); });
  audio.addEventListener('playing', function () { clearTimeout(timer); set('on', 'On air now'); });
  audio.addEventListener('waiting', function () { if (!audio.paused) set('wait'); });
  audio.addEventListener('error', function () { if (audio.getAttribute('src')) { clearTimeout(timer); set('off', 'Stream offline, try again shortly'); } });
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Live', artist: 'Radio Aapki Awaaz', album: 'Birmingham', artwork: [{ src: 'logo.webp', sizes: '1400x870', type: 'image/webp' }] });
    navigator.mediaSession.setActionHandler('play', start);
    navigator.mediaSession.setActionHandler('pause', stop);
    navigator.mediaSession.setActionHandler('stop', stop);
  }
})();

// Contact details, socials, languages, schedule and contact form (all driven by SITE_CONFIG)
(function () {
  var C = window.SITE_CONFIG || {};
  var LIVE = /(^|\.)radioaapkiawaaz\.co\.uk$/.test(location.hostname);
  function val(v) { v = v == null ? '' : String(v).trim(); return LIVE && /REPLACE/i.test(v) ? '' : v; }
  function $(id) { return document.getElementById(id); }
  function h(tag, props, kids) {
    var n = document.createElement(tag);
    for (var k in props || {}) {
      if (k === 'text') n.textContent = props[k];
      else if (k === 'html') n.innerHTML = props[k]; // only ever used with the fixed icon strings below
      else if (k === 'class') n.className = props[k];
      else if (props[k] != null) n.setAttribute(k, props[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  // icons: brand marks from Simple Icons (CC0), line icons drawn here
  var ICON = {
    facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
    instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
    whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'
  };
  function brand(key) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + ICON[key] + '"/></svg>'; }
  var LINE = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  var MAIL = '<svg ' + LINE + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  var PHONE = '<svg ' + LINE + '><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';

  // ---- contact details ----
  var email = val(C.CONTACT_EMAIL);
  var wa = val(C.WHATSAPP_NUMBER);
  function tel(n) { return 'tel:' + n.replace(/[^\d+]/g, '').replace(/^0/, '+44'); }
  var phones = (C.CONTACT_PHONES || []).map(function (p) {
    return typeof p === 'string' ? { label: '', number: val(p) } : { label: val(p.label), number: val(p.number) };
  }).filter(function (p) { return p.number; });
  var waHref = 'https://wa.me/' + wa.replace(/\D/g, '');

  var direct = $('direct'), foot = $('foot-contact');
  function item(href, icon, small, text, ext) {
    return h('li', {}, [h('a', ext ? { href: href, target: '_blank', rel: 'noopener' } : { href: href }, [
      h('span', { class: 'i', html: icon }),
      h('span', {}, [h('small', { text: small }), text])
    ])]);
  }
  var directEmail = null, footEmail = null;
  if (email) {
    // shown in "Reach the studio" and the footer only while the contact form is hidden (the form already sends to this inbox)
    directEmail = direct.appendChild(item('mailto:' + email, MAIL, 'Email', email));
    footEmail = foot.appendChild(h('li', {}, [h('a', { href: 'mailto:' + email, text: email })]));
  }
  phones.forEach(function (p) {
    direct.appendChild(item(tel(p.number), PHONE, p.label || 'Call us', p.number));
    foot.appendChild(h('li', {}, [p.label ? h('span', { class: 'lbl', text: p.label }) : null, h('a', { href: tel(p.number), text: p.number, 'aria-label': (p.label ? p.label + ': ' : '') + p.number })]));
  });
  if (wa) direct.appendChild(item(waHref, brand('whatsapp'), 'Live requests and dedications', 'WhatsApp the studio', true));

  // ---- socials (open in a new tab so the live stream keeps playing) ----
  var NETS = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok'], ['x', 'X (formerly Twitter)'], ['whatsapp', 'our WhatsApp channel']];
  var links = C.SOCIAL_LINKS || {};
  ['socials-main', 'socials-foot'].forEach(function (id) {
    var ul = $(id);
    NETS.forEach(function (n) {
      var url = val(links[n[0]]);
      if (!/^https:\/\//i.test(url)) return;
      var label = n[0] === 'whatsapp' ? 'Follow ' + n[1] : 'Radio Aapki Awaaz on ' + n[1];
      ul.appendChild(h('li', {}, [h('a', { href: url, target: '_blank', rel: 'noopener', 'aria-label': label + ' (opens in a new tab)', title: n[1].replace(/^our /, ''), html: brand(n[0]) })]));
    });
  });
  if (!$('socials-main').children.length) $('stay-connected').hidden = true;
  if (!direct.children.length) direct.previousElementSibling.hidden = true;
  if (!direct.children.length && !$('socials-main').children.length) document.querySelector('.reach').hidden = true;

  // ---- languages ----
  var tags = $('lang-tags');
  (C.LANGUAGES || []).forEach(function (l) {
    if (typeof l === 'string') l = { name: l };
    if (!val(l.name)) return;
    var bits = [l.name, l.native ? h('span', { class: 'native', lang: l.lang || null, dir: l.dir || null, text: l.native }) : null];
    tags.appendChild(h('li', { 'data-lang': l.name }, bits));
  });
  if (!tags.children.length) $('languages').hidden = true;

  // ---- awards ----
  var awardList = $('award-list'), awardDlg = $('award-dlg');
  (C.AWARDS || []).forEach(function (a) {
    if (!val(a.image) || !val(a.title)) return;
    var alt = 'Certificate from ' + a.title + (a.year ? ', ' + a.year : '');
    var link = h('a', { href: a.image, target: '_blank', rel: 'noopener', 'aria-label': a.title + (a.year ? ', ' + a.year : '') + ': view certificate full size' }, [
      h('span', { class: 'frame' }, [h('img', { src: a.image, alt: alt, width: a.w || null, height: a.h || null, loading: 'lazy', decoding: 'async' })]),
      h('span', { class: 'cap' }, [
        a.year ? h('span', { class: 'yr', text: a.year }) : null,
        h('span', { class: 'ttl', text: a.title }),
        a.what ? h('span', { class: 'what', text: a.what }) : null
      ])
    ]);
    // open the certificate on the page (keeps the stream playing); falls back to the picture in a new tab
    if (awardDlg && typeof awardDlg.showModal === 'function') link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var img = $('award-img');
      img.src = a.image; img.alt = alt; img.width = a.w || 0; img.height = a.h || 0;
      var cap = $('award-cap'); cap.textContent = '';
      cap.appendChild(h('b', { text: a.title + (a.year ? ' (' + a.year + ')' : '') }));
      if (a.what) cap.appendChild(document.createTextNode('. ' + a.what.replace(/\.$/, '') + '.'));
      awardDlg.showModal();
    });
    awardList.appendChild(h('li', { class: 'award' }, [link]));
  });
  if (awardDlg) awardDlg.addEventListener('click', function (e) { if (e.target === awardDlg) awardDlg.close(); });
  if (!awardList.children.length) {
    $('awards').hidden = true;
    document.querySelectorAll('.nav a[href="#awards"]').forEach(function (a) { a.remove(); });
  }

  // ---- also on DAB+ (under Listen Live) ----
  var alsoOn = val(C.ALSO_ON), alsoEl = $('also-on');
  if (alsoOn && alsoEl) {
    var m = alsoOn.match(/^(\S+)(.*)$/);
    alsoEl.appendChild(h('span', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4"/><circle cx="12" cy="12" r="1.6"/></svg>' }).firstChild);
    alsoEl.appendChild(h('span', {}, ['Also on ', h('b', { text: m[1] }), m[2]]));
    alsoEl.hidden = false;
    // same width as the Listen Live button (measured while it says "Listen Live", so it doesn't jump when playing)
    var listenBtn = $('listen');
    var fitAlso = function () { if (listenBtn && !/\b(on|wait)\b/.test(listenBtn.className)) alsoEl.style.width = listenBtn.offsetWidth + 'px'; };
    fitAlso(); addEventListener('resize', fitAlso);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAlso);
  }

  // ---- photo gallery ----
  var photos = (C.PHOTOS || []).filter(function (p) { return val(p.image); });
  var photoList = $('photo-list'), photoDlg = $('photo-dlg'), morePhotos = $('more-photos'), SHOW_FIRST = 16, cur = 0;
  function photoAlt(p) { return val(p.caption) || val(p.alt) || 'Radio Aapki Awaaz out in the community'; }
  function showPhoto(i) {
    cur = (i + photos.length) % photos.length;
    var p = photos[cur], img = $('photo-img');
    img.src = p.image; img.alt = photoAlt(p); img.width = p.w || 0; img.height = p.h || 0;
    var cap = $('photo-cap'); cap.textContent = '';
    cap.appendChild(h('span', { class: 'p-num', text: (cur + 1) + ' / ' + photos.length }));
    if (val(p.caption)) cap.appendChild(document.createTextNode(p.caption + ' '));
    cap.appendChild(h('a', { href: p.image, target: '_blank', rel: 'noopener', text: 'Full size' }));
  }
  photos.forEach(function (p, i) {
    var thumb = p.image.replace(/([^\/]+)\.\w+$/, 'sm/$1.webp');
    var link = h('a', { href: p.image, target: '_blank', rel: 'noopener', 'aria-label': photoAlt(p) + ': view bigger' }, [
      h('img', { src: thumb, alt: photoAlt(p), width: p.w, height: p.h, loading: 'lazy', decoding: 'async' })
    ]);
    // open it on the page (keeps the stream playing); falls back to the picture in a new tab
    if (photoDlg && typeof photoDlg.showModal === 'function') link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); showPhoto(i); photoDlg.showModal();
    });
    var li = h('li', { class: 'photo', hidden: i >= SHOW_FIRST ? '' : null }, [link]);
    li.style.setProperty('--ar', (p.w / p.h || 1).toFixed(4));
    photoList.appendChild(li);
  });
  if (photos.length > SHOW_FIRST) {
    morePhotos.textContent = 'Show all ' + photos.length + ' photos';
    morePhotos.hidden = false;
    morePhotos.addEventListener('click', function () {
      var first = photoList.children[SHOW_FIRST];
      Array.prototype.forEach.call(photoList.children, function (li) { li.hidden = false; });
      morePhotos.hidden = true;
      if (first) first.querySelector('a').focus({ preventScroll: true });
    });
  }
  if (photoDlg) {
    $('photo-prev').addEventListener('click', function () { showPhoto(cur - 1); });
    $('photo-next').addEventListener('click', function () { showPhoto(cur + 1); });
    photoDlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showPhoto(cur - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showPhoto(cur + 1); }
    });
    var sx = null;
    // one finger swipes to the next picture; pinching, or moving around while zoomed in, doesn't
    photoDlg.addEventListener('touchstart', function (e) {
      var zoomed = window.visualViewport && visualViewport.scale > 1.05;
      sx = e.touches.length === 1 && !zoomed ? e.touches[0].clientX : null;
    }, { passive: true });
    photoDlg.addEventListener('touchend', function (e) {
      if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) showPhoto(cur + (dx < 0 ? 1 : -1));
    });
    photoDlg.addEventListener('click', function (e) { if (e.target === photoDlg) photoDlg.close(); });
  }
  if (!photos.length) {
    $('photos').hidden = true;
    document.querySelectorAll('.nav a[href="#photos"]').forEach(function (a) { a.remove(); });
  }

  // ---- station details for search engines (Google reads this; built from the settings above) ----
  (function () {
    var SITE = 'https://radioaapkiawaaz.co.uk/';
    function intl(n) { return n.replace(/[^\d+]/g, '').replace(/^0/, '+44'); }
    var spoken = (C.LANGUAGES || []).map(function (l) { return val(typeof l === 'string' ? l : l.name); }).filter(Boolean);
    var sameAs = NETS.map(function (n) { return val(links[n[0]]); }).filter(function (u) { return /^https:\/\//i.test(u); });
    var data = {
      '@context': 'https://schema.org',
      '@type': 'RadioStation',
      name: 'Radio Aapki Awaaz',
      slogan: 'The Voice of Our Community',
      url: SITE,
      logo: SITE + 'logo.webp',
      image: SITE + 'og.jpg',
      address: { '@type': 'PostalAddress', addressLocality: 'Birmingham', addressCountry: 'GB' },
      areaServed: 'Birmingham'
    };
    if (alsoOn) data.description = 'Community radio from Birmingham. Listen live online, or on ' + alsoOn + '.';
    if (email) data.email = email;
    if (phones.length) {
      data.telephone = intl(phones[0].number);
      data.contactPoint = phones.map(function (p) {
        var cp = { '@type': 'ContactPoint', contactType: (p.label || 'enquiries').toLowerCase(), telephone: intl(p.number), areaServed: 'GB' };
        if (spoken.length) cp.availableLanguage = spoken;
        return cp;
      });
    }
    if (sameAs.length) data.sameAs = sameAs;
    var awards = (C.AWARDS || []).filter(function (a) { return val(a.title) && val(a.image); }).map(function (a) { return a.title + (a.year ? ' (' + a.year + ')' : ''); });
    if (awards.length) data.award = awards;
    document.head.appendChild(h('script', { type: 'application/ld+json', text: JSON.stringify(data) }));
  })();

  // ---- schedule (UK time) ----
  // the made-up sample line-up never appears on the live site: hide the section and its menu link
  var hideSchedule = !!(C.SAMPLE_SCHEDULE && LIVE);
  if (hideSchedule) {
    $('schedule').hidden = true;
    document.querySelectorAll('.nav a[href="#schedule"]').forEach(function (a) { a.remove(); });
  }
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var FULL = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
  function days(d) {
    if (Array.isArray(d)) return d.map(function (x) { return String(x).slice(0, 3); });
    d = String(d || '').trim();
    if (/^daily$/i.test(d)) return DAYS.slice();
    var m = d.match(/^(\w{3})\w*\s*[-–]\s*(\w{3})\w*$/);
    if (m) { var a = DAYS.indexOf(cap(m[1])), b = DAYS.indexOf(cap(m[2])); if (a > -1 && b > -1) return a <= b ? DAYS.slice(a, b + 1) : DAYS.slice(a).concat(DAYS.slice(0, b + 1)); }
    return [cap(d.slice(0, 3))];
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1, 3).toLowerCase(); }
  function mins(t) { var p = String(t).split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); }
  var ukFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function ukNow() {
    var o = {}; ukFmt.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { day: o.weekday, m: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function onAir(s, now) {
    var a = mins(s.start), b = mins(s.end); if (b <= a) b += 1440;
    if (s.day === now.day && now.m >= a && now.m < b) return true;
    var prev = DAYS[(DAYS.indexOf(now.day) + 6) % 7];
    return s.day === prev && now.m + 1440 < b;
  }

  var byDay = {}; DAYS.forEach(function (d) { byDay[d] = []; });
  (C.SCHEDULE || []).forEach(function (s) {
    var all = days(s.day).filter(function (d) { return byDay[d]; });
    all.forEach(function (d) { byDay[d].push({ day: d, days: all, start: s.start, end: s.end, show: s.show, presenter: s.presenter, language: s.language }); });
  });
  DAYS.forEach(function (d) { byDay[d].sort(function (x, y) { return mins(x.start) - mins(y.start); }); });
  if (C.SAMPLE_SCHEDULE) $('sample-note').hidden = false;

  // ---- "remind me": weekly calendar event with a 10-minute alert ----
  var SITE = 'https://radioaapkiawaaz.co.uk/';
  var BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  var CODE = { Mon: 'MO', Tue: 'TU', Wed: 'WE', Thu: 'TH', Fri: 'FR', Sat: 'SA', Sun: 'SU' };
  var ukDate = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' });
  function dayWords(ds) {
    var k = ds.join();
    if (ds.length === 7) return 'every day';
    if (k === 'Mon,Tue,Wed,Thu,Fri') return 'weekdays';
    if (k === 'Sat,Sun') return 'weekends';
    return ds.map(function (d) { return FULL[d] + 's'; }).join(', ').replace(/, ([^,]*)$/, ' and $1');
  }
  function firstDate(ds) { // the next UK date that falls on one of these days
    var o = {}; ukDate.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    var base = Date.UTC(+o.year, +o.month - 1, +o.day), wi = DAYS.indexOf(o.weekday);
    for (var k = 0; k < 7; k++) if (ds.indexOf(DAYS[(wi + k) % 7]) > -1) return new Date(base + k * 864e5);
    return new Date(base);
  }
  function stamp(d, hm) { var p = String(hm).split(':'); return d.toISOString().slice(0, 10).replace(/-/g, '') + 'T' + ('0' + (+p[0] || 0)).slice(-2) + ('0' + (+p[1] || 0)).slice(-2) + '00'; }
  function eventOf(s) {
    var d0 = firstDate(s.days), d1 = mins(s.end) <= mins(s.start) ? new Date(d0.getTime() + 864e5) : d0;
    var slug = String(s.show || 'show').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return {
      slug: slug, start: stamp(d0, s.start), end: stamp(d1, s.end),
      rule: 'FREQ=WEEKLY;BYDAY=' + s.days.map(function (d) { return CODE[d]; }).join(','),
      title: (s.show || 'Show') + ' on Radio Aapki Awaaz',
      details: (s.presenter ? 'With ' + s.presenter + '. ' : '') + 'Listen live at ' + SITE
    };
  }
  function icsText(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function fold(line) { var out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function ics(s) {
    var e = eventOf(s), now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Radio Aapki Awaaz//Schedule//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', 'TZID:Europe/London',
      'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0000', 'TZOFFSETTO:+0100', 'TZNAME:BST', 'DTSTART:19700329T010000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
      'BEGIN:STANDARD', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0000', 'TZNAME:GMT', 'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
      'END:VTIMEZONE',
      'BEGIN:VEVENT', 'UID:' + e.slug + '-' + s.days.join('').toLowerCase() + '@radioaapkiawaaz.co.uk', 'DTSTAMP:' + now,
      'DTSTART;TZID=Europe/London:' + e.start, 'DTEND;TZID=Europe/London:' + e.end, 'RRULE:' + e.rule,
      'SUMMARY:' + icsText(e.title), 'DESCRIPTION:' + icsText(e.details), 'URL:' + SITE,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText((s.show || 'Your show') + ' starts in 10 minutes'), 'TRIGGER:-PT10M', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  }
  function googleLink(s) {
    var e = eventOf(s), q = encodeURIComponent;
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + q(e.title) + '&dates=' + e.start + '/' + e.end +
      '&ctz=Europe/London&details=' + q(e.details) + '&location=' + q(SITE) + '&recur=' + q('RRULE:' + e.rule);
  }
  function downloadIcs(s) {
    var url = URL.createObjectURL(new Blob([ics(s)], { type: 'text/calendar;charset=utf-8' }));
    var a = h('a', { href: url, download: eventOf(s).slug + '.ics' }); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }
  var dlg = $('remind-dlg'), remindFor = null;
  $('remind-ics').addEventListener('click', function () { if (remindFor) downloadIcs(remindFor); dlg.close(); });
  $('remind-google').addEventListener('click', function () { setTimeout(function () { dlg.close(); }, 0); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // tap outside to close
  function remindButton(s) {
    if (C.SAMPLE_SCHEDULE && LIVE) return null; // no calendar events for made-up shows on the live site
    var b = h('button', { type: 'button', class: 'remind', title: 'Remind me', 'aria-label': 'Remind me about ' + (s.show || 'this show'), html: BELL });
    b.addEventListener('click', function () {
      remindFor = s;
      if (!dlg.showModal) { downloadIcs(s); return; }
      $('remind-what').textContent = (s.show || 'This show') + ', ' + dayWords(s.days) + ' ' + s.start + '–' + s.end + ' UK time.';
      $('remind-google').href = googleLink(s);
      dlg.showModal();
    });
    return b;
  }

  var now = ukNow(), selected = now.day;
  var tabs = $('day-tabs'), week = $('week'), slotEls = [];
  DAYS.forEach(function (d) {
    var tab = h('button', { type: 'button', role: 'tab', id: 'tab-' + d, 'aria-controls': 'day-' + d }, [
      h('span', { 'aria-hidden': 'true', text: d }), h('span', { class: 'sr-only', text: FULL[d] })
    ]);
    tab.addEventListener('click', function () { select(d); });
    tabs.appendChild(tab);

    var panel = h('div', { class: 'day', id: 'day-' + d }, [h('h3', { text: FULL[d] })]);
    if (!byDay[d].length) panel.appendChild(h('p', { class: 'empty', text: 'No shows listed yet.' }));
    else {
      var ol = h('ol', { class: 'slots' });
      byDay[d].forEach(function (s) {
        var li = h('li', { class: 'slot' }, [
          h('div', { class: 'when', text: s.start + ' – ' + s.end }),
          h('div', { class: 'show', text: s.show || 'Show TBC' }),
          s.presenter ? h('div', { class: 'who', text: 'with ' + s.presenter }) : null,
          h('div', { class: 'slot-foot' }, [
            s.language ? h('span', { class: 'lang', text: s.language }) : null,
            remindButton(s)
          ])
        ]);
        slotEls.push({ el: li, s: s });
        ol.appendChild(li);
      });
      panel.appendChild(ol);
    }
    week.appendChild(panel);
  });
  tabs.addEventListener('keydown', function (e) {
    var i = DAYS.indexOf(selected), k = e.key;
    if (k === 'ArrowRight') i = (i + 1) % 7; else if (k === 'ArrowLeft') i = (i + 6) % 7;
    else if (k === 'Home') i = 0; else if (k === 'End') i = 6; else return;
    e.preventDefault(); select(DAYS[i]); $('tab-' + DAYS[i]).focus();
  });
  var wide = window.matchMedia('not all') /* prototypes use day tabs at every width */;
  function select(d) {
    selected = d;
    DAYS.forEach(function (x) {
      var t = $('tab-' + x), p = $('day-' + x), on = x === d;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (wide.matches) { p.hidden = false; p.removeAttribute('role'); p.removeAttribute('aria-labelledby'); p.removeAttribute('tabindex'); }
      else { p.hidden = !on; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 'tab-' + x); p.tabIndex = 0; }
    });
    if (!wide.matches) { var t = $('tab-' + d); if (t.scrollIntoView && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = t.offsetLeft - tabs.clientWidth / 2 + t.offsetWidth / 2; }
  }
  if (wide.addEventListener) wide.addEventListener('change', function () { select(selected); }); else if (wide.addListener) wide.addListener(function () { select(selected); });

  // the next show to start after now (today later, or the next day that has one)
  function upNext(now) {
    var di = DAYS.indexOf(now.day);
    for (var o = 0; o < 8; o++) {
      var d = DAYS[(di + o) % 7];
      for (var i = 0; i < byDay[d].length; i++) {
        var s = byDay[d][i];
        if (o > 0 || mins(s.start) > now.m) return { s: s, when: o === 0 ? s.start : o === 1 ? 'Tomorrow ' + s.start : d + ' ' + s.start };
      }
    }
    return null;
  }
  // a sample line-up never claims to be "on air" on the live site
  var showNames = !(C.SAMPLE_SCHEDULE && LIVE);

  function refresh() {
    now = ukNow();
    var current = null;
    slotEls.forEach(function (x) {
      var live = onAir(x.s, now), badge = x.el.querySelector('.onair');
      x.el.classList.toggle('now', live);
      if (live && !badge) x.el.insertBefore(h('span', { class: 'onair', text: 'On air' }), x.el.firstChild);
      if (!live && badge) badge.remove();
      if (live) current = x.s;
    });
    DAYS.forEach(function (d) { var on = d === now.day; $('tab-' + d).classList.toggle('today', on); $('day-' + d).classList.toggle('today', on); });
    var line = $('on-now'); line.textContent = '';
    if (current) { line.appendChild(document.createTextNode('On air now: ')); line.appendChild(h('strong', { text: current.show + (current.presenter ? ' with ' + current.presenter : '') })); line.appendChild(document.createTextNode('.')); }

    var next = upNext(now), nn = $('now-next');
    nn.textContent = '';
    if (showNames && current) nn.appendChild(h('span', { class: 'air' }, ['On air ', h('b', { text: current.show })]));
    if (showNames && next) nn.appendChild(h('span', {}, ['Next ' + next.when + ' ', h('b', { text: next.s.show })]));
    nn.hidden = !nn.children.length;
    nn.setAttribute('aria-label', (current ? 'On air now: ' + current.show + '. ' : '') + (next ? 'Next at ' + next.when + ': ' + next.s.show + '. ' : '') + 'See the full schedule');
    window.RAA_ONAIR = { current: showNames ? current : null, next: showNames ? next : null };
    document.dispatchEvent(new CustomEvent('raa:onair', { detail: window.RAA_ONAIR }));
  }
  select(selected);
  refresh();
  setInterval(refresh, 60000);

  // ---- filter the schedule by language ----
  function esc(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function speaks(s, lang) { return new RegExp('\\b' + esc(lang) + '\\b', 'i').test(s.language || ''); }
  var langs = (C.LANGUAGES || []).map(function (l) { return val(typeof l === 'string' ? l : l.name); })
    .filter(function (n) { return n && slotEls.some(function (x) { return speaks(x.s, n); }); });
  var fbox = $('lang-filter'), fbtns = {};
  function setFilter(lang) {
    Object.keys(fbtns).forEach(function (k) { fbtns[k].setAttribute('aria-pressed', k === (lang || '') ? 'true' : 'false'); });
    slotEls.forEach(function (x) { x.el.hidden = !!lang && !speaks(x.s, lang); });
    DAYS.forEach(function (d) {
      var p = $('day-' + d), note = p.querySelector('.empty.filtered');
      var none = lang && byDay[d].length && !p.querySelector('.slot:not([hidden])');
      if (none && !note) { note = h('p', { class: 'empty filtered' }); p.appendChild(note); }
      if (note) { note.hidden = !none; if (none) note.textContent = 'No ' + lang + ' shows on ' + FULL[d] + '.'; }
    });
    $('filter-status').textContent = lang ? 'Showing ' + lang + ' shows only.' : 'Showing all shows.';
  }
  if (langs.length > 1 && !hideSchedule) {
    [''].concat(langs).forEach(function (n) {
      var b = h('button', { type: 'button', 'aria-pressed': n ? 'false' : 'true', text: n || 'All' });
      b.addEventListener('click', function () { setFilter(n); });
      fbtns[n] = b; fbox.appendChild(b);
    });
    fbox.hidden = false;
    // tapping a language in "One station, many voices" jumps to its shows
    Array.prototype.forEach.call(tags.children, function (li) {
      var n = li.getAttribute('data-lang');
      if (langs.indexOf(n) < 0) return;
      var a = h('a', { href: '#schedule' });
      while (li.firstChild) a.appendChild(li.firstChild);
      a.appendChild(h('span', { class: 'sr-only', text: ': see these shows in the schedule' }));
      a.addEventListener('click', function () { setFilter(n); });
      li.appendChild(a);
    });
  }

  // ---- contact form ----
  var form = $('contact-form'), status = $('form-status'), send = $('send'), wrap = $('form-wrap');
  // while the form shows, it takes the place of the email address (in "Reach the studio" and the footer)
  function showForm() { wrap.hidden = false; if (directEmail) directEmail.hidden = true; if (footEmail) footEmail.hidden = true; }
  // On the live site, keep the form hidden until this site's email sending is set up in Vercel,
  // so visitors never fill in a form that can't send. Email and phone links still show.
  if (LIVE && val(C.FORM_ENDPOINT) === '/api/contact') {
    wrap.hidden = true;
    fetch('/api/contact', { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (d) { if (d && d.ready === true) showForm(); })
      .catch(function () {});
  } else showForm();
  var opened = Date.now(), tried = false;
  var ORDER = ['name', 'email', 'phone', 'subject', 'message'];
  var F = {}; ORDER.forEach(function (n) { F[n] = form.elements[n]; });
  var RULES = {
    name: function (v) { return v ? '' : 'Please enter your name.'; },
    email: function (v) { return !v ? 'Please enter your email address so we can reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email address doesn\'t look right. Please check it.'; },
    phone: function (v) { return !v || /^[+()\d\s-]{7,20}$/.test(v) ? '' : 'Please use numbers only, for example 07700 900123.'; },
    subject: function (v) { return v ? '' : 'Please choose a subject.'; },
    message: function (v) { return !v ? 'Please write a message.' : v.length < 10 ? 'Please add a little more detail.' : ''; }
  };
  function check(n) {
    var msg = RULES[n](F[n].value.trim());
    $('f-' + n + '-err').textContent = msg;
    F[n].setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  ORDER.forEach(function (n) {
    // check on blur only after a first submit attempt, and never when moving to the send button:
    // a message appearing mid-click would shift the button away from the pointer
    F[n].addEventListener('blur', function (e) { if (tried && e.relatedTarget !== send) check(n); });
    F[n].addEventListener(n === 'subject' ? 'change' : 'input', function () { if (F[n].getAttribute('aria-invalid') === 'true') check(n); });
  });

  var adLine = phones.filter(function (p) { return /advert/i.test(p.label); })[0];
  var HINTS = {
    'Song request': wa ? 'Want it played while we\'re on air? Message the studio on WhatsApp for live requests.' : 'Tell us the song, the artist and who it\'s for.',
    'Volunteering': 'Tell us what you\'d like to help with: presenting, production, events, social media or something else.',
    'Advertising/Sponsorship': 'Tell us a little about your business and what you have in mind.'
  };
  F.subject.addEventListener('change', function () {
    var hint = $('f-subject-hint'); hint.textContent = '';
    var t = HINTS[F.subject.value]; if (!t) return;
    if (F.subject.value === 'Song request' && wa) { hint.appendChild(document.createTextNode('Want it played while we\'re on air? ')); hint.appendChild(h('a', { href: waHref, target: '_blank', rel: 'noopener', text: 'WhatsApp the studio' })); hint.appendChild(document.createTextNode(' for live requests.')); }
    else if (F.subject.value === 'Advertising/Sponsorship' && adLine) { hint.appendChild(document.createTextNode(t + ' Or call our advertising line on ')); hint.appendChild(h('a', { href: tel(adLine.number), text: adLine.number })); hint.appendChild(document.createTextNode('.')); }
    else hint.textContent = t;
  });

  var privacy = val(C.PRIVACY_URL);
  if (privacy) { var pv = $('privacy'); pv.appendChild(document.createTextNode(' ')); pv.appendChild(h('a', { href: privacy, text: 'Read our privacy notice.' })); }

  function fail(msg) {
    status.className = 'status bad'; status.textContent = '';
    status.appendChild(document.createTextNode((msg || 'Sorry, your message didn\'t send.') + ' '));
    if (email) { status.appendChild(document.createTextNode('Please try again, or email us at ')); status.appendChild(h('a', { href: 'mailto:' + email, text: email })); status.appendChild(document.createTextNode('.')); }
    else status.appendChild(document.createTextNode('Please try again in a moment.'));
  }
  function done(name, addr) {
    form.hidden = true;
    var box = h('div', { class: 'done', tabindex: '-1', role: 'status' }, [
      h('h3', { text: 'Message sent' }),
      h('p', { text: 'Thanks' + (name ? ', ' + name.split(' ')[0] : '') + '. We\'ve got your message and will reply to ' + (addr || 'you') + ' soon.' })
    ]);
    var again = h('button', { type: 'button', text: 'Send another message' });
    again.addEventListener('click', function () { box.remove(); form.reset(); $('f-subject-hint').textContent = ''; tried = false; opened = Date.now(); form.hidden = false; F.name.focus(); });
    box.appendChild(again);
    wrap.appendChild(box);
    box.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    tried = true; status.textContent = ''; status.className = 'status';
    var first = null;
    ORDER.forEach(function (n) { if (!check(n) && !first) first = F[n]; });
    if (first) { first.focus(); return; }

    var data = { name: F.name.value.trim(), email: F.email.value.trim(), phone: F.phone.value.trim(), subject: F.subject.value, message: F.message.value.trim() };
    if (form.elements._gotcha.value) { done(data.name, data.email); return; } // bot: pretend it worked

    var endpoint = val(C.FORM_ENDPOINT);
    if (!endpoint) { fail('The form isn\'t connected yet.'); return; }
    var body = { name: data.name, email: data.email, phone: data.phone, subject: data.subject, message: data.message, _gotcha: '', elapsed: Date.now() - opened };
    if (/formspree\.io/.test(endpoint)) body._subject = 'Website: ' + data.subject + ' from ' + data.name;

    send.disabled = true; send.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true');
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.ok !== false) done(data.name, data.email);
        else fail(typeof j.error === 'string' && j.error.length < 160 ? j.error : null);
      }); })
      .catch(function () { fail(); })
      .then(function () { clearTimeout(timer); send.disabled = false; send.textContent = 'Send message'; form.removeAttribute('aria-busy'); });
  });

  $('year').textContent = new Date().getFullYear();
})();

// Mini player: mirrors the main Listen Live button (the player itself is unchanged)
(function () {
  var main = document.getElementById('listen'), mini = document.getElementById('mini');
  var btn = document.getElementById('mini-btn'), show = document.getElementById('mini-show');
  if (!main || !mini || !('IntersectionObserver' in window)) return;
  btn.addEventListener('click', function () { main.click(); });
  function sync() {
    var on = main.classList.contains('on'), wait = main.classList.contains('wait');
    mini.classList.toggle('on', on); mini.classList.toggle('wait', wait);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Pause' : wait ? 'Connecting' : 'Listen live');
  }
  new MutationObserver(sync).observe(main, { attributes: true, attributeFilter: ['class'] });
  sync();
  function label(d) {
    d = d || {};
    show.textContent = d.current ? 'On air: ' + d.current.show + (d.current.presenter ? ' with ' + d.current.presenter : '')
      : d.next ? 'Next: ' + d.next.s.show + ', ' + d.next.when : 'Listen live from Birmingham';
  }
  label(window.RAA_ONAIR);
  document.addEventListener('raa:onair', function (e) { label(e.detail); });
  // show once the main button has scrolled up out of view
  new IntersectionObserver(function (entries) {
    var e = entries[0];
    mini.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(main);
})();

// Install as an app: Chrome, Edge and Samsung Internet offer a real install prompt;
// iPhone and iPad have no prompt, so the button shows how to add it from the Share menu.
(function () {
  var box = document.getElementById('install'), btn = document.getElementById('install-btn');
  var hint = document.getElementById('install-hint'), label = document.getElementById('install-label');
  if (!box) return;
  var installed = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (installed) return;
  var prompt = null;
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) { label.textContent = 'Add to Home Screen'; box.hidden = false; }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    prompt = e;
    label.textContent = 'Install the app';
    btn.removeAttribute('aria-expanded');
    hint.hidden = true;
    box.hidden = false;
  });
  btn.addEventListener('click', function () {
    if (prompt) {
      prompt.prompt();
      prompt.userChoice.then(function (r) { if (r.outcome === 'accepted') box.hidden = true; prompt = null; });
      return;
    }
    hint.hidden = !hint.hidden;
    btn.setAttribute('aria-expanded', hint.hidden ? 'false' : 'true');
  });
  window.addEventListener('appinstalled', function () { box.hidden = true; });
})();
