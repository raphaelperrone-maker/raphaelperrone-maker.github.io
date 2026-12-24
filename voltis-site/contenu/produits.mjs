// LE CATALOGUE. Un produit = un objet dans ce tableau.
// Chaque objet crée sa ligne sur l'accueil, sa page /produits/<id>, son entrée dans le formulaire et dans le plan du site.
// Prix de l'application : à garder identiques à web/lib/plans.ts du dépôt voltis-app.
export const produits = [
  {
    id: 'application-voltis',
    nom: 'Voltis',
    titrePage: 'Application Voltis : mails, devis et factures', // onglet et moteurs de recherche
    sujet: "L'application Voltis", // libellé dans le formulaire de contact
    titre: "L'assistant des artisans, TPE et PME pour les mails, les devis et les factures",
    resume: 'Voltis lit vos mails, prépare vos réponses, vos devis et vos factures, et tient votre agenda. Vous relisez, puis vous validez.',
    prix: 'De 100 à 550 € HT par mois et par compte, selon la formule',
    // Essai gratuit : durée et conditions identiques à BILLING.trialDays et à la page /bienvenue de voltis-app.
    essai: {
      titre: 'Essai gratuit de 14 jours',
      note: 'Carte demandée à l’inscription, rien n’est prélevé avant la fin de l’essai.',
      url: 'https://app.voltissolutions.org/connexion',
    },
    origine: 'Application conçue, développée et entretenue en France, à Violès (Vaucluse).',
    // Vraies captures de l'application, avec des données inventées. La première illustre aussi l'accueil. À omettre s'il n'y en a pas.
    captures: [
      { fichier: 'a-valider', description: "Écran « À valider » : une réponse à un client, prête à être envoyée, modifiée ou ignorée", legende: 'Par défaut, un mail préparé ne part qu’avec votre accord. Données fictives.' },
      { fichier: 'documents', description: "Écran « Devis et factures » : liste des devis et factures avec leur montant et leur état", legende: 'Devis et factures, avec ce qu’il reste à envoyer ou à encaisser. Données fictives.' },
    ],
    fonctions: [
      ['Mails', 'Il résume les mails reçus et prépare des brouillons de réponse. À votre demande, il range vos mails dans vos dossiers et met les publicités à la corbeille.'],
      ['Devis et factures', 'Il chiffre à partir de vos tarifs, jamais avec un prix inventé. Il calcule la TVA et les acomptes, puis dépose les documents validés dans votre Drive.'],
      ['Agenda', 'Il consulte vos disponibilités et inscrit ou déplace les rendez-vous à votre demande. Quand un mail demande une intervention, Voltis peut réserver un créneau « En attente client ».'],
      ['Suivi', 'Il tient à jour la liste des devis en attente, des factures à encaisser et des retards de paiement.'],
      ["Rapports d'intervention", 'Il met en forme vos notes dictées et vos photos de chantier, selon votre métier. Le client signe sur l’écran.'],
    ],
    formules: [
      { nom: 'Mails', prix: '100 €', contenu: ['Lecture et résumé de vos mails', 'Rangement dans vos dossiers, à votre demande', 'Brouillons de réponse à valider'] },
      { nom: 'Base', prix: '350 €', contenu: ['Tout ce que fait la formule Mails', 'Devis et factures à partir de vos tarifs', 'Suivi des devis et des factures à encaisser', 'Agenda : disponibilités et rendez-vous'] },
      { nom: 'Complet', prix: '550 €', contenu: ['Tout ce que fait la formule Base', "Rapports d'intervention avec photos", 'Un modèle de rapport par métier, ou le vôtre', 'Signature du client sur l’écran'] },
    ],
    noteFormules: 'L’usage de l’assistant est limité par jour et par mois.',
    conditions: [
      ['Essai gratuit', '14 jours, une seule fois par adresse mail. Votre carte est demandée à l’inscription ; rien n’est prélevé avant la fin de l’essai. L’abonnement démarre ensuite, sauf si vous résiliez avant. Pendant l’essai, toute l’entreprise dispose de 20 % du volume mensuel de la formule. Une fois cette part utilisée, l’assistant s’arrête jusqu’au premier paiement.'],
      ['Arrêt', 'À tout moment, depuis le menu « Compte ». La période commencée, mois ou année, reste due et n’est pas remboursée. Le compte est ensuite gardé 30 jours, puis supprimé avec toutes ses données, après un mail d’avertissement. Téléchargez vos factures avant : vous devez les conserver dix ans.'],
      ['Paiement à l’année', '10 % de moins.'],
      ['Plusieurs comptes', '30 % de moins sur chaque compte supplémentaire d’une même entreprise. 20 comptes au plus, techniciens compris.'],
      ['Compte technicien', 'Planning et rapports, sans boîte mail : 100 € HT par mois, en formule Complet, sans la remise de 30 %.'],
      ['Volume d’usage', 'Chaque formule comprend un volume mensuel. Une fois ce volume atteint, l’assistant s’arrête jusqu’au 1er du mois suivant ; vos documents restent accessibles. Vous suivez votre consommation dans l’application, et aucun supplément n’est facturé. Des plafonds par jour s’ajoutent, dont 3 devis et 3 factures créés par personne.'],
    ],
    garanties: [
      ['Vous gardez la main', 'Aucun mail ne part sans votre validation, sauf si vous activez vous-même l’autonomie totale. Vous validez toujours vous-même les devis et les factures. L’assistant ne supprime rien définitivement dans votre boîte mail ni dans votre Drive.'],
      ['Une IA peut se tromper', 'Relisez les montants, les destinataires et les textes avant de valider.'],
      ['Vos mails', 'Leur contenu n’est pas recopié dans notre base. Nous gardons ce qui sert à votre suivi, notamment les brouillons, les réponses de l’assistant, l’identifiant des mails traités, les achats et les prix relevés dans les factures reçues, les coordonnées de vos clients et un journal des actions.'],
      ['Vos données', 'Elles ne sont ni vendues, ni utilisées pour la publicité, ni pour entraîner une intelligence artificielle. La base de données est hébergée à Paris. Pour vous répondre, l’assistant transmet les éléments utiles à Claude, l’intelligence artificielle d’Anthropic, aux États-Unis.'],
      ['Google ou Microsoft', 'Vous choisissez ce que vous connectez : boîte mail, agenda, Drive. Vous retirez l’accès quand vous voulez. L’application est validée par Microsoft ; sa vérification officielle par Google est en cours.'],
    ],
  },
];
