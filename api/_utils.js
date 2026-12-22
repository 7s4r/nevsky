// Outils partagés par les fonctions du dossier api/ (le préfixe « _ » empêche
// Vercel d'en faire une route).

const ALLOWED_HOSTS = [/^(www\.)?nevsky\.fr$/, /\.vercel\.app$/, /^localhost(:\d+)?$/, /^127\.0\.0\.1(:\d+)?$/];

// Refuse les envois qui ne viennent pas d'une page du site.
function sameSite(req) {
  const origin = req.headers.origin || req.headers.referer;
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return ALLOWED_HOSTS.some((re) => re.test(host));
  } catch {
    return false;
  }
}

function readBody(req) {
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  return body && typeof body === 'object' ? body : null;
}

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const isEmail = (s) => typeof s === 'string' && s.length <= 254 && EMAIL_RE.test(s);

// Texte d'une seule ligne (sans retour chariot, pour les en-têtes d'e-mail).
const oneLine = (s, max) => String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

function send(res, status, data) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(data);
}

// Prélude commun : méthode, origine, corps, piège à robots.
function guard(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    send(res, 405, { ok: false, error: 'method' });
    return null;
  }
  if (!sameSite(req)) {
    send(res, 403, { ok: false, error: 'origin' });
    return null;
  }
  const body = readBody(req);
  if (!body) {
    send(res, 400, { ok: false, error: 'body' });
    return null;
  }
  // Case cachée : un humain ne la coche jamais. On répond « OK » sans rien faire.
  if (body.botcheck) {
    send(res, 200, { ok: true });
    return null;
  }
  return body;
}

module.exports = { guard, send, isEmail, oneLine };
