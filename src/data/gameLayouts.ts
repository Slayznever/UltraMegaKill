// Table des dispositions de salle lue dans game-src/src/game/level/level.ts
// (ROOM_LAYOUT_NAMES, roomLayoutFor, roomLayoutLabel, LEVEL_META) par scripts/generate-layouts.mjs.
// Ne pas importer level.ts directement ici : il importe three, absent du build CI du guide.

export interface GameLayout {
  id: string;
  name: string;
  /** Codes des niveaux où roomLayoutFor rend cette disposition (hors salle historique du slot 0). */
  levels: string[];
}

export const GAME_LAYOUT_NAMES: Record<string, string> = {
  "standard": "SALLE OUVERTE",
  "piliers": "PILIERS",
  "couloir": "COULOIR CENTRAL",
  "galerie": "GALERIES SURÉLEVÉES",
  "machinerie": "MACHINERIE CENTRALE",
  "cables": "CHICANE DES CÂBLES",
  "coffres": "SALLE DES COFFRES",
  "forges": "LIGNE DES FORGES",
  "ilots": "ÎLOTS SÉPARÉS",
  "colonnade": "COLONNADE CENTRALE",
  "passages": "PASSAGES DE CUIVRE",
  "herses": "HERSES DE CUIVRE",
  "machoires": "MÂCHOIRES DE PIERRE",
  "turbines": "TURBINES JUMELLES",
  "engrenages": "ENGRENAGES DE CUIVRE",
  "nef": "NEF DES GALERIES",
  "cour": "COUR DES PILIERS",
  "cuves": "HALLE AUX CUVES",
  "puits": "PUITS DES PASSERELLES",
  "rotonde": "ROTONDE DES STATUES",
  "conduites": "GALERIES DE CONDUITES",
  "jube": "JUBÉ DES ORANTS",
  "tremie": "TRÉMIE DES ROUAGES",
  "pont": "PONT DE CUIVRE",
  "cloches": "CLOCHES DE BASALTE",
  "terrasses": "TERRASSES DE MARBRE",
  "estrade": "ESTRADE DES NOYÉS",
  "martyrs": "COULOIR DES MARTYRS",
  "remparts": "REMPARTS CROISÉS",
  "belvedere": "BELVÉDÈRE SUR PILOTIS",
  "amphitheatre": "L’AMPHITHÉÂTRE",
  "bastion": "LE BASTION",
  "dedale": "LE DÉDALE",
  "arete": "L’ARÊTE",
  "enclume": "L’ENCLUME",
  "cage": "LA CAGE",
  "cloitre": "LE CLOÎTRE",
  "echiquier": "L’ÉCHIQUIER",
  "peigne": "LE PEIGNE",
  "calvaire": "LE CALVAIRE",
  "orgues": "LES ORGUES",
  "stalles": "LES STALLES",
  "diagonale": "LA DIAGONALE",
  "tirebouchon": "LE TIRE-BOUCHON",
  "ratelier": "LE RÂTELIER",
  "croisillon": "LE CROISILLON",
  "reduit": "LE RÉDUIT",
  "cirque": "LE CIRQUE",
  "chas": "LE CHAS",
  "gradin": "LE GRADIN",
  "carrefour": "LE CARREFOUR",
  "trepied": "LE TRÉPIED",
  "clef": "LA CLEF",
  "cadran": "LE CADRAN",
  "passerelle": "LA PASSERELLE",
  "chariot": "LE CHARIOT",
  "voie": "LA VOIE",
  "bascule": "LA BASCULE",
  "meurtriere": "LA MEURTRIÈRE",
  "cenotaphe": "LE CÉNOTAPHE",
  "chandelier": "LE CHANDELIER",
  "citerne": "LA CITERNE"
};

export const GAME_LAYOUT_COUNT = 62;

