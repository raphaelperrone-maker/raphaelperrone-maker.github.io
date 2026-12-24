import { test, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../api/contact.js';

const vraiFetch = globalThis.fetch;
let envois, statut;
beforeEach(() => {
  envois = []; statut = 200;
  process.env.RESEND_API_KEY = 're_test';
  globalThis.fetch = async (url, o) => { envois.push({ url, corps: JSON.parse(o.body) }); return new Response('{}', { status: statut }); };
});
after(() => { globalThis.fetch = vraiFetch; });

const bon = { nom: 'Jeanne Martin', mail: 'jeanne@exemple.fr', sujet: 'conseil', message: 'Je perds deux heures par jour en devis.' };
const envoyer = (champs = {}, entetes = {}) => POST(new Request('https://www.voltissolutions.org/api/contact', {
  method: 'POST', body: new URLSearchParams({ ...bon, ...champs }),
  headers: { origin: 'https://www.voltissolutions.org', host: 'www.voltissolutions.org', accept: 'application/json', ...entetes },
}));

test('un message valide part vers Voltis, avec réponse au visiteur', async () => {
  assert.equal((await envoyer()).status, 200);
  const { corps } = envois[0];
  assert.deepEqual(corps.to, ['contact@voltissolutions.org']);
  assert.equal(corps.reply_to, 'jeanne@exemple.fr');
  assert.match(corps.from, /@app\.voltissolutions\.org>/);
  assert.equal(corps.subject, 'Site : Conseil (Jeanne Martin)');
});
test('sans sujet choisi, le mail le dit', async () => {
  assert.equal((await envoyer({ sujet: '' })).status, 200);
  assert.equal(envois[0].corps.subject, 'Site : Sujet non précisé (Jeanne Martin)');
});
test('sans script, le visiteur arrive sur la page de remerciement', async () => {
  const r = await envoyer({}, { accept: 'text/html' });
  assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/merci');
});
test('une saisie incomplète est refusée sans envoi', async () => {
  for (const c of [{ nom: ' ' }, { mail: 'jeanne' }, { mail: 'a@b.fr, c@d.fr' }, { message: 'court' }]) {
    const r = await envoyer(c);
    assert.equal(r.status, 400);
    assert.equal((await r.json()).champ, Object.keys(c)[0]); // la page y place le curseur
  }
  assert.equal(envois.length, 0);
});
test('robot et site étranger : rien ne part', async () => {
  assert.equal((await envoyer({ site: 'x' })).status, 200);
  assert.equal((await envoyer({}, { origin: 'https://ailleurs.example' })).status, 403);
  assert.equal(envois.length, 0);
});
test('un sujet ne peut pas contenir de retour à la ligne', async () => {
  await envoyer({ nom: 'A\r\nBcc: x@y.fr' });
  assert.doesNotMatch(envois[0].corps.subject, /[\r\n]/);
});
test('panne ou clé absente : le visiteur le sait et reçoit une autre voie de contact', async () => {
  statut = 500;
  const r = await envoyer(); assert.equal(r.status, 502); assert.match((await r.json()).erreur, /contact@voltissolutions\.org/);
  delete process.env.RESEND_API_KEY;
  assert.equal((await envoyer()).status, 503);
});
