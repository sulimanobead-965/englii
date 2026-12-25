// Issues a short-lived JaaS (Jitsi as a Service) token for the englii video call.
// Needs three environment variables in Vercel: JAAS_APP_ID, JAAS_KEY_ID, JAAS_PRIVATE_KEY.
const crypto = require('crypto');

const b64url = (v) => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v))
  .toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const appId = process.env.JAAS_APP_ID;
  const kid = process.env.JAAS_KEY_ID;
  let key = process.env.JAAS_PRIVATE_KEY;
  if (!appId || !kid || !key) {
    res.status(503).json({ error: 'not_configured' });
    return;
  }
  key = key.replace(/\\n/g, '\n');
  const q = req.query || {};
  const room = String(q.room || '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 64);
  if (!/^englii-[a-zA-Z0-9-]{4,}$/.test(room)) {
    res.status(400).json({ error: 'bad_room' });
    return;
  }
  const name = String(q.name || 'Guest').replace(/[<>"]/g, '').slice(0, 40) || 'Guest';
  const host = q.host === '1';
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', kid, typ: 'JWT' };
  const payload = {
    aud: 'jitsi', iss: 'chat', sub: appId, room,
    iat: now, nbf: now - 10, exp: now + 3 * 60 * 60,
    context: {
      user: { id: crypto.randomUUID(), name, moderator: host ? 'true' : 'false' },
      features: { livestreaming: 'false', recording: 'false', transcription: 'false', 'outbound-call': 'false' },
    },
  };
  const data = b64url(header) + '.' + b64url(payload);
  try {
    const sig = crypto.createSign('RSA-SHA256').update(data).sign(key, 'base64')
      .replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
    res.status(200).json({ jwt: data + '.' + sig, appId, room });
  } catch (e) {
    res.status(500).json({ error: 'bad_key' });
  }
};
