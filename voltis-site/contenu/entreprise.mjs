// Coordonnées reprises partout : pied de page, contact, mentions légales, formulaire.
export const entreprise = {
  nom: 'Voltis Solutions',
  site: 'https://www.voltissolutions.org',
  application: 'https://app.voltissolutions.org',
  accroche: "L'automatisation intelligente au service de votre temps",
  responsable: 'Raphaël Perrone',
  forme: 'entreprise individuelle (micro-entrepreneur) de Raphaël Perrone',
  adresse: '244 rue des Bourgades, 84150 Violès, France',
  siret: '131 036 105 00016',
  ape: '62.02A',
  mail: 'contact@voltissolutions.org',
  telephone: '06 56 75 33 10',
  tva: 'TVA non applicable, art. 293 B du CGI',
};

// Récit de l'entreprise : page /entreprise et bloc de l'accueil. Le nombre de clients y figure deux fois (confiance et recit).
// La page /entreprise ne reprend de `reperes` que les lignes à partir de la deuxième : la première est déjà dans le récit.
export const histoire = {
  titre: 'Rendre du temps aux petites entreprises',
  resume: 'Voltis Solutions conçoit des outils d’automatisation pour les artisans, TPE et PME, et accompagne ceux qui les utilisent.',
  confiance: 'Déjà quatre clients nous font confiance.',
  recit: [
    'Lire les mails, ouvrir deux ou trois sites, recopier les mêmes informations dans un devis, l’envoyer, recommencer. Dans une petite entreprise, ces gestes reviennent tous les jours et prennent du temps au métier.',
    'Voltis Solutions est un projet né en mars 2026 de ce constat, avec une idée simple : confier à un outil ce qui se répète, et laisser les décisions à ceux qui connaissent leurs clients.',
    'Quatre clients nous font aujourd’hui confiance. Nous leur proposons une application, Voltis, mais aussi des outils sur mesure, de la formation et un suivi dans la durée.',
  ],
  reperes: [
    ['Mars 2026', 'Naissance du projet Voltis Solutions.'],
    ['Un seul interlocuteur', 'Raphaël Perrone, fondateur, conçoit les outils, les installe et en assure le suivi.'],
    ['Violès, Vaucluse', 'Nous intervenons à distance ou dans vos locaux.'],
    ['Microsoft et Google', 'L’application Voltis est validée par Microsoft ; sa vérification officielle par Google est en cours.'],
  ],
  principes: [
    ['Faire simple', 'Un outil utile est un outil que l’équipe utilise. Nous écartons ce qui complique sans faire gagner de temps.'],
    ['Avancer par étapes', 'Commencer par un besoin précis, vérifier que cela fonctionne, puis aller plus loin si vous le souhaitez.'],
    ['S’appuyer sur du solide', 'Nous ne fabriquons pas notre propre intelligence artificielle : nous utilisons Claude, d’Anthropic.'],
    ['Annoncer les prix', 'Nos tarifs sont publiés sur ce site, et chaque devis est écrit avant de commencer.'],
  ],
};
