// Table « Où trouver chaque espèce » lue dans game-src par scripts/generate-species-levels.mjs.
// Sources : game-src/src/game/level/level.ts (generatedSpawns, cartes V14x_FORCED à V172_FORCED_GLU_VOUTE),
// game-src/src/game/game.ts (HANDCRAFTED_SPAWNS, HARDCODED_EXTRAS, survivalPool),
// game-src/src/game/levels.ts (LEVEL_META) et game-src/src/game/enemyRoster.ts (les 157 espèces, PV).
// Ne rien modifier à la main ici : relancer le script.

export interface SpeciesLevelRow {
  type: string;
  name: string;
  hp: number;
  /** Niveaux où une carte V14x_FORCED (level.ts) impose l'espèce (emplacement forcé). */
  forcedLevels: string[];
  /** Niveaux où l'espèce est posée en dur hors carte forcée (HARDCODED_EXTRAS, HANDCRAFTED_SPAWNS de game.ts). */
  hardLevels: string[];
  /** Origine des présences en dur : HARDCODED_EXTRAS et/ou HANDCRAFTED_SPAWNS. */
  hardSources: string[];
  /** Niveaux dont le pool de chapitre et de palier (CHAPTER_POOLS, niveau n != 0) contient l'espèce. */
  poolLevels: string[];
  /** Niveaux dont la liste d'apparition réelle (spawnsForLevel, level.ts + game.ts) contient l'espèce au moins une fois. */
  spawnLevels: string[];
  /** Nombre d'apparitions de l'espèce dans les listes d'apparition des 70 niveaux. */
  spawnCount: number;
  /** Première vague de la Survie où survivalPool inclut l'espèce (0 = jamais). */
  survivalWave: number;
}

export const SPECIES_LEVELS_SOURCE = 'game-src/src/game/level/level.ts, game-src/src/game/game.ts (HANDCRAFTED_SPAWNS, HARDCODED_EXTRAS, survivalPool), game-src/src/game/enemyRoster.ts';

