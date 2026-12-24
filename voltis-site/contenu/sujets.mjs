// Choix du formulaire de contact : suivent tout seuls le catalogue et les services.
import { produits } from './produits.mjs';
import { services } from './services.mjs';

export const sujets = [
  ...produits.map((p) => ({ id: p.id, nom: p.sujet ?? p.nom })),
  ...services.map((s) => ({ id: s.id, nom: s.nom })),
  { id: 'autre', nom: 'Autre demande' },
];
