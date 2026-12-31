// Fabrique le site : lit contenu/*.mjs, écrit des pages HTML dans dist/. Aucune dépendance.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { entreprise as e, histoire } from './contenu/entreprise.mjs';
import { produits } from './contenu/produits.mjs';
import { services } from './contenu/services.mjs';
import { sujets } from './contenu/sujets.mjs';

const racine = import.meta.dirname, sortie = join(racine, 'dist');
const h = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  .replace(/'/g, '’');
// Espaces insécables à la française, appliquées au texte des pages (jamais aux balises).
const insecables = (t) => t.replace(/ (?=[:;?!€%»])|(?<=«) |(?<=\d) (?=\d{3}\b|à \d|jours?\b|h\b|comptes\b|personnes\b)|(?<=\d à|\d h|€) (?=\d|HT\b)/g, '\u00a0');
const tel = `tel:+33${e.telephone.replace(/\s/g, '').slice(1)}`;

const marque = `<a class="marque" href="/"><img src="/icon.svg" alt="" width="32" height="32"><span>Voltis <small>Solutions</small></span></a>`;

const gabarit = ({ chemin, titre, description, corps, index = true }) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(titre)}</title>
<meta name="description" content="${h(description)}">
${index ? `<link rel="canonical" href="${e.site}${chemin}">` : '<meta name="robots" content="noindex">'}
<meta property="og:title" content="${h(titre)}">
<meta property="og:description" content="${h(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:image" content="${e.site}/partage.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${e.site}${chemin}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-180.png">
<link rel="preload" href="/polices/public-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="evitement" href="#contenu">Aller au contenu</a>
<header class="tete"><div class="large">
  ${marque}
  <nav aria-label="Menu principal">${[['/#produits', 'Produits'], ['/services', 'Services'], ['/entreprise', 'Entreprise']].map(([l, n]) => `<a href="${l}"${l === chemin || (l === '/#produits' && chemin.startsWith('/produits/')) ? ` aria-current="${l === chemin ? 'page' : 'true'}"` : ''}>${n}</a>`).join('')}<a href="/#contact">Contact</a><a class="client" href="${e.application}">Espace client</a></nav>
</div></header>
<main id="contenu">
${corps.replace(/>[^<]+</g, insecables)}
</main>
<footer class="pied">
  <div class="large">
    <div>${marque}<p>${h(e.accroche)}</p></div>
    <nav aria-label="Pied de page"><a href="/#produits">Produits</a><a href="/services">Services</a><a href="/entreprise">Entreprise</a><a href="${e.application}">Espace client</a></nav>
    <p><a href="mailto:${e.mail}">${e.mail}</a><a href="${tel}">${e.telephone}</a></p>
    <nav aria-label="Informations légales"><a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Confidentialité</a></nav>
  </div>
