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
export const histoire = {
  titre: 'Un seul interlocuteur, de la conception au suivi',
  resume: 'Voltis Solutions est l’entreprise individuelle de Raphaël Perrone, à Violès (Vaucluse). Elle conçoit des outils d’automatisation pour les artisans, TPE et PME, et forme ceux qui les utilisent.',
  confiance: 'Quatre clients nous font confiance.',
  recit: [
    'Lire les mails, ouvrir deux ou trois sites, recopier les mêmes informations dans un devis, l’envoyer, recommencer. Dans une petite entreprise, ces gestes reviennent tous les jours et empiètent sur le métier.',
    'Le projet Voltis Solutions est né de ce constat, en mars 2026. Son principe : l’outil prépare ce qui se répète, les décisions restent à ceux qui connaissent leurs clients.',
    'Quatre clients nous font aujourd’hui confiance. Nous proposons l’application Voltis, des outils sur mesure, de la formation, du conseil et un suivi dans la durée.',
  ],
  // L'accueil affiche les quatre premiers repères, la page /entreprise les affiche tous.
  reperes: [
    ['Raphaël Perrone', 'Fondateur et seul interlocuteur. Il conçoit les outils, les installe et en assure le suivi. Vous lui parlez directement, sans centre d’appel.'],
    ['Vos données', 'Dans l’application, elles ne sont ni vendues, ni utilisées pour la publicité, ni pour entraîner une intelligence artificielle.'],
    ['Si vous arrêtez', 'Vous téléchargez vos données vous-même. Votre compte Voltis est supprimé 30 jours après la fin de l’abonnement, ou avant si vous le demandez. Le code d’une application sur mesure vous est livré.'],
    ['Google ou Microsoft', 'L’application Voltis fonctionne avec les deux. Elle est validée par Microsoft ; sa vérification officielle par Google est en cours.'],
    ['Violès, Vaucluse', 'L’application y est conçue, développée et entretenue. Nous intervenons à distance ou dans vos locaux.'],
  ],
  principes: [
    ['Faire simple', 'Nous écartons ce qui complique le travail sans faire gagner de temps. Si une tâche ne vaut pas la peine d’être automatisée, nous vous le disons.'],
    ['Avancer par étapes', 'Nous partons d’un besoin précis et vérifions que l’outil fonctionne. Nous allons plus loin seulement si vous le souhaitez.'],
    ['Être clair sur l’IA', 'Nous utilisons Claude, de la société Anthropic. Ses réponses peuvent contenir des erreurs : il faut les relire avant de s’en servir.'],
    ['Annoncer les prix', 'Nos tarifs sont publiés sur ce site. Aucune prestation ne commence sans devis écrit.'],
  ],
};
