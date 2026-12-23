// Chapitre 7 — LA PORTE DE CUIVRE (v1.24, salle cachée du LANCE-CUIVRE en v1.25) : niveaux 7-01 à 7-10,
// dix boss et leurs PV, trois métamorphes, trois invocateurs, cinq crânes, dispositions de salle,
// sentinelles, danger COURANT, ambiance SEUIL DE CUIVRE, secret HERSE DE CUIVRE et salle cachée
// du 7-01 où se ramasse le LANCE-CUIVRE (touche 6).
// Tout est lu dans game-src (levels.ts, bossRoster.ts, bossData.ts, engine/renderData.ts,
// game.ts SENTINEL_LEVELS, level/level.ts, enemyRoster.ts) ; rien n'est recopié à la main.
// Le fichier level.ts importe three : seules les données pures sont importées ici, et la
// table des dispositions vient de gameLayouts.ts (généré depuis level.ts).

import { CHAPTERS, COPPER_CHAPTER, LEVELS_PER_CHAPTER, LEVEL_META, levelHasSecret, secretVariantFor, type SecretKind } from '../../game-src/src/game/levels';
import { bossIdentityForLevel, type BossKind } from '../../game-src/src/game/bossRoster';
import { BOSS_PATTERNS, bossForLevel, BOSS_SPECIALS } from '../../game-src/src/game/bossData';
import { CHAPTER_AMBIENCE } from '../../game-src/src/game/engine/renderData';
import { GAME_LAYOUTS } from './gameLayouts';
import { BOSS_ARCHETYPE_LABELS } from './gameLevels';
import { HAZARD_ROWS, HAZARD_TIMING } from './gameHazards';
import { SENTINEL_VARIANTS } from './gameSentinels';
import { ENEMY_ROSTER } from './gameRoster';

export const COPPER_CHAPTER_INFO = CHAPTERS[COPPER_CHAPTER]!;
export const COPPER_FIRST_INDEX = COPPER_CHAPTER * LEVELS_PER_CHAPTER;

const SECRET_LABELS: Record<SecretKind, string> = {
  plateforme: 'Plateforme',
  hauteur: 'Nacelle en hauteur',
  cage: 'Cage scellée (3 sceaux dorés)',
  caisse: 'Caisse dorée (3 tirs de revolver)',
  engrenage: 'Engrenage doré (3 sceaux dorés)',
  porte: 'Herse de cuivre (3 sceaux dorés)',
};

export interface CopperLevel {
  index: number;
  code: string;
  name: string;
  subtitle: string;
  /** Disposition de salle (ROOM_LAYOUT_NAMES via gameLayouts.ts), vide pour la salle historique 7-01. */
  layoutId: string;
  layoutName: string;
  bossName: string;
  bossSubtitle: string;
  bossKind: BossKind;
  bossArchetype: string;
  bossHp: number;
  patternLabel: string;
  patternSummary: string;
  secret: { has: boolean; kind: SecretKind | null; label: string };
  /** Sentinelle de la salle (SENTINEL_LEVELS de game.ts, recoupé avec SENTINEL_VARIANTS). */
  sentinel: { id: 'brute' | 'tireuse' | 'zone'; name: string } | null;
}

const layoutOf = (code: string): { id: string; name: string } => {
  const layout = GAME_LAYOUTS.find((entry) => entry.levels.includes(code));
  return layout ? { id: layout.id, name: layout.name } : { id: 'historique', name: 'SALLE HISTORIQUE' };
};

const sentinelOf = (code: string): CopperLevel['sentinel'] => {
  for (const variant of SENTINEL_VARIANTS) {
    if (variant.levels.includes(code)) return { id: variant.id, name: variant.name };
  }
  return null;
};

/** Les dix niveaux 7-01 à 7-10, dans l'ordre de la descente. */
export const COPPER_LEVELS: CopperLevel[] = LEVEL_META.filter((meta) => meta.chapter === COPPER_CHAPTER).map((meta) => {
  const identity = bossIdentityForLevel(meta.index);
  const def = bossForLevel(meta.index);
  const pattern = BOSS_PATTERNS[identity.kind];
  const layout = layoutOf(meta.code);
  const has = levelHasSecret(meta.index);
  const kind = has ? secretVariantFor(meta.index) : null;
  return {
    index: meta.index,
    code: meta.code,
    name: meta.name,
    subtitle: meta.subtitle,
    layoutId: layout.id,
    layoutName: layout.name,
    bossName: identity.name,
    bossSubtitle: identity.subtitle,
    bossKind: identity.kind,
    bossArchetype: BOSS_ARCHETYPE_LABELS[identity.kind],
    bossHp: def.hp,
    patternLabel: pattern.label,
    patternSummary: pattern.summary,
    secret: { has, kind, label: kind ? SECRET_LABELS[kind] : '—' },
    sentinel: sentinelOf(meta.code),
  };
});

