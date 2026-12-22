// Carnet de chasse : objectifs suivis automatiquement pendant le jeu, sauvegarde locale séparée.
// Chaque objectif validé annonce sa récompense et débloque un titre à équiper (menu et musée).

export const HUNT_KEY = 'bloodisfuel.hunt.v1';

/** Compteurs cumulés du carnet (hors salle d'entraînement). */
export interface HuntCounters {
  kills: number;
  revolverKills: number;
  shotgunKills: number;
  nailKills: number;
  railKills: number;
  arcKills: number;
  meleeKills: number;
  reflectKills: number;
  explosionKills: number;
  eliteKills: number;
  headshotKills: number;
  parries: number;
  levelClears: number;
  flawlessLevels: number;
  bossKills: number;
  bossesNoParry: number;
  rushBosses: number;
  dailyClears: number;
  survivalWaves: number;
  ngClears: number;
  mutatorClears: number;
  riftSectors: number;
  riftTier3Sectors: number;
  riftSealed: number;
  secretWins: number;
  trialsWon: number;
  /** Niveaux de la Machine-Monde (chapitre 6) terminés. */
  machineClears: number;
  /** Niveaux de la Machine-Monde terminés en Nouveau Jeu +. */
  machineNgClears: number;
  /** L'Horloger (6-05) vaincu, en niveau, en Rush, en défi du jour ou en arène. */
  horlogeKills: number;
  /** Le Cœur de la Machine-Monde (6-10) vaincu, en niveau, en Rush, en défi du jour ou en arène. */
  machineKills: number;
  /** FOUISSEUR (v1.22, chapitres 1-2) tué. */
  fouisseurKills: number;
  /** SOSIE (v1.22, chapitres 3-4) tué. */
  sosieKills: number;
  /** AIMANT (v1.22, chapitre 5) tué. */
  aimantKills: number;
  /** CARILLON (v1.22, chapitre 6) tué. */
  carillonKills: number;
  /** SENTINELLE (mini-boss de salle, v1.22) vaincue. */
  sentinelleKills: number;
  /** Niveaux de la Porte de Cuivre (chapitre 7, v1.24) terminés. */
  copperClears: number;
  /** Niveaux de la Porte de Cuivre terminés en Nouveau Jeu +. */
  copperNgClears: number;
  /** Boss métamorphe (chapitre 7) vaincu, en niveau, en Rush, en défi du jour ou en arène. */
  metamorpheKills: number;
  /** Boss invocateur (chapitre 7) vaincu, en niveau, en Rush, en défi du jour ou en arène. */
  invocateurKills: number;
}

export type HuntCounterKey = keyof HuntCounters;

export interface HuntObjective {
  id: string;
  /** Nom court de l'objectif (affiché dans le carnet et les annonces). */
  name: string;
  /** Consigne affichée dans le carnet. */
  desc: string;
  counter: HuntCounterKey;
  target: number;
  /** Titre débloqué et équipable quand l'objectif est validé. */
  title: string;
}

