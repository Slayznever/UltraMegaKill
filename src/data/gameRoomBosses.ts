// Boss de salle (v1.26–v1.32) : lus dans game-src/src/game/bossData.ts (ROOM_BOSSES), joués par
// enemies.ts (type 'salle', aiSalle) et affichés par game.ts (updateRoomBoss / onRoomBossKilled).
// La herse est construite par level/level.ts (setRoomDoorClosed), le musée par museum.ts
// (markRoomBoss / museumRoomBosses) et la coop diffuse roomDoorClosed dans netState.
import { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel, type RoomBossDef } from '../../game-src/src/game/bossData';
import { CHAPTERS } from '../../game-src/src/game/levels';

export { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel };
export type { RoomBossDef };

export const ROOM_BOSS_SOURCE =
  'game-src/src/game/bossData.ts (ROOM_BOSSES) + enemies.ts (aiSalle) + game.ts (updateRoomBoss, onRoomBossKilled) + level/level.ts (setRoomDoorClosed) + museum.ts (markRoomBoss)';

/** Code lisible d'un niveau (« 4-05 », « 7-06 ») depuis son index 0..69. */
export function roomBossLevelCode(level: number): string {
  return `${Math.floor(level / 10) + 1}-${String((level % 10) + 1).padStart(2, '0')}`;
}

/** Nom du chapitre d'un boss de salle (CHAPTERS de levels.ts). */
export function roomBossChapterName(def: RoomBossDef): string {
  return CHAPTERS[def.chapter]?.name ?? `CHAPITRE ${def.chapter + 1}`;
}

/** Chiffres communs aux sept boss de salle, lus dans bossData.ts et game.ts. */
export const ROOM_BOSS_STATS = {
  count: ROOM_BOSSES.length,
  /** La plage réelle des sept gardiens courts, de 190 à 320 PV (lue dans ROOM_BOSSES). */
  hpRangeMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpRangeMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  hpMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  chapters: [...new Set(ROOM_BOSSES.map((def) => def.chapter))].length,
  chapterCodes: 'chapitres 1 à 7',
  /** Points de base du type 'salle' dans enemies.ts CFG.salle (awardPoints garde max(500, points)). */
  basePoints: 1500,
  /** Barre de vie nommée et récompense à la mort (HUD), comme les sentinelles. */
  namedHealthBar: true,
  /** Section du musée : roomSeen / roomDefeated, compteur VAINCUS sur 7. */
  museumKey: 'bloodisfuel.museum.v1',
  museumTotal: ROOM_BOSSES.length,
  /** 70 boss de niveau + 7 boss de salle = 77 boss dans la page « boss par type d’attaque ». */
  levelBosses: 70,
  totalBosses: 70 + ROOM_BOSSES.length,
} as const;

export interface RoomBossMechanicRow {
  id: 'emplacement' | 'fermeture' | 'ouverture' | 'mort' | 'recompense' | 'musee' | 'coop';
  kicker: string;
  title: string;
  text: string;
}

