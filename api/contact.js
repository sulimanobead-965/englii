// Sends a message from the site's contact window to info@englii.app via Resend.
// Needs one environment variable in Vercel: RESEND_API_KEY.
const TO = 'info@englii.app';
const FROM = 'englii <contact@englii.app>';

const clean = (v, n) => String(v || '').replace(/\r/g, '').trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(503).json({ error: 'not_configured' }); return; }

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  if (b.website) { res.status(200).json({ ok: true }); return; } // bot trap

  const name = clean(b.name, 80).replace(/[\n<>]/g, ' ');
  const email = clean(b.email, 120);
  const message = clean(b.message, 4000);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email)) { res.status(400).json({ error: 'email' }); return; }
  if (message.length < 2) { res.status(400).json({ error: 'message' }); return; }

  const subject = 'englii message' + (name ? ' from ' + name : '');
  const text = (name ? 'Name: ' + name + '\n' : '') + 'Email: ' + email + '\n\n' + message;
  const html = '<p>' + (name ? '<b>Name:</b> ' + esc(name) + '<br>' : '') + '<b>Email:</b> ' + esc(email) +
    '</p><p style="white-space:pre-wrap">' + esc(message) + '</p>';

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject, text, html }),
    });
    if (!r.ok) { res.status(502).json({ error: 'send' }); return; }
    res.status(200).json({ ok: true });
  } catch {
    res.status(502).json({ error: 'send' });
  }
};
