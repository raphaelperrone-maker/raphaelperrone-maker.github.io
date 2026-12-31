# Site vitrine de Voltis Solutions

Site statique (HTML et CSS, sans dépendance) et une fonction serveur pour le formulaire de contact, prévus pour Vercel.

| Fichier | Rôle |
|---|---|
| `contenu/produits.mjs` | **Le catalogue** : un objet par produit |
| `contenu/services.mjs` | Prestations et tarifs |
| `contenu/entreprise.mjs` | Coordonnées, mentions et récit de l'entreprise (dont le nombre de clients) |
| `build.mjs` | Assemble les pages dans `dist/` |
| `statique/` | Style, script, police, icônes, captures d'écran |
| `api/contact.js` | Envoie le formulaire par Resend |

```bash
npm run build   # fabrique dist/
npm test        # teste le formulaire
```

## Ajouter un produit

Dans `contenu/produits.mjs`, ajouter un objet au tableau. Seuls `id`, `nom`, `titre`, `resume`, `prix` et `fonctions` sont obligatoires ; `titrePage`, `sujet`, `essai`, `origine`, `captures`, `formules` (avec `noteFormules`), `conditions` et `garanties` sont facultatifs. Chaque formule accepte `unite` si elle n'est pas facturée par compte. `essai` demande `titre`, `note` et `url` ; `origine` ne s'affiche qu'avec `garanties`. L'accueil affiche les trois premières fonctions. La ligne d'accueil, la page `/produits/<id>`, le choix du formulaire et le plan du site suivent.

```js
{
  id: 'mon-produit',
  nom: 'Mon produit',
  titre: 'Ce que le produit apporte, en une phrase',
  resume: 'Deux phrases de présentation.',
  prix: '50 € HT par mois',
  fonctions: [['Première fonction', 'Ce qu’elle fait.']],
},
```

Les prix de l'application doivent rester identiques à ceux de `web/lib/plans.ts` (dépôt `voltis-app`).

## Mise en ligne

1. **Vercel** : projet `voltis-site` (créé), relié à ce dépôt, **Root Directory** = `voltis-site`. Chaque envoi sur `main` met à jour la production.
2. **Variables** (Settings > Environment Variables, Production) : `RESEND_API_KEY` (une clé propre au site, limitée à l'envoi) et `MAIL_FROM` (voir `.env.example`). L'expéditeur doit être sur le domaine vérifié chez Resend, `app.voltissolutions.org`.
3. Essayer le formulaire sur l'adresse `*.vercel.app`.
4. **Domaine** : dans Vercel, ajouter `www.voltissolutions.org` (principal) et `voltissolutions.org` (redirigé vers `www`). Vercel affiche les enregistrements à créer.
5. **Squarespace** (Domaines > DNS) : remplacer seulement les quatre enregistrements A de `@` et le CNAME de `www`, qui mènent à la page « Prochainement disponible ».

**Ne pas toucher** au reste de la zone : `MX` et `TXT` de `@`, `_dmarc` et `google._domainkey` (messagerie Google), `app` (l'application), `send.app`, `rsend.app` et `resend._domainkey.app` (Resend).

Le formulaire est protégé par un champ piège et un contrôle d'origine. Il n'a pas de limite de débit : ajouter une règle « Rate Limit » sur `/api/contact` dans le pare-feu de Vercel.