/** La mécanique de la salle de boss, telle qu'elle est codée dans game.ts, level.ts et museum.ts. */
export const ROOM_BOSS_MECHANICS: RoomBossMechanicRow[] = [
  {
    id: 'emplacement',
    kicker: 'UNE HERSE PAR NIVEAU CONCERNÉ',
    title: 'LA SALLE INTERMÉDIAIRE VA DE zDoor = −0,34 × LONGUEUR À L’ENTRÉE',
    text: 'Sept niveaux ont une salle de boss de salle : 1-09 (LE BRASIER), 2-07 (LE VERROU), 3-09 (LE VEILLEUR), 4-05 (LE BRISEUR), 5-09 (L’ŒIL DE SALLE), 6-07 (LA FORGE) et 7-06 (LE LIEN). Dans level/level.ts, roomBossForLevel(index) construit à zDoor = −0,34 × longueur de la salle une herse d’acier (solid « room-gate ») de 2 × largeur − 0,8 m, haute de hauteur − 0,9 m et épaisse de 0,5 m. Elle naît invisible et traversable (boîte de collision désactivée) : la salle reste ouverte tant que le joueur n’y entre pas.',
  },
  {
    id: 'fermeture',
    kicker: 'LA HERSE SE FERME',
    title: 'LE JOUEUR PASSE LE SEUIL (z ≤ zDoor + 2 M) → LA HERSE TOMBE, LE GARDIEN SURGIT',
    text: 'game.ts (updateRoomBoss) déclenche le combat quand le joueur vivant est dans le niveau, dans les bornes x de la salle (x ± (largeur + 3)) et à z ≤ zDoor + 2 m — hors entraînement, épreuve et Boss Rush. La herse devient visible et solide à zDoor (setRoomDoorClosed(true)), le gardien est créé à (x, 0, zDoor + 5 m) avec son type d’attaque, son nom et ses PV, le musée note « rencontré », le toast annonce « BOSS DE SALLE · LA HERSE TOMBE » et un dialogue rappelle PV, type et récompense.',
  },
  {
    id: 'ouverture',
    kicker: 'LA HERSE S’OUVRE',
    title: 'À LA MORT DU GARDIEN, LA HERSE REMONTE AU PLAFOND',
    text: 'Quand le gardien meurt (onRoomBossKilled), setRoomDoorClosed(false) ouvre la herse : sa boîte de collision redevient inactive et elle monte au plafond, à sa position fermée + (hauteur − 0,9) × 0,5 + 0,8 m. Le musée note « vaincu », le toast « LA HERSE S’OUVRE » accompagne la récompense, et le joueur gagne un gain de style d’élite et 1 500 points (awardPoints garde max(500, points)).',
  },
  {
    id: 'mort',
    kicker: 'SI LE JOUEUR MEURT',
    title: 'RESPAWN AU CHECKPOINT D’ENTRÉE (z = 3,4), DU BON CÔTÉ DE LA HERSE FERMÉE',
    text: 'En solo, la mort lance onPlayerDeath puis respawn() après 0,95 s : le joueur revient au checkpoint de la salle (x, 0, 3,4), côté entrée, avec 1,2 s d’invulnérabilité, et deathTimer, la pénalité de style et le compteur de morts du musée s’appliquent. La herse reste fermée et le gardien reste en combat : ni respawn() ni updateRoomBoss() ne réinitialisent la salle. Avec le mutateur « une seule vie » (ou en mode à une vie), la mort termine le niveau. En coop, l’hôte au sol attend que le coéquipier le relève 3 s à côté ; si les deux joueurs sont au sol, l’équipe est à terre.',
  },
  {
    id: 'recompense',
    kicker: 'LA RÉCOMPENSE',
    title: 'SOIN +40 PV, RECHARGE DES ARMES À FEU OU CRÂNE D’OR',
    text: 'LE VERROU et L’ŒIL DE SALLE rechargent complètement les armes à feu (weapons.refillAmmo : 6 fers du LANCE-CUIVRE, refroidissement de la chaleur, recharge remise à zéro). LE BRASIER, LE VEILLEUR, LE BRISEUR et LE LIEN rendent +40 PV. LA FORGE donne le crâne d’or du niveau (6-07 en cache un) s’il reste à prendre, hors coop et hors Rush, sinon +40 PV. En coop, le crâne d’or cède la place au soin +40 PV ; la recharge des armes reste accordée.',
  },
  {
    id: 'musee',
    kicker: 'ILS COMPTENT AU MUSÉE',
    title: 'SECTION « BOSS DE SALLE » : 0/7 À 7/7 VAINCUS',
    text: 'Les boss de salle ne sont pas des espèces du bestiaire (ils ne comptent pas dans les 40 espèces), mais ils comptent au musée : museum.ts ajoute roomSeen et roomDefeated à l’état sauvegardé bloodisfuel.museum.v1, avec une fiche par gardien (defeated / seen / unknown) et le compteur « BOSS DE SALLE — x/7 VAINCUS · UN PAR CHAPITRE 1 À 7 ». En coop ou en Boss Rush, roomBossRecord n’écrit rien : la coop reste hors classement et le musée reste solo.',
  },
  {
    id: 'coop',
    kicker: 'COOP',
    title: 'LA HERSE ET LE BOSS SONT DIFFUSÉS À L’INVITÉ',
    text: 'L’état de la salle (roomDoorClosed) est envoyé par l’hôte dans netState et appliqué chez l’invité par level.applyNetState ; le gardien est créé chez l’invité avec sa variante et son nom (enemies.ts, spawn « salle »), et ses morts viennent de l’hôte. La vérification v1.26 a été faite en simulation dans la page (état de salle, herse, création du boss chez l’invité) ; il n’y a toujours pas eu de vraie session WebRTC entre deux machines.',
  },
];
