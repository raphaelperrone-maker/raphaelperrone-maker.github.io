// Reçoit le formulaire de contact et l'envoie par mail avec Resend.
// La clé reste sur le serveur : dans la page, n'importe quel visiteur pourrait la copier.
import { entreprise } from '../contenu/entreprise.mjs';
import { sujets } from '../contenu/sujets.mjs';

const ligne = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** Nettoie et vérifie la saisie. Renvoie { erreur, champ } ou { demande }. */
export function verifier(champs) {
  const d = {
    nom: ligne(champs.get('nom'), 100),
    societe: ligne(champs.get('societe'), 100),
    mail: ligne(champs.get('mail'), 120),
    telephone: ligne(champs.get('telephone'), 30),
    sujet: ligne(champs.get('sujet'), 60),
    message: String(champs.get('message') ?? '').trim().slice(0, 4000),
  };
  if (!d.nom) return { erreur: 'Indiquez votre nom.', champ: 'nom' };
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(d.mail)) return { erreur: 'Vérifiez votre adresse mail. Format attendu : nom@entreprise.fr.', champ: 'mail' };
  if (d.message.length < 10) return { erreur: 'Décrivez votre besoin en une phrase au moins.', champ: 'message' };
  d.sujet = sujets.find((s) => s.id === d.sujet)?.nom ?? 'Sujet non précisé';
  return { demande: d };
}

const page = (texte) => `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Message non envoyé</title><p>${texte}</p><p><a href="/#contact">Revenir au formulaire</a></p></html>`;

export async function POST(request) {
  // Le script de la page demande du JSON ; sans script, le navigateur reçoit une vraie page.
  const json = (request.headers.get('accept') ?? '').includes('application/json');
  const succes = () => json ? Response.json({ ok: true }) : new Response(null, { status: 303, headers: { Location: '/merci' } });
  const echec = (status, erreur, champ) => json ? Response.json({ erreur, champ }, { status }) : new Response(page(erreur), { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  const secours = `Votre message n’est pas parti. Écrivez-nous à ${entreprise.mail} ou appelez le ${entreprise.telephone}.`;

  // Un formulaire posé sur un autre site ne doit pas pouvoir utiliser le nôtre.
  const hote = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host;
  let origine = '';
  try { origine = new URL(request.headers.get('origin') ?? '').host; } catch { /* absente ou invalide : refusée juste après */ }
  if (origine !== hote) return echec(403, 'Votre message n’est pas parti. Envoyez-le depuis le formulaire du site.');
  if (Number(request.headers.get('content-length') ?? 0) > 20_000) return echec(413, 'Votre message est trop long : 4 000 caractères au maximum.');

  let champs;
  try { champs = await request.formData(); } catch { return echec(400, 'Votre message n’a pas pu être lu. Copiez votre texte, rechargez la page, puis réessayez.'); }
  if (champs.get('site')) return succes(); // champ invisible rempli : c'est un robot, on ne le lui dit pas

  const { erreur, champ, demande: d } = verifier(champs);
  if (erreur) return echec(400, erreur, champ);

  const cle = process.env.RESEND_API_KEY;
  if (!cle) { console.error('RESEND_API_KEY absente : message non envoyé.'); return echec(503, secours); }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || 'Site Voltis <site@app.voltissolutions.org>',
        to: [entreprise.mail],
        reply_to: d.mail, // « Répondre » écrit directement au visiteur
        subject: `Site : ${d.sujet} (${d.nom})`,
        text: `Nom : ${d.nom}\nSociété : ${d.societe || '-'}\nMail : ${d.mail}\nTéléphone : ${d.telephone || '-'}\nSujet : ${d.sujet}\n\n${d.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`Resend a répondu ${r.status}`);
  } catch (e) {
    console.error('Envoi impossible :', e.message); // jamais le contenu du message dans les journaux
    return echec(502, secours);
  }
  return succes();
}
