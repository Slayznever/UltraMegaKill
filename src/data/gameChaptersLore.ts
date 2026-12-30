// Pages « LES 7 CHAPITRES EN 3D » (#chapitres-3d) et « LES ESPÈCES PAR CHAPITRE » (#especes-chapitres),
// lues dans game-src par scripts/generate-chapters-lore.mjs.
// Sources : game-src/src/game/engine/renderData.ts (CHAPTER_AMBIENCE, ambienceIndexForLevel),
// game-src/src/game/levels.ts (CHAPTERS, LEVEL_META, levelHasSecret), game-src/src/game/bossData.ts (ROOM_BOSSES),
// game-src/src/game/level/level.ts (dressChapterDeep, dressHall, dressChapterRelief, dressChapterReliefDeep,
// dressChapterAnim, dressV183/184/193/194/195/196*), game-src/src/game/enemyRoster.ts (ENEMY_ROSTER, 157 espèces),
// src/data/gameSpeciesLevels.ts (placements générés depuis level.ts, game.ts et enemyRoster.ts) et
// src/data/gameCaptures.ts (captures existantes de la galerie).
// Ne rien modifier à la main ici : relancer le script.

export interface ChapterAmbienceVariant {
  index: number;
  title: string;
  key: string;
  levels: string[];
}

export interface Chapter3dRow {
  number: number;
  name: string;
  subtitle: string;
  color: string;
  ambience: {
    key: string;
    title: string;
    fog: string;
    fogDensity: number;
    airKind: string;
    airLabel: string;
    domeTop: string;
    domeHorizon: string;
    domeSun: string;
    domeStars: number;
    ambient: string;
    ambientInt: number;
    moonExposure: number;
    variants: ChapterAmbienceVariant[];
  };
  levels: { code: string; name: string }[];
  levelCount: number;
  levelBossCount: number;
  guardianCount: number;
  guardians: { id: string; name: string }[];
  skullCount: number;
  decor: { label: string; source: string }[];
  note: string;
  captures: { id: string; title: string }[];
}

export interface ChapterSpeciesRow {
  type: string;
  rank: number;
  rankLabel: string;
  name: string;
  hp: number;
  survivalWave: number;
  fromChapter: number;
  /** Vague d'ajout (champ wave de ENEMY_ROSTER) ; chaîne vide pour une espèce historique sans vague documentée. */
  wave: string;
  placement: string;
}

export interface ChapterSpeciesFixedRow extends ChapterSpeciesRow {
  forced: string[];
  hard: string[];
}

export interface ChapterSpeciesRandomRow extends ChapterSpeciesRow {
  poolCount: number;
  spawn: string[];
}

export interface SpeciesChapterTable {
  number: number;
  name: string;
  fixed: ChapterSpeciesFixedRow[];
  random: ChapterSpeciesRandomRow[];
  count: number;
  fixedCount: number;
  randomCount: number;
}

export const LORE_SOURCE =
  'game-src/src/game/engine/renderData.ts, levels.ts, bossData.ts, level/level.ts, enemyRoster.ts et src/data/gameSpeciesLevels.ts (généré depuis game-src)';

