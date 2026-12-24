// LE CATALOGUE. Un produit = un objet dans ce tableau.
// Chaque objet crée sa ligne sur l'accueil, sa page /produits/<id>, son entrée dans le formulaire et dans le plan du site.
// Prix de l'application : à garder identiques à web/lib/plans.ts du dépôt voltis-app.
export const produits = [
  {
    id: 'application-voltis',
    nom: 'Voltis',
    sujet: "L'application Voltis", // libellé dans le formulaire de contact
    titre: "L'assistant des artisans, TPE et PME pour les mails, les devis et les factures",
    resume: 'Une application qui lit vos mails, prépare vos réponses, vos devis et vos factures, et tient votre agenda. Vous relisez, vous validez.',
    prixDepart: '100 € HT / mois',
    lien: { texte: "Ouvrir l'application", url: 'https://app.voltissolutions.org' },
    // Vraies captures de l'application, avec des données inventées. La première illustre aussi l'accueil. À omettre s'il n'y en a pas.
    captures: [
      { fichier: 'a-valider', description: "Écran « À valider » : une réponse à un client, prête à être envoyée, modifiée ou ignorée", legende: 'Les mails préparés attendent votre accord avant de partir. Données fictives.' },
      { fichier: 'documents', description: "Écran « Devis et factures » : liste des devis et factures avec leur montant et leur état", legende: 'Devis et factures, avec ce qu’il reste à envoyer ou à encaisser. Données fictives.' },
    ],
    fonctions: [
      ['Mails', 'Il résume ce qui est arrivé, prépare les brouillons de réponse et range dans vos dossiers.'],
      ['Devis et factures', 'Il chiffre à partir de vos tarifs, calcule la TVA et les acomptes, et dépose les documents validés dans votre Drive.'],
      ['Agenda', 'Il connaît vos disponibilités, inscrit ou déplace un rendez-vous à votre demande et peut réserver un créneau « En attente client » quand un mail demande une intervention.'],
      ['Suivi', 'Devis en attente, factures à encaisser, retards de paiement : un tableau à jour, sans ressaisie.'],
      ["Rapports d'intervention", 'Photos du chantier, notes dictées, mise en forme selon votre métier et signature du client sur l’écran.'],
    ],
    formules: [
      { nom: 'Mails', prix: '100 €', contenu: ['Lecture et résumé de vos mails', 'Tri et rangement dans vos dossiers', 'Brouillons de réponse à valider'] },
      { nom: 'Base', prix: '350 €', contenu: ['Tout ce que fait la formule Mails', 'Devis et factures à partir de vos tarifs', 'Suivi des devis et des factures à encaisser', 'Agenda : disponibilités et rendez-vous'] },
      { nom: 'Complet', prix: '550 €', contenu: ['Tout ce que fait la formule Base', "Rapports d'intervention avec photos", 'Un modèle de rapport par métier, ou le vôtre', 'Signature du client sur l’écran'] },
    ],
    noteFormules: 'Prix HT, par compte et par mois. 10 % de moins en payant à l’année ; 30 % de moins sur chaque compte supplémentaire d’une même entreprise. En formule Complet, un compte technicien (planning et rapports, sans boîte mail) coûte 100 € HT par mois, sans cette remise. L’usage de l’assistant est plafonné, avec un volume mensuel propre à chaque formule.',
    garanties: [
      ['Vous gardez la main', "Aucun mail ne part sans votre validation, sauf si vous activez vous-même l'autonomie totale. Un devis ou une facture est toujours validé par vous."],
      ['Vos données restent les vôtres', "Elles ne sont ni vendues, ni utilisées pour de la publicité, ni pour entraîner une intelligence artificielle. La base de données est hébergée à Paris. Pour vous répondre, l'assistant transmet les éléments utiles à Claude, l'intelligence artificielle d'Anthropic, aux États-Unis."],
      ['Google ou Microsoft', 'Vous choisissez ce que vous connectez : boîte mail, agenda, Drive. Vous déconnectez un service quand vous voulez. L’application est validée par Microsoft ; sa vérification officielle par Google est en cours.'],
    ],
  },
];