/** 45 objectifs : armes, combat, niveaux, modes, Machine-Monde (v1.20), nouvelles espèces + sentinelles (v1.22) et Porte de Cuivre (v1.24). */
export const HUNT_OBJECTIVES: HuntObjective[] = [
  { id: 'rev50', name: 'GÂCHETTE D’OR', desc: 'Tuer 50 ennemis au revolver.', counter: 'revolverKills', target: 50, title: 'GÂCHETTE D’OR' },
  { id: 'shot30', name: 'SOUFFLEUR', desc: 'Tuer 30 ennemis au shotgun.', counter: 'shotgunKills', target: 30, title: 'SOUFFLEUR' },
  { id: 'nail40', name: 'CLOUTEUR', desc: 'Tuer 40 ennemis à la nailgun.', counter: 'nailKills', target: 40, title: 'CLOUTEUR' },
  { id: 'rail15', name: 'PERCE-MUR', desc: 'Tuer 15 ennemis à la railcannon.', counter: 'railKills', target: 15, title: 'PERCE-MUR' },
  { id: 'arc20', name: 'ORAGE', desc: 'Tuer 20 ennemis au canon à arcs.', counter: 'arcKills', target: 20, title: 'ORAGE' },
  { id: 'melee15', name: 'POING NU', desc: 'Tuer 15 ennemis au corps à corps.', counter: 'meleeKills', target: 15, title: 'POING NU' },
  { id: 'reflect5', name: 'MIROIR', desc: 'Tuer 5 ennemis par renvoi.', counter: 'reflectKills', target: 5, title: 'MIROIR' },
  { id: 'explosion20', name: 'DÉMINEUR', desc: 'Tuer 20 ennemis par explosion.', counter: 'explosionKills', target: 20, title: 'DÉMINEUR' },
  { id: 'elites10', name: 'CHASSEUR VIOLET', desc: 'Tuer 10 élites.', counter: 'eliteKills', target: 10, title: 'CHASSEUR VIOLET' },
  { id: 'headshot30', name: 'ŒIL DE VAUTOUR', desc: 'Éliminer 30 ennemis d’un tir à la tête.', counter: 'headshotKills', target: 30, title: 'ŒIL DE VAUTOUR' },
  { id: 'kills250', name: 'BOUCHER DE L’ENFER', desc: 'Tuer 250 ennemis.', counter: 'kills', target: 250, title: 'BOUCHER DE L’ENFER' },
  { id: 'kills1000', name: 'LÉGENDE DE L’ABÎME', desc: 'Tuer 1 000 ennemis.', counter: 'kills', target: 1000, title: 'LÉGENDE DE L’ABÎME' },
  { id: 'flawless1', name: 'INTACT', desc: 'Terminer un niveau sans encaisser de dégât.', counter: 'flawlessLevels', target: 1, title: 'INTACT' },
  { id: 'flawless10', name: 'SANG-FROID', desc: 'Terminer 10 niveaux sans encaisser de dégât.', counter: 'flawlessLevels', target: 10, title: 'SANG-FROID' },
  { id: 'parry50', name: 'MAIN DE FER', desc: 'Réussir 50 parades.', counter: 'parries', target: 50, title: 'MAIN DE FER' },
  { id: 'bossNoParry1', name: 'BRUTE', desc: 'Vaincre un boss sans parade.', counter: 'bossesNoParry', target: 1, title: 'BRUTE' },
  { id: 'bossNoParry10', name: 'SANS PEUR', desc: 'Vaincre 10 boss sans parade.', counter: 'bossesNoParry', target: 10, title: 'SANS PEUR' },
  { id: 'boss25', name: 'TUEUR DE ROIS', desc: 'Vaincre 25 boss.', counter: 'bossKills', target: 25, title: 'TUEUR DE ROIS' },
  { id: 'levels25', name: 'PÈLERIN DE L’ENFER', desc: 'Terminer 25 niveaux.', counter: 'levelClears', target: 25, title: 'PÈLERIN DE L’ENFER' },
  { id: 'ng1', name: 'VOYAGEUR DOUBLE', desc: 'Terminer un niveau en Nouveau Jeu +.', counter: 'ngClears', target: 1, title: 'VOYAGEUR DOUBLE' },
  { id: 'mut1', name: 'RISQUE-TOUT', desc: 'Terminer un niveau avec des mutateurs.', counter: 'mutatorClears', target: 1, title: 'RISQUE-TOUT' },
  { id: 'riftSector1', name: 'PASSEUR DE FAILLE', desc: 'Boucler un secteur de FAILLE.', counter: 'riftSectors', target: 1, title: 'PASSEUR DE FAILLE' },
  { id: 'riftSector25', name: 'MARQUEUR DE FAILLE', desc: 'Boucler 25 secteurs de FAILLE.', counter: 'riftSectors', target: 25, title: 'MARQUEUR DE FAILLE' },
  { id: 'riftTier3', name: 'BRISE-FAILLE', desc: 'Boucler un secteur de FAILLE au palier III.', counter: 'riftTier3Sectors', target: 1, title: 'BRISE-FAILLE' },
  { id: 'riftSeal1', name: 'SCELLEUR', desc: 'Sceller une FAILLE : vaincre son boss.', counter: 'riftSealed', target: 1, title: 'SCELLEUR' },
  { id: 'rush10', name: 'FLÉAU DU RUSH', desc: 'Vaincre 10 boss en Boss Rush ou en défi du jour.', counter: 'rushBosses', target: 10, title: 'FLÉAU DU RUSH' },
  { id: 'survival10', name: 'SURVIVANT', desc: 'Nettoyer 10 vagues de Survie.', counter: 'survivalWaves', target: 10, title: 'SURVIVANT' },
  { id: 'daily1', name: 'CHASSEUR DU JOUR', desc: 'Terminer un défi du jour (5 boss sur 5).', counter: 'dailyClears', target: 1, title: 'CHASSEUR DU JOUR' },
  { id: 'secret1', name: 'MAÎTRE DU TRÔNE', desc: 'Vaincre le boss secret, l’Écho du Trône.', counter: 'secretWins', target: 1, title: 'MAÎTRE DU TRÔNE' },
  { id: 'trial1', name: 'ACIER TREMPÉ', desc: 'Réussir une épreuve.', counter: 'trialsWon', target: 1, title: 'ACIER TREMPÉ' },
  // Chapitre 6 — La Machine-Monde (v1.20) : niveaux, NG+ et les deux boss propres au chapitre.
  { id: 'machine1', name: 'MÉCANICIEN', desc: 'Terminer un niveau de la Machine-Monde.', counter: 'machineClears', target: 1, title: 'MÉCANICIEN' },
  { id: 'machine10', name: 'MAÎTRE DES ROUAGES', desc: 'Terminer les 10 niveaux de la Machine-Monde.', counter: 'machineClears', target: 10, title: 'MAÎTRE DES ROUAGES' },
  { id: 'machineNg1', name: 'ROUAGE DOUBLE', desc: 'Terminer un niveau de la Machine-Monde en Nouveau Jeu +.', counter: 'machineNgClears', target: 1, title: 'ROUAGE DOUBLE' },
  { id: 'horloge1', name: 'BRISE-TEMPS', desc: 'Vaincre L’Horloger (6-05, Rush, défi du jour ou arène).', counter: 'horlogeKills', target: 1, title: 'BRISE-TEMPS' },
  { id: 'machineHeart1', name: 'SILENCE DE CUIVRE', desc: 'Vaincre le Cœur de la Machine-Monde (6-10, Rush, défi du jour ou arène).', counter: 'machineKills', target: 1, title: 'SILENCE DE CUIVRE' },
  // Nouvelles espèces v1.22 et mini-boss SENTINELLE : une famille de chapitres par objectif.
  { id: 'fouisseur5', name: 'DÉTERREUR', desc: 'Tuer 5 Fouisseurs (chapitres 1-2).', counter: 'fouisseurKills', target: 5, title: 'DÉTERREUR' },
  { id: 'sosie5', name: 'SANS DOUBLURE', desc: 'Tuer 5 Sosies (chapitres 3-4).', counter: 'sosieKills', target: 5, title: 'SANS DOUBLURE' },
  { id: 'aimant4', name: 'BRISE-AIMANT', desc: 'Tuer 4 Aimants (chapitre 5).', counter: 'aimantKills', target: 4, title: 'BRISE-AIMANT' },
  { id: 'carillon4', name: 'CASSE-CARILLON', desc: 'Tuer 4 Carillons (chapitre 6).', counter: 'carillonKills', target: 4, title: 'CASSE-CARILLON' },
  { id: 'sentinelle6', name: 'BRISE-SENTINELLE', desc: 'Vaincre 6 Sentinelles (mini-boss des salles, chapitres 3 à 7).', counter: 'sentinelleKills', target: 6, title: 'BRISE-SENTINELLE' },
  // Chapitre 7 — La Porte de Cuivre (v1.24) : niveaux, NG+ et les deux nouveaux archétypes de boss.
  { id: 'porte1', name: 'PASSANT DE CUIVRE', desc: 'Terminer un niveau de la Porte de Cuivre.', counter: 'copperClears', target: 1, title: 'PASSANT DE CUIVRE' },
  { id: 'porte10', name: 'MAÎTRE DES PORTES', desc: 'Terminer les 10 niveaux de la Porte de Cuivre.', counter: 'copperClears', target: 10, title: 'MAÎTRE DES PORTES' },
  { id: 'porteNg1', name: 'CUIVRE DOUBLE', desc: 'Terminer un niveau de la Porte de Cuivre en Nouveau Jeu +.', counter: 'copperNgClears', target: 1, title: 'CUIVRE DOUBLE' },
  { id: 'metamorphe1', name: 'BRISE-MÉTAMORPHE', desc: 'Vaincre un boss métamorphe (chapitre 7, Rush, défi du jour ou arène).', counter: 'metamorpheKills', target: 1, title: 'BRISE-MÉTAMORPHE' },
  { id: 'invocateur1', name: 'SILENCE D’INVOCATEUR', desc: 'Vaincre un boss invocateur (chapitre 7, Rush, défi du jour ou arène).', counter: 'invocateurKills', target: 1, title: 'SILENCE D’INVOCATEUR' },
];