export const CHAPTERS_3D: Chapter3dRow[] = [
  {
    "number": 1,
    "name": "PRÉLUDE",
    "subtitle": "THE MOUTH OF HELL",
    "color": "#ff5a3a",
    "ambience": {
      "key": "prelude",
      "title": "AUBE DE ROUILLE",
      "fog": "#1c1210",
      "fogDensity": 0.01,
      "airKind": "embers",
      "airLabel": "braises montantes",
      "domeTop": "#1b2440",
      "domeHorizon": "#d8663a",
      "domeSun": "#ffa050",
      "domeStars": 0.55,
      "ambient": "#a8b4c8",
      "ambientInt": 0.76,
      "moonExposure": 0.84,
      "variants": [
        {
          "index": 7,
          "title": "AUBE DE CUIVRE",
          "key": "aube-cuivre",
          "levels": [
            "1-04",
            "1-08"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "1-01",
        "name": "PRELUDE"
      },
      {
        "code": "1-02",
        "name": "LES CENDRES"
      },
      {
        "code": "1-03",
        "name": "LE CONVOYEUR"
      },
      {
        "code": "1-04",
        "name": "SALLE DES PISTONS"
      },
      {
        "code": "1-05",
        "name": "LE DÉTROIT"
      },
      {
        "code": "1-06",
        "name": "FONDERIE 09"
      },
      {
        "code": "1-07",
        "name": "LES FOURCHES"
      },
      {
        "code": "1-08",
        "name": "LE VENTRE"
      },
      {
        "code": "1-09",
        "name": "ASCENSEUR ZÉRO"
      },
      {
        "code": "1-10",
        "name": "LA VEILLE"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 5,
    "guardians": [
      {
        "id": "brasier",
        "name": "LE BRASIER"
      },
      {
        "id": "fourcheur",
        "name": "LE FOURCHEUR"
      },
      {
        "id": "treuil",
        "name": "LE TREUIL"
      },
      {
        "id": "piston",
        "name": "LE PISTON"
      },
      {
        "id": "lampadaire",
        "name": "LE LAMPADAIRE"
      }
    ],
    "skullCount": 10,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "corniches à 2,75 m (segments de 4,4 m, saillie 0,42 m ; seule collision ajoutée, on peut s’y poser)",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux tuyaux par mur (3,46 m et 3,66 m de haut) avec colliers et attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux niches murales à lampe par mur (cadre en saillie, barre lumineuse, halo)",
        "source": "dressChapterRelief"
      },
      {
        "label": "seuils et petites marches au pied du mur",
        "source": "dressChapterRelief"
      },
      {
        "label": "grilles en fonte affleurantes au sol (cadre d’acier)",
        "source": "dressChapterRelief"
      },
      {
        "label": "au plafond dès 6 m : deux liernes longitudinales, deux sablières et leurs attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux cheminées à vapeur",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux rouages muraux de cuivre",
        "source": "dressChapterDeep"
      },
      {
        "label": "braises montantes au pied des murs",
        "source": "dressHall"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v163-b",
        "title": "ESPÈCE v1.63 — 1-08 LE VENTRE (LE PRÉLUDE) : L’ENTRAVE DE FACE, SA CHAÎNE VERTE TENDUE JUSQU’AU JOUEUR ET SON GRAND CERCLE VERT AU PREMIER PLAN"
      },
      {
        "id": "v162-a",
        "title": "GARDIEN v1.62 — 1-06 LES FOURCHES (LE PRÉLUDE) : LE FOURCHEUR DE FACE ET LES CERCLES ROUGES DE SON TÉLÉGRAPHE AU SOL"
      },
      {
        "id": "v147-nef",
        "title": "SALLE v1.47 — 1-04 LE PRÉLUDE : NEF DES GALERIES SOUS AUBE DE CUIVRE"
      }
    ]
  },
  {
    "number": 2,
    "name": "LE COFFRE",
    "subtitle": "GREED / THE VAULT",
    "color": "#5ac8ff",
    "ambience": {
      "key": "coffre",
      "title": "HEURE BLEUE",
      "fog": "#0a121c",
      "fogDensity": 0.011,
      "airKind": "dust",
      "airLabel": "poussière en suspension",
      "domeTop": "#081226",
      "domeHorizon": "#2a6a9a",
      "domeSun": "#9ae0ff",
      "domeStars": 0.9,
      "ambient": "#8fa8c8",
      "ambientInt": 0.71,
      "moonExposure": 0.86,
      "variants": [
        {
          "index": 7,
          "title": "AUBE DE CUIVRE",
          "key": "aube-cuivre",
          "levels": [
            "2-03",
            "2-05",
            "2-08",
            "2-10"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "2-01",
        "name": "LE COFFRE"
      },
      {
        "code": "2-02",
        "name": "SALLE DES COMPTES"
      },
      {
        "code": "2-03",
        "name": "COFFRE-FORT 02"
      },
      {
        "code": "2-04",
        "name": "LE GRAND LIVRE"
      },
      {
        "code": "2-05",
        "name": "ARCHIVES FROIDES"
      },
      {
        "code": "2-06",
        "name": "LE PÉAGE"
      },
      {
        "code": "2-07",
        "name": "CHAMBRE 404"
      },
      {
        "code": "2-08",
        "name": "LA CHAMBRE FORTE"
      },
      {
        "code": "2-09",
        "name": "SERRURE D’OR"
      },
      {
        "code": "2-10",
        "name": "LE BUTIN"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 5,
    "guardians": [
      {
        "id": "verrou",
        "name": "LE VERROU"
      },
      {
        "id": "soupirail",
        "name": "LE SOUPIRAIL"
      },
      {
        "id": "moulin",
        "name": "LE MOULIN"
      },
      {
        "id": "ressort",
        "name": "LE RESSORT"
      },
      {
        "id": "tampon",
        "name": "LE TAMPON"
      }
    ],
    "skullCount": 9,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "corniches à 2,75 m (segments de 4,4 m, saillie 0,42 m ; seule collision ajoutée, on peut s’y poser)",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux tuyaux par mur (3,46 m et 3,66 m de haut) avec colliers et attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux niches murales à lampe par mur (cadre en saillie, barre lumineuse, halo)",
        "source": "dressChapterRelief"
      },
      {
        "label": "seuils et petites marches au pied du mur",
        "source": "dressChapterRelief"
      },
      {
        "label": "grilles en fonte affleurantes au sol (cadre d’acier)",
        "source": "dressChapterRelief"
      },
      {
        "label": "au plafond dès 6 m : deux liernes longitudinales, deux sablières et leurs attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "cuve moteur bleue (engineTank)",
        "source": "dressChapterDeep"
      },
      {
        "label": "une cheminée à vapeur",
        "source": "dressChapterDeep"
      },
      {
        "label": "un rouage mural doré",
        "source": "dressChapterDeep"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v195-a",
        "title": "2-02 SALLE DES COMPTES — LE COFFRE (152e ESPÈCE, COFFRE-FORT VOXEL BLEU) SOUS LE RÉTICULE ; CARTE « NOUVELLE ESPÈCE — LE COFFRE » ; DERRIÈRE LA HERSE, LA CITERNE (62e DISPOSITION)"
      },
      {
        "id": "v164-a",
        "title": "ESPÈCE v1.64 — 2-05 ARCHIVES FROIDES (LE COFFRE) : L’ÉCHO DE FACE SUR LE TAPIS ROUGE, L’EMBLÈME DORÉ AU FOND, SON GRAND ANNEAU CYAN DE TÉLÉGRAPHE AU PREMIER PLAN ET LES TROIS GRADINS À GAUCHE"
      },
      {
        "id": "v163-a",
        "title": "ESPÈCE v1.63 — 2-03 COFFRE-FORT 02 (LE COFFRE) : LE PIVOT DE FACE, SON ANNEAU MAGENTA À SES PIEDS ET LE GRAND CERCLE MAGENTA DE SON TÉLÉGRAPHE AU PREMIER PLAN"
      }
    ]
  },
  {
    "number": 3,
    "name": "LA FOURNAISE",
    "subtitle": "HERESY / THE FURNACE",
    "color": "#ff9a40",
    "ambience": {
      "key": "fournaise",
      "title": "CŒUR DE BRAISE",
      "fog": "#2a0c06",
      "fogDensity": 0.013,
      "airKind": "embers",
      "airLabel": "braises montantes",
      "domeTop": "#20080a",
      "domeHorizon": "#ff5a1a",
      "domeSun": "#ffd060",
      "domeStars": 0.25,
      "ambient": "#c89a88",
      "ambientInt": 0.73,
      "moonExposure": 0.88,
      "variants": [
        {
          "index": 8,
          "title": "NUIT DE BRAISES ÉTOUFFÉES",
          "key": "braises-eteintes",
          "levels": [
            "3-03",
            "3-04",
            "3-06",
            "3-08",
            "3-10"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "3-01",
        "name": "LA FOURNAISE"
      },
      {
        "code": "3-02",
        "name": "LES BRAISES"
      },
      {
        "code": "3-03",
        "name": "LE CREUSET"
      },
      {
        "code": "3-04",
        "name": "SOUFFLET 03"
      },
      {
        "code": "3-05",
        "name": "LA COULÉE"
      },
      {
        "code": "3-06",
        "name": "MÉTAL EN FUSION"
      },
      {
        "code": "3-07",
        "name": "LE MARTEAU"
      },
      {
        "code": "3-08",
        "name": "SCORIES"
      },
      {
        "code": "3-09",
        "name": "LA CHEMINÉE"
      },
      {
        "code": "3-10",
        "name": "CŒUR DU FOUR"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 6,
    "guardians": [
      {
        "id": "veilleur",
        "name": "LE VEILLEUR"
      },
      {
        "id": "fondeur",
        "name": "LE FONDEUR"
      },
      {
        "id": "tambour",
        "name": "LE TAMBOUR"
      },
      {
        "id": "lingot",
        "name": "LE LINGOT"
      },
      {
        "id": "massicot",
        "name": "LE MASSICOT"
      },
      {
        "id": "tuyere",
        "name": "LA TUYÈRE"
      }
    ],
    "skullCount": 9,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "corniches à 2,75 m (segments de 4,4 m, saillie 0,42 m ; seule collision ajoutée, on peut s’y poser)",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux tuyaux par mur (3,46 m et 3,66 m de haut) avec colliers et attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux niches murales à lampe par mur (cadre en saillie, barre lumineuse, halo)",
        "source": "dressChapterRelief"
      },
      {
        "label": "seuils et petites marches au pied du mur",
        "source": "dressChapterRelief"
      },
      {
        "label": "grilles en fonte affleurantes au sol (cadre d’acier)",
        "source": "dressChapterRelief"
      },
      {
        "label": "au plafond dès 6 m : deux liernes longitudinales, deux sablières et leurs attaches",
        "source": "dressChapterRelief"
      },
      {
        "label": "deux cheminées à vapeur",
        "source": "dressChapterDeep"
      },
      {
        "label": "un rouage mural orange",
        "source": "dressChapterDeep"
      },
      {
        "label": "braises montantes au pied des murs",
        "source": "dressHall"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v164-b",
        "title": "ESPÈCE v1.64 — 3-02 LES BRAISES (LA FOURNAISE) : L’ÉCUEIL DE FACE DANS L’ENCADREMENT DE LA PORTE « LES BRAISES », LES TROIS GRADINS À GAUCHE, SON GRAND ANNEAU BLEU-GRIS PÂLE AU PREMIER PLAN"
      },
      {
        "id": "v161-b",
        "title": "SALLE v1.61 — 3-05 LA COULÉE (LA FOURNAISE) : LA 29e DISPOSITION REMPARTS CROISÉS, SES DEUX REMPARTS, SON MUR CENTRAL ET SES DEUX COUVERTS"
      },
      {
        "id": "v159-a",
        "title": "ESPÈCE v1.59 — 3-03 LE CREUSET (LA FOURNAISE) : LE BOUTOIR DE FACE ET LE COULOIR DE CERCLES ROUGES DE SON TÉLÉGRAPHE"
      }
    ]
  },
  {
    "number": 4,
    "name": "L’ABÎME",
    "subtitle": "TREACHERY / THE ABYSS",
    "color": "#b46cff",
    "ambience": {
      "key": "abime",
      "title": "NÉANT VIOLET",
      "fog": "#0c0618",
      "fogDensity": 0.012,
      "airKind": "dust",
      "airLabel": "poussière en suspension",
      "domeTop": "#0a0620",
      "domeHorizon": "#5a2a9a",
      "domeSun": "#50f0d8",
      "domeStars": 1.1,
      "ambient": "#9a90d0",
      "ambientInt": 0.78,
      "moonExposure": 0.86,
      "variants": [
        {
          "index": 8,
          "title": "NUIT DE BRAISES ÉTOUFFÉES",
          "key": "braises-eteintes",
          "levels": [
            "4-03",
            "4-07",
            "4-10"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "4-01",
        "name": "L’ABÎME"
      },
      {
        "code": "4-02",
        "name": "LES FOSSES"
      },
      {
        "code": "4-03",
        "name": "LE LAC NOIR"
      },
      {
        "code": "4-04",
        "name": "LES CLOCHES"
      },
      {
        "code": "4-05",
        "name": "LE LABYRINTHE"
      },
      {
        "code": "4-06",
        "name": "SANS FOND"
      },
      {
        "code": "4-07",
        "name": "LE SILENCE"
      },
      {
        "code": "4-08",
        "name": "LES NOYÉS"
      },
      {
        "code": "4-09",
        "name": "LA DERNIÈRE PORTE"
      },
      {
        "code": "4-10",
        "name": "LE CŒUR DE L’ABÎME"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 6,
    "guardians": [
      {
        "id": "briseur",
        "name": "LE BRISEUR"
      },
      {
        "id": "faille",
        "name": "L’ŒIL DE LA FAILLE"
      },
      {
        "id": "sonneur",
        "name": "LE SONNEUR"
      },
      {
        "id": "noyeur",
        "name": "LE NOYEUR"
      },
      {
        "id": "gouffre",
        "name": "LE GOUFFRE"
      },
      {
        "id": "remous",
        "name": "LE REMOUS"
      }
    ],
    "skullCount": 9,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "passerelles de fonte en caillebotis à 2,75 m (collision, on s’y pose), cadres d’acier, poteaux, main courante et consoles",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "balcons de fonte à 3,6 m (collision), balustrade à barreaux et main courante, bande « danger »",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "œils-de-bœuf en fonte au-dessus des balcons, fond sombre à lueur violette",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "colonnes de basalte à base et chapiteau d’acier, liseré violet et halo",
        "source": "dressV184Abime"
      },
      {
        "label": "fissure lumineuse violette au sol le long des parois, coulures sombres et filets turquoise",
        "source": "dressV184Abime"
      },
      {
        "label": "trait de gouffre violet au fond, derrière le passage, et halo",
        "source": "dressV184Abime"
      },
      {
        "label": "brume basse violette",
        "source": "dressV184Abime"
      },
      {
        "label": "lampe à arc violette au fond",
        "source": "dressV184Abime"
      },
      {
        "label": "deux cheminées à vapeur (turquoise et violette)",
        "source": "dressChapterDeep"
      },
      {
        "label": "un rouage mural turquoise",
        "source": "dressChapterDeep"
      },
      {
        "label": "braises froides violettes montantes au pied des murs",
        "source": "dressChapterAnim"
      },
      {
        "label": "câbles d’amarrage pendants",
        "source": "dressChapterAnim"
      },
      {
        "label": "runes néon violettes clignotantes",
        "source": "dressChapterAnim"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v160-a",
        "title": "ESPÈCE v1.60 — 4-02 LES FOSSES (L’ABÎME) : LE MORTIER DANS SA SALLE ET L’ARC AMBRE DE SON TÉLÉGRAPHE AU PREMIER PLAN"
      },
      {
        "id": "v158-b",
        "title": "SALLE v1.58 — 4-06 SANS FOND (L’ABÎME) : LA 27e DISPOSITION ESTRADE DES NOYÉS, DEUX PILIERS À CHAPEAU TURQUOISE ET DEUX DEGRÉS"
      },
      {
        "id": "v141-abime",
        "title": "MARCHE VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)"
      }
    ]
  },
  {
    "number": 5,
    "name": "LE PANTHÉON",
    "subtitle": "PRIDE / THE PANTHEON",
    "color": "#ffe08a",
    "ambience": {
      "key": "pantheon",
      "title": "AURORE D’IVOIRE",
      "fog": "#1a140e",
      "fogDensity": 0.009,
      "airKind": "dust",
      "airLabel": "poussière en suspension",
      "domeTop": "#1a2448",
      "domeHorizon": "#ffc870",
      "domeSun": "#fff0c0",
      "domeStars": 0.5,
      "ambient": "#d8c8b0",
      "ambientInt": 0.77,
      "moonExposure": 0.8,
      "variants": []
    },
    "levels": [
      {
        "code": "5-01",
        "name": "LE PANTHÉON"
      },
      {
        "code": "5-02",
        "name": "LES COLONNES"
      },
      {
        "code": "5-03",
        "name": "LE CHŒUR DE MARBRE"
      },
      {
        "code": "5-04",
        "name": "LA NEF BLANCHE"
      },
      {
        "code": "5-05",
        "name": "LES GRANDES ORGUES"
      },
      {
        "code": "5-06",
        "name": "LA COURONNE"
      },
      {
        "code": "5-07",
        "name": "LE TRÔNE VIDE"
      },
      {
        "code": "5-08",
        "name": "LES MARCHES D’OR"
      },
      {
        "code": "5-09",
        "name": "LE SANCTUAIRE"
      },
      {
        "code": "5-10",
        "name": "L’ŒIL DE DIEU"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 5,
    "guardians": [
      {
        "id": "oeil",
        "name": "L’ŒIL DE SALLE"
      },
      {
        "id": "couronne",
        "name": "LA COURONNE"
      },
      {
        "id": "carrousel",
        "name": "LE CARROUSEL"
      },
      {
        "id": "reliquaire",
        "name": "LE RELIQUAIRE"
      },
      {
        "id": "lustre",
        "name": "LE LUSTRE"
      }
    ],
    "skullCount": 10,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "arcatures murales : pilastres d’ivoire à base et chapiteau d’or, archivolte, clé de voûte dorée, bande de sol « danger »",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "statues en niche : cadre d’ivoire en saillie, socle d’or, robe, épaules, tête, couronne, barre lumineuse et halo",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "deux files de colonnes de marbre doré (base et chapiteau d’or, liseré ivoire) le long des parois",
        "source": "dressV184Pantheon"
      },
      {
        "label": "pilastres d’or sur les parois, liseré d’or au sol et frise d’or au plafond",
        "source": "dressV184Pantheon"
      },
      {
        "label": "guirlande de cinq points d’or au fond, au-dessus du passage, et halo doré",
        "source": "dressV184Pantheon"
      },
      {
        "label": "brume ivoire",
        "source": "dressV184Pantheon"
      },
      {
        "label": "lampe à arc dorée au fond",
        "source": "dressV184Pantheon"
      },
      {
        "label": "deux cheminées à vapeur (ivoire et or)",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux rouages muraux dorés",
        "source": "dressChapterDeep"
      },
      {
        "label": "vitraux qui palpitent entre les piliers",
        "source": "dressChapterAnim"
      },
      {
        "label": "rideaux de cuivre sous les arches",
        "source": "dressChapterAnim"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v162-b",
        "title": "DANGER v1.62 — 5-07 LE TRÔNE VIDE (LE PANTHÉON) : LA DALLE À POINTES ACTIVE, SES NEUF PIQUETS DE FER DANS LEUR ANNEAU ROUGE"
      },
      {
        "id": "v160-b",
        "title": "ESPÈCE v1.60 — 5-02 LES COLONNES (LE PANTHÉON) : LE CHANTRE, SON CERCLE DORÉ AU SOL ET LES ALLIÉS PROCHES"
      },
      {
        "id": "v156-b",
        "title": "TRAME v1.56 — 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON, AURORE D’IVOIRE), HAUTE : TERRASSES DE MARBRE ET LE PESE-OR, RENDU INCHANGÉ"
      }
    ]
  },
  {
    "number": 6,
    "name": "LA MACHINE-MONDE",
    "subtitle": "THE WORLD-ENGINE",
    "color": "#5af0e0",
    "ambience": {
      "key": "machine",
      "title": "CŒUR DE CUIVRE",
      "fog": "#0a2226",
      "fogDensity": 0.011,
      "airKind": "midges",
      "airLabel": "moucherons de cuivre",
      "domeTop": "#041a20",
      "domeHorizon": "#ff9a50",
      "domeSun": "#5af0e0",
      "domeStars": 1,
      "ambient": "#9ac0c0",
      "ambientInt": 0.76,
      "moonExposure": 0.86,
      "variants": [
        {
          "index": 10,
          "title": "SALLE DES VOLANTS",
          "key": "salle-des-volants",
          "levels": [
            "6-01",
            "6-02",
            "6-03",
            "6-04",
            "6-05",
            "6-07",
            "6-08",
            "6-09",
            "6-10"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "6-01",
        "name": "LA MACHINE-MONDE"
      },
      {
        "code": "6-02",
        "name": "LES GRANDS ROUAGES"
      },
      {
        "code": "6-03",
        "name": "LA CHAUDIÈRE"
      },
      {
        "code": "6-04",
        "name": "LE CONVOYEUR CÉLESTE"
      },
      {
        "code": "6-05",
        "name": "L’HORLOGE MÈRE"
      },
      {
        "code": "6-06",
        "name": "LE CARILLON"
      },
      {
        "code": "6-07",
        "name": "LE PILON"
      },
      {
        "code": "6-08",
        "name": "LA DYNAMO"
      },
      {
        "code": "6-09",
        "name": "LE VERROU"
      },
      {
        "code": "6-10",
        "name": "LE CŒUR DE LA MACHINE"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 7,
    "guardians": [
      {
        "id": "forge",
        "name": "LA FORGE"
      },
      {
        "id": "regulateur",
        "name": "LE RÉGULATEUR"
      },
      {
        "id": "contrepoids",
        "name": "LE CONTREPOIDS"
      },
      {
        "id": "equerre",
        "name": "L’ÉQUERRE"
      },
      {
        "id": "balancier",
        "name": "LE BALANCIER"
      },
      {
        "id": "noyau",
        "name": "LE NOYAU"
      },
      {
        "id": "alternateur",
        "name": "L’ALTERNATEUR"
      }
    ],
    "skullCount": 5,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "conduites : trois tuyaux le long du mur (3,3 / 3,5 / 3,68 m), colliers, brides, boîtiers de jonction et volants de manœuvre",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "passerelles techniques en caillebotis à 3,0 m (collision), cadre d’acier, garde-corps, bande « danger » et chemin de câbles",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "deux cheminées à vapeur (turquoise et cuivre)",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux rouages muraux (cuivre et turquoise)",
        "source": "dressChapterDeep"
      },
      {
        "label": "câbles d’alimentation pendants",
        "source": "dressChapterAnim"
      },
      {
        "label": "rouages muraux supplémentaires (turquoise et cuivre)",
        "source": "dressChapterAnim"
      },
      {
        "label": "néons turquoise et cuivre qui clignotent",
        "source": "dressChapterAnim"
      },
      {
        "label": "deux pistons de plafond",
        "source": "dressHall"
      },
      {
        "label": "grand volant de cuivre au fond, à plat contre le mur, et son halo",
        "source": "dressV183Machine"
      },
      {
        "label": "deux chaudières verticales jumelles de cuivre à bandes vert-de-gris et regards lumineux",
        "source": "dressV183Machine"
      },
      {
        "label": "arbre de transmission au plafond et deux poulies tournantes",
        "source": "dressV183Machine"
      },
      {
        "label": "coulures de graisse sombres et filets de patine turquoise sur les parois",
        "source": "dressV183Machine"
      },
      {
        "label": "lampe à arc cuivrée au fond, au-dessus du volant",
        "source": "dressV183Machine"
      },
      {
        "label": "portique d’acier en plan arrière (deux montants, traverse, liseré turquoise)",
        "source": "dressV193Machine"
      },
      {
        "label": "conduites de cuivre sur trois hauteurs le long des deux parois, avec colliers de patine",
        "source": "dressV193Machine"
      },
      {
        "label": "deux cheminées de cuivre à collerettes d’acier dans les angles du fond",
        "source": "dressV193Machine"
      },
      {
        "label": "trois rouages de cuivre et de turquoise sur trois plans de profondeur",
        "source": "dressV193Machine"
      },
      {
        "label": "halos ciblés turquoise et cuivrés",
        "source": "dressV193Machine"
      },
      {
        "label": "lampe à arc turquoise supplémentaire au milieu de la salle",
        "source": "dressV193Machine"
      },
      {
        "label": "brume basse turquoise",
        "source": "dressV193Machine"
      },
      {
        "label": "brume haute cuivrée",
        "source": "dressV193Machine"
      },
      {
        "label": "poussière par salle (dustZone)",
        "source": "dressV193Machine"
      }
    ],
    "note": "6-06 LE CARILLON (salle de trame) est exclue de dressChapterDeep, de dressV183Machine et de dressV193Machine : elle garde son décor et son tirage.",
    "captures": [
      {
        "id": "v159-b",
        "title": "ESPÈCE v1.59 — 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE) : LA RONDE ET LE GRAND CERCLE VIOLET DE SON TROISIÈME BATTEMENT AU PREMIER PLAN"
      },
      {
        "id": "v156-a",
        "title": "TRAME v1.56 — 6-06 LE CARILLON (LA MACHINE-MONDE, CŒUR DE CUIVRE), HAUTE : RENDU INCHANGÉ APRÈS LE GEL DES MATRICES STATIQUES"
      },
      {
        "id": "v155-b",
        "title": "ESPÈCES v1.55 — 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE, CŒUR DE CUIVRE) : LA SOUPAPE ET LES DEUX CERCLES MAGENTA"
      }
    ]
  },
  {
    "number": 7,
    "name": "LA PORTE DE CUIVRE",
    "subtitle": "THE COPPER GATE",
    "color": "#d98a4a",
    "ambience": {
      "key": "cuivre",
      "title": "SEUIL DE CUIVRE",
      "fog": "#1c120c",
      "fogDensity": 0.012,
      "airKind": "midges",
      "airLabel": "moucherons de cuivre",
      "domeTop": "#160c18",
      "domeHorizon": "#d87a3a",
      "domeSun": "#7dffc8",
      "domeStars": 0.45,
      "ambient": "#b8a88c",
      "ambientInt": 0.75,
      "moonExposure": 0.87,
      "variants": [
        {
          "index": 11,
          "title": "SEUIL DE PATINE",
          "key": "seuil-de-patne",
          "levels": [
            "7-01",
            "7-02",
            "7-04",
            "7-05",
            "7-06",
            "7-07",
            "7-08",
            "7-09"
          ]
        },
        {
          "index": 9,
          "title": "REFLUX DE CUIVRE",
          "key": "reflux-cuivre",
          "levels": [
            "7-03",
            "7-10"
          ]
        }
      ]
    },
    "levels": [
      {
        "code": "7-01",
        "name": "LE SEUIL DE CUIVRE"
      },
      {
        "code": "7-02",
        "name": "LES PASSAGES"
      },
      {
        "code": "7-03",
        "name": "LA FONTE DES CLOCHES"
      },
      {
        "code": "7-04",
        "name": "LE PONT DE LAMES"
      },
      {
        "code": "7-05",
        "name": "LA SALLE DES SERRURES"
      },
      {
        "code": "7-06",
        "name": "LES GOULOTTES"
      },
      {
        "code": "7-07",
        "name": "LE LABYRINTHE D’ÉTAIN"
      },
      {
        "code": "7-08",
        "name": "LA FORGE DES PORTES"
      },
      {
        "code": "7-09",
        "name": "LE GRAND PASSAGE"
      },
      {
        "code": "7-10",
        "name": "LA PORTE DE CUIVRE"
      }
    ],
    "levelCount": 10,
    "levelBossCount": 10,
    "guardianCount": 11,
    "guardians": [
      {
        "id": "lien",
        "name": "LE LIEN"
      },
      {
        "id": "pilon",
        "name": "LE PILON"
      },
      {
        "id": "battant",
        "name": "LE BATTANT"
      },
      {
        "id": "pene",
        "name": "LE PÊNE"
      },
      {
        "id": "vantail",
        "name": "LE VANTAIL"
      },
      {
        "id": "loquet",
        "name": "LE LOQUET"
      },
      {
        "id": "pignon",
        "name": "LE PIGNON"
      },
      {
        "id": "mandat",
        "name": "LE MANDAT"
      },
      {
        "id": "gachette",
        "name": "LA GÂCHETTE"
      },
      {
        "id": "hublot",
        "name": "LE HUBLOT"
      },
      {
        "id": "ciboire",
        "name": "LE CIBOIRE"
      }
    ],
    "skullCount": 5,
    "decor": [
      {
        "label": "tuyauteries murales sur deux niveaux et deux tuyaux au plafond",
        "source": "dressChapterDeep"
      },
      {
        "label": "caisses et fûts décoratifs le long des murs",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux halos de sol additifs",
        "source": "dressChapterDeep"
      },
      {
        "label": "couronne animée suspendue (anneau et gemme)",
        "source": "dressChapterDeep"
      },
      {
        "label": "lampe à arc teintée supplémentaire",
        "source": "dressChapterDeep"
      },
      {
        "label": "fumée légère au sol",
        "source": "dressChapterDeep"
      },
      {
        "label": "arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "piliers engagés le long des murs (selon la salle)",
        "source": "dressHall"
      },
      {
        "label": "câbles tendus au plafond",
        "source": "dressHall"
      },
      {
        "label": "bannières suspendues (dès 8 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "tas de débris contre les murs",
        "source": "dressHall"
      },
      {
        "label": "puits de lumière (dès 10 m de haut)",
        "source": "dressHall"
      },
      {
        "label": "chaînes suspendues (deux par grande salle)",
        "source": "dressHall"
      },
      {
        "label": "poussière de salle autour de la caméra (dustZone)",
        "source": "dressHall"
      },
      {
        "label": "linteaux : poutres de cuivre en saillie à 3,2 m par côté, consoles, chapiteaux et clous de cuivre",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "grilles de cuivre au sol (barreaux sur caillebotis, cadre et coins de cuivre) et grilles murales verticales",
        "source": "dressChapterReliefDeep"
      },
      {
        "label": "deux buses de cuivre à liseré vert-de-gris",
        "source": "dressChapterDeep"
      },
      {
        "label": "deux rouages muraux (cuivre et vert-de-gris)",
        "source": "dressChapterDeep"
      },
      {
        "label": "rideaux de cuivre",
        "source": "dressChapterAnim"
      },
      {
        "label": "chaînes de cuivre suspendues",
        "source": "dressChapterAnim"
      },
      {
        "label": "néons verts et cuivrés qui clignotent",
        "source": "dressChapterAnim"
      },
      {
        "label": "herse de cuivre du fond : barreau de cuivre et cinq dents pendantes au-dessus du passage",
        "source": "dressV183Cuivre"
      },
      {
        "label": "deux piliers de patine le long des parois, derrière la herse, à liseré de cuivre",
        "source": "dressV183Cuivre"
      },
      {
        "label": "chaînes à crochets suspendues de part et d’autre du passage",
        "source": "dressV183Cuivre"
      },
      {
        "label": "liserés de cuivre chaud au sol et au plafond, patine vert-de-gris sur les parois",
        "source": "dressV183Cuivre"
      },
      {
        "label": "lampe à arc vert-de-gris au fond",
        "source": "dressV183Cuivre"
      },
      {
        "label": "trois portiques de cuivre étagés vers le fond (z = −0,78 l, −0,86 l, −0,94 l), liseré de cuivre et halo",
        "source": "dressV196Cuivre"
      },
      {
        "label": "trois nervures verticales de cuivre sur chaque paroi, liseré de cuivre",
        "source": "dressV196Cuivre"
      },
      {
        "label": "liseré de cuivre au plafond",
        "source": "dressV196Cuivre"
      },
      {
        "label": "lits de braises au pied des portiques, liseré braise et halo",
        "source": "dressV196Cuivre"
      },
      {
        "label": "deux lits bas de braises le long des parois de l’arène, halos braise et nappe braise basse",
        "source": "dressV196Cuivre"
      }
    ],
    "note": "",
    "captures": [
      {
        "id": "v196-a",
        "title": "7-01 LE SEUIL DE CUIVRE — LE CIBOIRE, 45e GARDIEN DE SALLE (320 PV, TYPE ZONE, SOIN +40 PV) : BARRE « LE CIBOIRE · PHASE 1 », CIBOIRE D’OR À CROIX RADIANTE, SCEAU D’ARÈNE DORÉ ET SALLE VERT-DE-GRIS DE LA PORTE DE CUIVRE"
      },
      {
        "id": "v196-b",
        "title": "CHAPITRE 7 LA PORTE DE CUIVRE — SALLE ROUGE-ORANGÉ, FLAMME JAUNE SUR ANNEAU DORÉ ET MODE MIROIR (« FANTÔME MASQUÉ ») : LA PASSE VISUELLE v1.96 DE LA PORTE DE CUIVRE"
      },
      {
        "id": "v188-b",
        "title": "7-10 LA PORTE DE CUIVRE — LE MANDAT, TROIS CERCLES DORÉS AU SOL, BANDEAU LA HERSE TOMBE"
      }
    ]
  }
];

export const CHAPTERS_3D_TOTALS = {
  "chapters": 7,
  "levels": 70,
  "levelBosses": 70,
  "guardians": 45,
  "skulls": 57
};

export const SPECIES_CHAPTERS: SpeciesChapterTable[] = [
  {
    "number": 1,
    "name": "PRÉLUDE",
    "fixed": [
      {
        "type": "rafale",
        "rank": 33,
        "rankLabel": "33e",
        "name": "RAFALE",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 1-06",
        "forced": [],
        "hard": [
          "1-06"
        ]
      },
      {
        "type": "souriciere",
        "rank": 34,
        "rankLabel": "34e",
        "name": "SOURICIÈRE",
        "hp": 26,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 1-08",
        "forced": [],
        "hard": [
          "1-08"
        ]
      },
      {
        "type": "bouclier",
        "rank": 35,
        "rankLabel": "35e",
        "name": "BOUCLIER",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 1-05",
        "forced": [],
        "hard": [
          "1-05"
        ]
      },
      {
        "type": "soufflet",
        "rank": 36,
        "rankLabel": "36e",
        "name": "SOUFFLET",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 1-07",
        "forced": [],
        "hard": [
          "1-07"
        ]
      },
      {
        "type": "repiqueur",
        "rank": 53,
        "rankLabel": "53e",
        "name": "REPIQUEUR",
        "hp": 26,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.47",
        "placement": "Forcé 1-02 · 1-03 · 1-04 · 1-06",
        "forced": [
          "1-02",
          "1-03",
          "1-04",
          "1-06"
        ],
        "hard": []
      },
      {
        "type": "entrave",
        "rank": 80,
        "rankLabel": "80e",
        "name": "L’ENTRAVE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.63",
        "placement": "Forcé 1-08",
        "forced": [
          "1-08"
        ],
        "hard": []
      },
      {
        "type": "ecueil",
        "rank": 82,
        "rankLabel": "82e",
        "name": "L’ÉCUEIL",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.64",
        "placement": "Forcé 1-05",
        "forced": [
          "1-05"
        ],
        "hard": []
      },
      {
        "type": "pisteur",
        "rank": 83,
        "rankLabel": "83e",
        "name": "LE PISTEUR",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 1-02",
        "forced": [
          "1-02"
        ],
        "hard": []
      },
      {
        "type": "eventail",
        "rank": 84,
        "rankLabel": "84e",
        "name": "L’ÉVENTAIL",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 1-03",
        "forced": [
          "1-03"
        ],
        "hard": []
      },
      {
        "type": "aureole",
        "rank": 85,
        "rankLabel": "85e",
        "name": "L’AURÉOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 1-04",
        "forced": [
          "1-04"
        ],
        "hard": []
      },
      {
        "type": "devin",
        "rank": 86,
        "rankLabel": "86e",
        "name": "LE DEVIN",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 1-07",
        "forced": [
          "1-07"
        ],
        "hard": []
      },
      {
        "type": "projecteur",
        "rank": 87,
        "rankLabel": "87e",
        "name": "LE PROJECTEUR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 1-03",
        "forced": [
          "1-03"
        ],
        "hard": []
      },
      {
        "type": "vitrail",
        "rank": 88,
        "rankLabel": "88e",
        "name": "LE VITRAIL",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 1-08",
        "forced": [
          "1-08"
        ],
        "hard": []
      },
      {
        "type": "bucher",
        "rank": 89,
        "rankLabel": "89e",
        "name": "LE BÛCHER",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 1-05",
        "forced": [
          "1-05"
        ],
        "hard": []
      },
      {
        "type": "dedouble",
        "rank": 90,
        "rankLabel": "90e",
        "name": "LE DÉDOUBLÉ",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 1-02",
        "forced": [
          "1-02"
        ],
        "hard": []
      },
      {
        "type": "tourniquet",
        "rank": 92,
        "rankLabel": "92e",
        "name": "LE TOURNIQUET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 1-04",
        "forced": [
          "1-04"
        ],
        "hard": []
      },
      {
        "type": "crible",
        "rank": 96,
        "rankLabel": "96e",
        "name": "LE CRIBLE",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.73",
        "placement": "Forcé 1-02",
        "forced": [
          "1-02"
        ],
        "hard": []
      },
      {
        "type": "argus",
        "rank": 101,
        "rankLabel": "101e",
        "name": "L’ARGUS",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.75",
        "placement": "Forcé 1-04",
        "forced": [
          "1-04"
        ],
        "hard": []
      },
      {
        "type": "girandole",
        "rank": 103,
        "rankLabel": "103e",
        "name": "LA GIRANDOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.76",
        "placement": "Forcé 1-05",
        "forced": [
          "1-05"
        ],
        "hard": []
      },
      {
        "type": "niche",
        "rank": 104,
        "rankLabel": "104e",
        "name": "LA NICHE",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.77",
        "placement": "Forcé 1-07",
        "forced": [
          "1-07"
        ],
        "hard": []
      },
      {
        "type": "ressac",
        "rank": 106,
        "rankLabel": "106e",
        "name": "LE RESSAC",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.78",
        "placement": "Forcé 1-05",
        "forced": [
          "1-05"
        ],
        "hard": []
      },
      {
        "type": "siphon",
        "rank": 108,
        "rankLabel": "108e",
        "name": "LE SIPHON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.79",
        "placement": "Forcé 1-08",
        "forced": [
          "1-08"
        ],
        "hard": []
      },
      {
        "type": "seve",
        "rank": 112,
        "rankLabel": "112e",
        "name": "LA SÈVE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.81",
        "placement": "Forcé 1-05",
        "forced": [
          "1-05"
        ],
        "hard": []
      },
      {
        "type": "secousse",
        "rank": 114,
        "rankLabel": "114e",
        "name": "LA SECOUSSE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.82",
        "placement": "Forcé 1-07",
        "forced": [
          "1-07"
        ],
        "hard": []
      },
      {
        "type": "vigie",
        "rank": 149,
        "rankLabel": "149e",
        "name": "LA VIGIE",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.94",
        "placement": "Forcé 1-02 · 1-05 · 1-07 · 1-08",
        "forced": [
          "1-02",
          "1-05",
          "1-07",
          "1-08"
        ],
        "hard": []
      },
      {
        "type": "persienne",
        "rank": 155,
        "rankLabel": "155e",
        "name": "LA PERSIENNE",
        "hp": 50,
        "survivalWave": 13,
        "fromChapter": 0,
        "wave": "v1.96",
        "placement": "Forcé 1-02 · 1-05 · 1-07 · 1-08",
        "forced": [
          "1-02",
          "1-05",
          "1-07",
          "1-08"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "filth",
        "rank": 1,
        "rankLabel": "1re",
        "name": "FILTH",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "1-03",
          "1-06"
        ]
      },
      {
        "type": "stray",
        "rank": 2,
        "rankLabel": "2e",
        "name": "STRAY",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 6,
        "spawn": [
          "1-08",
          "1-09"
        ]
      },
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "1-04",
          "1-06",
          "1-10"
        ]
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "1-09",
          "1-10"
        ]
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 1,
        "spawn": [
          "1-10"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 1,
        "spawn": []
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "1-06",
          "1-08",
          "1-09"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "1-06",
          "1-10"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "1-10"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "1-07",
          "1-09"
        ]
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "1-07",
          "1-10"
        ]
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 1,
        "spawn": []
      },
      {
        "type": "bondisseur",
        "rank": 43,
        "rankLabel": "43e",
        "name": "BONDISSEUR",
        "hp": 34,
        "survivalWave": 10,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "lucarne",
        "rank": 44,
        "rankLabel": "44e",
        "name": "LUCARNE",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "1-09"
        ]
      }
    ],
    "count": 40,
    "fixedCount": 26,
    "randomCount": 14
  },
  {
    "number": 2,
    "name": "LE COFFRE",
    "fixed": [
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 2-01",
        "forced": [],
        "hard": [
          "2-01"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 2-01",
        "forced": [],
        "hard": [
          "2-01"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 2-01",
        "forced": [],
        "hard": [
          "2-01"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "En dur 2-01",
        "forced": [],
        "hard": [
          "2-01"
        ]
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "En dur 2-01",
        "forced": [],
        "hard": [
          "2-01"
        ]
      },
      {
        "type": "fouisseur",
        "rank": 20,
        "rankLabel": "20e",
        "name": "FOUISSEUR",
        "hp": 13,
        "survivalWave": 4,
        "fromChapter": 1,
        "wave": "v1.22",
        "placement": "En dur 2-06",
        "forced": [],
        "hard": [
          "2-06"
        ]
      },
      {
        "type": "rafale",
        "rank": 33,
        "rankLabel": "33e",
        "name": "RAFALE",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 2-05",
        "forced": [],
        "hard": [
          "2-05"
        ]
      },
      {
        "type": "souriciere",
        "rank": 34,
        "rankLabel": "34e",
        "name": "SOURICIÈRE",
        "hp": 26,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 2-03",
        "forced": [],
        "hard": [
          "2-03"
        ]
      },
      {
        "type": "bouclier",
        "rank": 35,
        "rankLabel": "35e",
        "name": "BOUCLIER",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 2-06",
        "forced": [],
        "hard": [
          "2-06"
        ]
      },
      {
        "type": "soufflet",
        "rank": 36,
        "rankLabel": "36e",
        "name": "SOUFFLET",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 2-02",
        "forced": [],
        "hard": [
          "2-02"
        ]
      },
      {
        "type": "soufflerie",
        "rank": 54,
        "rankLabel": "54e",
        "name": "LA SOUFFLERIE",
        "hp": 48,
        "survivalWave": 14,
        "fromChapter": 1,
        "wave": "v1.47",
        "placement": "Forcé 2-02 · 2-03 · 2-04 · 2-06",
        "forced": [
          "2-02",
          "2-03",
          "2-04",
          "2-06"
        ],
        "hard": []
      },
      {
        "type": "miroir",
        "rank": 67,
        "rankLabel": "67e",
        "name": "LE MIROIR",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.54",
        "placement": "Forcé 2-03 · 2-04 · 2-05 · 2-08",
        "forced": [
          "2-03",
          "2-04",
          "2-05",
          "2-08"
        ],
        "hard": []
      },
      {
        "type": "rodeur",
        "rank": 77,
        "rankLabel": "77e",
        "name": "LE RODEUR",
        "hp": 40,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.61",
        "placement": "Forcé 2-02 · 2-04 · 2-05 · 2-06",
        "forced": [
          "2-02",
          "2-04",
          "2-05",
          "2-06"
        ],
        "hard": []
      },
      {
        "type": "pivot",
        "rank": 79,
        "rankLabel": "79e",
        "name": "LE PIVOT",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.63",
        "placement": "Forcé 2-03",
        "forced": [
          "2-03"
        ],
        "hard": []
      },
      {
        "type": "entrave",
        "rank": 80,
        "rankLabel": "80e",
        "name": "L’ENTRAVE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.63",
        "placement": "Forcé 2-06",
        "forced": [
          "2-06"
        ],
        "hard": []
      },
      {
        "type": "echo",
        "rank": 81,
        "rankLabel": "81e",
        "name": "L’ÉCHO",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.64",
        "placement": "Forcé 2-05",
        "forced": [
          "2-05"
        ],
        "hard": []
      },
      {
        "type": "pisteur",
        "rank": 83,
        "rankLabel": "83e",
        "name": "LE PISTEUR",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 2-04",
        "forced": [
          "2-04"
        ],
        "hard": []
      },
      {
        "type": "eventail",
        "rank": 84,
        "rankLabel": "84e",
        "name": "L’ÉVENTAIL",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 2-06",
        "forced": [
          "2-06"
        ],
        "hard": []
      },
      {
        "type": "aureole",
        "rank": 85,
        "rankLabel": "85e",
        "name": "L’AURÉOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 2-08",
        "forced": [
          "2-08"
        ],
        "hard": []
      },
      {
        "type": "devin",
        "rank": 86,
        "rankLabel": "86e",
        "name": "LE DEVIN",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 2-02",
        "forced": [
          "2-02"
        ],
        "hard": []
      },
      {
        "type": "projecteur",
        "rank": 87,
        "rankLabel": "87e",
        "name": "LE PROJECTEUR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 2-05",
        "forced": [
          "2-05"
        ],
        "hard": []
      },
      {
        "type": "vitrail",
        "rank": 88,
        "rankLabel": "88e",
        "name": "LE VITRAIL",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 2-03",
        "forced": [
          "2-03"
        ],
        "hard": []
      },
      {
        "type": "bucher",
        "rank": 89,
        "rankLabel": "89e",
        "name": "LE BÛCHER",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 2-04",
        "forced": [
          "2-04"
        ],
        "hard": []
      },
      {
        "type": "dedouble",
        "rank": 90,
        "rankLabel": "90e",
        "name": "LE DÉDOUBLÉ",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 2-03",
        "forced": [
          "2-03"
        ],
        "hard": []
      },
      {
        "type": "trappe",
        "rank": 91,
        "rankLabel": "91e",
        "name": "LA TRAPPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 2-05",
        "forced": [
          "2-05"
        ],
        "hard": []
      },
      {
        "type": "glu",
        "rank": 93,
        "rankLabel": "93e",
        "name": "LA GLU",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.70",
        "placement": "Forcé 2-06",
        "forced": [
          "2-06"
        ],
        "hard": []
      },
      {
        "type": "etau",
        "rank": 100,
        "rankLabel": "100e",
        "name": "L’ÉTAU",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.75",
        "placement": "Forcé 2-02",
        "forced": [
          "2-02"
        ],
        "hard": []
      },
      {
        "type": "ciseaux",
        "rank": 102,
        "rankLabel": "102e",
        "name": "LES CISEAUX",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.76",
        "placement": "Forcé 2-04",
        "forced": [
          "2-04"
        ],
        "hard": []
      },
      {
        "type": "basilic",
        "rank": 105,
        "rankLabel": "105e",
        "name": "LE BASILIC",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.77",
        "placement": "Forcé 2-10",
        "forced": [
          "2-10"
        ],
        "hard": []
      },
      {
        "type": "etreinte",
        "rank": 107,
        "rankLabel": "107e",
        "name": "L’ÉTREINTE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.78",
        "placement": "Forcé 2-02",
        "forced": [
          "2-02"
        ],
        "hard": []
      },
      {
        "type": "tison",
        "rank": 109,
        "rankLabel": "109e",
        "name": "LE TISON",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.79",
        "placement": "Forcé 2-10",
        "forced": [
          "2-10"
        ],
        "hard": []
      },
      {
        "type": "filet",
        "rank": 110,
        "rankLabel": "110e",
        "name": "LE FILET",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.80",
        "placement": "Forcé 2-03",
        "forced": [
          "2-03"
        ],
        "hard": []
      },
      {
        "type": "seve",
        "rank": 112,
        "rankLabel": "112e",
        "name": "LA SÈVE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.81",
        "placement": "Forcé 2-02",
        "forced": [
          "2-02"
        ],
        "hard": []
      },
      {
        "type": "etoupe",
        "rank": 113,
        "rankLabel": "113e",
        "name": "L’ÉTOUPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.81",
        "placement": "Forcé 2-04",
        "forced": [
          "2-04"
        ],
        "hard": []
      },
      {
        "type": "feinte",
        "rank": 121,
        "rankLabel": "121e",
        "name": "LA FEINTE",
        "hp": 45,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.84",
        "placement": "Forcé 2-03",
        "forced": [
          "2-03"
        ],
        "hard": []
      },
      {
        "type": "baillant",
        "rank": 137,
        "rankLabel": "137e",
        "name": "LE BÂILLANT",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.90",
        "placement": "Forcé 2-02 · 2-03 · 2-05 · 2-10",
        "forced": [
          "2-02",
          "2-03",
          "2-05",
          "2-10"
        ],
        "hard": []
      },
      {
        "type": "coffre",
        "rank": 152,
        "rankLabel": "152e",
        "name": "LE COFFRE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.95",
        "placement": "Forcé 2-02 · 2-05 · 2-06 · 2-10",
        "forced": [
          "2-02",
          "2-05",
          "2-06",
          "2-10"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "filth",
        "rank": 1,
        "rankLabel": "1re",
        "name": "FILTH",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "stray",
        "rank": 2,
        "rankLabel": "2e",
        "name": "STRAY",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": []
      },
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "2-10"
        ]
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "2-09"
        ]
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "2-09"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "2-10"
        ]
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "2-09"
        ]
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "2-06",
          "2-07"
        ]
      },
      {
        "type": "mineur",
        "rank": 18,
        "rankLabel": "18e",
        "name": "MINEUR",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.21",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "bondisseur",
        "rank": 43,
        "rankLabel": "43e",
        "name": "BONDISSEUR",
        "hp": 34,
        "survivalWave": 10,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "2-08",
          "2-09"
        ]
      },
      {
        "type": "lucarne",
        "rank": 44,
        "rankLabel": "44e",
        "name": "LUCARNE",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "2-07",
          "2-08"
        ]
      }
    ],
    "count": 49,
    "fixedCount": 37,
    "randomCount": 12
  },
  {
    "number": 3,
    "name": "LA FOURNAISE",
    "fixed": [
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "tisseur",
        "rank": 15,
        "rankLabel": "15e",
        "name": "TISSEUR",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.16",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "En dur 3-01",
        "forced": [],
        "hard": [
          "3-01"
        ]
      },
      {
        "type": "sosie",
        "rank": 21,
        "rankLabel": "21e",
        "name": "SOSIE",
        "hp": 15,
        "survivalWave": 6,
        "fromChapter": 2,
        "wave": "v1.22",
        "placement": "En dur 3-07",
        "forced": [],
        "hard": [
          "3-07"
        ]
      },
      {
        "type": "rafale",
        "rank": 33,
        "rankLabel": "33e",
        "name": "RAFALE",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 3-04",
        "forced": [],
        "hard": [
          "3-04"
        ]
      },
      {
        "type": "souriciere",
        "rank": 34,
        "rankLabel": "34e",
        "name": "SOURICIÈRE",
        "hp": 26,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 3-08",
        "forced": [],
        "hard": [
          "3-08"
        ]
      },
      {
        "type": "bouclier",
        "rank": 35,
        "rankLabel": "35e",
        "name": "BOUCLIER",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 3-02",
        "forced": [],
        "hard": [
          "3-02"
        ]
      },
      {
        "type": "soufflet",
        "rank": 36,
        "rankLabel": "36e",
        "name": "SOUFFLET",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 3-07",
        "forced": [],
        "hard": [
          "3-07"
        ]
      },
      {
        "type": "clou",
        "rank": 55,
        "rankLabel": "55e",
        "name": "LE CLOU",
        "hp": 22,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.47",
        "placement": "Forcé 3-02 · 3-03 · 3-04 · 3-06",
        "forced": [
          "3-02",
          "3-03",
          "3-04",
          "3-06"
        ],
        "hard": []
      },
      {
        "type": "loupe",
        "rank": 68,
        "rankLabel": "68e",
        "name": "LA LOUPE",
        "hp": 40,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.54",
        "placement": "Forcé 3-02 · 3-04 · 3-05 · 3-08",
        "forced": [
          "3-02",
          "3-04",
          "3-05",
          "3-08"
        ],
        "hard": []
      },
      {
        "type": "boutoir",
        "rank": 73,
        "rankLabel": "73e",
        "name": "LE BOUTOIR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.59",
        "placement": "Forcé 3-03 · 3-05 · 3-07 · 3-08",
        "forced": [
          "3-03",
          "3-05",
          "3-07",
          "3-08"
        ],
        "hard": []
      },
      {
        "type": "pivot",
        "rank": 79,
        "rankLabel": "79e",
        "name": "LE PIVOT",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.63",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "entrave",
        "rank": 80,
        "rankLabel": "80e",
        "name": "L’ENTRAVE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.63",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "echo",
        "rank": 81,
        "rankLabel": "81e",
        "name": "L’ÉCHO",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.64",
        "placement": "Forcé 3-08",
        "forced": [
          "3-08"
        ],
        "hard": []
      },
      {
        "type": "ecueil",
        "rank": 82,
        "rankLabel": "82e",
        "name": "L’ÉCUEIL",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.64",
        "placement": "Forcé 3-02",
        "forced": [
          "3-02"
        ],
        "hard": []
      },
      {
        "type": "pisteur",
        "rank": 83,
        "rankLabel": "83e",
        "name": "LE PISTEUR",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 3-05",
        "forced": [
          "3-05"
        ],
        "hard": []
      },
      {
        "type": "eventail",
        "rank": 84,
        "rankLabel": "84e",
        "name": "L’ÉVENTAIL",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "aureole",
        "rank": 85,
        "rankLabel": "85e",
        "name": "L’AURÉOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 3-02",
        "forced": [
          "3-02"
        ],
        "hard": []
      },
      {
        "type": "devin",
        "rank": 86,
        "rankLabel": "86e",
        "name": "LE DEVIN",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 3-08",
        "forced": [
          "3-08"
        ],
        "hard": []
      },
      {
        "type": "projecteur",
        "rank": 87,
        "rankLabel": "87e",
        "name": "LE PROJECTEUR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "vitrail",
        "rank": 88,
        "rankLabel": "88e",
        "name": "LE VITRAIL",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "bucher",
        "rank": 89,
        "rankLabel": "89e",
        "name": "LE BÛCHER",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 3-05",
        "forced": [
          "3-05"
        ],
        "hard": []
      },
      {
        "type": "dedouble",
        "rank": 90,
        "rankLabel": "90e",
        "name": "LE DÉDOUBLÉ",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "tourniquet",
        "rank": 92,
        "rankLabel": "92e",
        "name": "LE TOURNIQUET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "glu",
        "rank": 93,
        "rankLabel": "93e",
        "name": "LA GLU",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.70",
        "placement": "Forcé 3-05",
        "forced": [
          "3-05"
        ],
        "hard": []
      },
      {
        "type": "crible",
        "rank": 96,
        "rankLabel": "96e",
        "name": "LE CRIBLE",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.73",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "etau",
        "rank": 100,
        "rankLabel": "100e",
        "name": "L’ÉTAU",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.75",
        "placement": "Forcé 3-02",
        "forced": [
          "3-02"
        ],
        "hard": []
      },
      {
        "type": "girandole",
        "rank": 103,
        "rankLabel": "103e",
        "name": "LA GIRANDOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.76",
        "placement": "Forcé 3-05",
        "forced": [
          "3-05"
        ],
        "hard": []
      },
      {
        "type": "niche",
        "rank": 104,
        "rankLabel": "104e",
        "name": "LA NICHE",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.77",
        "placement": "Forcé 3-10",
        "forced": [
          "3-10"
        ],
        "hard": []
      },
      {
        "type": "ressac",
        "rank": 106,
        "rankLabel": "106e",
        "name": "LE RESSAC",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.78",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "siphon",
        "rank": 108,
        "rankLabel": "108e",
        "name": "LE SIPHON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.79",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "van",
        "rank": 111,
        "rankLabel": "111e",
        "name": "LE VAN",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.80",
        "placement": "Forcé 3-02",
        "forced": [
          "3-02"
        ],
        "hard": []
      },
      {
        "type": "etoupe",
        "rank": 113,
        "rankLabel": "113e",
        "name": "L’ÉTOUPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.81",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "secousse",
        "rank": 114,
        "rankLabel": "114e",
        "name": "LA SECOUSSE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.82",
        "placement": "Forcé 3-07",
        "forced": [
          "3-07"
        ],
        "hard": []
      },
      {
        "type": "muet",
        "rank": 115,
        "rankLabel": "115e",
        "name": "LE MUET",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.82",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "planton",
        "rank": 119,
        "rankLabel": "119e",
        "name": "LE PLANTON",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 3-02",
        "forced": [
          "3-02"
        ],
        "hard": []
      },
      {
        "type": "charognard",
        "rank": 120,
        "rankLabel": "120e",
        "name": "LE CHAROGNARD",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 3-03",
        "forced": [
          "3-03"
        ],
        "hard": []
      },
      {
        "type": "vrille",
        "rank": 138,
        "rankLabel": "138e",
        "name": "LA VRILLE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.90",
        "placement": "Forcé 3-02 · 3-03 · 3-07 · 3-09",
        "forced": [
          "3-02",
          "3-03",
          "3-07",
          "3-09"
        ],
        "hard": []
      },
      {
        "type": "cendre",
        "rank": 150,
        "rankLabel": "150e",
        "name": "LA CENDRE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.94",
        "placement": "Forcé 3-02 · 3-03 · 3-07 · 3-10",
        "forced": [
          "3-02",
          "3-03",
          "3-07",
          "3-10"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "filth",
        "rank": 1,
        "rankLabel": "1re",
        "name": "FILTH",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": []
      },
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "3-10"
        ]
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "3-06",
          "3-08"
        ]
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "3-06",
          "3-08"
        ]
      },
      {
        "type": "croise",
        "rank": 10,
        "rankLabel": "10e",
        "name": "CROISÉ",
        "hp": 30,
        "survivalWave": 8,
        "fromChapter": 2,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 0,
        "spawn": [
          "3-06",
          "3-07",
          "3-08"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "3-06"
        ]
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": []
      },
      {
        "type": "lameur",
        "rank": 17,
        "rankLabel": "17e",
        "name": "LAMEUR",
        "hp": 22,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "3-09"
        ]
      },
      {
        "type": "bondisseur",
        "rank": 43,
        "rankLabel": "43e",
        "name": "BONDISSEUR",
        "hp": 34,
        "survivalWave": 10,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "3-08",
          "3-09"
        ]
      },
      {
        "type": "lucarne",
        "rank": 44,
        "rankLabel": "44e",
        "name": "LUCARNE",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "tenaille",
        "rank": 45,
        "rankLabel": "45e",
        "name": "TENAILLE",
        "hp": 38,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.43",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "3-10"
        ]
      }
    ],
    "count": 55,
    "fixedCount": 43,
    "randomCount": 12
  },
  {
    "number": 4,
    "name": "L’ABÎME",
    "fixed": [
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "tisseur",
        "rank": 15,
        "rankLabel": "15e",
        "name": "TISSEUR",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.16",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "lameur",
        "rank": 17,
        "rankLabel": "17e",
        "name": "LAMEUR",
        "hp": 22,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.18",
        "placement": "En dur 4-01",
        "forced": [],
        "hard": [
          "4-01"
        ]
      },
      {
        "type": "sosie",
        "rank": 21,
        "rankLabel": "21e",
        "name": "SOSIE",
        "hp": 15,
        "survivalWave": 6,
        "fromChapter": 2,
        "wave": "v1.22",
        "placement": "En dur 4-07",
        "forced": [],
        "hard": [
          "4-07"
        ]
      },
      {
        "type": "rafale",
        "rank": 33,
        "rankLabel": "33e",
        "name": "RAFALE",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 4-03",
        "forced": [],
        "hard": [
          "4-03"
        ]
      },
      {
        "type": "souriciere",
        "rank": 34,
        "rankLabel": "34e",
        "name": "SOURICIÈRE",
        "hp": 26,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 4-02",
        "forced": [],
        "hard": [
          "4-02"
        ]
      },
      {
        "type": "bouclier",
        "rank": 35,
        "rankLabel": "35e",
        "name": "BOUCLIER",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "En dur 4-09",
        "forced": [],
        "hard": [
          "4-09"
        ]
      },
      {
        "type": "jouteur",
        "rank": 37,
        "rankLabel": "37e",
        "name": "JOUTEUR",
        "hp": 46,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 4-03",
        "forced": [],
        "hard": [
          "4-03"
        ]
      },
      {
        "type": "jeteur",
        "rank": 38,
        "rankLabel": "38e",
        "name": "JETEUR",
        "hp": 26,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 4-02",
        "forced": [],
        "hard": [
          "4-02"
        ]
      },
      {
        "type": "tisserand",
        "rank": 56,
        "rankLabel": "56e",
        "name": "LE TISSERAND",
        "hp": 56,
        "survivalWave": 14,
        "fromChapter": 3,
        "wave": "v1.47",
        "placement": "Forcé 4-02 · 4-03 · 4-04 · 4-06",
        "forced": [
          "4-02",
          "4-03",
          "4-04",
          "4-06"
        ],
        "hard": []
      },
      {
        "type": "repeteur",
        "rank": 61,
        "rankLabel": "61e",
        "name": "LE RÉPÉTEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.51",
        "placement": "Forcé 4-02 · 4-04 · 4-07 · 4-09",
        "forced": [
          "4-02",
          "4-04",
          "4-07",
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "suintement",
        "rank": 72,
        "rankLabel": "72e",
        "name": "LE SUINTEMENT",
        "hp": 48,
        "survivalWave": 18,
        "fromChapter": 3,
        "wave": "v1.58",
        "placement": "Forcé 4-02 · 4-03 · 4-06 · 4-09",
        "forced": [
          "4-02",
          "4-03",
          "4-06",
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "mortier",
        "rank": 75,
        "rankLabel": "75e",
        "name": "LE MORTIER",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.60",
        "placement": "Forcé 4-02 · 4-03 · 4-06 · 4-09",
        "forced": [
          "4-02",
          "4-03",
          "4-06",
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "pivot",
        "rank": 79,
        "rankLabel": "79e",
        "name": "LE PIVOT",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.63",
        "placement": "Forcé 4-03",
        "forced": [
          "4-03"
        ],
        "hard": []
      },
      {
        "type": "echo",
        "rank": 81,
        "rankLabel": "81e",
        "name": "L’ÉCHO",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.64",
        "placement": "Forcé 4-09",
        "forced": [
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "trappe",
        "rank": 91,
        "rankLabel": "91e",
        "name": "LA TRAPPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 4-02",
        "forced": [
          "4-02"
        ],
        "hard": []
      },
      {
        "type": "tourniquet",
        "rank": 92,
        "rankLabel": "92e",
        "name": "LE TOURNIQUET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 4-06",
        "forced": [
          "4-06"
        ],
        "hard": []
      },
      {
        "type": "entonnoir",
        "rank": 97,
        "rankLabel": "97e",
        "name": "L’ENTONNOIR",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.73",
        "placement": "Forcé 4-03",
        "forced": [
          "4-03"
        ],
        "hard": []
      },
      {
        "type": "etau",
        "rank": 100,
        "rankLabel": "100e",
        "name": "L’ÉTAU",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.75",
        "placement": "Forcé 4-03",
        "forced": [
          "4-03"
        ],
        "hard": []
      },
      {
        "type": "ciseaux",
        "rank": 102,
        "rankLabel": "102e",
        "name": "LES CISEAUX",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.76",
        "placement": "Forcé 4-06",
        "forced": [
          "4-06"
        ],
        "hard": []
      },
      {
        "type": "basilic",
        "rank": 105,
        "rankLabel": "105e",
        "name": "LE BASILIC",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.77",
        "placement": "Forcé 4-02",
        "forced": [
          "4-02"
        ],
        "hard": []
      },
      {
        "type": "etreinte",
        "rank": 107,
        "rankLabel": "107e",
        "name": "L’ÉTREINTE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.78",
        "placement": "Forcé 4-09",
        "forced": [
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "tison",
        "rank": 109,
        "rankLabel": "109e",
        "name": "LE TISON",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.79",
        "placement": "Forcé 4-02",
        "forced": [
          "4-02"
        ],
        "hard": []
      },
      {
        "type": "filet",
        "rank": 110,
        "rankLabel": "110e",
        "name": "LE FILET",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.80",
        "placement": "Forcé 4-03",
        "forced": [
          "4-03"
        ],
        "hard": []
      },
      {
        "type": "muet",
        "rank": 115,
        "rankLabel": "115e",
        "name": "LE MUET",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.82",
        "placement": "Forcé 4-09",
        "forced": [
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "planton",
        "rank": 119,
        "rankLabel": "119e",
        "name": "LE PLANTON",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 4-09",
        "forced": [
          "4-09"
        ],
        "hard": []
      },
      {
        "type": "charognard",
        "rank": 120,
        "rankLabel": "120e",
        "name": "LE CHAROGNARD",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 4-02",
        "forced": [
          "4-02"
        ],
        "hard": []
      },
      {
        "type": "eteint",
        "rank": 134,
        "rankLabel": "134e",
        "name": "L’ÉTEINT",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.89",
        "placement": "Forcé 4-02 · 4-03 · 4-09 · 4-10",
        "forced": [
          "4-02",
          "4-03",
          "4-09",
          "4-10"
        ],
        "hard": []
      },
      {
        "type": "rale",
        "rank": 140,
        "rankLabel": "140e",
        "name": "LE RÂLE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.91",
        "placement": "Forcé 4-02 · 4-03 · 4-09 · 4-10",
        "forced": [
          "4-02",
          "4-03",
          "4-09",
          "4-10"
        ],
        "hard": []
      },
      {
        "type": "gueuse",
        "rank": 143,
        "rankLabel": "143e",
        "name": "LA GUEUSE",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.92",
        "placement": "Forcé 4-04 · 4-05 · 4-07 · 4-08",
        "forced": [
          "4-04",
          "4-05",
          "4-07",
          "4-08"
        ],
        "hard": []
      },
      {
        "type": "glas",
        "rank": 153,
        "rankLabel": "153e",
        "name": "LE GLAS",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.95",
        "placement": "Forcé 4-02 · 4-03 · 4-09 · 4-10",
        "forced": [
          "4-02",
          "4-03",
          "4-09",
          "4-10"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "filth",
        "rank": 1,
        "rankLabel": "1re",
        "name": "FILTH",
        "hp": 5,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 2,
        "spawn": [
          "4-04"
        ]
      },
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "4-08",
          "4-10"
        ]
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "4-05"
        ]
      },
      {
        "type": "croise",
        "rank": 10,
        "rankLabel": "10e",
        "name": "CROISÉ",
        "hp": 30,
        "survivalWave": 8,
        "fromChapter": 2,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 0,
        "spawn": [
          "4-04",
          "4-05",
          "4-06",
          "4-07",
          "4-09",
          "4-10"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 6,
        "spawn": [
          "4-08"
        ]
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "4-04"
        ]
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "soufflet",
        "rank": 36,
        "rankLabel": "36e",
        "name": "SOUFFLET",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.29",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 1,
        "spawn": []
      },
      {
        "type": "soudeur",
        "rank": 41,
        "rankLabel": "41e",
        "name": "SOUDEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "guetteur",
        "rank": 46,
        "rankLabel": "46e",
        "name": "GUETTEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "4-06"
        ]
      },
      {
        "type": "bourron",
        "rank": 47,
        "rankLabel": "47e",
        "name": "BOURRON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "4-06",
          "4-07"
        ]
      },
      {
        "type": "crocheteur",
        "rank": 48,
        "rankLabel": "48e",
        "name": "CROCHETEUR",
        "hp": 36,
        "survivalWave": 14,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "4-04",
          "4-07",
          "4-08"
        ]
      }
    ],
    "count": 49,
    "fixedCount": 36,
    "randomCount": 13
  },
  {
    "number": 5,
    "name": "LE PANTHÉON",
    "fixed": [
      {
        "type": "aimant",
        "rank": 22,
        "rankLabel": "22e",
        "name": "AIMANT",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 4,
        "wave": "v1.22",
        "placement": "En dur 5-06",
        "forced": [],
        "hard": [
          "5-06"
        ]
      },
      {
        "type": "harpon",
        "rank": 25,
        "rankLabel": "25e",
        "name": "HARPON",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 5-04",
        "forced": [],
        "hard": [
          "5-04"
        ]
      },
      {
        "type": "pendu",
        "rank": 26,
        "rankLabel": "26e",
        "name": "PENDU",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 5-06",
        "forced": [],
        "hard": [
          "5-06"
        ]
      },
      {
        "type": "ricocheur",
        "rank": 27,
        "rankLabel": "27e",
        "name": "RICOCHEUR",
        "hp": 18,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 5-02",
        "forced": [],
        "hard": [
          "5-02"
        ]
      },
      {
        "type": "jouteur",
        "rank": 37,
        "rankLabel": "37e",
        "name": "JOUTEUR",
        "hp": 46,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 5-05",
        "forced": [],
        "hard": [
          "5-05"
        ]
      },
      {
        "type": "jeteur",
        "rank": 38,
        "rankLabel": "38e",
        "name": "JETEUR",
        "hp": 26,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 5-04",
        "forced": [],
        "hard": [
          "5-04"
        ]
      },
      {
        "type": "rempart",
        "rank": 39,
        "rankLabel": "39e",
        "name": "REMPART",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 5-08",
        "forced": [],
        "hard": [
          "5-08"
        ]
      },
      {
        "type": "ventouse",
        "rank": 40,
        "rankLabel": "40e",
        "name": "VENTOUSE",
        "hp": 22,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 5-03",
        "forced": [],
        "hard": [
          "5-03"
        ]
      },
      {
        "type": "riveteur",
        "rank": 49,
        "rankLabel": "49e",
        "name": "RIVETEUR",
        "hp": 40,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 5-02 · 5-06",
        "forced": [
          "5-02",
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "portesceau",
        "rank": 50,
        "rankLabel": "50e",
        "name": "PORTE-SCEAU",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 5-03 · 5-08",
        "forced": [
          "5-03",
          "5-08"
        ],
        "hard": []
      },
      {
        "type": "basculeur",
        "rank": 51,
        "rankLabel": "51e",
        "name": "BASCULEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 5-04 · 5-09",
        "forced": [
          "5-04",
          "5-09"
        ],
        "hard": []
      },
      {
        "type": "clairon",
        "rank": 52,
        "rankLabel": "52e",
        "name": "CLAIRON",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 5-05 · 5-10",
        "forced": [
          "5-05",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "prieure",
        "rank": 57,
        "rankLabel": "57e",
        "name": "LA PRIEURE",
        "hp": 34,
        "survivalWave": 14,
        "fromChapter": 4,
        "wave": "v1.48",
        "placement": "Forcé 5-02 · 5-03 · 5-06 · 5-07",
        "forced": [
          "5-02",
          "5-03",
          "5-06",
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "coulee",
        "rank": 60,
        "rankLabel": "60e",
        "name": "LA COULÉE",
        "hp": 70,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.48",
        "placement": "Forcé 5-04",
        "forced": [
          "5-04"
        ],
        "hard": []
      },
      {
        "type": "perforateur",
        "rank": 62,
        "rankLabel": "62e",
        "name": "LE PERFORATEUR",
        "hp": 30,
        "survivalWave": 14,
        "fromChapter": 4,
        "wave": "v1.51",
        "placement": "Forcé 5-02 · 5-04 · 5-06 · 5-08",
        "forced": [
          "5-02",
          "5-04",
          "5-06",
          "5-08"
        ],
        "hard": []
      },
      {
        "type": "peseor",
        "rank": 69,
        "rankLabel": "69e",
        "name": "LE PESE-OR",
        "hp": 38,
        "survivalWave": 16,
        "fromChapter": 4,
        "wave": "v1.55",
        "placement": "Forcé 5-03 · 5-04 · 5-06 · 5-08",
        "forced": [
          "5-03",
          "5-04",
          "5-06",
          "5-08"
        ],
        "hard": []
      },
      {
        "type": "chantre",
        "rank": 76,
        "rankLabel": "76e",
        "name": "LE CHANTRE",
        "hp": 42,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.60",
        "placement": "Forcé 5-02 · 5-04 · 5-07 · 5-08",
        "forced": [
          "5-02",
          "5-04",
          "5-07",
          "5-08"
        ],
        "hard": []
      },
      {
        "type": "entrave",
        "rank": 80,
        "rankLabel": "80e",
        "name": "L’ENTRAVE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.63",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "ecueil",
        "rank": 82,
        "rankLabel": "82e",
        "name": "L’ÉCUEIL",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.64",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "pisteur",
        "rank": 83,
        "rankLabel": "83e",
        "name": "LE PISTEUR",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 5-04",
        "forced": [
          "5-04"
        ],
        "hard": []
      },
      {
        "type": "devin",
        "rank": 86,
        "rankLabel": "86e",
        "name": "LE DEVIN",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 5-06",
        "forced": [
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "projecteur",
        "rank": 87,
        "rankLabel": "87e",
        "name": "LE PROJECTEUR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "dedouble",
        "rank": 90,
        "rankLabel": "90e",
        "name": "LE DÉDOUBLÉ",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "trappe",
        "rank": 91,
        "rankLabel": "91e",
        "name": "LA TRAPPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 5-04",
        "forced": [
          "5-04"
        ],
        "hard": []
      },
      {
        "type": "verglas",
        "rank": 94,
        "rankLabel": "94e",
        "name": "LE VERGLAS",
        "hp": 38,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "voute",
        "rank": 95,
        "rankLabel": "95e",
        "name": "LA VOÛTE",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "entonnoir",
        "rank": 97,
        "rankLabel": "97e",
        "name": "L’ENTONNOIR",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.73",
        "placement": "Forcé 5-06",
        "forced": [
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "bride",
        "rank": 98,
        "rankLabel": "98e",
        "name": "LA BRIDE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 5-02 · 5-07",
        "forced": [
          "5-02",
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "chapelle",
        "rank": 99,
        "rankLabel": "99e",
        "name": "LA CHAPELLE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 5-04",
        "forced": [
          "5-04"
        ],
        "hard": []
      },
      {
        "type": "argus",
        "rank": 101,
        "rankLabel": "101e",
        "name": "L’ARGUS",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.75",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "girandole",
        "rank": 103,
        "rankLabel": "103e",
        "name": "LA GIRANDOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.76",
        "placement": "Forcé 5-06",
        "forced": [
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "ressac",
        "rank": 106,
        "rankLabel": "106e",
        "name": "LE RESSAC",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.78",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "van",
        "rank": 111,
        "rankLabel": "111e",
        "name": "LE VAN",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.80",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "seve",
        "rank": 112,
        "rankLabel": "112e",
        "name": "LA SÈVE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.81",
        "placement": "Forcé 5-06",
        "forced": [
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "etoupe",
        "rank": 113,
        "rankLabel": "113e",
        "name": "L’ÉTOUPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.81",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "secousse",
        "rank": 114,
        "rankLabel": "114e",
        "name": "LA SECOUSSE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.82",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "lice",
        "rank": 116,
        "rankLabel": "116e",
        "name": "LA LICE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 5-06",
        "forced": [
          "5-06"
        ],
        "hard": []
      },
      {
        "type": "boulet",
        "rank": 117,
        "rankLabel": "117e",
        "name": "LE BOULET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 5-10",
        "forced": [
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "meneur",
        "rank": 118,
        "rankLabel": "118e",
        "name": "LE MENEUR",
        "hp": 42,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "feinte",
        "rank": 121,
        "rankLabel": "121e",
        "name": "LA FEINTE",
        "hp": 45,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.84",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "rancune",
        "rank": 122,
        "rankLabel": "122e",
        "name": "LA RANCUNE",
        "hp": 47,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 5-03",
        "forced": [
          "5-03"
        ],
        "hard": []
      },
      {
        "type": "dime",
        "rank": 123,
        "rankLabel": "123e",
        "name": "LA DÎME",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "cortege",
        "rank": 124,
        "rankLabel": "124e",
        "name": "LE CORTÈGE",
        "hp": 49,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "poigne",
        "rank": 125,
        "rankLabel": "125e",
        "name": "LA POIGNE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.86",
        "placement": "Forcé 5-07",
        "forced": [
          "5-07"
        ],
        "hard": []
      },
      {
        "type": "palet",
        "rank": 126,
        "rankLabel": "126e",
        "name": "LE PALET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.86",
        "placement": "Forcé 5-02",
        "forced": [
          "5-02"
        ],
        "hard": []
      },
      {
        "type": "nourrice",
        "rank": 127,
        "rankLabel": "127e",
        "name": "LA NOURRICE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.86",
        "placement": "Forcé 5-09",
        "forced": [
          "5-09"
        ],
        "hard": []
      },
      {
        "type": "faraud",
        "rank": 128,
        "rankLabel": "128e",
        "name": "LE FARAUD",
        "hp": 45,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.87",
        "placement": "Forcé 5-02 · 5-03 · 5-07 · 5-10",
        "forced": [
          "5-02",
          "5-03",
          "5-07",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "repons",
        "rank": 131,
        "rankLabel": "131e",
        "name": "LE RÉPONS",
        "hp": 47,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.88",
        "placement": "Forcé 5-04 · 5-05 · 5-08 · 5-09",
        "forced": [
          "5-04",
          "5-05",
          "5-08",
          "5-09"
        ],
        "hard": []
      },
      {
        "type": "revenant",
        "rank": 135,
        "rankLabel": "135e",
        "name": "LE REVENANT",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.89",
        "placement": "Forcé 5-02 · 5-03 · 5-07 · 5-10",
        "forced": [
          "5-02",
          "5-03",
          "5-07",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "unique",
        "rank": 141,
        "rankLabel": "141e",
        "name": "L’UNIQUE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.91",
        "placement": "Forcé 5-02 · 5-03 · 5-07 · 5-10",
        "forced": [
          "5-02",
          "5-03",
          "5-07",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "carreau",
        "rank": 144,
        "rankLabel": "144e",
        "name": "LE CARREAU",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.92",
        "placement": "Forcé 5-04 · 5-05 · 5-08 · 5-09",
        "forced": [
          "5-04",
          "5-05",
          "5-08",
          "5-09"
        ],
        "hard": []
      },
      {
        "type": "nasse",
        "rank": 146,
        "rankLabel": "146e",
        "name": "LA NASSE",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.93",
        "placement": "Forcé 5-04 · 5-06 · 5-08 · 5-10",
        "forced": [
          "5-04",
          "5-06",
          "5-08",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "pantheon",
        "rank": 154,
        "rankLabel": "154e",
        "name": "LE PANTHÉON",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.95",
        "placement": "Forcé 5-02 · 5-03 · 5-07 · 5-10",
        "forced": [
          "5-02",
          "5-03",
          "5-07",
          "5-10"
        ],
        "hard": []
      },
      {
        "type": "montee",
        "rank": 156,
        "rankLabel": "156e",
        "name": "LA MONTÉE",
        "hp": 54,
        "survivalWave": 13,
        "fromChapter": 4,
        "wave": "v1.96",
        "placement": "Forcé 5-02 · 5-03 · 5-07 · 5-10",
        "forced": [
          "5-02",
          "5-03",
          "5-07",
          "5-10"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": []
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "5-02",
          "5-08",
          "5-09",
          "5-10"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "5-05"
        ]
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "5-10"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "croise",
        "rank": 10,
        "rankLabel": "10e",
        "name": "CROISÉ",
        "hp": 30,
        "survivalWave": 8,
        "fromChapter": 2,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 0,
        "spawn": [
          "5-04",
          "5-06",
          "5-07"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": []
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "5-05",
          "5-10"
        ]
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "tisseur",
        "rank": 15,
        "rankLabel": "15e",
        "name": "TISSEUR",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "5-09"
        ]
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "5-09"
        ]
      },
      {
        "type": "lameur",
        "rank": 17,
        "rankLabel": "17e",
        "name": "LAMEUR",
        "hp": 22,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "5-08"
        ]
      },
      {
        "type": "soudeur",
        "rank": 41,
        "rankLabel": "41e",
        "name": "SOUDEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "marteleur",
        "rank": 42,
        "rankLabel": "42e",
        "name": "MARTELEUR",
        "hp": 52,
        "survivalWave": 14,
        "fromChapter": 4,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "guetteur",
        "rank": 46,
        "rankLabel": "46e",
        "name": "GUETTEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "5-09"
        ]
      },
      {
        "type": "bourron",
        "rank": 47,
        "rankLabel": "47e",
        "name": "BOURRON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "5-09"
        ]
      },
      {
        "type": "crocheteur",
        "rank": 48,
        "rankLabel": "48e",
        "name": "CROCHETEUR",
        "hp": 36,
        "survivalWave": 14,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "5-09"
        ]
      }
    ],
    "count": 74,
    "fixedCount": 54,
    "randomCount": 20
  },
  {
    "number": 6,
    "name": "LA MACHINE-MONDE",
    "fixed": [
      {
        "type": "carillon",
        "rank": 23,
        "rankLabel": "23e",
        "name": "CARILLON",
        "hp": 28,
        "survivalWave": 10,
        "fromChapter": 5,
        "wave": "v1.22",
        "placement": "En dur 6-08",
        "forced": [],
        "hard": [
          "6-08"
        ]
      },
      {
        "type": "harpon",
        "rank": 25,
        "rankLabel": "25e",
        "name": "HARPON",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 6-06",
        "forced": [],
        "hard": [
          "6-06"
        ]
      },
      {
        "type": "pendu",
        "rank": 26,
        "rankLabel": "26e",
        "name": "PENDU",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 6-08",
        "forced": [],
        "hard": [
          "6-08"
        ]
      },
      {
        "type": "pavios",
        "rank": 28,
        "rankLabel": "28e",
        "name": "PAVIOS",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.26",
        "placement": "En dur 6-05",
        "forced": [],
        "hard": [
          "6-05"
        ]
      },
      {
        "type": "gemeau",
        "rank": 29,
        "rankLabel": "29e",
        "name": "GÉMEAU",
        "hp": 30,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 6-02",
        "forced": [],
        "hard": [
          "6-02"
        ]
      },
      {
        "type": "ouvreur",
        "rank": 30,
        "rankLabel": "30e",
        "name": "OUVREUR",
        "hp": 34,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 6-03 · 6-08",
        "forced": [],
        "hard": [
          "6-03",
          "6-08"
        ]
      },
      {
        "type": "epine",
        "rank": 31,
        "rankLabel": "31e",
        "name": "ÉPINE",
        "hp": 26,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 6-05",
        "forced": [],
        "hard": [
          "6-05"
        ]
      },
      {
        "type": "nocturne",
        "rank": 32,
        "rankLabel": "32e",
        "name": "NOCTURNE",
        "hp": 22,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 6-07",
        "forced": [],
        "hard": [
          "6-07"
        ]
      },
      {
        "type": "jouteur",
        "rank": 37,
        "rankLabel": "37e",
        "name": "JOUTEUR",
        "hp": 46,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 6-05",
        "forced": [],
        "hard": [
          "6-05"
        ]
      },
      {
        "type": "jeteur",
        "rank": 38,
        "rankLabel": "38e",
        "name": "JETEUR",
        "hp": 26,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 6-04",
        "forced": [],
        "hard": [
          "6-04"
        ]
      },
      {
        "type": "rempart",
        "rank": 39,
        "rankLabel": "39e",
        "name": "REMPART",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 6-09",
        "forced": [],
        "hard": [
          "6-09"
        ]
      },
      {
        "type": "ventouse",
        "rank": 40,
        "rankLabel": "40e",
        "name": "VENTOUSE",
        "hp": 22,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 6-02 · 6-08",
        "forced": [],
        "hard": [
          "6-02",
          "6-08"
        ]
      },
      {
        "type": "riveteur",
        "rank": 49,
        "rankLabel": "49e",
        "name": "RIVETEUR",
        "hp": 40,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "portesceau",
        "rank": 50,
        "rankLabel": "50e",
        "name": "PORTE-SCEAU",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 6-04 · 6-07",
        "forced": [
          "6-04",
          "6-07"
        ],
        "hard": []
      },
      {
        "type": "basculeur",
        "rank": 51,
        "rankLabel": "51e",
        "name": "BASCULEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 6-02",
        "forced": [
          "6-02"
        ],
        "hard": []
      },
      {
        "type": "clairon",
        "rank": 52,
        "rankLabel": "52e",
        "name": "CLAIRON",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 6-03",
        "forced": [
          "6-03"
        ],
        "hard": []
      },
      {
        "type": "volant",
        "rank": 58,
        "rankLabel": "58e",
        "name": "LE VOLANT",
        "hp": 62,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.48",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "coulee",
        "rank": 60,
        "rankLabel": "60e",
        "name": "LA COULÉE",
        "hp": 70,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.48",
        "placement": "Forcé 6-06",
        "forced": [
          "6-06"
        ],
        "hard": []
      },
      {
        "type": "accumulateur",
        "rank": 63,
        "rankLabel": "63e",
        "name": "L’ACCUMULATEUR",
        "hp": 34,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.51",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "balayeur",
        "rank": 65,
        "rankLabel": "65e",
        "name": "LE BALAYEUR",
        "hp": 36,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.53",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "soupape",
        "rank": 70,
        "rankLabel": "70e",
        "name": "LA SOUPAPE",
        "hp": 44,
        "survivalWave": 16,
        "fromChapter": 5,
        "wave": "v1.55",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "ronde",
        "rank": 74,
        "rankLabel": "74e",
        "name": "LA RONDE",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.59",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "echo",
        "rank": 81,
        "rankLabel": "81e",
        "name": "L’ÉCHO",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.64",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "eventail",
        "rank": 84,
        "rankLabel": "84e",
        "name": "L’ÉVENTAIL",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.65",
        "placement": "Forcé 6-04",
        "forced": [
          "6-04"
        ],
        "hard": []
      },
      {
        "type": "aureole",
        "rank": 85,
        "rankLabel": "85e",
        "name": "L’AURÉOLE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.66",
        "placement": "Forcé 6-02",
        "forced": [
          "6-02"
        ],
        "hard": []
      },
      {
        "type": "vitrail",
        "rank": 88,
        "rankLabel": "88e",
        "name": "LE VITRAIL",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.67",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "bucher",
        "rank": 89,
        "rankLabel": "89e",
        "name": "LE BÛCHER",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.68",
        "placement": "Forcé 6-02",
        "forced": [
          "6-02"
        ],
        "hard": []
      },
      {
        "type": "tourniquet",
        "rank": 92,
        "rankLabel": "92e",
        "name": "LE TOURNIQUET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 6-04",
        "forced": [
          "6-04"
        ],
        "hard": []
      },
      {
        "type": "glu",
        "rank": 93,
        "rankLabel": "93e",
        "name": "LA GLU",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.70",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "verglas",
        "rank": 94,
        "rankLabel": "94e",
        "name": "LE VERGLAS",
        "hp": 38,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "voute",
        "rank": 95,
        "rankLabel": "95e",
        "name": "LA VOÛTE",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "bride",
        "rank": 98,
        "rankLabel": "98e",
        "name": "LA BRIDE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "chapelle",
        "rank": 99,
        "rankLabel": "99e",
        "name": "LA CHAPELLE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "basilic",
        "rank": 105,
        "rankLabel": "105e",
        "name": "LE BASILIC",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.77",
        "placement": "Forcé 6-04",
        "forced": [
          "6-04"
        ],
        "hard": []
      },
      {
        "type": "etreinte",
        "rank": 107,
        "rankLabel": "107e",
        "name": "L’ÉTREINTE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.78",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "siphon",
        "rank": 108,
        "rankLabel": "108e",
        "name": "LE SIPHON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.79",
        "placement": "Forcé 6-04",
        "forced": [
          "6-04"
        ],
        "hard": []
      },
      {
        "type": "filet",
        "rank": 110,
        "rankLabel": "110e",
        "name": "LE FILET",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.80",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "lice",
        "rank": 116,
        "rankLabel": "116e",
        "name": "LA LICE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "boulet",
        "rank": 117,
        "rankLabel": "117e",
        "name": "LE BOULET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "meneur",
        "rank": 118,
        "rankLabel": "118e",
        "name": "LE MENEUR",
        "hp": 42,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 6-10",
        "forced": [
          "6-10"
        ],
        "hard": []
      },
      {
        "type": "planton",
        "rank": 119,
        "rankLabel": "119e",
        "name": "LE PLANTON",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "charognard",
        "rank": 120,
        "rankLabel": "120e",
        "name": "LE CHAROGNARD",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.84",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "rancune",
        "rank": 122,
        "rankLabel": "122e",
        "name": "LA RANCUNE",
        "hp": 47,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 6-10",
        "forced": [
          "6-10"
        ],
        "hard": []
      },
      {
        "type": "dime",
        "rank": 123,
        "rankLabel": "123e",
        "name": "LA DÎME",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 6-04",
        "forced": [
          "6-04"
        ],
        "hard": []
      },
      {
        "type": "cortege",
        "rank": 124,
        "rankLabel": "124e",
        "name": "LE CORTÈGE",
        "hp": 49,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "poigne",
        "rank": 125,
        "rankLabel": "125e",
        "name": "LA POIGNE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.86",
        "placement": "Forcé 6-03",
        "forced": [
          "6-03"
        ],
        "hard": []
      },
      {
        "type": "palet",
        "rank": 126,
        "rankLabel": "126e",
        "name": "LE PALET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.86",
        "placement": "Forcé 6-05",
        "forced": [
          "6-05"
        ],
        "hard": []
      },
      {
        "type": "nourrice",
        "rank": 127,
        "rankLabel": "127e",
        "name": "LA NOURRICE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.86",
        "placement": "Forcé 6-08",
        "forced": [
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "bielle",
        "rank": 129,
        "rankLabel": "129e",
        "name": "LA BIELLE",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.87",
        "placement": "Forcé 6-02 · 6-04 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-04",
          "6-05",
          "6-08"
        ],
        "hard": []
      },
      {
        "type": "declic",
        "rank": 132,
        "rankLabel": "132e",
        "name": "LE DÉCLIC",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.88",
        "placement": "Forcé 6-03 · 6-07 · 6-09 · 6-10",
        "forced": [
          "6-03",
          "6-07",
          "6-09",
          "6-10"
        ],
        "hard": []
      },
      {
        "type": "calque",
        "rank": 136,
        "rankLabel": "136e",
        "name": "LE CALQUE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.89",
        "placement": "Forcé 6-04 · 6-05 · 6-08 · 6-10",
        "forced": [
          "6-04",
          "6-05",
          "6-08",
          "6-10"
        ],
        "hard": []
      },
      {
        "type": "renvoi",
        "rank": 139,
        "rankLabel": "139e",
        "name": "LE RENVOI",
        "hp": 42,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.90",
        "placement": "Forcé 6-03 · 6-05 · 6-07 · 6-09",
        "forced": [
          "6-03",
          "6-05",
          "6-07",
          "6-09"
        ],
        "hard": []
      },
      {
        "type": "laminoir",
        "rank": 142,
        "rankLabel": "142e",
        "name": "LE LAMINOIR",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.91",
        "placement": "Forcé 6-02 · 6-03 · 6-07 · 6-09",
        "forced": [
          "6-02",
          "6-03",
          "6-07",
          "6-09"
        ],
        "hard": []
      },
      {
        "type": "blinde",
        "rank": 145,
        "rankLabel": "145e",
        "name": "LE BLINDEUR",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.92",
        "placement": "Forcé 6-02 · 6-03 · 6-07 · 6-09",
        "forced": [
          "6-02",
          "6-03",
          "6-07",
          "6-09"
        ],
        "hard": []
      },
      {
        "type": "amorce",
        "rank": 147,
        "rankLabel": "147e",
        "name": "L’AMORCE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.93",
        "placement": "Forcé 6-04 · 6-05 · 6-08 · 6-10",
        "forced": [
          "6-04",
          "6-05",
          "6-08",
          "6-10"
        ],
        "hard": []
      },
      {
        "type": "sifflet",
        "rank": 157,
        "rankLabel": "157e",
        "name": "LE SIFFLET",
        "hp": 46,
        "survivalWave": 13,
        "fromChapter": 5,
        "wave": "v1.96",
        "placement": "Forcé 6-02 · 6-03 · 6-05 · 6-08",
        "forced": [
          "6-02",
          "6-03",
          "6-05",
          "6-08"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "6-06"
        ]
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-02",
          "6-06"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-03",
          "6-06"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "6-10"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-06",
          "6-07"
        ]
      },
      {
        "type": "croise",
        "rank": 10,
        "rankLabel": "10e",
        "name": "CROISÉ",
        "hp": 30,
        "survivalWave": 8,
        "fromChapter": 2,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 0,
        "spawn": [
          "6-02",
          "6-03",
          "6-09",
          "6-10"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "6-10"
        ]
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": [
          "6-06"
        ]
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "tisseur",
        "rank": 15,
        "rankLabel": "15e",
        "name": "TISSEUR",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-10"
        ]
      },
      {
        "type": "lameur",
        "rank": 17,
        "rankLabel": "17e",
        "name": "LAMEUR",
        "hp": 22,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "6-06",
          "6-07"
        ]
      },
      {
        "type": "ricocheur",
        "rank": 27,
        "rankLabel": "27e",
        "name": "RICOCHEUR",
        "hp": 18,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 2,
        "spawn": []
      },
      {
        "type": "soudeur",
        "rank": 41,
        "rankLabel": "41e",
        "name": "SOUDEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-09",
          "6-10"
        ]
      },
      {
        "type": "marteleur",
        "rank": 42,
        "rankLabel": "42e",
        "name": "MARTELEUR",
        "hp": 52,
        "survivalWave": 14,
        "fromChapter": 4,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "6-06",
          "6-07",
          "6-09"
        ]
      },
      {
        "type": "guetteur",
        "rank": 46,
        "rankLabel": "46e",
        "name": "GUETTEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "6-09"
        ]
      },
      {
        "type": "bourron",
        "rank": 47,
        "rankLabel": "47e",
        "name": "BOURRON",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "6-09"
        ]
      },
      {
        "type": "crocheteur",
        "rank": 48,
        "rankLabel": "48e",
        "name": "CROCHETEUR",
        "hp": 36,
        "survivalWave": 14,
        "fromChapter": 3,
        "wave": "v1.44",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "6-07",
          "6-09",
          "6-10"
        ]
      }
    ],
    "count": 77,
    "fixedCount": 56,
    "randomCount": 21
  },
  {
    "number": 7,
    "name": "LA PORTE DE CUIVRE",
    "fixed": [
      {
        "type": "pendu",
        "rank": 26,
        "rankLabel": "26e",
        "name": "PENDU",
        "hp": 24,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 7-09",
        "forced": [],
        "hard": [
          "7-09"
        ]
      },
      {
        "type": "ricocheur",
        "rank": 27,
        "rankLabel": "27e",
        "name": "RICOCHEUR",
        "hp": 18,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "En dur 7-03",
        "forced": [],
        "hard": [
          "7-03"
        ]
      },
      {
        "type": "pavios",
        "rank": 28,
        "rankLabel": "28e",
        "name": "PAVIOS",
        "hp": 36,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.26",
        "placement": "En dur 7-07",
        "forced": [],
        "hard": [
          "7-07"
        ]
      },
      {
        "type": "gemeau",
        "rank": 29,
        "rankLabel": "29e",
        "name": "GÉMEAU",
        "hp": 30,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 7-09",
        "forced": [],
        "hard": [
          "7-09"
        ]
      },
      {
        "type": "ouvreur",
        "rank": 30,
        "rankLabel": "30e",
        "name": "OUVREUR",
        "hp": 34,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 7-06",
        "forced": [],
        "hard": [
          "7-06"
        ]
      },
      {
        "type": "epine",
        "rank": 31,
        "rankLabel": "31e",
        "name": "ÉPINE",
        "hp": 26,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 7-04 · 7-07",
        "forced": [],
        "hard": [
          "7-04",
          "7-07"
        ]
      },
      {
        "type": "nocturne",
        "rank": 32,
        "rankLabel": "32e",
        "name": "NOCTURNE",
        "hp": 22,
        "survivalWave": 14,
        "fromChapter": 5,
        "wave": "v1.27",
        "placement": "En dur 7-03 · 7-09",
        "forced": [],
        "hard": [
          "7-03",
          "7-09"
        ]
      },
      {
        "type": "jouteur",
        "rank": 37,
        "rankLabel": "37e",
        "name": "JOUTEUR",
        "hp": 46,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 7-04",
        "forced": [],
        "hard": [
          "7-04"
        ]
      },
      {
        "type": "jeteur",
        "rank": 38,
        "rankLabel": "38e",
        "name": "JETEUR",
        "hp": 26,
        "survivalWave": 10,
        "fromChapter": 3,
        "wave": "v1.31",
        "placement": "En dur 7-03",
        "forced": [],
        "hard": [
          "7-03"
        ]
      },
      {
        "type": "rempart",
        "rank": 39,
        "rankLabel": "39e",
        "name": "REMPART",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 7-05 · 7-08",
        "forced": [],
        "hard": [
          "7-05",
          "7-08"
        ]
      },
      {
        "type": "ventouse",
        "rank": 40,
        "rankLabel": "40e",
        "name": "VENTOUSE",
        "hp": 22,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.32",
        "placement": "En dur 7-02",
        "forced": [],
        "hard": [
          "7-02"
        ]
      },
      {
        "type": "riveteur",
        "rank": 49,
        "rankLabel": "49e",
        "name": "RIVETEUR",
        "hp": 40,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 7-05",
        "forced": [
          "7-05"
        ],
        "hard": []
      },
      {
        "type": "basculeur",
        "rank": 51,
        "rankLabel": "51e",
        "name": "BASCULEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "clairon",
        "rank": 52,
        "rankLabel": "52e",
        "name": "CLAIRON",
        "hp": 28,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Forcé 7-03",
        "forced": [
          "7-03"
        ],
        "hard": []
      },
      {
        "type": "sceleur",
        "rank": 59,
        "rankLabel": "59e",
        "name": "LE SCELLEUR",
        "hp": 42,
        "survivalWave": 16,
        "fromChapter": 6,
        "wave": "v1.48",
        "placement": "Forcé 7-02 · 7-04 · 7-07 · 7-08",
        "forced": [
          "7-02",
          "7-04",
          "7-07",
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "coulee",
        "rank": 60,
        "rankLabel": "60e",
        "name": "LA COULÉE",
        "hp": 70,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.48",
        "placement": "Forcé 7-01 · 7-09",
        "forced": [
          "7-01",
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "graveur",
        "rank": 64,
        "rankLabel": "64e",
        "name": "LE GRAVEUR",
        "hp": 36,
        "survivalWave": 16,
        "fromChapter": 6,
        "wave": "v1.51",
        "placement": "Forcé 7-04 · 7-05 · 7-07 · 7-09",
        "forced": [
          "7-04",
          "7-05",
          "7-07",
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "cloison",
        "rank": 66,
        "rankLabel": "66e",
        "name": "LA CLOISON",
        "hp": 38,
        "survivalWave": 16,
        "fromChapter": 6,
        "wave": "v1.53",
        "placement": "Forcé 7-02 · 7-04 · 7-07 · 7-08",
        "forced": [
          "7-02",
          "7-04",
          "7-07",
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "enrayeur",
        "rank": 71,
        "rankLabel": "71e",
        "name": "L’ENRAYEUR",
        "hp": 40,
        "survivalWave": 18,
        "fromChapter": 6,
        "wave": "v1.58",
        "placement": "Forcé 7-02 · 7-05 · 7-08 · 7-09",
        "forced": [
          "7-02",
          "7-05",
          "7-08",
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "phare",
        "rank": 78,
        "rankLabel": "78e",
        "name": "LE PHARE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.61",
        "placement": "Forcé 7-02 · 7-04 · 7-07 · 7-09",
        "forced": [
          "7-02",
          "7-04",
          "7-07",
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "pivot",
        "rank": 79,
        "rankLabel": "79e",
        "name": "LE PIVOT",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.63",
        "placement": "Forcé 7-05",
        "forced": [
          "7-05"
        ],
        "hard": []
      },
      {
        "type": "ecueil",
        "rank": 82,
        "rankLabel": "82e",
        "name": "L’ÉCUEIL",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.64",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "trappe",
        "rank": 91,
        "rankLabel": "91e",
        "name": "LA TRAPPE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.69",
        "placement": "Forcé 7-04",
        "forced": [
          "7-04"
        ],
        "hard": []
      },
      {
        "type": "glu",
        "rank": 93,
        "rankLabel": "93e",
        "name": "LA GLU",
        "hp": 44,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.70",
        "placement": "Forcé 7-05",
        "forced": [
          "7-05"
        ],
        "hard": []
      },
      {
        "type": "verglas",
        "rank": 94,
        "rankLabel": "94e",
        "name": "LE VERGLAS",
        "hp": 38,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "voute",
        "rank": 95,
        "rankLabel": "95e",
        "name": "LA VOÛTE",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.72",
        "placement": "Forcé 7-08",
        "forced": [
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "crible",
        "rank": 96,
        "rankLabel": "96e",
        "name": "LE CRIBLE",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.73",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "entonnoir",
        "rank": 97,
        "rankLabel": "97e",
        "name": "L’ENTONNOIR",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.73",
        "placement": "Forcé 7-08",
        "forced": [
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "bride",
        "rank": 98,
        "rankLabel": "98e",
        "name": "LA BRIDE",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 7-05",
        "forced": [
          "7-05"
        ],
        "hard": []
      },
      {
        "type": "chapelle",
        "rank": 99,
        "rankLabel": "99e",
        "name": "LA CHAPELLE",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.74",
        "placement": "Forcé 7-02 · 7-09",
        "forced": [
          "7-02",
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "argus",
        "rank": 101,
        "rankLabel": "101e",
        "name": "L’ARGUS",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.75",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "ciseaux",
        "rank": 102,
        "rankLabel": "102e",
        "name": "LES CISEAUX",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.76",
        "placement": "Forcé 7-08",
        "forced": [
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "niche",
        "rank": 104,
        "rankLabel": "104e",
        "name": "LA NICHE",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 0,
        "wave": "v1.77",
        "placement": "Forcé 7-09",
        "forced": [
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "tison",
        "rank": 109,
        "rankLabel": "109e",
        "name": "LE TISON",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.79",
        "placement": "Forcé 7-08",
        "forced": [
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "van",
        "rank": 111,
        "rankLabel": "111e",
        "name": "LE VAN",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.80",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "muet",
        "rank": 115,
        "rankLabel": "115e",
        "name": "LE MUET",
        "hp": 52,
        "survivalWave": 12,
        "fromChapter": 2,
        "wave": "v1.82",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "lice",
        "rank": 116,
        "rankLabel": "116e",
        "name": "LA LICE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 7-09",
        "forced": [
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "boulet",
        "rank": 117,
        "rankLabel": "117e",
        "name": "LE BOULET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "meneur",
        "rank": 118,
        "rankLabel": "118e",
        "name": "LE MENEUR",
        "hp": 42,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.83",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "feinte",
        "rank": 121,
        "rankLabel": "121e",
        "name": "LA FEINTE",
        "hp": 45,
        "survivalWave": 12,
        "fromChapter": 1,
        "wave": "v1.84",
        "placement": "Forcé 7-09",
        "forced": [
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "rancune",
        "rank": 122,
        "rankLabel": "122e",
        "name": "LA RANCUNE",
        "hp": 47,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "dime",
        "rank": 123,
        "rankLabel": "123e",
        "name": "LA DÎME",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "cortege",
        "rank": 124,
        "rankLabel": "124e",
        "name": "LE CORTÈGE",
        "hp": 49,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.85",
        "placement": "Forcé 7-09",
        "forced": [
          "7-09"
        ],
        "hard": []
      },
      {
        "type": "poigne",
        "rank": 125,
        "rankLabel": "125e",
        "name": "LA POIGNE",
        "hp": 50,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.86",
        "placement": "Forcé 7-07",
        "forced": [
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "palet",
        "rank": 126,
        "rankLabel": "126e",
        "name": "LE PALET",
        "hp": 46,
        "survivalWave": 12,
        "fromChapter": 5,
        "wave": "v1.86",
        "placement": "Forcé 7-02",
        "forced": [
          "7-02"
        ],
        "hard": []
      },
      {
        "type": "nourrice",
        "rank": 127,
        "rankLabel": "127e",
        "name": "LA NOURRICE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.86",
        "placement": "Forcé 7-03",
        "forced": [
          "7-03"
        ],
        "hard": []
      },
      {
        "type": "coulis",
        "rank": 130,
        "rankLabel": "130e",
        "name": "LE COULIS",
        "hp": 49,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.87",
        "placement": "Forcé 7-02 · 7-05 · 7-08 · 7-10",
        "forced": [
          "7-02",
          "7-05",
          "7-08",
          "7-10"
        ],
        "hard": []
      },
      {
        "type": "avance",
        "rank": 133,
        "rankLabel": "133e",
        "name": "L’AVANCE",
        "hp": 48,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.88",
        "placement": "Forcé 7-03 · 7-04 · 7-06 · 7-07",
        "forced": [
          "7-03",
          "7-04",
          "7-06",
          "7-07"
        ],
        "hard": []
      },
      {
        "type": "contretemps",
        "rank": 148,
        "rankLabel": "148e",
        "name": "LE CONTRETEMPS",
        "hp": 56,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.93",
        "placement": "Forcé 7-03 · 7-05 · 7-07 · 7-08",
        "forced": [
          "7-03",
          "7-05",
          "7-07",
          "7-08"
        ],
        "hard": []
      },
      {
        "type": "guetapens",
        "rank": 151,
        "rankLabel": "151e",
        "name": "LE GUET-APENS",
        "hp": 54,
        "survivalWave": 12,
        "fromChapter": 6,
        "wave": "v1.94",
        "placement": "Forcé 7-02 · 7-04 · 7-09 · 7-10",
        "forced": [
          "7-02",
          "7-04",
          "7-09",
          "7-10"
        ],
        "hard": []
      }
    ],
    "random": [
      {
        "type": "schism",
        "rank": 3,
        "rankLabel": "3e",
        "name": "SCHISM",
        "hp": 10,
        "survivalWave": 0,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "streetcleaner",
        "rank": 4,
        "rankLabel": "4e",
        "name": "STREETCLEANER",
        "hp": 14,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "malicious",
        "rank": 5,
        "rankLabel": "5e",
        "name": "MALICIOUS FACE",
        "hp": 24,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "7-04",
          "7-05",
          "7-06",
          "7-07",
          "7-08",
          "7-09"
        ]
      },
      {
        "type": "cerberus",
        "rank": 6,
        "rankLabel": "6e",
        "name": "CERBERUS",
        "hp": 45,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "soldier",
        "rank": 7,
        "rankLabel": "7e",
        "name": "SOLDIER",
        "hp": 12,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "7-06",
          "7-10"
        ]
      },
      {
        "type": "drone",
        "rank": 8,
        "rankLabel": "8e",
        "name": "DRONE",
        "hp": 4,
        "survivalWave": 2,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "7-05",
          "7-06"
        ]
      },
      {
        "type": "sentry",
        "rank": 9,
        "rankLabel": "9e",
        "name": "SENTRY",
        "hp": 18,
        "survivalWave": 5,
        "fromChapter": 0,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "croise",
        "rank": 10,
        "rankLabel": "10e",
        "name": "CROISÉ",
        "hp": 30,
        "survivalWave": 8,
        "fromChapter": 2,
        "wave": "",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 0,
        "spawn": [
          "7-02",
          "7-06",
          "7-07",
          "7-10"
        ]
      },
      {
        "type": "guepe",
        "rank": 11,
        "rankLabel": "11e",
        "name": "GUÊPE",
        "hp": 9,
        "survivalWave": 3,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "martyr",
        "rank": 12,
        "rankLabel": "12e",
        "name": "MARTYR",
        "hp": 12,
        "survivalWave": 4,
        "fromChapter": 0,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 2,
        "spawn": []
      },
      {
        "type": "ballista",
        "rank": 13,
        "rankLabel": "13e",
        "name": "BALISTE",
        "hp": 16,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "belier",
        "rank": 14,
        "rankLabel": "14e",
        "name": "BÉLIER",
        "hp": 55,
        "survivalWave": 6,
        "fromChapter": 1,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": [
          "7-10"
        ]
      },
      {
        "type": "tisseur",
        "rank": 15,
        "rankLabel": "15e",
        "name": "TISSEUR",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.16",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "7-06"
        ]
      },
      {
        "type": "bombardier",
        "rank": 16,
        "rankLabel": "16e",
        "name": "BOMBARDIER",
        "hp": 20,
        "survivalWave": 5,
        "fromChapter": 1,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 5,
        "spawn": []
      },
      {
        "type": "lameur",
        "rank": 17,
        "rankLabel": "17e",
        "name": "LAMEUR",
        "hp": 22,
        "survivalWave": 7,
        "fromChapter": 2,
        "wave": "v1.18",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 7,
        "spawn": [
          "7-10"
        ]
      },
      {
        "type": "bobine",
        "rank": 19,
        "rankLabel": "19e",
        "name": "BOBINE",
        "hp": 24,
        "survivalWave": 9,
        "fromChapter": 5,
        "wave": "v1.21",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 1,
        "spawn": []
      },
      {
        "type": "fouisseur",
        "rank": 20,
        "rankLabel": "20e",
        "name": "FOUISSEUR",
        "hp": 13,
        "survivalWave": 4,
        "fromChapter": 1,
        "wave": "v1.22",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 2,
        "spawn": [
          "7-03"
        ]
      },
      {
        "type": "sosie",
        "rank": 21,
        "rankLabel": "21e",
        "name": "SOSIE",
        "hp": 15,
        "survivalWave": 6,
        "fromChapter": 2,
        "wave": "v1.22",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 4,
        "spawn": []
      },
      {
        "type": "aimant",
        "rank": 22,
        "rankLabel": "22e",
        "name": "AIMANT",
        "hp": 26,
        "survivalWave": 7,
        "fromChapter": 4,
        "wave": "v1.22",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": [
          "7-08"
        ]
      },
      {
        "type": "carillon",
        "rank": 23,
        "rankLabel": "23e",
        "name": "CARILLON",
        "hp": 28,
        "survivalWave": 10,
        "fromChapter": 5,
        "wave": "v1.22",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "fondeur",
        "rank": 24,
        "rankLabel": "24e",
        "name": "FONDEUR",
        "hp": 28,
        "survivalWave": 11,
        "fromChapter": 6,
        "wave": "v1.24",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": []
      },
      {
        "type": "harpon",
        "rank": 25,
        "rankLabel": "25e",
        "name": "HARPON",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.26",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 3,
        "spawn": []
      },
      {
        "type": "soudeur",
        "rank": 41,
        "rankLabel": "41e",
        "name": "SOUDEUR",
        "hp": 30,
        "survivalWave": 12,
        "fromChapter": 3,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "7-06"
        ]
      },
      {
        "type": "marteleur",
        "rank": 42,
        "rankLabel": "42e",
        "name": "MARTELEUR",
        "hp": 52,
        "survivalWave": 14,
        "fromChapter": 4,
        "wave": "v1.42",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "7-05",
          "7-10"
        ]
      },
      {
        "type": "portesceau",
        "rank": 50,
        "rankLabel": "50e",
        "name": "PORTE-SCEAU",
        "hp": 34,
        "survivalWave": 12,
        "fromChapter": 4,
        "wave": "v1.46",
        "placement": "Tirage de salle / Survie — placement aléatoire",
        "poolCount": 9,
        "spawn": [
          "7-08"
        ]
      }
    ],
    "count": 75,
    "fixedCount": 50,
    "randomCount": 25
  }
];

export const SPECIES_CHAPTERS_TOTALS = {
  "total": 157,
  "chapters": 7,
  "chapterCounts": {
    "1": 40,
    "2": 49,
    "3": 55,
    "4": 49,
    "5": 74,
    "6": 77,
    "7": 75
  },
  "chapterSum": 419,
  "fixedSum": 302,
  "randomSum": 117,
  "speciesInChapters": 157
};

export const SPECIES_SURVIVAL = [
  {
    "type": "filth",
    "rank": 1,
    "rankLabel": "1re",
    "name": "FILTH",
    "hp": 5,
    "survivalWave": 0,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "stray",
    "rank": 2,
    "rankLabel": "2e",
    "name": "STRAY",
    "hp": 5,
    "survivalWave": 0,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "schism",
    "rank": 3,
    "rankLabel": "3e",
    "name": "SCHISM",
    "hp": 10,
    "survivalWave": 0,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "streetcleaner",
    "rank": 4,
    "rankLabel": "4e",
    "name": "STREETCLEANER",
    "hp": 14,
    "survivalWave": 2,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "soldier",
    "rank": 7,
    "rankLabel": "7e",
    "name": "SOLDIER",
    "hp": 12,
    "survivalWave": 2,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "drone",
    "rank": 8,
    "rankLabel": "8e",
    "name": "DRONE",
    "hp": 4,
    "survivalWave": 2,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "guepe",
    "rank": 11,
    "rankLabel": "11e",
    "name": "GUÊPE",
    "hp": 9,
    "survivalWave": 3,
    "fromChapter": 0,
    "wave": "v1.16",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "martyr",
    "rank": 12,
    "rankLabel": "12e",
    "name": "MARTYR",
    "hp": 12,
    "survivalWave": 4,
    "fromChapter": 0,
    "wave": "v1.16",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "fouisseur",
    "rank": 20,
    "rankLabel": "20e",
    "name": "FOUISSEUR",
    "hp": 13,
    "survivalWave": 4,
    "fromChapter": 1,
    "wave": "v1.22",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "malicious",
    "rank": 5,
    "rankLabel": "5e",
    "name": "MALICIOUS FACE",
    "hp": 24,
    "survivalWave": 5,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "cerberus",
    "rank": 6,
    "rankLabel": "6e",
    "name": "CERBERUS",
    "hp": 45,
    "survivalWave": 5,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "sentry",
    "rank": 9,
    "rankLabel": "9e",
    "name": "SENTRY",
    "hp": 18,
    "survivalWave": 5,
    "fromChapter": 0,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ballista",
    "rank": 13,
    "rankLabel": "13e",
    "name": "BALISTE",
    "hp": 16,
    "survivalWave": 5,
    "fromChapter": 1,
    "wave": "v1.16",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bombardier",
    "rank": 16,
    "rankLabel": "16e",
    "name": "BOMBARDIER",
    "hp": 20,
    "survivalWave": 5,
    "fromChapter": 1,
    "wave": "v1.18",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "mineur",
    "rank": 18,
    "rankLabel": "18e",
    "name": "MINEUR",
    "hp": 16,
    "survivalWave": 5,
    "fromChapter": 1,
    "wave": "v1.21",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "belier",
    "rank": 14,
    "rankLabel": "14e",
    "name": "BÉLIER",
    "hp": 55,
    "survivalWave": 6,
    "fromChapter": 1,
    "wave": "v1.16",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "sosie",
    "rank": 21,
    "rankLabel": "21e",
    "name": "SOSIE",
    "hp": 15,
    "survivalWave": 6,
    "fromChapter": 2,
    "wave": "v1.22",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "tisseur",
    "rank": 15,
    "rankLabel": "15e",
    "name": "TISSEUR",
    "hp": 26,
    "survivalWave": 7,
    "fromChapter": 2,
    "wave": "v1.16",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "lameur",
    "rank": 17,
    "rankLabel": "17e",
    "name": "LAMEUR",
    "hp": 22,
    "survivalWave": 7,
    "fromChapter": 2,
    "wave": "v1.18",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "aimant",
    "rank": 22,
    "rankLabel": "22e",
    "name": "AIMANT",
    "hp": 26,
    "survivalWave": 7,
    "fromChapter": 4,
    "wave": "v1.22",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "croise",
    "rank": 10,
    "rankLabel": "10e",
    "name": "CROISÉ",
    "hp": 30,
    "survivalWave": 8,
    "fromChapter": 2,
    "wave": "",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bobine",
    "rank": 19,
    "rankLabel": "19e",
    "name": "BOBINE",
    "hp": 24,
    "survivalWave": 9,
    "fromChapter": 5,
    "wave": "v1.21",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "carillon",
    "rank": 23,
    "rankLabel": "23e",
    "name": "CARILLON",
    "hp": 28,
    "survivalWave": 10,
    "fromChapter": 5,
    "wave": "v1.22",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "jouteur",
    "rank": 37,
    "rankLabel": "37e",
    "name": "JOUTEUR",
    "hp": 46,
    "survivalWave": 10,
    "fromChapter": 3,
    "wave": "v1.31",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "jeteur",
    "rank": 38,
    "rankLabel": "38e",
    "name": "JETEUR",
    "hp": 26,
    "survivalWave": 10,
    "fromChapter": 3,
    "wave": "v1.31",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bondisseur",
    "rank": 43,
    "rankLabel": "43e",
    "name": "BONDISSEUR",
    "hp": 34,
    "survivalWave": 10,
    "fromChapter": 0,
    "wave": "v1.43",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "fondeur",
    "rank": 24,
    "rankLabel": "24e",
    "name": "FONDEUR",
    "hp": 28,
    "survivalWave": 11,
    "fromChapter": 6,
    "wave": "v1.24",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "harpon",
    "rank": 25,
    "rankLabel": "25e",
    "name": "HARPON",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.26",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "pendu",
    "rank": 26,
    "rankLabel": "26e",
    "name": "PENDU",
    "hp": 24,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.26",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ricocheur",
    "rank": 27,
    "rankLabel": "27e",
    "name": "RICOCHEUR",
    "hp": 18,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.26",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "pavios",
    "rank": 28,
    "rankLabel": "28e",
    "name": "PAVIOS",
    "hp": 36,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.26",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "rafale",
    "rank": 33,
    "rankLabel": "33e",
    "name": "RAFALE",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.29",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "souriciere",
    "rank": 34,
    "rankLabel": "34e",
    "name": "SOURICIÈRE",
    "hp": 26,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.29",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bouclier",
    "rank": 35,
    "rankLabel": "35e",
    "name": "BOUCLIER",
    "hp": 36,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.29",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "soufflet",
    "rank": 36,
    "rankLabel": "36e",
    "name": "SOUFFLET",
    "hp": 28,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.29",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "rempart",
    "rank": 39,
    "rankLabel": "39e",
    "name": "REMPART",
    "hp": 34,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.32",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ventouse",
    "rank": 40,
    "rankLabel": "40e",
    "name": "VENTOUSE",
    "hp": 22,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.32",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "soudeur",
    "rank": 41,
    "rankLabel": "41e",
    "name": "SOUDEUR",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.42",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "lucarne",
    "rank": 44,
    "rankLabel": "44e",
    "name": "LUCARNE",
    "hp": 24,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.43",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "tenaille",
    "rank": 45,
    "rankLabel": "45e",
    "name": "TENAILLE",
    "hp": 38,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.43",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "guetteur",
    "rank": 46,
    "rankLabel": "46e",
    "name": "GUETTEUR",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.44",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bourron",
    "rank": 47,
    "rankLabel": "47e",
    "name": "BOURRON",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.44",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "riveteur",
    "rank": 49,
    "rankLabel": "49e",
    "name": "RIVETEUR",
    "hp": 40,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.46",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "portesceau",
    "rank": 50,
    "rankLabel": "50e",
    "name": "PORTE-SCEAU",
    "hp": 34,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.46",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "basculeur",
    "rank": 51,
    "rankLabel": "51e",
    "name": "BASCULEUR",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.46",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "clairon",
    "rank": 52,
    "rankLabel": "52e",
    "name": "CLAIRON",
    "hp": 28,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.46",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "repiqueur",
    "rank": 53,
    "rankLabel": "53e",
    "name": "REPIQUEUR",
    "hp": 26,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.47",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "clou",
    "rank": 55,
    "rankLabel": "55e",
    "name": "LE CLOU",
    "hp": 22,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.47",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "coulee",
    "rank": 60,
    "rankLabel": "60e",
    "name": "LA COULÉE",
    "hp": 70,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.48",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "repeteur",
    "rank": 61,
    "rankLabel": "61e",
    "name": "LE RÉPÉTEUR",
    "hp": 30,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.51",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "miroir",
    "rank": 67,
    "rankLabel": "67e",
    "name": "LE MIROIR",
    "hp": 34,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.54",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "loupe",
    "rank": 68,
    "rankLabel": "68e",
    "name": "LA LOUPE",
    "hp": 40,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.54",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "boutoir",
    "rank": 73,
    "rankLabel": "73e",
    "name": "LE BOUTOIR",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.59",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ronde",
    "rank": 74,
    "rankLabel": "74e",
    "name": "LA RONDE",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.59",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "mortier",
    "rank": 75,
    "rankLabel": "75e",
    "name": "LE MORTIER",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.60",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "chantre",
    "rank": 76,
    "rankLabel": "76e",
    "name": "LE CHANTRE",
    "hp": 42,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.60",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "rodeur",
    "rank": 77,
    "rankLabel": "77e",
    "name": "LE RODEUR",
    "hp": 40,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.61",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "phare",
    "rank": 78,
    "rankLabel": "78e",
    "name": "LE PHARE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.61",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "pivot",
    "rank": 79,
    "rankLabel": "79e",
    "name": "LE PIVOT",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.63",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "entrave",
    "rank": 80,
    "rankLabel": "80e",
    "name": "L’ENTRAVE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.63",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "echo",
    "rank": 81,
    "rankLabel": "81e",
    "name": "L’ÉCHO",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.64",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ecueil",
    "rank": 82,
    "rankLabel": "82e",
    "name": "L’ÉCUEIL",
    "hp": 56,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.64",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "pisteur",
    "rank": 83,
    "rankLabel": "83e",
    "name": "LE PISTEUR",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.65",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "eventail",
    "rank": 84,
    "rankLabel": "84e",
    "name": "L’ÉVENTAIL",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.65",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "aureole",
    "rank": 85,
    "rankLabel": "85e",
    "name": "L’AURÉOLE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.66",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "devin",
    "rank": 86,
    "rankLabel": "86e",
    "name": "LE DEVIN",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.66",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "projecteur",
    "rank": 87,
    "rankLabel": "87e",
    "name": "LE PROJECTEUR",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.67",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "vitrail",
    "rank": 88,
    "rankLabel": "88e",
    "name": "LE VITRAIL",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.67",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bucher",
    "rank": 89,
    "rankLabel": "89e",
    "name": "LE BÛCHER",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.68",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "dedouble",
    "rank": 90,
    "rankLabel": "90e",
    "name": "LE DÉDOUBLÉ",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.68",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "trappe",
    "rank": 91,
    "rankLabel": "91e",
    "name": "LA TRAPPE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.69",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "tourniquet",
    "rank": 92,
    "rankLabel": "92e",
    "name": "LE TOURNIQUET",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.69",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "glu",
    "rank": 93,
    "rankLabel": "93e",
    "name": "LA GLU",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.70",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "verglas",
    "rank": 94,
    "rankLabel": "94e",
    "name": "LE VERGLAS",
    "hp": 38,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.72",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "voute",
    "rank": 95,
    "rankLabel": "95e",
    "name": "LA VOÛTE",
    "hp": 34,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.72",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "crible",
    "rank": 96,
    "rankLabel": "96e",
    "name": "LE CRIBLE",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.73",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "entonnoir",
    "rank": 97,
    "rankLabel": "97e",
    "name": "L’ENTONNOIR",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.73",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bride",
    "rank": 98,
    "rankLabel": "98e",
    "name": "LA BRIDE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.74",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "chapelle",
    "rank": 99,
    "rankLabel": "99e",
    "name": "LA CHAPELLE",
    "hp": 56,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.74",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "etau",
    "rank": 100,
    "rankLabel": "100e",
    "name": "L’ÉTAU",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.75",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "argus",
    "rank": 101,
    "rankLabel": "101e",
    "name": "L’ARGUS",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.75",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ciseaux",
    "rank": 102,
    "rankLabel": "102e",
    "name": "LES CISEAUX",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.76",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "girandole",
    "rank": 103,
    "rankLabel": "103e",
    "name": "LA GIRANDOLE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.76",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "niche",
    "rank": 104,
    "rankLabel": "104e",
    "name": "LA NICHE",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.77",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "basilic",
    "rank": 105,
    "rankLabel": "105e",
    "name": "LE BASILIC",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.77",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ressac",
    "rank": 106,
    "rankLabel": "106e",
    "name": "LE RESSAC",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.78",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "etreinte",
    "rank": 107,
    "rankLabel": "107e",
    "name": "L’ÉTREINTE",
    "hp": 56,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.78",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "siphon",
    "rank": 108,
    "rankLabel": "108e",
    "name": "LE SIPHON",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.79",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "tison",
    "rank": 109,
    "rankLabel": "109e",
    "name": "LE TISON",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.79",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "filet",
    "rank": 110,
    "rankLabel": "110e",
    "name": "LE FILET",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.80",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "van",
    "rank": 111,
    "rankLabel": "111e",
    "name": "LE VAN",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.80",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "seve",
    "rank": 112,
    "rankLabel": "112e",
    "name": "LA SÈVE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.81",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "etoupe",
    "rank": 113,
    "rankLabel": "113e",
    "name": "L’ÉTOUPE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.81",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "secousse",
    "rank": 114,
    "rankLabel": "114e",
    "name": "LA SECOUSSE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.82",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "muet",
    "rank": 115,
    "rankLabel": "115e",
    "name": "LE MUET",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.82",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "lice",
    "rank": 116,
    "rankLabel": "116e",
    "name": "LA LICE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.83",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "boulet",
    "rank": 117,
    "rankLabel": "117e",
    "name": "LE BOULET",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.83",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "meneur",
    "rank": 118,
    "rankLabel": "118e",
    "name": "LE MENEUR",
    "hp": 42,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.83",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "planton",
    "rank": 119,
    "rankLabel": "119e",
    "name": "LE PLANTON",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.84",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "charognard",
    "rank": 120,
    "rankLabel": "120e",
    "name": "LE CHAROGNARD",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.84",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "feinte",
    "rank": 121,
    "rankLabel": "121e",
    "name": "LA FEINTE",
    "hp": 45,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.84",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "rancune",
    "rank": 122,
    "rankLabel": "122e",
    "name": "LA RANCUNE",
    "hp": 47,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.85",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "dime",
    "rank": 123,
    "rankLabel": "123e",
    "name": "LA DÎME",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.85",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "cortege",
    "rank": 124,
    "rankLabel": "124e",
    "name": "LE CORTÈGE",
    "hp": 49,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.85",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "poigne",
    "rank": 125,
    "rankLabel": "125e",
    "name": "LA POIGNE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.86",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "palet",
    "rank": 126,
    "rankLabel": "126e",
    "name": "LE PALET",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.86",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "nourrice",
    "rank": 127,
    "rankLabel": "127e",
    "name": "LA NOURRICE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.86",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "faraud",
    "rank": 128,
    "rankLabel": "128e",
    "name": "LE FARAUD",
    "hp": 45,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.87",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "bielle",
    "rank": 129,
    "rankLabel": "129e",
    "name": "LA BIELLE",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.87",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "coulis",
    "rank": 130,
    "rankLabel": "130e",
    "name": "LE COULIS",
    "hp": 49,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.87",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "repons",
    "rank": 131,
    "rankLabel": "131e",
    "name": "LE RÉPONS",
    "hp": 47,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.88",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "declic",
    "rank": 132,
    "rankLabel": "132e",
    "name": "LE DÉCLIC",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.88",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "avance",
    "rank": 133,
    "rankLabel": "133e",
    "name": "L’AVANCE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.88",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "eteint",
    "rank": 134,
    "rankLabel": "134e",
    "name": "L’ÉTEINT",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.89",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "revenant",
    "rank": 135,
    "rankLabel": "135e",
    "name": "LE REVENANT",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.89",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "calque",
    "rank": 136,
    "rankLabel": "136e",
    "name": "LE CALQUE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.89",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "baillant",
    "rank": 137,
    "rankLabel": "137e",
    "name": "LE BÂILLANT",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.90",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "vrille",
    "rank": 138,
    "rankLabel": "138e",
    "name": "LA VRILLE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.90",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "renvoi",
    "rank": 139,
    "rankLabel": "139e",
    "name": "LE RENVOI",
    "hp": 42,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.90",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "rale",
    "rank": 140,
    "rankLabel": "140e",
    "name": "LE RÂLE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.91",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "unique",
    "rank": 141,
    "rankLabel": "141e",
    "name": "L’UNIQUE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.91",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "laminoir",
    "rank": 142,
    "rankLabel": "142e",
    "name": "LE LAMINOIR",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.91",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "gueuse",
    "rank": 143,
    "rankLabel": "143e",
    "name": "LA GUEUSE",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.92",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "carreau",
    "rank": 144,
    "rankLabel": "144e",
    "name": "LE CARREAU",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.92",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "blinde",
    "rank": 145,
    "rankLabel": "145e",
    "name": "LE BLINDEUR",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.92",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "nasse",
    "rank": 146,
    "rankLabel": "146e",
    "name": "LA NASSE",
    "hp": 52,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.93",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "amorce",
    "rank": 147,
    "rankLabel": "147e",
    "name": "L’AMORCE",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 5,
    "wave": "v1.93",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "contretemps",
    "rank": 148,
    "rankLabel": "148e",
    "name": "LE CONTRETEMPS",
    "hp": 56,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.93",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "vigie",
    "rank": 149,
    "rankLabel": "149e",
    "name": "LA VIGIE",
    "hp": 44,
    "survivalWave": 12,
    "fromChapter": 0,
    "wave": "v1.94",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "cendre",
    "rank": 150,
    "rankLabel": "150e",
    "name": "LA CENDRE",
    "hp": 50,
    "survivalWave": 12,
    "fromChapter": 2,
    "wave": "v1.94",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "guetapens",
    "rank": 151,
    "rankLabel": "151e",
    "name": "LE GUET-APENS",
    "hp": 54,
    "survivalWave": 12,
    "fromChapter": 6,
    "wave": "v1.94",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "coffre",
    "rank": 152,
    "rankLabel": "152e",
    "name": "LE COFFRE",
    "hp": 48,
    "survivalWave": 12,
    "fromChapter": 1,
    "wave": "v1.95",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "glas",
    "rank": 153,
    "rankLabel": "153e",
    "name": "LE GLAS",
    "hp": 46,
    "survivalWave": 12,
    "fromChapter": 3,
    "wave": "v1.95",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "pantheon",
    "rank": 154,
    "rankLabel": "154e",
    "name": "LE PANTHÉON",
    "hp": 56,
    "survivalWave": 12,
    "fromChapter": 4,
    "wave": "v1.95",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "persienne",
    "rank": 155,
    "rankLabel": "155e",
    "name": "LA PERSIENNE",
    "hp": 50,
    "survivalWave": 13,
    "fromChapter": 0,
    "wave": "v1.96",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "montee",
    "rank": 156,
    "rankLabel": "156e",
    "name": "LA MONTÉE",
    "hp": 54,
    "survivalWave": 13,
    "fromChapter": 4,
    "wave": "v1.96",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "sifflet",
    "rank": 157,
    "rankLabel": "157e",
    "name": "LE SIFFLET",
    "hp": 46,
    "survivalWave": 13,
    "fromChapter": 5,
    "wave": "v1.96",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "gemeau",
    "rank": 29,
    "rankLabel": "29e",
    "name": "GÉMEAU",
    "hp": 30,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.27",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "ouvreur",
    "rank": 30,
    "rankLabel": "30e",
    "name": "OUVREUR",
    "hp": 34,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.27",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "epine",
    "rank": 31,
    "rankLabel": "31e",
    "name": "ÉPINE",
    "hp": 26,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.27",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "nocturne",
    "rank": 32,
    "rankLabel": "32e",
    "name": "NOCTURNE",
    "hp": 22,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.27",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "marteleur",
    "rank": 42,
    "rankLabel": "42e",
    "name": "MARTELEUR",
    "hp": 52,
    "survivalWave": 14,
    "fromChapter": 4,
    "wave": "v1.42",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "crocheteur",
    "rank": 48,
    "rankLabel": "48e",
    "name": "CROCHETEUR",
    "hp": 36,
    "survivalWave": 14,
    "fromChapter": 3,
    "wave": "v1.44",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "soufflerie",
    "rank": 54,
    "rankLabel": "54e",
    "name": "LA SOUFFLERIE",
    "hp": 48,
    "survivalWave": 14,
    "fromChapter": 1,
    "wave": "v1.47",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "tisserand",
    "rank": 56,
    "rankLabel": "56e",
    "name": "LE TISSERAND",
    "hp": 56,
    "survivalWave": 14,
    "fromChapter": 3,
    "wave": "v1.47",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "prieure",
    "rank": 57,
    "rankLabel": "57e",
    "name": "LA PRIEURE",
    "hp": 34,
    "survivalWave": 14,
    "fromChapter": 4,
    "wave": "v1.48",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "volant",
    "rank": 58,
    "rankLabel": "58e",
    "name": "LE VOLANT",
    "hp": 62,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.48",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "perforateur",
    "rank": 62,
    "rankLabel": "62e",
    "name": "LE PERFORATEUR",
    "hp": 30,
    "survivalWave": 14,
    "fromChapter": 4,
    "wave": "v1.51",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "accumulateur",
    "rank": 63,
    "rankLabel": "63e",
    "name": "L’ACCUMULATEUR",
    "hp": 34,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.51",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "balayeur",
    "rank": 65,
    "rankLabel": "65e",
    "name": "LE BALAYEUR",
    "hp": 36,
    "survivalWave": 14,
    "fromChapter": 5,
    "wave": "v1.53",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "sceleur",
    "rank": 59,
    "rankLabel": "59e",
    "name": "LE SCELLEUR",
    "hp": 42,
    "survivalWave": 16,
    "fromChapter": 6,
    "wave": "v1.48",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "graveur",
    "rank": 64,
    "rankLabel": "64e",
    "name": "LE GRAVEUR",
    "hp": 36,
    "survivalWave": 16,
    "fromChapter": 6,
    "wave": "v1.51",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "cloison",
    "rank": 66,
    "rankLabel": "66e",
    "name": "LA CLOISON",
    "hp": 38,
    "survivalWave": 16,
    "fromChapter": 6,
    "wave": "v1.53",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "peseor",
    "rank": 69,
    "rankLabel": "69e",
    "name": "LE PESE-OR",
    "hp": 38,
    "survivalWave": 16,
    "fromChapter": 4,
    "wave": "v1.55",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "soupape",
    "rank": 70,
    "rankLabel": "70e",
    "name": "LA SOUPAPE",
    "hp": 44,
    "survivalWave": 16,
    "fromChapter": 5,
    "wave": "v1.55",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "enrayeur",
    "rank": 71,
    "rankLabel": "71e",
    "name": "L’ENRAYEUR",
    "hp": 40,
    "survivalWave": 18,
    "fromChapter": 6,
    "wave": "v1.58",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  },
  {
    "type": "suintement",
    "rank": 72,
    "rankLabel": "72e",
    "name": "LE SUINTEMENT",
    "hp": 48,
    "survivalWave": 18,
    "fromChapter": 3,
    "wave": "v1.58",
    "placement": "Tirage aléatoire du réservoir de Survie (survivalPool)"
  }
];

/** Vagues d'ajout des espèces (champ wave de enemyRoster.ts ; absent = v1.16 pour une espèce nouvelle). */
export const SPECIES_WAVES: { wave: string; count: number; species: string[] }[] = [
  {
    "wave": "v1.16",
    "count": 5,
    "species": [
      "GUÊPE",
      "MARTYR",
      "BALISTE",
      "BÉLIER",
      "TISSEUR"
    ]
  },
  {
    "wave": "v1.18",
    "count": 2,
    "species": [
      "BOMBARDIER",
      "LAMEUR"
    ]
  },
  {
    "wave": "v1.21",
    "count": 2,
    "species": [
      "MINEUR",
      "BOBINE"
    ]
  },
  {
    "wave": "v1.22",
    "count": 4,
    "species": [
      "FOUISSEUR",
      "SOSIE",
      "AIMANT",
      "CARILLON"
    ]
  },
  {
    "wave": "v1.24",
    "count": 1,
    "species": [
      "FONDEUR"
    ]
  },
  {
    "wave": "v1.26",
    "count": 4,
    "species": [
      "HARPON",
      "PENDU",
      "RICOCHEUR",
      "PAVIOS"
    ]
  },
  {
    "wave": "v1.27",
    "count": 4,
    "species": [
      "GÉMEAU",
      "OUVREUR",
      "ÉPINE",
      "NOCTURNE"
    ]
  },
  {
    "wave": "v1.29",
    "count": 4,
    "species": [
      "RAFALE",
      "SOURICIÈRE",
      "BOUCLIER",
      "SOUFFLET"
    ]
  },
  {
    "wave": "v1.31",
    "count": 2,
    "species": [
      "JOUTEUR",
      "JETEUR"
    ]
  },
  {
    "wave": "v1.32",
    "count": 2,
    "species": [
      "REMPART",
      "VENTOUSE"
    ]
  },
  {
    "wave": "v1.42",
    "count": 2,
    "species": [
      "SOUDEUR",
      "MARTELEUR"
    ]
  },
  {
    "wave": "v1.43",
    "count": 3,
    "species": [
      "BONDISSEUR",
      "LUCARNE",
      "TENAILLE"
    ]
  },
  {
    "wave": "v1.44",
    "count": 3,
    "species": [
      "GUETTEUR",
      "BOURRON",
      "CROCHETEUR"
    ]
  },
  {
    "wave": "v1.46",
    "count": 4,
    "species": [
      "RIVETEUR",
      "PORTE-SCEAU",
      "BASCULEUR",
      "CLAIRON"
    ]
  },
  {
    "wave": "v1.47",
    "count": 4,
    "species": [
      "REPIQUEUR",
      "LA SOUFFLERIE",
      "LE CLOU",
      "LE TISSERAND"
    ]
  },
  {
    "wave": "v1.48",
    "count": 4,
    "species": [
      "LA PRIEURE",
      "LE VOLANT",
      "LE SCELLEUR",
      "LA COULÉE"
    ]
  },
  {
    "wave": "v1.51",
    "count": 4,
    "species": [
      "LE RÉPÉTEUR",
      "LE PERFORATEUR",
      "L’ACCUMULATEUR",
      "LE GRAVEUR"
    ]
  },
  {
    "wave": "v1.53",
    "count": 2,
    "species": [
      "LE BALAYEUR",
      "LA CLOISON"
    ]
  },
  {
    "wave": "v1.54",
    "count": 2,
    "species": [
      "LE MIROIR",
      "LA LOUPE"
    ]
  },
  {
    "wave": "v1.55",
    "count": 2,
    "species": [
      "LE PESE-OR",
      "LA SOUPAPE"
    ]
  },
  {
    "wave": "v1.58",
    "count": 2,
    "species": [
      "L’ENRAYEUR",
      "LE SUINTEMENT"
    ]
  },
  {
    "wave": "v1.59",
    "count": 2,
    "species": [
      "LE BOUTOIR",
      "LA RONDE"
    ]
  },
  {
    "wave": "v1.60",
    "count": 2,
    "species": [
      "LE MORTIER",
      "LE CHANTRE"
    ]
  },
  {
    "wave": "v1.61",
    "count": 2,
    "species": [
      "LE RODEUR",
      "LE PHARE"
    ]
  },
  {
    "wave": "v1.63",
    "count": 2,
    "species": [
      "LE PIVOT",
      "L’ENTRAVE"
    ]
  },
  {
    "wave": "v1.64",
    "count": 2,
    "species": [
      "L’ÉCHO",
      "L’ÉCUEIL"
    ]
  },
  {
    "wave": "v1.65",
    "count": 2,
    "species": [
      "LE PISTEUR",
      "L’ÉVENTAIL"
    ]
  },
  {
    "wave": "v1.66",
    "count": 2,
    "species": [
      "L’AURÉOLE",
      "LE DEVIN"
    ]
  },
  {
    "wave": "v1.67",
    "count": 2,
    "species": [
      "LE PROJECTEUR",
      "LE VITRAIL"
    ]
  },
  {
    "wave": "v1.68",
    "count": 2,
    "species": [
      "LE BÛCHER",
      "LE DÉDOUBLÉ"
    ]
  },
  {
    "wave": "v1.69",
    "count": 2,
    "species": [
      "LA TRAPPE",
      "LE TOURNIQUET"
    ]
  },
  {
    "wave": "v1.70",
    "count": 1,
    "species": [
      "LA GLU"
    ]
  },
  {
    "wave": "v1.72",
    "count": 2,
    "species": [
      "LE VERGLAS",
      "LA VOÛTE"
    ]
  },
  {
    "wave": "v1.73",
    "count": 2,
    "species": [
      "LE CRIBLE",
      "L’ENTONNOIR"
    ]
  },
  {
    "wave": "v1.74",
    "count": 2,
    "species": [
      "LA BRIDE",
      "LA CHAPELLE"
    ]
  },
  {
    "wave": "v1.75",
    "count": 2,
    "species": [
      "L’ÉTAU",
      "L’ARGUS"
    ]
  },
  {
    "wave": "v1.76",
    "count": 2,
    "species": [
      "LES CISEAUX",
      "LA GIRANDOLE"
    ]
  },
  {
    "wave": "v1.77",
    "count": 2,
    "species": [
      "LA NICHE",
      "LE BASILIC"
    ]
  },
  {
    "wave": "v1.78",
    "count": 2,
    "species": [
      "LE RESSAC",
      "L’ÉTREINTE"
    ]
  },
  {
    "wave": "v1.79",
    "count": 2,
    "species": [
      "LE SIPHON",
      "LE TISON"
    ]
  },
  {
    "wave": "v1.80",
    "count": 2,
    "species": [
      "LE FILET",
      "LE VAN"
    ]
  },
  {
    "wave": "v1.81",
    "count": 2,
    "species": [
      "LA SÈVE",
      "L’ÉTOUPE"
    ]
  },
  {
    "wave": "v1.82",
    "count": 2,
    "species": [
      "LA SECOUSSE",
      "LE MUET"
    ]
  },
  {
    "wave": "v1.83",
    "count": 3,
    "species": [
      "LA LICE",
      "LE BOULET",
      "LE MENEUR"
    ]
  },
  {
    "wave": "v1.84",
    "count": 3,
    "species": [
      "LE PLANTON",
      "LE CHAROGNARD",
      "LA FEINTE"
    ]
  },
  {
    "wave": "v1.85",
    "count": 3,
    "species": [
      "LA RANCUNE",
      "LA DÎME",
      "LE CORTÈGE"
    ]
  },
  {
    "wave": "v1.86",
    "count": 3,
    "species": [
      "LA POIGNE",
      "LE PALET",
      "LA NOURRICE"
    ]
  },
  {
    "wave": "v1.87",
    "count": 3,
    "species": [
      "LE FARAUD",
      "LA BIELLE",
      "LE COULIS"
    ]
  },
  {
    "wave": "v1.88",
    "count": 3,
    "species": [
      "LE RÉPONS",
      "LE DÉCLIC",
      "L’AVANCE"
    ]
  },
  {
    "wave": "v1.89",
    "count": 3,
    "species": [
      "L’ÉTEINT",
      "LE REVENANT",
      "LE CALQUE"
    ]
  },
  {
    "wave": "v1.90",
    "count": 3,
    "species": [
      "LE BÂILLANT",
      "LA VRILLE",
      "LE RENVOI"
    ]
  },
  {
    "wave": "v1.91",
    "count": 3,
    "species": [
      "LE RÂLE",
      "L’UNIQUE",
      "LE LAMINOIR"
    ]
  },
  {
    "wave": "v1.92",
    "count": 3,
    "species": [
      "LA GUEUSE",
      "LE CARREAU",
      "LE BLINDEUR"
    ]
  },
  {
    "wave": "v1.93",
    "count": 3,
    "species": [
      "LA NASSE",
      "L’AMORCE",
      "LE CONTRETEMPS"
    ]
  },
  {
    "wave": "v1.94",
    "count": 3,
    "species": [
      "LA VIGIE",
      "LA CENDRE",
      "LE GUET-APENS"
    ]
  },
  {
    "wave": "v1.95",
    "count": 3,
    "species": [
      "LE COFFRE",
      "LE GLAS",
      "LE PANTHÉON"
    ]
  },
  {
    "wave": "v1.96",
    "count": 3,
    "species": [
      "LA PERSIENNE",
      "LA MONTÉE",
      "LE SIFFLET"
    ]
  }
];

export const SPECIES_WAVES_TOTALS = {
  "documented": 147,
  "undocumented": 10,
  "waves": 57
};

/** Espèces historiques sans vague d'ajout documentée dans enemyRoster.ts. */
export const SPECIES_WAVE_UNDOCUMENTED: string[] = [
  "FILTH",
  "STRAY",
  "SCHISM",
  "STREETCLEANER",
  "MALICIOUS FACE",
  "CERBERUS",
  "SOLDIER",
  "DRONE",
  "SENTRY",
  "CROISÉ"
];

/** Réservoir survivalPool(wave) de game.ts, évalué vague par vague (vague 1 à 40). */
export const SURVIVAL_POOL_INFO = {
  "wave1": [
    "FILTH",
    "STRAY",
    "SCHISM"
  ],
  "wave1Types": [
    "filth",
    "stray",
    "schism"
  ],
  "union": 157,
  "unionAllRoster": true,
  "unknownInPool": []
};