export const SPECIES_LEVELS: SpeciesLevelRow[] = [
  {
    "type": "filth",
    "name": "FILTH",
    "hp": 5,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-02",
      "1-03",
      "1-04",
      "1-05",
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-02",
      "2-03",
      "2-06",
      "2-07",
      "2-10",
      "3-02",
      "3-03",
      "3-04",
      "3-05",
      "4-02",
      "4-03"
    ],
    "spawnLevels": [
      "1-03",
      "1-06",
      "4-04"
    ],
    "spawnCount": 4,
    "survivalWave": 1
  },
  {
    "type": "stray",
    "name": "STRAY",
    "hp": 5,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-02",
      "1-03",
      "1-04",
      "1-05",
      "1-08",
      "1-09",
      "2-02",
      "2-03",
      "2-04",
      "2-05"
    ],
    "spawnLevels": [
      "1-08",
      "1-09"
    ],
    "spawnCount": 2,
    "survivalWave": 1
  },
  {
    "type": "schism",
    "name": "SCHISM",
    "hp": 10,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-02",
      "1-03",
      "1-04",
      "1-05",
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-02",
      "2-03",
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-10",
      "3-02",
      "3-03",
      "3-10",
      "4-02",
      "4-03",
      "4-08",
      "4-09",
      "4-10",
      "5-06",
      "5-07",
      "5-10",
      "6-06",
      "6-07",
      "6-10",
      "7-06",
      "7-07",
      "7-10"
    ],
    "spawnLevels": [
      "1-04",
      "1-06",
      "1-10",
      "2-10",
      "3-10",
      "4-08",
      "4-10",
      "6-06"
    ],
    "spawnCount": 11,
    "survivalWave": 1
  },
  {
    "type": "streetcleaner",
    "name": "STREETCLEANER",
    "hp": 14,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-04",
      "2-05",
      "2-08",
      "2-09",
      "2-10",
      "3-02",
      "3-03",
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-02",
      "4-03",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "1-09",
      "1-10",
      "2-09",
      "4-05"
    ],
    "spawnCount": 6,
    "survivalWave": 3
  },
  {
    "type": "malicious",
    "name": "MALICIOUS FACE",
    "hp": 24,
    "forcedLevels": [],
    "hardLevels": [
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-10",
      "2-08",
      "2-09",
      "2-10",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "1-10",
      "2-09",
      "3-06",
      "3-08",
      "4-01",
      "4-05",
      "4-07",
      "4-08",
      "4-09",
      "5-02",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-06",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09"
    ],
    "spawnCount": 22,
    "survivalWave": 6
  },
  {
    "type": "cerberus",
    "name": "CERBERUS",
    "hp": 45,
    "forcedLevels": [],
    "hardLevels": [
      "3-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-10",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "3-01",
      "4-01",
      "4-08",
      "4-10",
      "5-05"
    ],
    "spawnCount": 5,
    "survivalWave": 6
  },
  {
    "type": "soldier",
    "name": "SOLDIER",
    "hp": 12,
    "forcedLevels": [],
    "hardLevels": [
      "2-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-02",
      "2-03",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-02",
      "3-03",
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-02",
      "4-03",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "1-06",
      "1-08",
      "1-09",
      "2-01",
      "2-07",
      "2-08",
      "3-06",
      "3-08",
      "4-01",
      "4-06",
      "6-03",
      "6-06",
      "7-06",
      "7-10"
    ],
    "spawnCount": 15,
    "survivalWave": 3
  },
  {
    "type": "drone",
    "name": "DRONE",
    "hp": 4,
    "forcedLevels": [],
    "hardLevels": [
      "2-01",
      "3-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-04",
      "1-05",
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-04",
      "2-05",
      "2-08",
      "2-09",
      "3-04",
      "3-05",
      "3-08",
      "3-09",
      "3-10",
      "4-02",
      "4-03",
      "4-06",
      "4-07",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "1-06",
      "1-10",
      "2-01",
      "2-09",
      "3-01",
      "3-10",
      "4-01",
      "5-10",
      "6-10",
      "7-05",
      "7-06"
    ],
    "spawnCount": 12,
    "survivalWave": 3
  },
  {
    "type": "sentry",
    "name": "SENTRY",
    "hp": 18,
    "forcedLevels": [],
    "hardLevels": [
      "2-01",
      "3-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-08",
      "1-09",
      "1-10",
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "1-10",
      "2-01",
      "2-08",
      "2-10",
      "3-01",
      "3-09",
      "4-01",
      "4-05",
      "4-10",
      "6-06",
      "6-07"
    ],
    "spawnCount": 13,
    "survivalWave": 5
  },
  {
    "type": "croise",
    "name": "CROISÉ",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-06",
      "3-07",
      "3-08",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-09",
      "4-10",
      "5-04",
      "5-06",
      "5-07",
      "6-02",
      "6-03",
      "6-09",
      "6-10",
      "7-02",
      "7-06",
      "7-07",
      "7-10"
    ],
    "spawnCount": 20,
    "survivalWave": 8
  },
  {
    "type": "guepe",
    "name": "GUÊPE",
    "hp": 9,
    "forcedLevels": [],
    "hardLevels": [
      "2-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-04",
      "1-05",
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-02",
      "2-03",
      "2-04",
      "2-05",
      "2-08",
      "2-09",
      "2-10",
      "3-02",
      "3-03",
      "3-06",
      "3-07",
      "3-10",
      "4-02",
      "4-03",
      "4-06",
      "4-07",
      "4-10",
      "5-02",
      "5-03",
      "5-06",
      "5-07",
      "5-10",
      "6-02",
      "6-03",
      "6-06",
      "6-07",
      "6-10",
      "7-06",
      "7-07",
      "7-10"
    ],
    "spawnLevels": [
      "1-07",
      "1-09",
      "2-01",
      "3-06",
      "6-10"
    ],
    "spawnCount": 5,
    "survivalWave": 2
  },
  {
    "type": "martyr",
    "name": "MARTYR",
    "hp": 12,
    "forcedLevels": [],
    "hardLevels": [
      "3-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-02",
      "2-03",
      "2-06",
      "2-07",
      "2-10",
      "3-04",
      "3-05",
      "3-08",
      "3-09",
      "4-02",
      "4-03",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "5-02",
      "5-03",
      "5-06",
      "5-07",
      "6-02",
      "6-03",
      "6-06",
      "6-07",
      "7-06",
      "7-07"
    ],
    "spawnLevels": [
      "1-07",
      "1-10",
      "2-10",
      "3-01",
      "3-04",
      "4-08",
      "6-06"
    ],
    "spawnCount": 8,
    "survivalWave": 4
  },
  {
    "type": "ballista",
    "name": "BALISTE",
    "hp": 16,
    "forcedLevels": [],
    "hardLevels": [
      "2-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "1-10",
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "3-04",
      "3-05",
      "3-08",
      "3-09",
      "4-04",
      "4-05",
      "4-08",
      "4-09",
      "4-10",
      "5-04",
      "5-05",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "2-01",
      "2-08",
      "4-04",
      "5-05",
      "5-10"
    ],
    "spawnCount": 5,
    "survivalWave": 6
  },
  {
    "type": "belier",
    "name": "BÉLIER",
    "hp": 55,
    "forcedLevels": [],
    "hardLevels": [
      "3-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-04",
      "4-05",
      "4-08",
      "4-09",
      "4-10",
      "5-04",
      "5-05",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "2-09",
      "3-01",
      "3-09",
      "4-01",
      "4-08",
      "7-10"
    ],
    "spawnCount": 8,
    "survivalWave": 6
  },
  {
    "type": "tisseur",
    "name": "TISSEUR",
    "hp": 26,
    "forcedLevels": [],
    "hardLevels": [
      "3-01",
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "3-02",
      "3-03",
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-10",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-10",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "3-01",
      "4-01",
      "5-09",
      "7-06"
    ],
    "spawnCount": 4,
    "survivalWave": 8
  },
  {
    "type": "bombardier",
    "name": "BOMBARDIER",
    "hp": 20,
    "forcedLevels": [],
    "hardLevels": [
      "3-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-08",
      "4-09",
      "4-10",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "2-06",
      "2-07",
      "3-01",
      "3-06",
      "5-09",
      "6-10"
    ],
    "spawnCount": 7,
    "survivalWave": 5
  },
  {
    "type": "lameur",
    "name": "LAMEUR",
    "hp": 22,
    "forcedLevels": [],
    "hardLevels": [
      "4-01"
    ],
    "hardSources": [
      "HANDCRAFTED_SPAWNS"
    ],
    "poolLevels": [
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "4-08",
      "4-09",
      "4-10",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "3-09",
      "4-01",
      "4-10",
      "5-08",
      "6-06",
      "6-07",
      "7-10"
    ],
    "spawnCount": 9,
    "survivalWave": 7
  },
  {
    "type": "mineur",
    "name": "MINEUR",
    "hp": 16,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "2-08",
      "2-09",
      "2-10"
    ],
    "spawnLevels": [],
    "spawnCount": 0,
    "survivalWave": 5
  },
  {
    "type": "bobine",
    "name": "BOBINE",
    "hp": 24,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-10"
    ],
    "spawnLevels": [],
    "spawnCount": 0,
    "survivalWave": 9
  },
  {
    "type": "fouisseur",
    "name": "FOUISSEUR",
    "hp": 13,
    "forcedLevels": [],
    "hardLevels": [
      "2-06"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "7-02",
      "7-03"
    ],
    "spawnLevels": [
      "2-06",
      "7-03"
    ],
    "spawnCount": 4,
    "survivalWave": 4
  },
  {
    "type": "sosie",
    "name": "SOSIE",
    "hp": 15,
    "forcedLevels": [],
    "hardLevels": [
      "3-07",
      "4-07"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10",
      "7-04",
      "7-05",
      "7-06",
      "7-07"
    ],
    "spawnLevels": [
      "3-07",
      "4-07"
    ],
    "spawnCount": 3,
    "survivalWave": 6
  },
  {
    "type": "aimant",
    "name": "AIMANT",
    "hp": 26,
    "forcedLevels": [],
    "hardLevels": [
      "5-06"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-06",
      "5-08",
      "7-08"
    ],
    "spawnCount": 4,
    "survivalWave": 7
  },
  {
    "type": "carillon",
    "name": "CARILLON",
    "hp": 28,
    "forcedLevels": [],
    "hardLevels": [
      "6-08"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "6-08",
      "6-09",
      "6-10",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-08"
    ],
    "spawnCount": 1,
    "survivalWave": 10
  },
  {
    "type": "fondeur",
    "name": "FONDEUR",
    "hp": 28,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [],
    "spawnCount": 0,
    "survivalWave": 11
  },
  {
    "type": "harpon",
    "name": "HARPON",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [
      "5-04",
      "6-06"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "5-08",
      "5-09",
      "6-06",
      "6-07",
      "6-10",
      "7-04",
      "7-05",
      "7-10"
    ],
    "spawnLevels": [
      "5-04",
      "6-06"
    ],
    "spawnCount": 2,
    "survivalWave": 12
  },
  {
    "type": "pendu",
    "name": "PENDU",
    "hp": 24,
    "forcedLevels": [],
    "hardLevels": [
      "5-06",
      "6-08",
      "7-09"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "5-10",
      "6-06",
      "6-07",
      "7-06",
      "7-07",
      "7-10"
    ],
    "spawnLevels": [
      "5-06",
      "6-06",
      "6-08",
      "7-09",
      "7-10"
    ],
    "spawnCount": 5,
    "survivalWave": 12
  },
  {
    "type": "ricocheur",
    "name": "RICOCHEUR",
    "hp": 18,
    "forcedLevels": [],
    "hardLevels": [
      "5-02",
      "7-03"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "5-06",
      "5-07",
      "5-10",
      "6-04",
      "6-05",
      "7-02",
      "7-03",
      "7-08",
      "7-09"
    ],
    "spawnLevels": [
      "5-02",
      "7-03"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "pavios",
    "name": "PAVIOS",
    "hp": 36,
    "forcedLevels": [],
    "hardLevels": [
      "6-05",
      "7-07"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "6-08",
      "6-09",
      "6-10",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-05",
      "6-10",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "gemeau",
    "name": "GÉMEAU",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [
      "6-02",
      "7-09"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "7-02",
      "7-03",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-02",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 14
  },
  {
    "type": "ouvreur",
    "name": "OUVREUR",
    "hp": 34,
    "forcedLevels": [],
    "hardLevels": [
      "6-03",
      "6-08",
      "7-06"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-03",
      "6-08",
      "7-03",
      "7-04",
      "7-06"
    ],
    "spawnCount": 5,
    "survivalWave": 14
  },
  {
    "type": "epine",
    "name": "ÉPINE",
    "hp": 26,
    "forcedLevels": [],
    "hardLevels": [
      "6-05",
      "7-04",
      "7-07"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-05",
      "7-04",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 14
  },
  {
    "type": "nocturne",
    "name": "NOCTURNE",
    "hp": 22,
    "forcedLevels": [],
    "hardLevels": [
      "6-07",
      "7-03",
      "7-09"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "7-06",
      "7-07",
      "7-10"
    ],
    "spawnLevels": [
      "6-07",
      "7-03",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 14
  },
  {
    "type": "rafale",
    "name": "RAFALE",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [
      "1-06",
      "2-05",
      "3-04",
      "4-03"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "1-10",
      "2-10",
      "3-10",
      "4-10"
    ],
    "spawnLevels": [
      "1-06",
      "2-05",
      "3-04",
      "4-03",
      "4-10"
    ],
    "spawnCount": 5,
    "survivalWave": 12
  },
  {
    "type": "souriciere",
    "name": "SOURICIÈRE",
    "hp": 26,
    "forcedLevels": [],
    "hardLevels": [
      "1-08",
      "2-03",
      "3-08",
      "4-02"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "1-10",
      "2-10",
      "3-10",
      "4-10"
    ],
    "spawnLevels": [
      "1-08",
      "2-03",
      "3-08",
      "4-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "bouclier",
    "name": "BOUCLIER",
    "hp": 36,
    "forcedLevels": [],
    "hardLevels": [
      "1-05",
      "2-06",
      "3-02",
      "4-09"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "1-10",
      "2-10",
      "3-10",
      "4-10"
    ],
    "spawnLevels": [
      "1-05",
      "2-06",
      "2-10",
      "3-02",
      "3-10",
      "4-09",
      "4-10"
    ],
    "spawnCount": 7,
    "survivalWave": 12
  },
  {
    "type": "soufflet",
    "name": "SOUFFLET",
    "hp": 28,
    "forcedLevels": [],
    "hardLevels": [
      "1-07",
      "2-02",
      "3-07"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [
      "1-10",
      "2-10",
      "3-10",
      "4-10"
    ],
    "spawnLevels": [
      "1-07",
      "2-02",
      "3-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "jouteur",
    "name": "JOUTEUR",
    "hp": 46,
    "forcedLevels": [],
    "hardLevels": [
      "4-03",
      "5-05",
      "6-05",
      "7-04"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [],
    "spawnLevels": [
      "4-03",
      "5-05",
      "6-05",
      "7-04"
    ],
    "spawnCount": 4,
    "survivalWave": 10
  },
  {
    "type": "jeteur",
    "name": "JETEUR",
    "hp": 26,
    "forcedLevels": [],
    "hardLevels": [
      "4-02",
      "5-04",
      "6-04",
      "7-03"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [],
    "spawnLevels": [
      "4-02",
      "5-04",
      "6-04",
      "7-03"
    ],
    "spawnCount": 4,
    "survivalWave": 10
  },
  {
    "type": "rempart",
    "name": "REMPART",
    "hp": 34,
    "forcedLevels": [],
    "hardLevels": [
      "5-08",
      "6-09",
      "7-05",
      "7-08"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [],
    "spawnLevels": [
      "5-08",
      "6-09",
      "7-05",
      "7-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "ventouse",
    "name": "VENTOUSE",
    "hp": 22,
    "forcedLevels": [],
    "hardLevels": [
      "5-03",
      "6-02",
      "6-08",
      "7-02"
    ],
    "hardSources": [
      "HARDCODED_EXTRAS"
    ],
    "poolLevels": [],
    "spawnLevels": [
      "5-03",
      "6-02",
      "6-08",
      "7-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "soudeur",
    "name": "SOUDEUR",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-09",
      "6-10",
      "7-06"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "marteleur",
    "name": "MARTELEUR",
    "hp": 52,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "6-06",
      "6-07",
      "6-09",
      "7-05",
      "7-10"
    ],
    "spawnCount": 5,
    "survivalWave": 14
  },
  {
    "type": "bondisseur",
    "name": "BONDISSEUR",
    "hp": 34,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-08",
      "3-09",
      "3-10"
    ],
    "spawnLevels": [
      "2-08",
      "2-09",
      "3-08",
      "3-09"
    ],
    "spawnCount": 4,
    "survivalWave": 10
  },
  {
    "type": "lucarne",
    "name": "LUCARNE",
    "hp": 24,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-08",
      "1-09",
      "1-10",
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10",
      "3-06",
      "3-07",
      "3-10"
    ],
    "spawnLevels": [
      "1-09",
      "2-07",
      "2-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "tenaille",
    "name": "TENAILLE",
    "hp": 38,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10"
    ],
    "spawnLevels": [
      "3-10"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "guetteur",
    "name": "GUETTEUR",
    "hp": 30,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-02",
      "4-03",
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "4-06",
      "5-09",
      "6-09"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "bourron",
    "name": "BOURRON",
    "hp": 44,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "4-06",
      "4-07",
      "5-09",
      "6-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "crocheteur",
    "name": "CROCHETEUR",
    "hp": 36,
    "forcedLevels": [],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "4-04",
      "4-07",
      "4-08",
      "5-09",
      "6-07",
      "6-09",
      "6-10"
    ],
    "spawnCount": 9,
    "survivalWave": 14
  },
  {
    "type": "riveteur",
    "name": "RIVETEUR",
    "hp": 40,
    "forcedLevels": [
      "5-02",
      "5-06",
      "6-05",
      "7-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-02",
      "5-05",
      "5-06",
      "5-09",
      "6-05",
      "6-06",
      "6-07",
      "6-09",
      "7-03",
      "7-05",
      "7-10"
    ],
    "spawnCount": 11,
    "survivalWave": 12
  },
  {
    "type": "portesceau",
    "name": "PORTE-SCEAU",
    "hp": 34,
    "forcedLevels": [
      "5-03",
      "5-08",
      "6-04",
      "6-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-03",
      "5-05",
      "5-08",
      "6-04",
      "6-07",
      "7-08"
    ],
    "spawnCount": 7,
    "survivalWave": 12
  },
  {
    "type": "basculeur",
    "name": "BASCULEUR",
    "hp": 30,
    "forcedLevels": [
      "5-04",
      "5-09",
      "6-02",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-04",
      "5-09",
      "6-02",
      "7-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "clairon",
    "name": "CLAIRON",
    "hp": 28,
    "forcedLevels": [
      "5-05",
      "5-10",
      "6-03",
      "7-03"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-02",
      "5-03",
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-02",
      "6-03",
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-02",
      "7-03",
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-05",
      "5-08",
      "5-10",
      "6-03",
      "6-06",
      "7-03",
      "7-06"
    ],
    "spawnCount": 8,
    "survivalWave": 12
  },
  {
    "type": "repiqueur",
    "name": "REPIQUEUR",
    "hp": 26,
    "forcedLevels": [
      "1-02",
      "1-03",
      "1-04",
      "1-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "1-04",
      "1-05",
      "1-06",
      "1-07",
      "1-08",
      "1-09",
      "1-10"
    ],
    "spawnLevels": [
      "1-02",
      "1-03",
      "1-04",
      "1-06",
      "1-09"
    ],
    "spawnCount": 6,
    "survivalWave": 12
  },
  {
    "type": "soufflerie",
    "name": "LA SOUFFLERIE",
    "hp": 48,
    "forcedLevels": [
      "2-02",
      "2-03",
      "2-04",
      "2-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10"
    ],
    "spawnLevels": [
      "2-02",
      "2-03",
      "2-04",
      "2-06",
      "2-09"
    ],
    "spawnCount": 6,
    "survivalWave": 14
  },
  {
    "type": "clou",
    "name": "LE CLOU",
    "hp": 22,
    "forcedLevels": [
      "3-02",
      "3-03",
      "3-04",
      "3-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10"
    ],
    "spawnLevels": [
      "3-02",
      "3-03",
      "3-04",
      "3-06"
    ],
    "spawnCount": 5,
    "survivalWave": 12
  },
  {
    "type": "tisserand",
    "name": "LE TISSERAND",
    "hp": 56,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-04",
      "4-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10"
    ],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-04",
      "4-05",
      "4-06"
    ],
    "spawnCount": 5,
    "survivalWave": 14
  },
  {
    "type": "prieure",
    "name": "LA PRIEURE",
    "hp": 34,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-06",
      "5-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10"
    ],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-05",
      "5-06",
      "5-07",
      "5-10"
    ],
    "spawnCount": 6,
    "survivalWave": 14
  },
  {
    "type": "volant",
    "name": "LE VOLANT",
    "hp": 62,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 14
  },
  {
    "type": "sceleur",
    "name": "LE SCELLEUR",
    "hp": 42,
    "forcedLevels": [
      "7-02",
      "7-04",
      "7-07",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "7-02",
      "7-04",
      "7-07",
      "7-08",
      "7-09"
    ],
    "spawnCount": 5,
    "survivalWave": 16
  },
  {
    "type": "coulee",
    "name": "LA COULÉE",
    "hp": 70,
    "forcedLevels": [
      "5-04",
      "6-06",
      "7-01",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "5-04",
      "6-06",
      "7-06",
      "7-09",
      "7-10"
    ],
    "spawnCount": 7,
    "survivalWave": 12
  },
  {
    "type": "repeteur",
    "name": "LE RÉPÉTEUR",
    "hp": 30,
    "forcedLevels": [
      "4-02",
      "4-04",
      "4-07",
      "4-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10"
    ],
    "spawnLevels": [
      "4-02",
      "4-04",
      "4-07",
      "4-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "perforateur",
    "name": "LE PERFORATEUR",
    "hp": 30,
    "forcedLevels": [
      "5-02",
      "5-04",
      "5-06",
      "5-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10"
    ],
    "spawnLevels": [
      "5-02",
      "5-04",
      "5-05",
      "5-06",
      "5-08"
    ],
    "spawnCount": 5,
    "survivalWave": 14
  },
  {
    "type": "accumulateur",
    "name": "L’ACCUMULATEUR",
    "hp": 34,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 14
  },
  {
    "type": "graveur",
    "name": "LE GRAVEUR",
    "hp": 36,
    "forcedLevels": [
      "7-04",
      "7-05",
      "7-07",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "7-04",
      "7-05",
      "7-07",
      "7-09"
    ],
    "spawnCount": 5,
    "survivalWave": 16
  },
  {
    "type": "balayeur",
    "name": "LE BALAYEUR",
    "hp": 36,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnCount": 6,
    "survivalWave": 14
  },
  {
    "type": "cloison",
    "name": "LA CLOISON",
    "hp": 38,
    "forcedLevels": [
      "7-02",
      "7-04",
      "7-07",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "7-02",
      "7-04",
      "7-07",
      "7-08"
    ],
    "spawnCount": 4,
    "survivalWave": 16
  },
  {
    "type": "miroir",
    "name": "LE MIROIR",
    "hp": 34,
    "forcedLevels": [
      "2-03",
      "2-04",
      "2-05",
      "2-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10"
    ],
    "spawnLevels": [
      "2-03",
      "2-04",
      "2-05",
      "2-07",
      "2-08",
      "2-09",
      "2-10"
    ],
    "spawnCount": 8,
    "survivalWave": 12
  },
  {
    "type": "loupe",
    "name": "LA LOUPE",
    "hp": 40,
    "forcedLevels": [
      "3-02",
      "3-04",
      "3-05",
      "3-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10"
    ],
    "spawnLevels": [
      "3-02",
      "3-04",
      "3-05",
      "3-08",
      "3-09"
    ],
    "spawnCount": 8,
    "survivalWave": 12
  },
  {
    "type": "peseor",
    "name": "LE PESE-OR",
    "hp": 38,
    "forcedLevels": [
      "5-03",
      "5-04",
      "5-06",
      "5-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10"
    ],
    "spawnLevels": [
      "5-03",
      "5-04",
      "5-06",
      "5-08"
    ],
    "spawnCount": 4,
    "survivalWave": 16
  },
  {
    "type": "soupape",
    "name": "LA SOUPAPE",
    "hp": 44,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08",
      "6-09"
    ],
    "spawnCount": 5,
    "survivalWave": 16
  },
  {
    "type": "enrayeur",
    "name": "L’ENRAYEUR",
    "hp": 40,
    "forcedLevels": [
      "7-02",
      "7-05",
      "7-08",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "7-02",
      "7-05",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnCount": 5,
    "survivalWave": 18
  },
  {
    "type": "suintement",
    "name": "LE SUINTEMENT",
    "hp": 48,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-06",
      "4-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10"
    ],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-06",
      "4-09"
    ],
    "spawnCount": 4,
    "survivalWave": 18
  },
  {
    "type": "boutoir",
    "name": "LE BOUTOIR",
    "hp": 52,
    "forcedLevels": [
      "3-03",
      "3-05",
      "3-07",
      "3-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "3-04",
      "3-05",
      "3-06",
      "3-07",
      "3-08",
      "3-09",
      "3-10"
    ],
    "spawnLevels": [
      "3-03",
      "3-05",
      "3-07",
      "3-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "ronde",
    "name": "LA RONDE",
    "hp": 44,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "6-04",
      "6-05",
      "6-06",
      "6-07",
      "6-08",
      "6-09",
      "6-10"
    ],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "mortier",
    "name": "LE MORTIER",
    "hp": 44,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-06",
      "4-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "4-04",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09",
      "4-10"
    ],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-05",
      "4-06",
      "4-07",
      "4-08",
      "4-09"
    ],
    "spawnCount": 9,
    "survivalWave": 12
  },
  {
    "type": "chantre",
    "name": "LE CHANTRE",
    "hp": 42,
    "forcedLevels": [
      "5-02",
      "5-04",
      "5-07",
      "5-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "5-04",
      "5-05",
      "5-06",
      "5-07",
      "5-08",
      "5-09",
      "5-10"
    ],
    "spawnLevels": [
      "5-02",
      "5-04",
      "5-07",
      "5-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "rodeur",
    "name": "LE RODEUR",
    "hp": 40,
    "forcedLevels": [
      "2-02",
      "2-04",
      "2-05",
      "2-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-08",
      "2-09",
      "2-10"
    ],
    "spawnLevels": [
      "2-02",
      "2-04",
      "2-05",
      "2-06",
      "2-07",
      "2-09"
    ],
    "spawnCount": 6,
    "survivalWave": 12
  },
  {
    "type": "phare",
    "name": "LE PHARE",
    "hp": 46,
    "forcedLevels": [
      "7-02",
      "7-04",
      "7-07",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [
      "7-04",
      "7-05",
      "7-06",
      "7-07",
      "7-08",
      "7-09",
      "7-10"
    ],
    "spawnLevels": [
      "7-02",
      "7-04",
      "7-06",
      "7-07",
      "7-09"
    ],
    "spawnCount": 8,
    "survivalWave": 12
  },
  {
    "type": "pivot",
    "name": "LE PIVOT",
    "hp": 46,
    "forcedLevels": [
      "2-03",
      "3-03",
      "4-03",
      "7-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-03",
      "3-03",
      "4-03",
      "7-05"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "entrave",
    "name": "L’ENTRAVE",
    "hp": 50,
    "forcedLevels": [
      "1-08",
      "2-06",
      "3-07",
      "5-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-08",
      "2-06",
      "3-07",
      "5-07"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "echo",
    "name": "L’ÉCHO",
    "hp": 44,
    "forcedLevels": [
      "2-05",
      "3-08",
      "4-09",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-05",
      "3-08",
      "4-09",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "ecueil",
    "name": "L’ÉCUEIL",
    "hp": 56,
    "forcedLevels": [
      "1-05",
      "3-02",
      "5-03",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-05",
      "3-02",
      "5-03",
      "7-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "pisteur",
    "name": "LE PISTEUR",
    "hp": 46,
    "forcedLevels": [
      "1-02",
      "2-04",
      "3-05",
      "5-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-02",
      "2-04",
      "3-05",
      "5-04"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "eventail",
    "name": "L’ÉVENTAIL",
    "hp": 52,
    "forcedLevels": [
      "1-03",
      "2-06",
      "3-07",
      "6-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-03",
      "2-06",
      "3-07",
      "6-04"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "aureole",
    "name": "L’AURÉOLE",
    "hp": 48,
    "forcedLevels": [
      "1-04",
      "2-08",
      "3-02",
      "6-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-04",
      "2-08",
      "3-02",
      "6-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "devin",
    "name": "LE DEVIN",
    "hp": 44,
    "forcedLevels": [
      "1-07",
      "2-02",
      "3-08",
      "5-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-07",
      "2-02",
      "3-08",
      "5-06"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "projecteur",
    "name": "LE PROJECTEUR",
    "hp": 52,
    "forcedLevels": [
      "1-03",
      "2-05",
      "3-03",
      "5-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-03",
      "2-05",
      "3-03",
      "5-07"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "vitrail",
    "name": "LE VITRAIL",
    "hp": 46,
    "forcedLevels": [
      "1-08",
      "2-03",
      "3-07",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-08",
      "2-03",
      "3-07",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "bucher",
    "name": "LE BÛCHER",
    "hp": 54,
    "forcedLevels": [
      "1-05",
      "2-04",
      "3-05",
      "6-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-05",
      "2-04",
      "3-05",
      "6-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "dedouble",
    "name": "LE DÉDOUBLÉ",
    "hp": 48,
    "forcedLevels": [
      "1-02",
      "2-03",
      "3-07",
      "5-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-02",
      "2-03",
      "3-07",
      "5-02"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "trappe",
    "name": "LA TRAPPE",
    "hp": 50,
    "forcedLevels": [
      "2-05",
      "4-02",
      "5-04",
      "7-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-05",
      "4-02",
      "5-04",
      "7-04"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "tourniquet",
    "name": "LE TOURNIQUET",
    "hp": 46,
    "forcedLevels": [
      "1-04",
      "3-03",
      "4-06",
      "6-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-04",
      "3-03",
      "4-06",
      "6-04"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "glu",
    "name": "LA GLU",
    "hp": 44,
    "forcedLevels": [
      "2-06",
      "3-05",
      "6-08",
      "7-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-06",
      "3-05",
      "6-08",
      "7-05"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "verglas",
    "name": "LE VERGLAS",
    "hp": 38,
    "forcedLevels": [
      "5-02",
      "6-05",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "6-05",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "voute",
    "name": "LA VOÛTE",
    "hp": 34,
    "forcedLevels": [
      "5-07",
      "6-08",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-07",
      "6-08",
      "7-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "crible",
    "name": "LE CRIBLE",
    "hp": 54,
    "forcedLevels": [
      "1-02",
      "3-03",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-02",
      "3-03",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "entonnoir",
    "name": "L’ENTONNOIR",
    "hp": 50,
    "forcedLevels": [
      "4-03",
      "5-06",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "4-03",
      "5-06",
      "7-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "bride",
    "name": "LA BRIDE",
    "hp": 46,
    "forcedLevels": [
      "5-02",
      "5-07",
      "6-05",
      "7-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-07",
      "6-05",
      "7-05"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "chapelle",
    "name": "LA CHAPELLE",
    "hp": 56,
    "forcedLevels": [
      "5-04",
      "6-08",
      "7-02",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-04",
      "6-08",
      "7-02",
      "7-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "etau",
    "name": "L’ÉTAU",
    "hp": 54,
    "forcedLevels": [
      "2-02",
      "3-02",
      "4-03"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-02",
      "3-02",
      "4-03"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "argus",
    "name": "L’ARGUS",
    "hp": 52,
    "forcedLevels": [
      "1-04",
      "5-03",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-04",
      "5-03",
      "7-02"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "ciseaux",
    "name": "LES CISEAUX",
    "hp": 50,
    "forcedLevels": [
      "2-04",
      "4-06",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-04",
      "4-06",
      "7-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "girandole",
    "name": "LA GIRANDOLE",
    "hp": 48,
    "forcedLevels": [
      "1-05",
      "3-05",
      "5-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-05",
      "3-05",
      "5-06"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "niche",
    "name": "LA NICHE",
    "hp": 52,
    "forcedLevels": [
      "1-07",
      "3-10",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-07",
      "3-10",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "basilic",
    "name": "LE BASILIC",
    "hp": 46,
    "forcedLevels": [
      "2-10",
      "4-02",
      "6-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-10",
      "4-02",
      "6-04"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "ressac",
    "name": "LE RESSAC",
    "hp": 50,
    "forcedLevels": [
      "1-05",
      "3-07",
      "5-03"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-05",
      "3-07",
      "5-03"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "etreinte",
    "name": "L’ÉTREINTE",
    "hp": 56,
    "forcedLevels": [
      "2-02",
      "4-09",
      "6-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-02",
      "4-09",
      "6-05"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "siphon",
    "name": "LE SIPHON",
    "hp": 44,
    "forcedLevels": [
      "1-08",
      "3-07",
      "6-04"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-08",
      "3-07",
      "6-04"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "tison",
    "name": "LE TISON",
    "hp": 52,
    "forcedLevels": [
      "2-10",
      "4-02",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-10",
      "4-02",
      "7-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "filet",
    "name": "LE FILET",
    "hp": 48,
    "forcedLevels": [
      "2-03",
      "4-03",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-03",
      "4-03",
      "6-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "van",
    "name": "LE VAN",
    "hp": 54,
    "forcedLevels": [
      "3-02",
      "5-02",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-02",
      "5-02",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "seve",
    "name": "LA SÈVE",
    "hp": 46,
    "forcedLevels": [
      "1-05",
      "2-02",
      "5-06"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-05",
      "2-02",
      "5-06"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "etoupe",
    "name": "L’ÉTOUPE",
    "hp": 50,
    "forcedLevels": [
      "2-04",
      "3-03",
      "5-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-04",
      "3-03",
      "5-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "secousse",
    "name": "LA SECOUSSE",
    "hp": 48,
    "forcedLevels": [
      "1-07",
      "3-07",
      "5-03"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-07",
      "3-07",
      "5-03"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "muet",
    "name": "LE MUET",
    "hp": 52,
    "forcedLevels": [
      "3-03",
      "4-09",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-03",
      "4-09",
      "7-02"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "lice",
    "name": "LA LICE",
    "hp": 50,
    "forcedLevels": [
      "5-06",
      "6-05",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-06",
      "6-05",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "boulet",
    "name": "LE BOULET",
    "hp": 46,
    "forcedLevels": [
      "5-10",
      "6-08",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-10",
      "6-08",
      "7-02"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "meneur",
    "name": "LE MENEUR",
    "hp": 42,
    "forcedLevels": [
      "5-02",
      "6-10",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "6-10",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "planton",
    "name": "LE PLANTON",
    "hp": 48,
    "forcedLevels": [
      "3-02",
      "4-09",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-02",
      "4-09",
      "6-08"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "charognard",
    "name": "LE CHAROGNARD",
    "hp": 44,
    "forcedLevels": [
      "3-03",
      "4-02",
      "6-05"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-03",
      "4-02",
      "6-05"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "feinte",
    "name": "LA FEINTE",
    "hp": 45,
    "forcedLevels": [
      "2-03",
      "5-03",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-03",
      "5-03",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "rancune",
    "name": "LA RANCUNE",
    "hp": 47,
    "forcedLevels": [
      "5-03",
      "6-10",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-03",
      "6-10",
      "7-02"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "dime",
    "name": "LA DÎME",
    "hp": 46,
    "forcedLevels": [
      "5-02",
      "6-04",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "6-04",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "cortege",
    "name": "LE CORTÈGE",
    "hp": 49,
    "forcedLevels": [
      "5-07",
      "6-08",
      "7-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-07",
      "6-08",
      "7-09"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "poigne",
    "name": "LA POIGNE",
    "hp": 50,
    "forcedLevels": [
      "5-07",
      "6-03",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-07",
      "6-03",
      "7-07"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "palet",
    "name": "LE PALET",
    "hp": 46,
    "forcedLevels": [
      "5-02",
      "6-05",
      "7-02"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "6-05",
      "7-02"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "nourrice",
    "name": "LA NOURRICE",
    "hp": 48,
    "forcedLevels": [
      "5-09",
      "6-08",
      "7-03"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-09",
      "6-08",
      "7-03"
    ],
    "spawnCount": 3,
    "survivalWave": 12
  },
  {
    "type": "faraud",
    "name": "LE FARAUD",
    "hp": 45,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "bielle",
    "name": "LA BIELLE",
    "hp": 52,
    "forcedLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-02",
      "6-04",
      "6-05",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "coulis",
    "name": "LE COULIS",
    "hp": 49,
    "forcedLevels": [
      "7-02",
      "7-05",
      "7-08",
      "7-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "7-02",
      "7-05",
      "7-08",
      "7-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "repons",
    "name": "LE RÉPONS",
    "hp": 47,
    "forcedLevels": [
      "5-04",
      "5-05",
      "5-08",
      "5-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-04",
      "5-05",
      "5-08",
      "5-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "declic",
    "name": "LE DÉCLIC",
    "hp": 50,
    "forcedLevels": [
      "6-03",
      "6-07",
      "6-09",
      "6-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-03",
      "6-07",
      "6-09",
      "6-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "avance",
    "name": "L’AVANCE",
    "hp": 48,
    "forcedLevels": [
      "7-03",
      "7-04",
      "7-06",
      "7-07"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "7-03",
      "7-04",
      "7-06",
      "7-07"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "eteint",
    "name": "L’ÉTEINT",
    "hp": 52,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "revenant",
    "name": "LE REVENANT",
    "hp": 50,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "calque",
    "name": "LE CALQUE",
    "hp": 46,
    "forcedLevels": [
      "6-04",
      "6-05",
      "6-08",
      "6-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-04",
      "6-05",
      "6-08",
      "6-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "baillant",
    "name": "LE BÂILLANT",
    "hp": 44,
    "forcedLevels": [
      "2-02",
      "2-03",
      "2-05",
      "2-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-02",
      "2-03",
      "2-05",
      "2-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "vrille",
    "name": "LA VRILLE",
    "hp": 50,
    "forcedLevels": [
      "3-02",
      "3-03",
      "3-07",
      "3-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-02",
      "3-03",
      "3-07",
      "3-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "renvoi",
    "name": "LE RENVOI",
    "hp": 42,
    "forcedLevels": [
      "6-03",
      "6-05",
      "6-07",
      "6-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-03",
      "6-05",
      "6-07",
      "6-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "rale",
    "name": "LE RÂLE",
    "hp": 46,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "unique",
    "name": "L’UNIQUE",
    "hp": 48,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "laminoir",
    "name": "LE LAMINOIR",
    "hp": 52,
    "forcedLevels": [
      "6-02",
      "6-03",
      "6-07",
      "6-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-02",
      "6-03",
      "6-07",
      "6-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "gueuse",
    "name": "LA GUEUSE",
    "hp": 54,
    "forcedLevels": [
      "4-04",
      "4-05",
      "4-07",
      "4-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "4-04",
      "4-05",
      "4-07",
      "4-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "carreau",
    "name": "LE CARREAU",
    "hp": 50,
    "forcedLevels": [
      "5-04",
      "5-05",
      "5-08",
      "5-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-04",
      "5-05",
      "5-08",
      "5-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "blinde",
    "name": "LE BLINDEUR",
    "hp": 44,
    "forcedLevels": [
      "6-02",
      "6-03",
      "6-07",
      "6-09"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-02",
      "6-03",
      "6-07",
      "6-09"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "nasse",
    "name": "LA NASSE",
    "hp": 52,
    "forcedLevels": [
      "5-04",
      "5-06",
      "5-08",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-04",
      "5-06",
      "5-08",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "amorce",
    "name": "L’AMORCE",
    "hp": 46,
    "forcedLevels": [
      "6-04",
      "6-05",
      "6-08",
      "6-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-04",
      "6-05",
      "6-08",
      "6-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "contretemps",
    "name": "LE CONTRETEMPS",
    "hp": 56,
    "forcedLevels": [
      "7-03",
      "7-05",
      "7-07",
      "7-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "7-03",
      "7-05",
      "7-07",
      "7-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "vigie",
    "name": "LA VIGIE",
    "hp": 44,
    "forcedLevels": [
      "1-02",
      "1-05",
      "1-07",
      "1-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-02",
      "1-05",
      "1-07",
      "1-08"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "cendre",
    "name": "LA CENDRE",
    "hp": 50,
    "forcedLevels": [
      "3-02",
      "3-03",
      "3-07",
      "3-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "3-02",
      "3-03",
      "3-07",
      "3-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "guetapens",
    "name": "LE GUET-APENS",
    "hp": 54,
    "forcedLevels": [
      "7-02",
      "7-04",
      "7-09",
      "7-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "7-02",
      "7-04",
      "7-09",
      "7-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "coffre",
    "name": "LE COFFRE",
    "hp": 48,
    "forcedLevels": [
      "2-02",
      "2-05",
      "2-06",
      "2-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "2-02",
      "2-05",
      "2-06",
      "2-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "glas",
    "name": "LE GLAS",
    "hp": 46,
    "forcedLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "4-02",
      "4-03",
      "4-09",
      "4-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "pantheon",
    "name": "LE PANTHÉON",
    "hp": 56,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 12
  },
  {
    "type": "persienne",
    "name": "LA PERSIENNE",
    "hp": 50,
    "forcedLevels": [
      "1-02",
      "1-05",
      "1-07",
      "1-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "1-02",
      "1-05",
      "1-07",
      "1-08"
    ],
    "spawnCount": 4,
    "survivalWave": 13
  },
  {
    "type": "montee",
    "name": "LA MONTÉE",
    "hp": 54,
    "forcedLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "5-02",
      "5-03",
      "5-07",
      "5-10"
    ],
    "spawnCount": 4,
    "survivalWave": 13
  },
  {
    "type": "sifflet",
    "name": "LE SIFFLET",
    "hp": 46,
    "forcedLevels": [
      "6-02",
      "6-03",
      "6-05",
      "6-08"
    ],
    "hardLevels": [],
    "hardSources": [],
    "poolLevels": [],
    "spawnLevels": [
      "6-02",
      "6-03",
      "6-05",
      "6-08"
    ],
    "spawnCount": 4,
    "survivalWave": 13
  }
];

export const SPECIES_LEVELS_STATS = {
  total: 157,
  withForced: 109,
  withHard: 32,
  withPool: 73,
  withSpawn: 154,
  withSurvival: 157,
  noKnownPlacement: 0,
};

export const SPECIES_LEVELS_MISSING: string[] = [];
