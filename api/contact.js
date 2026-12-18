// Contact form handler (Vercel serverless function, no dependencies).
// Emails each enquiry to CONTACT_TO through Resend, with Reply-To set to the sender.
//
// Vercel environment variables:
//   RESEND_API_KEY  Resend API key with sending access
//   CONTACT_TO      inbox that receives enquiries (never exposed to the browser)
//   CONTACT_FROM    verified sender, e.g. "Radio Aapki Awaaz website <website@radioaapkiawaaz.co.uk>"
//                   (the domain must be verified in Resend)

const SUBJECTS = ['General enquiry', 'Volunteering', 'Advertising/Sponsorship', 'Song request', 'Other'];
const ALLOWED_HOST = /^(?:www\.)?radioaapkiawaaz\.co\.uk$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

function clean(v, max) {
  return typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '';
}
function oneLine(v) {
  return v.replace(/[\r\n]+/g, ' ');
}

module.exports = async function handler(req, res) {
  // GET tells the page whether email sending is set up, so it can hide the form until it is.
  // It only says yes or no; it never reveals the settings themselves.
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    const ready = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO && process.env.CONTACT_FROM);
    return res.status(200).json({ ok: true, ready });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  // Only accept posts from our own pages.
  const origin = req.headers.origin;
  if (origin) {
    let host = '';
    try { host = new URL(origin).hostname; } catch (e) { /* bad origin */ }
    if (!ALLOWED_HOST.test(host)) return res.status(403).json({ ok: false, error: 'Not allowed.' });
  }

  let b = req.body || {};
  if (typeof b === 'string') {
    try { b = JSON.parse(b); } catch (e) { b = {}; }
  }

  // Spam checks: the honeypot is filled, or the form was sent faster than a person can type.
  // Bots get a normal-looking success so they don't learn anything.
  const elapsed = Number(b.elapsed);
  if (b._gotcha || !(elapsed >= 3000)) return res.status(200).json({ ok: true });

  const name = oneLine(clean(b.name, 100));
  const email = oneLine(clean(b.email, 200));
  const phone = oneLine(clean(b.phone, 30));
  const subject = SUBJECTS.includes(b.subject) ? b.subject : '';
  const message = clean(b.message, 5000);

  if (!name || !EMAIL.test(email) || (phone && !PHONE.test(phone)) || !subject || message.length < 10) {
    return res.status(400).json({ ok: false, error: 'Some details are missing or look wrong.' });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) {
    console.error('contact: RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set');
    return res.status(503).json({ ok: false, error: 'Our message inbox isn\'t set up yet.' });
  }

  const text = [
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phone || '(not given)'}`,
    `Subject: ${subject}`,
    '',
    message,
    '',
    '--',
    'Sent from the contact form on radioaapkiawaaz.co.uk. Reply to this email to answer them.'
  ].join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: email,
        subject: `[Website] ${subject}: ${name}`,
        text
      })
    });
    if (!r.ok) {
      console.error('contact: Resend returned', r.status, await r.text().catch(() => ''));
      return res.status(502).json({ ok: false, error: 'Sorry, your message didn\'t send.' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contact: send failed', e);
    return res.status(502).json({ ok: false, error: 'Sorry, your message didn\'t send.' });
  }
};