export const COPPER_METAMORPHE = COPPER_LEVELS.filter((level) => level.bossKind === 'metamorphe');
export const COPPER_INVOCATEUR = COPPER_LEVELS.filter((level) => level.bossKind === 'invocateur');
export const COPPER_SKULLS = COPPER_LEVELS.filter((level) => level.secret.has);
export const COPPER_SENTINEL_LEVELS = COPPER_LEVELS.filter((level) => level.sentinel !== null);
export const COPPER_HP_MIN = Math.min(...COPPER_LEVELS.map((level) => level.bossHp));
export const COPPER_HP_MAX = Math.max(...COPPER_LEVELS.map((level) => level.bossHp));

export const COPPER_STATS = {
  chapterNumber: COPPER_CHAPTER + 1,
  levels: COPPER_LEVELS.length,
  bosses: COPPER_LEVELS.length,
  skulls: COPPER_SKULLS.length,
  metamorphs: COPPER_METAMORPHE.length,
  invokers: COPPER_INVOCATEUR.length,
  sentinels: COPPER_SENTINEL_LEVELS.length,
  hpMin: COPPER_HP_MIN,
  hpMax: COPPER_HP_MAX,
};

/** Salle cachée du 7-01 LE SEUIL DE CUIVRE et socle du LANCE-CUIVRE (level.ts buildCopperGate, spawnCopperPickup). */
export const COPPER_HIDDEN_ROOM = {
  levelCode: '7-01',
  /** Ouverture percée dans le mur du fond du sas (z = 17) : de x+1,6 à x+3,4, soit 1,8 m. */
  doorFromTo: [1.6, 3.4] as [number, number],
  doorWidth: 1.8,
  chamber: { xFrom: 1.8, xTo: 8.5, zFrom: 17, zTo: 23.5, height: 4.6 },
  pedestal: { dx: 5.2, z: 20.5, y: 2.12 },
  pickupRadius: 1.9,
  saveKey: 'bloodisfuel.copper.v1',
  found:
    'On y trouve le LANCE-CUIVRE (touche 6) et ses trois modes — FER CHAUD, COULÉE, MARÉE DE FONTE —, une réserve de six fers rechargée d’un fer toutes les 1,1 s, +500 points au ramassage, et un déblocage définitif gardé dans bloodisfuel.copper.v1.',
  text:
    'La salle cachée du 7-01 LE SEUIL DE CUIVRE : le mur du fond du sas (z = 17) est percé d’une porte basse de 1,8 m (entre x+1,6 et x+3,4) qui ouvre sur une petite chambre de cuivre (x+1,8 à x+8,5, z 17 à 23,5, hauteur 4,6 m). Le LANCE-CUIVRE flotte au-dessus d’un socle de cuivre à 2,12 m (x+5,2 ; z 20,5) ; il se ramasse au contact, à moins de 1,9 m. Rien n’est ajouté dans la halle des sceaux, la porte scellée ni la chambre du portail : la chambre ne touche ni aux sceaux ni au portail.',
  unlockText:
    'Au ramassage : toast « LANCE-CUIVRE DÉBLOQUÉ — TOUCHE 6 », dialogue des trois modes, +500 points, anneau et étincelles cuivre, et l’arme s’équipe. Le déblocage est définitif (sauvegarde locale bloodisfuel.copper.v1) : le socle reste vide ensuite et un second passage affiche « LANCE-CUIVRE — DÉJÀ EN TA POSSESSION ». Tant que l’arme n’est pas ramassée en campagne, la touche 6 (et la molette) n’équipe pas le LANCE-CUIVRE et affiche « LANCE-CUIVRE VERROUILLÉ — SALLE CACHÉE DU 7-01 ». Elle est en revanche offerte d’office en Arène (Rush, défi du jour, arène personnalisée), Survie, FAILLE, boss secret, salle d’entraînement et coop (hôte et invité), et l’arme imposée aléatoire peut la tirer (7 familles d’armes à feu depuis la v1.25).',
};

