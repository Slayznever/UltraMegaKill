// Journal du site : les deux dernières vagues de contenu du guide, avec le hash réel de leur commit.
// La section Journal d'origine ayant été retirée du guide en v1.68, ce journal court est rendu en pied de page.
export interface SiteJournalEntry {
  wave: string;
  hash: string;
  text: string;
  links: { href: string; label: string }[];
}

export const SITE_JOURNAL: SiteJournalEntry[] = [
  {
    wave: 'VAGUE 106',
    hash: '16fc3a4',
    text:
      'Pages LES 7 CHAPITRES EN 3D (#chapitres-3d) et LES ESPÈCES PAR CHAPITRE (#especes-chapitres) : ambiances et décor posé des 7 chapitres, compteurs (70 niveaux, 70 boss de niveau, 42 gardiens de salle, 57 crânes) et placement des 148 espèces (148 en Survie).',
    links: [
      { href: '#chapitres-3d', label: 'LES 7 CHAPITRES EN 3D' },
      { href: '#especes-chapitres', label: 'LES ESPÈCES PAR CHAPITRE' },
    ],
  },
  {
    wave: 'VAGUE 105',
    hash: '61c3605',
    text:
      'Page LES ATTAQUES (#attaques) : les attaques nommées des gardiens de salle, lues dans ROOM_BOSSES, avec tri, filtres, ancres #attaque-<slug> et liens vers les fiches des gardiens.',
    links: [{ href: '#attaques', label: 'LES ATTAQUES' }],
  },
];
