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
    wave: 'VAGUE 109',
    hash: '58b4134',
    text:
      'Propagation du lot jeu v1.96.0 dans tout le guide : 157 espèces (LA PERSIENNE, LA MONTÉE, LE SIFFLET), 45 gardiens de salle (LE CIBOIRE, relais avec LE HUBLOT en 7-01), 62 dispositions (LA CITERNE), 115 boss (70 + 45), musée 45/45, passe visuelle du chapitre 7 LA PORTE DE CUIVRE (portiques de cuivre, nervures, lits de braises), captures v196-a, v196-b et v196-c en tête de la galerie et capture v195-a refaite avec LE COFFRE.',
    links: [
      { href: '#v196', label: 'SECTION v1.96 — LE JEU' },
      { href: '#especes-chapitres', label: 'LES ESPÈCES PAR CHAPITRE' },
      { href: '#captures', label: 'CAPTURES' },
    ],
  },
  {
    wave: 'JEU V1.96',
    hash: '1fc2a14',
    text:
      'Lot jeu v1.96.0 : trois espèces (LA PERSIENNE, LA MONTÉE, LE SIFFLET ; 154 → 157, vague de Survie 13), 45e gardien LE CIBOIRE (7-01 LE SEUIL DE CUIVRE, 320 PV, type zone, soin +40 PV, code coop 45 ; en 7-01, LE CIBOIRE surgit d’abord et LE HUBLOT prend le relais à sa mort, herse fermée), 62e disposition LA CITERNE (2-02 SALLE DES COMPTES et 7-02 LES PASSAGES), passe visuelle du chapitre 7 LA PORTE DE CUIVRE (portiques de cuivre étagés, nervures, liseré au plafond, lits de braises), captures v196-a, v196-b et v196-c, capture v195-a refaite avec LE COFFRE et sa légende.',
    links: [
      { href: '#v196', label: 'SECTION v1.96 — LE JEU' },
      { href: '#design-v196', label: 'JOURNAL DE JEU v1.96' },
    ],
  },
  {
    wave: 'VAGUE 108',
    hash: 'ecb8abb',
    text:
      'Propagation du lot jeu v1.95.0 dans tout le guide : 154 espèces (LE COFFRE, LE GLAS, LE PANTHÉON), 44 gardiens de salle (LE REMOUS), 61 dispositions (LE CHANDELIER), 114 boss (70 + 44), musée 44/44, deux braseros allumés dans les 44 arènes, captures v195-a, v195-b et v195-c en tête de la galerie.',
    links: [
      { href: '#v195', label: 'SECTION v1.95 — LE JEU' },
      { href: '#especes-chapitres', label: 'LES ESPÈCES PAR CHAPITRE' },
      { href: '#captures', label: 'CAPTURES' },
    ],
  },
  {
    wave: 'JEU V1.95',
    hash: '6e71bbb',
    text:
      'Lot jeu v1.95.0 : trois espèces (LE COFFRE, LE GLAS, LE PANTHÉON ; 151 → 154), 44e gardien LE REMOUS (4-09 LA DERNIÈRE PORTE, 300 PV, type zone, soin +40 PV, code coop 44), 61e disposition LE CHANDELIER (3-08 SCORIES et 5-04 LA NEF BLANCHE), braseros allumés aux angles opposés du carré de 7,0 m dans les 44 arènes de gardien de salle ; guide #v195, journal #design-v195 et captures v195-a, v195-b, v195-c.',
    links: [
      { href: '#v195', label: 'SECTION v1.95 — LE JEU' },
      { href: '#design-v195', label: 'JOURNAL DE JEU v1.95' },
    ],
  },
  {
    wave: 'JEU V1.94',
    hash: '9886516',
    text:
      'Lot jeu v1.94.0 : trois espèces (LA VIGIE, LA CENDRE, LE GUET-APENS ; 148 → 151), 43e gardien LE LAMPADAIRE (1-10 LA VEILLE, 310 PV, type zone, soin +40 PV, code coop 43), 60e disposition LE CÉNOTAPHE (1-02 LES CENDRES et 1-10 LA VEILLE), sceau d’arène 0xffd27a de 7,0 m au sol des 43 arènes de gardien de salle ; guide #v194, journal #design-v194 et captures v194-a, v194-b, v194-c.',
    links: [
      { href: '#v194', label: 'SECTION v1.94 — LE JEU' },
      { href: '#design-v194', label: 'JOURNAL DE JEU v1.94' },
    ],
  },
  {
    wave: 'VAGUE 107',
    hash: 'ada29fe',
    text:
      'Propagation du lot jeu v1.94.0 dans tout le guide : 151 espèces (LA VIGIE, LA CENDRE, LE GUET-APENS), 43 gardiens de salle (LE LAMPADAIRE), 60 dispositions (LE CÉNOTAPHE), 113 boss (70 + 43), musée 43/43, sceau d’arène 0xffd27a dans les 43 arènes, captures v194-a, v194-b et v194-c dans la galerie.',
    links: [
      { href: '#v194', label: 'SECTION v1.94 — LE JEU' },
      { href: '#especes-chapitres', label: 'LES ESPÈCES PAR CHAPITRE' },
      { href: '#captures', label: 'CAPTURES' },
    ],
  },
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
