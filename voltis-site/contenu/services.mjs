// Les prestations. Prix repris de la grille tarifaire (Drive) et de la proposition commerciale.
export const services = [
  {
    id: 'formation-ia',
    nom: "Formation à l'IA",
    resume: 'Une journée collective pour repérer ce que l’IA peut faire chez vous, ou une journée individuelle pour configurer un poste et apprendre à s’en servir.',
    aPartirDe: '800 € la journée',
    offres: [
      { nom: 'Journée collective', prix: '800 €', unite: 'la journée, jusqu’à 15 personnes', texte: 'Démonstration sur des cas réels de votre entreprise, repérage des tâches automatisables poste par poste, et une feuille de route remise à chacun.' },
      { nom: 'Journée individuelle', prix: '800 €', unite: 'la journée, par personne', texte: 'Installation et paramétrage sur le poste, connexion aux outils habituels, formation pratique. Le poste est opérationnel en fin de journée.' },
    ],
    note: "À prévoir en plus, réglés directement à leurs fournisseurs et sans marge de notre part : un abonnement à l'IA et un ordinateur dédié allumé en continu.",
  },
  {
    id: 'bureautique',
    nom: 'Excel et Power BI',
    resume: 'Une journée, une personne, sur ses propres fichiers.',
    aPartirDe: '400 € la journée',
    offres: [
      { nom: 'Excel', prix: '400 €', unite: 'la journée, par personne', texte: 'Formules avancées, tableaux croisés dynamiques, mise en forme conditionnelle et premières macros.' },
      { nom: 'Power BI', prix: '600 €', unite: 'la journée, par personne', texte: 'Connexion aux sources de données, modélisation, rapports et tableaux de bord dynamiques.' },
      { nom: 'Analyse de données avancée', prix: 'Sur devis', unite: 'contenu calé ensemble', texte: 'Python, SQL, mise en récit des données, automatisation de rapports.' },
    ],
  },
  {
    id: 'sur-mesure',
    nom: 'Développement sur mesure',
    resume: 'Un outil construit pour un besoin précis, du fichier Excel à l’application métier.',
    aPartirDe: '800 € l’outil',
    offres: [
      { nom: 'Outil Excel', prix: '800 à 3 000 €', unite: 'par outil, selon la complexité', texte: 'Du fichier simple à l’outil complet : onglets liés, macros, tableau de bord. Tarif dégressif à partir de plusieurs outils.' },
      { nom: 'Application métier', prix: '3 000 à 15 000 €', unite: 'par projet, selon la complexité', texte: 'Suivi, planning, tableau de bord ou application complète reliée à vos outils. Le code vous est livré, sans dépendance à un éditeur tiers.' },
      { nom: 'Évolution d’un outil existant', prix: '500 à 2 000 €', unite: 'selon l’ampleur', texte: 'Correction ou ajustement : 500 à 800 €. Nouvel onglet, intégration ou fonctionnalité : 1 500 à 2 000 €.' },
    ],
  },
  {
    id: 'conseil',
    nom: 'Conseil',
    resume: 'Un regard extérieur pour poser un diagnostic, choisir les outils et décider dans quel ordre avancer.',
    aPartirDe: '900 € la journée',
    offres: [
      { nom: 'Conseil en entreprise', prix: '900 €', unite: 'la journée sur site', texte: 'Audit de vos processus avec les équipes et la direction, automatisations rentables, feuille de route par priorités.' },
      { nom: 'Accompagnement individuel', prix: '900 €', unite: 'la journée, dirigeant ou responsable', texte: 'Choix d’outils, budget, préparation et suivi d’un déploiement. Peut se répartir en demi-journées.' },
    ],
  },
  {
    id: 'suivi',
    nom: 'Suivi et maintenance',
    resume: 'Corriger, ajuster et faire évoluer ce qui a été mis en place, à distance ou sur site.',
    aPartirDe: '350 € par mois',
    offres: [
      { nom: 'Suivi à distance', prix: '350 €', unite: 'par mois, 3 h incluses', texte: 'Correction de bugs, réponses aux questions d’usage, petits ajustements.' },
      { nom: 'Évolution à distance', prix: '550 €', unite: 'par mois, 5 h 30 incluses', texte: 'Le même suivi, avec plus de temps pour améliorer l’outil au fil des mois.' },
      { nom: 'Trois visites par an', prix: '3 000 €', unite: 'par an', texte: 'Trois journées de maintenance sur site, aux dates fixées dès le début de l’année.' },
      { nom: 'Une visite à la demande', prix: '1 100 €', unite: 'la journée', texte: 'Une intervention isolée, sans engagement, planifiée trois à quatre semaines à l’avance.' },
    ],
    note: 'Au-delà du temps inclus ou hors planning : 130 € HT de l’heure en semaine, 180 € HT le week-end.',
  },
];