export const GAME_LAYOUTS: GameLayout[] = [
  {
    "id": "standard",
    "name": "SALLE OUVERTE",
    "levels": []
  },
  {
    "id": "piliers",
    "name": "PILIERS",
    "levels": []
  },
  {
    "id": "couloir",
    "name": "COULOIR CENTRAL",
    "levels": []
  },
  {
    "id": "galerie",
    "name": "GALERIES SURÉLEVÉES",
    "levels": []
  },
  {
    "id": "machinerie",
    "name": "MACHINERIE CENTRALE",
    "levels": [
      "6-06"
    ]
  },
  {
    "id": "cables",
    "name": "CHICANE DES CÂBLES",
    "levels": []
  },
  {
    "id": "coffres",
    "name": "SALLE DES COFFRES",
    "levels": []
  },
  {
    "id": "forges",
    "name": "LIGNE DES FORGES",
    "levels": []
  },
  {
    "id": "ilots",
    "name": "ÎLOTS SÉPARÉS",
    "levels": []
  },
  {
    "id": "colonnade",
    "name": "COLONNADE CENTRALE",
    "levels": []
  },
  {
    "id": "passages",
    "name": "PASSAGES DE CUIVRE",
    "levels": []
  },
  {
    "id": "herses",
    "name": "HERSES DE CUIVRE",
    "levels": []
  },
  {
    "id": "machoires",
    "name": "MÂCHOIRES DE PIERRE",
    "levels": [
      "1-07",
      "2-04"
    ]
  },
  {
    "id": "turbines",
    "name": "TURBINES JUMELLES",
    "levels": []
  },
  {
    "id": "engrenages",
    "name": "ENGRENAGES DE CUIVRE",
    "levels": [
      "7-05"
    ]
  },
  {
    "id": "nef",
    "name": "NEF DES GALERIES",
    "levels": [
      "1-04"
    ]
  },
  {
    "id": "cour",
    "name": "COUR DES PILIERS",
    "levels": [
      "4-09"
    ]
  },
  {
    "id": "cuves",
    "name": "HALLE AUX CUVES",
    "levels": [
      "2-08",
      "3-04"
    ]
  },
  {
    "id": "puits",
    "name": "PUITS DES PASSERELLES",
    "levels": [
      "1-06"
    ]
  },
  {
    "id": "rotonde",
    "name": "ROTONDE DES STATUES",
    "levels": [
      "5-08"
    ]
  },
  {
    "id": "conduites",
    "name": "GALERIES DE CONDUITES",
    "levels": [
      "6-04"
    ]
  },
  {
    "id": "jube",
    "name": "JUBÉ DES ORANTS",
    "levels": [
      "5-07"
    ]
  },
  {
    "id": "tremie",
    "name": "TRÉMIE DES ROUAGES",
    "levels": [
      "6-02"
    ]
  },
  {
    "id": "pont",
    "name": "PONT DE CUIVRE",
    "levels": []
  },
  {
    "id": "cloches",
    "name": "CLOCHES DE BASALTE",
    "levels": [
      "4-04",
      "4-07"
    ]
  },
  {
    "id": "terrasses",
    "name": "TERRASSES DE MARBRE",
    "levels": [
      "5-03"
    ]
  },
  {
    "id": "estrade",
    "name": "ESTRADE DES NOYÉS",
    "levels": [
      "4-06"
    ]
  },
  {
    "id": "martyrs",
    "name": "COULOIR DES MARTYRS",
    "levels": [
      "5-02"
    ]
  },
  {
    "id": "remparts",
    "name": "REMPARTS CROISÉS",
    "levels": [
      "3-05"
    ]
  },
  {
    "id": "belvedere",
    "name": "BELVÉDÈRE SUR PILOTIS",
    "levels": [
      "1-08",
      "2-03"
    ]
  },
  {
    "id": "amphitheatre",
    "name": "L’AMPHITHÉÂTRE",
    "levels": [
      "2-05"
    ]
  },
  {
    "id": "bastion",
    "name": "LE BASTION",
    "levels": [
      "1-05"
    ]
  },
  {
    "id": "dedale",
    "name": "LE DÉDALE",
    "levels": [
      "2-06"
    ]
  },
  {
    "id": "arete",
    "name": "L’ARÊTE",
    "levels": [
      "1-03"
    ]
  },
  {
    "id": "enclume",
    "name": "L’ENCLUME",
    "levels": [
      "2-07"
    ]
  },
  {
    "id": "cage",
    "name": "LA CAGE",
    "levels": [
      "4-05",
      "6-03"
    ]
  },
  {
    "id": "cloitre",
    "name": "LE CLOÎTRE",
    "levels": [
      "1-09",
      "6-09"
    ]
  },
  {
    "id": "echiquier",
    "name": "L’ÉCHIQUIER",
    "levels": [
      "3-06",
      "5-05"
    ]
  },
  {
    "id": "peigne",
    "name": "LE PEIGNE",
    "levels": [
      "2-10",
      "6-10"
    ]
  },
  {
    "id": "calvaire",
    "name": "LE CALVAIRE",
    "levels": [
      "4-08",
      "7-03"
    ]
  },
  {
    "id": "orgues",
    "name": "LES ORGUES",
    "levels": [
      "2-09",
      "6-07"
    ]
  },
  {
    "id": "stalles",
    "name": "LES STALLES",
    "levels": [
      "5-06"
    ]
  },
  {
    "id": "diagonale",
    "name": "LA DIAGONALE",
    "levels": [
      "4-10"
    ]
  },
  {
    "id": "tirebouchon",
    "name": "LE TIRE-BOUCHON",
    "levels": [
      "3-10"
    ]
  },
  {
    "id": "ratelier",
    "name": "LE RÂTELIER",
    "levels": [
      "3-09"
    ]
  },
  {
    "id": "croisillon",
    "name": "LE CROISILLON",
    "levels": [
      "5-09"
    ]
  },
  {
    "id": "reduit",
    "name": "LE RÉDUIT",
    "levels": []
  },
  {
    "id": "cirque",
    "name": "LE CIRQUE",
    "levels": [
      "4-03"
    ]
  },
  {
    "id": "chas",
    "name": "LE CHAS",
    "levels": [
      "7-08"
    ]
  },
  {
    "id": "gradin",
    "name": "LE GRADIN",
    "levels": [
      "4-02"
    ]
  },
  {
    "id": "carrefour",
    "name": "LE CARREFOUR",
    "levels": [
      "6-05"
    ]
  },
  {
    "id": "trepied",
    "name": "LE TRÉPIED",
    "levels": [
      "7-09"
    ]
  },
  {
    "id": "clef",
    "name": "LA CLEF",
    "levels": [
      "7-07"
    ]
  },
  {
    "id": "cadran",
    "name": "LE CADRAN",
    "levels": [
      "7-10"
    ]
  },
  {
    "id": "passerelle",
    "name": "LA PASSERELLE",
    "levels": [
      "5-10",
      "6-08"
    ]
  },
  {
    "id": "chariot",
    "name": "LE CHARIOT",
    "levels": [
      "3-03",
      "3-07"
    ]
  },
  {
    "id": "voie",
    "name": "LA VOIE",
    "levels": [
      "3-02"
    ]
  },
  {
    "id": "bascule",
    "name": "LA BASCULE",
    "levels": [
      "7-04"
    ]
  },
  {
    "id": "meurtriere",
    "name": "LA MEURTRIÈRE",
    "levels": [
      "7-06"
    ]
  },
  {
    "id": "cenotaphe",
    "name": "LE CÉNOTAPHE",
    "levels": [
      "1-02",
      "1-10"
    ]
  },
  {
    "id": "chandelier",
    "name": "LE CHANDELIER",
    "levels": [
      "3-08",
      "5-04"
    ]
  },
  {
    "id": "citerne",
    "name": "LA CITERNE",
    "levels": [
      "2-02",
      "7-02"
    ]
  }
];

export const GAME_LEVELS_PER_CHAPTER = 10;
