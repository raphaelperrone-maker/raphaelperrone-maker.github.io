// Les prestations. Prix repris de la grille tarifaire (Drive) et de la proposition commerciale.
export const services = [
  {
    id: 'formation-ia',
    nom: "Formation à l'IA",
    resume: 'Une journée collective pour repérer les tâches que l’IA peut prendre en charge, ou une journée individuelle pour l’installer et apprendre à l’utiliser.',
    aPartirDe: '800 € la journée',
    offres: [
      { nom: 'Journée collective', prix: '800 €', unite: 'la journée, jusqu’à 15 personnes', texte: 'Démonstration sur des cas réels de votre entreprise, puis repérage des tâches à automatiser, métier par métier. Chacun repart avec une feuille de route.' },
      { nom: 'Journée individuelle', prix: '800 €', unite: 'la journée, par personne', texte: 'Installation de l’IA sur l’ordinateur, connexion à vos outils habituels, puis formation pratique.' },
      { nom: 'Installation d’un agent IA', prix: '800 €', unite: 'le forfait', texte: 'Mise en place d’un agent IA sur un mini PC et prise en main avec la personne qui l’utilisera. En plus : le mini PC, chiffré dans le devis, et votre abonnement à l’IA.' },
    ],
    note: 'Pour la journée individuelle, à prévoir en plus : un abonnement à l’IA et un ordinateur dédié, allumé en continu. Vous les réglez directement aux fournisseurs, sans marge de notre part.',
  },
  {
    id: 'bureautique',
    nom: 'Formation Excel et Power BI',
    resume: 'Une journée de formation individuelle, sur vos propres fichiers.',
    aPartirDe: '400 € la journée',
    offres: [
      { nom: 'Excel', prix: '400 €', unite: 'la journée, par personne', texte: 'Formules avancées, tableaux croisés dynamiques, mise en forme conditionnelle et premières macros.' },
      { nom: 'Power BI', prix: '600 €', unite: 'la journée, par personne', texte: 'Connexion aux sources de données, modélisation, rapports et tableaux de bord dynamiques.' },
      { nom: 'Analyse de données avancée', prix: 'Sur devis', unite: 'contenu défini avec vous', texte: 'Python, SQL et automatisation de rapports.' },
    ],
  },
  {
    id: 'sur-mesure',
    nom: 'Développement sur mesure',
    resume: 'Un outil construit pour un besoin précis, du fichier Excel à l’application métier.',
    aPartirDe: '800 € l’outil',
    offres: [
      { nom: 'Outil Excel', prix: '800 à 3 000 €', unite: 'par outil, selon la complexité', texte: 'Du fichier simple à l’outil complet : onglets liés, macros, tableau de bord. Tarif dégressif : 5 000 € les quatre outils.' },
      { nom: 'Application métier', prix: '3 000 à 15 000 €', unite: 'par projet, selon la complexité', texte: 'Suivi, planning, tableau de bord ou application complète reliée à vos outils. Le code vous est livré : un autre développeur peut le reprendre.' },
      { nom: 'Évolution d’un outil existant', prix: '500 à 2 000 €', unite: 'selon l’ampleur', texte: 'Correction ou ajustement : 500 à 800 €. Nouvel onglet, intégration ou fonctionnalité : 1 500 à 2 000 €.' },
    ],
  },
  {
    id: 'conseil',
    nom: 'Conseil',
    resume: 'Un regard extérieur pour faire le point, choisir les outils et décider dans quel ordre avancer.',
    aPartirDe: '900 € la journée',
    offres: [
      { nom: 'Conseil en entreprise', prix: '900 €', unite: 'la journée sur site', texte: 'Nous étudions votre organisation avec les équipes et la direction. Vous recevez la liste des tâches à automatiser, par ordre de priorité.' },
      { nom: 'Accompagnement individuel', prix: '900 €', unite: 'la journée, dirigeant ou responsable', texte: 'Choix d’outils, budget, préparation et suivi d’un déploiement. Peut se répartir en demi-journées.' },
    ],
  },
  {
    id: 'suivi',
    nom: 'Suivi et maintenance',
    resume: 'Nous corrigeons, ajustons et faisons évoluer les outils mis en place, à distance ou dans vos locaux.',
    aPartirDe: '350 € par mois',
    offres: [
      { nom: 'Suivi à distance', prix: '350 €', unite: 'par mois, 3 h incluses', texte: 'Pour un mini PC. Correction des erreurs, réponses à vos questions, petits ajustements.' },
      { nom: 'Évolution à distance', prix: '550 €', unite: 'par mois, 5 h 30 incluses', texte: 'Pour deux mini PC. Le même suivi, avec plus de temps pour améliorer l’outil au fil des mois.' },
      { nom: 'Mini PC supplémentaire', prix: '200 €', unite: 'par mois, 2 h incluses en plus', texte: 'Au-delà de deux mini PC, dans la même entreprise.' },
      { nom: 'Trois visites par an', prix: '3 000 €', unite: 'par an', texte: 'Trois journées de maintenance sur site, aux dates fixées dès le début de l’année.' },
      { nom: 'Une visite à la demande', prix: '1 100 €', unite: 'la journée', texte: 'Une intervention isolée, sans engagement annuel, planifiée trois à quatre semaines à l’avance.' },
    ],
    note: 'Au-delà du temps inclus ou hors planning : 130 € HT de l’heure en semaine, 180 € HT le week-end.',
  },
];