</footer>
</body>
</html>
`;

// Captures d'écran : statique/captures/<fichier>.webp (2240 × 1260) et <fichier>-mobile.webp (780 × 1200).
const capture = (c, premiere) => `<figure class="capture large">
  <picture><source media="(max-width: 640px)" srcset="/captures/${c.fichier}-mobile.webp" width="780" height="1200"><img src="/captures/${c.fichier}.webp" width="2240" height="1260" alt="${h(c.description)}"${premiere ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>
  <figcaption>${h(c.legende)}</figcaption>
</figure>`;
const definitions = (liste) => `<dl>${liste.map(([t, d]) => `<div><dt>${h(t)}</dt><dd>${h(d)}</dd></div>`).join('')}</dl>`;

const formulaire = `<section class="contact" id="contact">
  <div class="large">
    <div>
      <h2>Parlons de votre besoin</h2>
      <p>Décrivez ce qui vous prend du temps. Vous échangez directement avec ${h(e.responsable)}, qui conçoit et installe les outils.</p>
      <p class="directs"><a href="mailto:${e.mail}">${e.mail}</a><a href="${tel}">${e.telephone}</a></p>
      <p>Violès, Vaucluse<br>À distance ou dans vos locaux</p>
    </div>
    <form action="/api/contact" method="post">
      <div class="deux">
        <p><label for="nom">Nom</label><input id="nom" name="nom" autocomplete="name" maxlength="100" required></p>
        <p><label for="societe">Société <small>(facultatif)</small></label><input id="societe" name="societe" autocomplete="organization" maxlength="100"></p>
        <p><label for="mail">Adresse mail</label><input id="mail" name="mail" type="email" autocomplete="email" maxlength="120" required></p>
        <p><label for="telephone">Téléphone <small>(facultatif)</small></label><input id="telephone" name="telephone" type="tel" autocomplete="tel" maxlength="30"></p>
      </div>
      <p><label for="sujet">Sujet <small>(facultatif)</small></label><select id="sujet" name="sujet"><option value="">Choisir un sujet</option>${sujets.map((s) => `<option value="${s.id}">${h(s.nom)}</option>`).join('')}</select></p>
      <p><label for="message">Message</label><textarea id="message" name="message" rows="5" minlength="10" maxlength="4000" required></textarea></p>
      <p class="piege" aria-hidden="true"><label for="site">Ne pas remplir</label><input id="site" name="site" tabindex="-1" autocomplete="off"></p>
      <p><button class="bouton">Envoyer le message</button></p>
      <p class="etat" role="status"></p>
      <p class="note">Ces informations servent uniquement à vous répondre. <a href="/confidentialite">Confidentialité</a></p>
    </form>
  </div>
</section>
<script src="/contact.js" defer></script>`;

const vitrine = produits.find((p) => p.captures)?.captures[0];
const accueil = `<section class="large ouverture">
  <h1>Des outils qui préparent vos mails, vos devis et vos factures</h1>
  <p class="chapeau">Voltis Solutions conçoit l’application Voltis et des outils sur mesure pour les artisans, TPE et PME. Nous formons aussi vos équipes à s’en servir.</p>
  <p class="actions"><a class="bouton" href="/#contact">Nous contacter</a>${produits.length > 1 ? '<a class="bouton creux" href="/#produits">Voir les applications</a>' : `<a class="bouton creux" href="/produits/${produits[0].id}">Voir l’application</a>`}</p>
  <p class="note">${produits.length === 1 && produits[0].essai ? `Application ${h(produits[0].nom)} : ${h(produits[0].essai.titre.toLowerCase())}. ` : ''}<a href="/entreprise">${h(histoire.confiance)}</a></p>
</section>
${vitrine ? capture(vitrine, true) : ''}

<section class="large bloc" id="produits">
  <h2>${produits.length > 1 ? 'Nos applications' : 'Notre application'}</h2>
  ${produits.map((p) => `<article class="duo">
    <div><h3>${h(p.nom)}</h3><p>${h(p.resume)}</p>
      <p class="prix">${h(p.prix)}.${p.essai ? ` ${h(p.essai.titre)}.` : ''}</p>
      <p><a href="/produits/${p.id}">${p.formules ? 'Fonctions et formules' : 'Fonctions'} de ${h(p.nom)}</a></p></div>
    ${definitions(p.fonctions.slice(0, 3))}
  </article>`).join('\n')}
</section>

<section class="large bloc" id="services">
    <h2>Nos services</h2>
    <p class="chapeau">Séparément ou ensemble, avec ou sans l’application Voltis.</p>
    <ul class="services">${services.map((s) => `<li><a href="/services#${s.id}"><h3>${h(s.nom)}</h3><p>${h(s.resume)}</p><span class="des">à partir de ${h(s.aPartirDe)}</span></a></li>`).join('')}</ul>
    <p class="note">Prix HT. ${h(e.tva)}.</p>
</section>

<section class="large bloc">
  <h2>Comment se déroule une prestation</h2>
  <ol class="etapes">
    <li><h3>Un échange</h3><p>Vous décrivez ce qui se répète dans vos journées. Nous vous disons ce qui peut être automatisé, et ce qui n’en vaut pas la peine.</p></li>
    <li><h3>Un devis</h3><p>Ce qui sera fait et ce que vous paierez sont écrits avant le début du travail. Le devis est valable 30 jours.</p></li>
    <li><h3>La mise en place</h3><p>Nous installons l’outil et formons vos équipes sur leurs propres cas. Le suivi dans la durée est facultatif.</p></li>
  </ol>
</section>

<section class="large bloc duo">
  <div><h2>L’entreprise</h2><p><a href="/entreprise">Découvrir l’entreprise</a></p></div>
  ${definitions(histoire.reperes.slice(0, 4))}
</section>
${formulaire}`;

const pageEntreprise = `<section class="large ouverture">
  <h1>${h(histoire.titre)}</h1>
  <p class="chapeau">${h(histoire.resume)}</p>
</section>
<section class="large bloc duo trait">
  <h2>Notre histoire</h2>
  <div class="recit">${histoire.recit.map((p) => `<p>${h(p)}</p>`).join('')}</div>
</section>
<section class="large bloc duo">
  <h2>Repères</h2>
  ${definitions(histoire.reperes)}
</section>
<section class="large bloc duo">
  <h2>Notre façon de travailler</h2>
  ${definitions(histoire.principes)}
</section>
${formulaire}`;

const pageProduit = (p) => `<section class="large ouverture">
  <h1>${h(p.titre)}</h1>
  <p class="chapeau">${h(p.resume)}</p>
  <p class="actions">${p.essai ? `<a class="bouton" href="${p.essai.url}">Commencer l’essai gratuit</a>` : `<a class="bouton" href="?sujet=${p.id}#contact">Nous contacter</a>`}${p.formules ? '<a class="bouton creux" href="#formules">Voir les formules</a>' : ''}</p>
  ${p.essai ? `<p class="note">${h(p.essai.titre)}. ${h(p.essai.note)}</p>` : ''}
</section>
${p.captures ? capture(p.captures[0], true) : ''}
<section class="large bloc duo">
  <div><h2>Ce que fait ${h(p.nom)}</h2>${p.formules ? '' : `<p class="prix">${h(p.prix)}.</p>`}</div>
  ${definitions(p.fonctions)}
</section>
${(p.captures ?? []).slice(1).map((c) => capture(c)).join('\n')}
${p.garanties ? `<section class="large bloc duo">
  <div><h2>Contrôle et données</h2>${p.origine ? `<p>${h(p.origine)}</p>` : ''}</div>
  ${definitions(p.garanties)}
</section>` : ''}
${p.formules ? `<section class="large bloc" id="formules">
  <h2>Formules</h2>
  <div class="formules">${p.formules.map((f) => `<article><h3>${h(f.nom)}</h3><p class="montant">${h(f.prix)} <small>${h(f.unite ?? 'HT / mois / compte')}</small></p><ul>${f.contenu.map((c) => `<li>${h(c)}</li>`).join('')}</ul></article>`).join('')}</div>
  <p class="note">${h(e.tva)}.${p.noteFormules ? ` ${h(p.noteFormules)}` : ''}${p.conditions ? ' <a href="#conditions">Voir les conditions</a>' : ''}</p>
</section>` : ''}
${p.conditions ? `<section class="large bloc duo" id="conditions">
  <div><h2>Conditions</h2>${p.essai ? `<p><a href="${p.essai.url}">Commencer l’essai gratuit</a></p>` : ''}</div>
  ${definitions(p.conditions)}
</section>` : ''}
${formulaire}`;

const pageServices = `<section class="large ouverture">
  <h1>Services et tarifs</h1>
  <p class="chapeau">Des prestations à choisir ou à combiner. Après un échange, un devis écrit fixe le montant exact avant le début du travail.</p>
</section>
${services.map((s, i) => `<section id="${s.id}" class="large bloc duo${i ? '' : ' trait'}">
  <div><h2>${h(s.nom)}</h2><p>${h(s.resume)}</p><p><a href="?sujet=${s.id}#contact">Demander un devis</a></p></div>
  <div><ul class="offres">${s.offres.map((o) => `<li><div><h3>${h(o.nom)}</h3><p>${h(o.texte)}</p></div><p class="tarif"><b>${h(o.prix)}</b> ${h(o.unite)}</p></li>`).join('')}</ul>${s.note ? `<p class="note">${h(s.note)}</p>` : ''}</div>
</section>`).join('\n')}
<p class="large note bas">Prix HT. ${h(e.tva)}. Déplacement : 0,65 € par kilomètre. Hôtel éventuel : au prix réel.</p>
${formulaire}`;

const texte = (titre, corps) => `<article class="large texte"><h1>${titre}</h1>${corps}</article>`;

const mentions = texte('Mentions légales', `
<h2>Éditeur</h2>
<p>${e.nom}, ${h(e.forme)}<br>${h(e.adresse)}<br>SIRET ${e.siret} · APE ${e.ape}<br>${h(e.tva)}</p>
<p>Mail : <a href="mailto:${e.mail}">${e.mail}</a><br>Téléphone : <a href="${tel}">${e.telephone}</a><br>Directeur de la publication : ${e.responsable}</p>
<h2>Hébergement</h2>
<p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.</p>
<h2>Propriété</h2>
<p>Le nom Voltis, le logo et les contenus de ce site appartiennent à ${e.nom}. Google, Microsoft, Excel et Power BI sont des marques de leurs propriétaires respectifs. Police Public Sans, sous licence SIL Open Font.</p>`);

const confidentialite = texte('Confidentialité', `
<p>Cette page concerne le site vitrine. L’application Voltis a <a href="${e.application}/confidentialite">sa propre politique</a>.</p>
<h2>Ce que nous recevons</h2>
<p>Uniquement ce que vous écrivez dans le formulaire de contact : nom, adresse mail, message et, si vous les indiquez, société et téléphone. Le site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience.</p>
<h2>Pourquoi</h2>
<p>Pour répondre à votre demande et, si vous le souhaitez, préparer un devis (mesures précontractuelles prises à votre demande). Vos coordonnées ne sont ni vendues ni utilisées pour de la publicité.</p>
<h2>Qui y a accès</h2>
<p>${e.responsable}, responsable du traitement, et les prestataires techniques qui acheminent le message : Vercel (hébergement du site), Resend (envoi du mail) et Google (messagerie). Ces sociétés sont américaines : les transferts hors de l’Union européenne sont encadrés par les clauses contractuelles types de la Commission européenne ou par le cadre de protection des données UE–États-Unis.</p>
<h2>Combien de temps</h2>
<p>Trois ans au plus après notre dernier échange, si vous ne devenez pas client.</p>
<h2>Vos droits</h2>
<p>Vous pouvez demander à consulter, corriger ou effacer vos données, limiter leur utilisation, vous y opposer ou les récupérer, en écrivant à <a href="mailto:${e.mail}">${e.mail}</a>. Vous pouvez aussi saisir la <a href="https://www.cnil.fr">CNIL</a>.</p>`);

const pages = [
  { chemin: '/', titre: `${e.nom} : automatisation pour artisans, TPE et PME`, description: 'Application pour les mails, devis et factures, outils sur mesure, formation à l’IA et conseil pour artisans, TPE et PME. À distance ou dans vos locaux.', corps: accueil },
  { chemin: '/services', titre: `Services et tarifs · ${e.nom}`, description: "Formation à l'IA, Excel et Power BI, développement sur mesure, conseil, suivi et maintenance : prestations et tarifs.", corps: pageServices },
  ...produits.map((p) => ({ chemin: `/produits/${p.id}`, titre: `${p.titrePage ?? p.nom} · ${e.nom}`, description: `${p.resume}${p.essai ? ` ${p.essai.titre}.` : ''}`, corps: pageProduit(p) })),
  { chemin: '/entreprise', titre: `L’entreprise · ${e.nom}`, description: histoire.resume, corps: pageEntreprise },
  { chemin: '/mentions-legales', titre: `Mentions légales · ${e.nom}`, description: 'Éditeur et hébergeur du site.', corps: mentions },
  { chemin: '/confidentialite', titre: `Confidentialité · ${e.nom}`, description: 'Ce que devient votre message de contact.', corps: confidentialite },
  { chemin: '/merci', titre: `Message envoyé · ${e.nom}`, description: 'Message envoyé.', index: false, corps: texte('Message envoyé', '<p>Merci. Nous vous répondrons à l’adresse mail indiquée.</p><p><a href="/">Retour à l’accueil</a></p>') },
  { chemin: '/404', titre: `Page introuvable · ${e.nom}`, description: 'Page introuvable.', index: false, corps: texte('Page introuvable', '<p>Cette page n’existe pas ou a changé d’adresse.</p><p><a href="/">Retour à l’accueil</a></p>') },
];

rmSync(sortie, { recursive: true, force: true });
cpSync(join(racine, 'statique'), sortie, { recursive: true });
for (const p of pages) {
  const fichier = join(sortie, p.chemin === '/' ? 'index.html' : `${p.chemin}.html`);
  mkdirSync(dirname(fichier), { recursive: true });
  writeFileSync(fichier, gabarit(p));
}
const publiques = pages.filter((p) => p.index !== false);
writeFileSync(join(sortie, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publiques.map((p) => `<url><loc>${e.site}${p.chemin}</loc></url>`).join('')}</urlset>\n`);
writeFileSync(join(sortie, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${e.site}/sitemap.xml\n`);
console.log(`${pages.length} pages écrites dans dist/`);
