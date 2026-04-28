export const competitions = [
  { id: 1, name: 'Championnat National Flag', location: 'Paris, France', dateStart: '15/03/2026', dateEnd: '20/03/2026', teams: 12, matches: 78, status: 'En cours', category: 'Open', level: 'National' },
  { id: 2, name: 'Coupe Européenne', location: 'Berlin, Allemagne', dateStart: '10/06/2026', dateEnd: '15/06/2026', teams: 18, matches: 102, status: 'À venir', category: 'Open', level: 'International' },
  { id: 3, name: 'Tournoi International', location: 'Lyon, France', dateStart: '01/04/2026', dateEnd: '05/04/2026', teams: 8, matches: 45, status: 'Terminé', category: 'Mixte', level: 'International' },
  { id: 4, name: 'Régional Sud-Ouest', location: 'Bordeaux, France', dateStart: '22/05/2026', dateEnd: '24/05/2026', teams: 6, matches: 30, status: 'À venir', category: 'U18', level: 'Régional' },
];

export const arbitres = [
  { id: 1, name: 'Martin Dupont', niveau: 'National', region: 'Île-de-France', matchs: 34, statut: 'Disponible' },
  { id: 2, name: 'Sophie Bernard', niveau: 'International', region: 'Auvergne-Rhône-Alpes', matchs: 67, statut: 'Disponible' },
  { id: 3, name: 'Karim Benali', niveau: 'Régional', region: 'Occitanie', matchs: 21, statut: 'Indisponible' },
  { id: 4, name: 'Julie Moreau', niveau: 'National', region: 'Nouvelle-Aquitaine', matchs: 45, statut: 'Disponible' },
  { id: 5, name: 'Thomas Leroy', niveau: 'Régional', region: 'Bretagne', matchs: 12, statut: 'Disponible' },
];

export const equipes = [
  { id: 1, name: 'Paris Cockerels', ville: 'Paris', categorie: 'Open', joueurs: 22, wins: 8, losses: 2 },
  { id: 2, name: 'Lyon Lions', ville: 'Lyon', categorie: 'Open', joueurs: 18, wins: 6, losses: 4 },
  { id: 3, name: 'Bordeaux Blitz', ville: 'Bordeaux', categorie: 'U18', joueurs: 16, wins: 5, losses: 3 },
  { id: 4, name: 'Marseille Mistral', ville: 'Marseille', categorie: 'Mixte', joueurs: 20, wins: 7, losses: 3 },
  { id: 5, name: 'Toulouse Thunder', ville: 'Toulouse', categorie: 'Open', joueurs: 19, wins: 4, losses: 6 },
  { id: 6, name: 'Nantes Navy', ville: 'Nantes', categorie: 'U18', joueurs: 15, wins: 9, losses: 1 },
];

export const stades = [
  { id: 1, name: 'Stade de France — Annexe', ville: 'Saint-Denis', capacite: 5000, terrain: 'Synthétique', statut: 'Disponible' },
  { id: 2, name: 'Parc des Princes B', ville: 'Paris', capacite: 2000, terrain: 'Naturel', statut: 'En maintenance' },
  { id: 3, name: 'Groupama Stadium Ext.', ville: 'Décines-Charpieu', capacite: 3500, terrain: 'Synthétique', statut: 'Disponible' },
  { id: 4, name: 'Matmut Atlantique Annex', ville: 'Bordeaux', capacite: 1500, terrain: 'Naturel', statut: 'Disponible' },
];