export interface HuntSave {
  counters: HuntCounters;
  /** Identifiants des objectifs validés. */
  done: string[];
  /** Identifiant de l'objectif dont le titre est équipé ('' = aucun). */
  title: string;
  /** true si le joueur a choisi ou retiré un titre explicitement : plus d'auto-équipement ensuite. */
  titlePicked: boolean;
}

export function emptyCounters(): HuntCounters {
  return {
    kills: 0,
    revolverKills: 0,
    shotgunKills: 0,
    nailKills: 0,
    railKills: 0,
    arcKills: 0,
    meleeKills: 0,
    reflectKills: 0,
    explosionKills: 0,
    eliteKills: 0,
    headshotKills: 0,
    parries: 0,
    levelClears: 0,
    flawlessLevels: 0,
    bossKills: 0,
    bossesNoParry: 0,
    rushBosses: 0,
    dailyClears: 0,
    survivalWaves: 0,
    ngClears: 0,
    mutatorClears: 0,
    riftSectors: 0,
    riftTier3Sectors: 0,
    riftSealed: 0,
    secretWins: 0,
    trialsWon: 0,
    machineClears: 0,
    machineNgClears: 0,
    horlogeKills: 0,
    machineKills: 0,
    fouisseurKills: 0,
    sosieKills: 0,
    aimantKills: 0,
    carillonKills: 0,
    sentinelleKills: 0,
    copperClears: 0,
    copperNgClears: 0,
    metamorpheKills: 0,
    invocateurKills: 0,
  };
}

