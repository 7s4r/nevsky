// Inscription à la newsletter : ajoute l'adresse à la liste Brevo.
// Variables d'environnement (réglages Vercel) :
//   BREVO_API_KEY           clé API Brevo (v3)
//   BREVO_LIST_ID           numéro de la liste des abonnés
//   BREVO_DOI_TEMPLATE_ID   facultatif mais recommandé : modèle Brevo de
//                           double opt-in. S'il est défini, Brevo envoie un
//                           e-mail de confirmation et n'ajoute l'adresse à la
//                           liste qu'après le clic.
//   BREVO_DOI_REDIRECT_URL  facultatif, page affichée après la confirmation
//                           (https://nevsky.fr/ par défaut)
const { guard, send, isEmail, oneLine } = require('./_utils');

module.exports = async function handler(req, res) {
  const body = guard(req, res);
  if (!body) return;

  const email = oneLine(body.email, 254).toLowerCase();
  if (!isEmail(email)) return send(res, 400, { ok: false, error: 'fields' });

  const key = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!key || !listId) {
    console.error('newsletter: BREVO_API_KEY / BREVO_LIST_ID manquants');
    return send(res, 500, { ok: false, error: 'config' });
  }

  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const [path, payload] = templateId
    ? ['contacts/doubleOptinConfirmation', {
        email,
        includeListIds: [listId],
        templateId,
        redirectionUrl: process.env.BREVO_DOI_REDIRECT_URL || 'https://nevsky.fr/',
      }]
    : ['contacts', { email, listIds: [listId], updateEnabled: true }];

  try {
    const r = await fetch('https://api.brevo.com/v3/' + path, {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (r.ok) return send(res, 200, { ok: true, confirm: Boolean(templateId) });
    console.error('newsletter: Brevo a répondu', r.status);
    return send(res, 502, { ok: false, error: 'brevo' });
  } catch (err) {
    console.error('newsletter: Brevo injoignable', err && err.message);
    return send(res, 502, { ok: false, error: 'brevo' });
  }
};