/** Seuils de PV où le MÉTAMORPHE change de palier (enemies.ts, bossTier). */
export const COPPER_METAMORPHE_RULE = {
  thresholds: [75, 50, 25],
  invulnerableS: 0.7,
  speedPerTier: 0.12,
  patternCdS: [3.9, 3.2, 2.6],
  text:
    'Le MÉTAMORPHE change de phase à 75 %, 50 % et 25 % des PV : à chaque palier il annonce sa mue, devient invulnérable 0,7 s (anneau au sol et rugissement), gagne 12 % de vitesse par palier et durcit son motif MUE (pluie de cuivre ciblée puis anneaux d’orbes ; recharge 3,9 s, 3,2 s puis 2,6 s).',
  pattern: BOSS_PATTERNS.metamorphe,
  special: BOSS_SPECIALS.metamorphe,
};

/** Règles de l'INVOCATEUR (enemies.ts, invocateurPattern). */
export const COPPER_INVOCATEUR_RULE = {
  telegraphS: 0.8,
  maxAdds: 6,
  addHpMul: 0.6,
  cooldownS: [6.4, 5.4],
  kindsPhase1: ['FONDEUR', 'FONDEUR', 'DRONE'],
  kindsPhase2: ['FONDEUR', 'FONDEUR', 'LAMEUR'],
  text:
    'L’INVOCATEUR télégraphie 0,8 s puis ouvre trois portes de cuivre autour de lui : deux FONDEURS et un DRONE en phase 1, deux FONDEURS et un LAMEUR en phase 2, chacun à 60 % de ses PV, six renforts vivants au plus (recharge 6,4 s, puis 5,4 s en phase 2).',
  pattern: BOSS_PATTERNS.invocateur,
  special: BOSS_SPECIALS.invocateur,
};

/** Danger de salle du chapitre 7 : le COURANT (level.ts HAZARD_BY_CHAPTER[6], game.ts updateHazards). */
export const COPPER_HAZARD = {
  row: HAZARD_ROWS.find((row) => row.id === 'courant')!,
  timing: HAZARD_TIMING,
  text:
    'Le COURANT est le danger propre à La Porte de Cuivre : des électrodes et des arcs électriques de cuivre (rayon 2,1 m). Comme les six autres dangers, il suit le cycle commun : visible au repos, télégraphié 0,9 s, actif 1,3 s puis repos 2,4 s (période 4,6 s) ; une zone active inflige 7 dégâts toutes les 0,4 s et blesse aussi le coéquipier en coop (dégâts calculés par l’hôte). Il est éteint en QUALITÉ BAS (seule la lampe à arc légère reste allumée).',
};

/** Secret propre au chapitre 7 : la HERSE DE CUIVRE (variante « porte » de secretVariantFor). */
export const COPPER_SECRET = {
  kind: 'porte' as SecretKind,
  label: 'HERSE DE CUIVRE',
  levelCode: COPPER_SKULLS.find((level) => level.secret.kind === 'porte')?.code ?? '',
  text:
    'Nouveau type de secret de la v1.24 : la HERSE DE CUIVRE (variante « porte »). Une herse de cuivre au sol, dans le coin arrière gauche de la salle, enferme le crâne derrière ses barreaux ; il faut abattre les trois sceaux dorés flottants pour lever la herse. Elle apparaît au niveau 7-08 (LA FORGE DES PORTES).',
  seals: 3,
  where: 'coin arrière gauche de la salle (x − (largeur − 3,4), −longueur + 3,4)',
};

/** Ambiance du chapitre 7 : SEUIL DE CUIVRE (renderData.ts CHAPTER_AMBIENCE[6]). */
export const COPPER_AMBIENCE = (() => {
  const amb = CHAPTER_AMBIENCE[COPPER_CHAPTER]!;
  const hex = (value: number): string => `#${value.toString(16).padStart(6, '0')}`;
  return {
    key: amb.key,
    title: amb.title,
    fog: hex(amb.fog),
    fogDensity: amb.fogDensity,
    domeStars: amb.domeStars,
    domeHorizon: hex(amb.domeHorizon),
    domeSun: hex(amb.domeSun),
    exposure: amb.mood.exposure,
    contrast: amb.mood.contrast,
    saturation: amb.mood.saturation,
    bloom: amb.mood.bloom,
    bloomThreshold: amb.mood.bloomThreshold,
    vignette: amb.mood.vignette,
  };
})();