export function emptyHunt(): HuntSave {
  return { counters: emptyCounters(), done: [], title: '', titlePicked: false };
}

export function huntObjective(id: string): HuntObjective | undefined {
  return HUNT_OBJECTIVES.find((o) => o.id === id);
}

/** Titre actuellement équipé ('' si aucun ou objectif non validé). */
export function huntTitle(save: HuntSave): string {
  if (!save.title || !save.done.includes(save.title)) return '';
  return huntObjective(save.title)?.title ?? '';
}

export function loadHunt(): HuntSave {
  try {
    const raw = localStorage.getItem(HUNT_KEY);
    if (!raw) return emptyHunt();
    const parsed = JSON.parse(raw) as Partial<HuntSave>;
    const counters = emptyCounters();
    const src = parsed.counters && typeof parsed.counters === 'object' ? (parsed.counters as unknown as Record<string, unknown>) : {};
    for (const key of Object.keys(counters) as HuntCounterKey[]) {
      const v = src[key];
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) counters[key] = Math.min(1e9, Math.floor(v));
    }
    const doneSrc = Array.isArray(parsed.done) ? parsed.done : [];
    const doneSet = new Set<string>();
    for (const id of doneSrc) {
      if (typeof id === 'string' && huntObjective(id)) doneSet.add(id);
    }
    // Cohérence : un objectif validé a au moins atteint sa cible.
    for (const o of HUNT_OBJECTIVES) {
      if (counters[o.counter] >= o.target) doneSet.add(o.id);
    }
    const done = HUNT_OBJECTIVES.filter((o) => doneSet.has(o.id)).map((o) => o.id);
    const title = typeof parsed.title === 'string' && doneSet.has(parsed.title) ? parsed.title : '';
    // Un titre déjà équipé (ou un retrait explicite) vaut choix du joueur : plus d'auto-équipement.
    const titlePicked = parsed.titlePicked === true || title !== '';
    return { counters, done, title, titlePicked };
  } catch {
    return emptyHunt();
  }
}

export function saveHunt(save: HuntSave): void {
  try {
    localStorage.setItem(HUNT_KEY, JSON.stringify(save));
  } catch {
    // Stockage bloqué : la progression reste en mémoire.
  }
}

export interface HuntCompletion {
  objective: HuntObjective;
  /** Premier titre débloqué et équipé automatiquement (aucun titre équipé jusque-là). */
  autoEquipped: boolean;
}

/** Ajoute des compteurs, valide les objectifs atteints et équipe le premier titre si aucun ne l'est. */
export function recordHunt(save: HuntSave, inc: Partial<HuntCounters>): { save: HuntSave; completed: HuntCompletion[] } {
  const counters: HuntCounters = { ...save.counters };
  let changed = false;
  for (const key of Object.keys(inc) as HuntCounterKey[]) {
    const add = inc[key];
    if (typeof add !== 'number' || !Number.isFinite(add) || add <= 0) continue;
    counters[key] = Math.min(1e9, counters[key] + Math.floor(add));
    changed = true;
  }
  const doneSet = new Set(save.done);
  const completed: HuntCompletion[] = [];
  for (const o of HUNT_OBJECTIVES) {
    if (doneSet.has(o.id)) continue;
    if (counters[o.counter] >= o.target) {
      doneSet.add(o.id);
      completed.push({ objective: o, autoEquipped: false });
    }
  }
  let title = save.title && doneSet.has(save.title) ? save.title : '';
  if (completed.length > 0) {
    // Premier titre équipé d'office uniquement tant que le joueur n'a jamais choisi (ou retiré) de titre.
    if (!title && !save.titlePicked) {
      title = completed[0]!.objective.id;
      completed[0]!.autoEquipped = true;
    }
    changed = true;
  }
  const done = HUNT_OBJECTIVES.filter((o) => doneSet.has(o.id)).map((o) => o.id);
  const next: HuntSave = changed ? { counters, done, title, titlePicked: save.titlePicked } : save;
  return { save: next, completed };
}
