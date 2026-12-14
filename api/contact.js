// Formulaire de contact : envoie le message à la boîte de la paroisse
// par le serveur SMTP d'OVH. Variables d'environnement (réglages Vercel) :
//   SMTP_USER   adresse de la boîte d'envoi (ex. contact@nevsky.fr)
//   SMTP_PASS   son mot de passe
//   SMTP_HOST   facultatif, ssl0.ovh.net par défaut
//   SMTP_PORT   facultatif, 465 par défaut (SSL)
//   CONTACT_TO  facultatif, destinataire ; SMTP_USER par défaut
const nodemailer = require('nodemailer');
const { guard, send, isEmail, oneLine } = require('./_utils');

const LANGS = { fr: 'FR', ru: 'RU', en: 'EN' };

module.exports = async function handler(req, res) {
  const body = guard(req, res);
  if (!body) return;

  const name = oneLine(body.name, 100);
  const email = oneLine(body.email, 254);
  const message = String(body.message || '').trim().slice(0, 5000);
  const lang = LANGS[body.lang] || 'FR';

  if (!name || !isEmail(email) || !message) {
    return send(res, 400, { ok: false, error: 'fields' });
  }

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('contact: SMTP_USER / SMTP_PASS manquants');
    return send(res, 500, { ok: false, error: 'config' });
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'ssl0.ovh.net',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transport.sendMail({
      from: { name: 'Site nevsky.fr', address: SMTP_USER },
      to: process.env.CONTACT_TO || SMTP_USER,
      replyTo: { name, address: email },
      subject: `[nevsky.fr] Message de ${name} (${lang})`,
      text: `Nom : ${name}\nE-mail : ${email}\nLangue du site : ${lang}\n\n${message}\n`,
    });
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error('contact: envoi impossible', err && err.message);
    return send(res, 502, { ok: false, error: 'send' });
  }
};