/** Décor de cuivre enrichi de la v1.26 (level.ts, buildProceduralZone, chapitre 7 uniquement). */
export const COPPER_DECOR_V126 = {
  version: 'v1.26',
  where: 'salles procédurales du chapitre 7 (7-02 à 7-10 ; la salle historique 7-01 garde son propre décor de portiques)',
  looks: 3,
  lookRule: 'trois lectures de salle selon (index du niveau) % 3 : plaques de cuivre étagées, chaînes et câbles dorés ou vert-de-gris',
  slabsPerSide: 3,
  slabHeight: '1,4 + 0,9 × rang, plafonné à hauteur − 1,4 m',
  slabLengthM: 2.6,
  slabWidthM: '0,55 m (0,9 m pour la lecture 2)',
  chainsPerSide: '3 chaînes de 4 à 6 anneaux (2 chaînes pour la lecture 1)',
  cables: '3 câbles de cuivre (0xb87038) ; 2 câbles vert-de-gris (0x7dffc8) en plus hors lecture 2',
  dustGlows: 6,
  dust: 'six lueurs dorées en suspension (0xffcf90) entre 2,6 m et le plafond',
  lightBars: 'barres de lumière 0xffb050 ou 0x7dffc8 sur les plaques, halo au plafond',
  merge: 'tous les volumes passent par solid() ou cable() puis par mergeStaticGeometry : fusion statique par matériau et par drapeau d’ombre au build de la salle ; les câbles sont du décor lourd, masqués en QUALITÉ BAS',
  calls: 'moins de 10 appels de dessin ajoutés selon RENDER_PERF_V126.fix',
  caveat:
    'La scène 3D n’a pas pu être contrôlée à l’image dans le navigateur de test : le décor de cuivre enrichi et son rendu sont décrits depuis level.ts et post.ts, pas depuis une capture d’écran du jeu. À voir à la main dans le jeu.',
  text:
    'Depuis la v1.26, les salles procédurales de La Porte de Cuivre (7-02 à 7-10) reçoivent un décor de cuivre enrichi et fusionné : sur chaque paroi latérale, trois plaques de cuivre étagées (largeur 0,55 m, 0,9 m pour la troisième lecture, hauteur 1,4 + 0,9 × rang plafonnée à hauteur − 1,4 m, longueur 2,6 m) portent une barre de lumière cuivre ou vert-de-gris ; des chaînes de 4 à 6 anneaux pendent du plafond ; trois câbles de cuivre (deux vert-de-gris en plus hors troisième lecture) traversent la salle ; six poussières dorées en suspension et un halo complètent l’ensemble. Trois lectures de salle se succèdent selon index % 3. Tout passe par solid()/cable() et par la fusion statique du décor par matériau et par drapeau d’ombre (mergeStaticGeometry) ; les câbles comptent dans le décor lourd, masqué en QUALITÉ BAS. Ce décor ajoute moins de 10 appels de dessin.',
};

/** La 24e espèce : le FONDEUR (enemyRoster.ts), apparu avec La Porte de Cuivre ; 36 espèces en v1.29. */
export const COPPER_FONDEUR = ENEMY_ROSTER.find((entry) => entry.type === 'fondeur')!;

/** Les trois sentinelles et tous leurs niveaux (game.ts SENTINEL_LEVELS), pour la légende de l'atlas. */
export const SENTINEL_LOCATIONS = SENTINEL_VARIANTS.map((variant) => ({
  id: variant.id,
  name: variant.name,
  wave: variant.wave,
  levels: variant.levels,
  inChapter7: COPPER_LEVELS.filter((level) => variant.levels.includes(level.code)).map((level) => level.code),
}));

/** Les cinq secrets du chapitre 7, un par niveau à crâne, avec leur variante réelle. */
export const COPPER_SKULL_ROWS = COPPER_SKULLS.map((level) => ({
  code: level.code,
  name: level.name,
  variant: level.secret.kind ?? 'plateforme',
  label: level.secret.label,
}));
