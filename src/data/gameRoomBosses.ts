// Boss de salle (v1.26–v1.34) : lus dans game-src/src/game/bossData.ts (ROOM_BOSSES), joués par
// enemies.ts (type 'salle', aiSalle) et affichés par game.ts (updateRoomBoss / onRoomBossKilled).
// La herse est construite par level/level.ts (setRoomDoorClosed), le musée par museum.ts
// (markRoomBoss / museumRoomBosses) et la coop diffuse roomDoorClosed dans netState.
import { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel, type RoomBossDef } from '../../game-src/src/game/bossData';
import { CHAPTERS } from '../../game-src/src/game/levels';

export { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel };
export type { RoomBossDef };

export const ROOM_BOSS_SOURCE =
  'game-src/src/game/bossData.ts (ROOM_BOSSES) + enemies.ts (aiSalle, aiSalleFaille, blindFailleBoss) + game.ts (updateRoomBoss, onRoomBossKilled, onFailleLensBroken) + level/level.ts (setRoomDoorClosed, LENTILLE DE FAILLE) + museum.ts (markRoomBoss)';

/** Code lisible d'un niveau (« 4-08 », « 7-06 ») depuis son index 0..69. */
export function roomBossLevelCode(level: number): string {
  return `${Math.floor(level / 10) + 1}-${String((level % 10) + 1).padStart(2, '0')}`;
}

/** Nom du chapitre d'un boss de salle (CHAPTERS de levels.ts). */
export function roomBossChapterName(def: RoomBossDef): string {
  return CHAPTERS[def.chapter]?.name ?? `CHAPITRE ${def.chapter + 1}`;
}

/** Chiffres communs aux douze boss de salle, lus dans bossData.ts et game.ts. */
export const ROOM_BOSS_STATS = {
  count: ROOM_BOSSES.length,
  /** La plage réelle des douze gardiens courts, de 190 à 330 PV (lue dans ROOM_BOSSES). */
  hpRangeMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpRangeMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  hpMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  chapters: [...new Set(ROOM_BOSSES.map((def) => def.chapter))].length,
  chapterCodes: 'chapitres 1 à 7 : un dans chacun des chapitres 1 à 3, deux dans L’ABÎME (4-05, 4-08), LE PANTHÉON (5-05, 5-09) et LA PORTE DE CUIVRE (7-03, 7-06), et trois dans LA MACHINE-MONDE (6-03 LE RÉGULATEUR v1.44, 6-07, 6-09 LE CONTREPOIDS v1.46)',
  /** Points de base du type 'salle' dans enemies.ts CFG.salle (awardPoints garde max(500, points)). */
  basePoints: 1500,
  /** Barre de vie nommée et récompense à la mort (HUD), comme les sentinelles. */
  namedHealthBar: true,
  /** Section du musée : roomSeen / roomDefeated, compteur VAINCUS sur 12. */
  museumKey: 'bloodisfuel.museum.v1',
  museumTotal: ROOM_BOSSES.length,
  /** 70 boss de niveau + 12 boss de salle = 82 boss dans la page « boss par type d’attaque ». */
  levelBosses: 70,
  totalBosses: 70 + ROOM_BOSSES.length,
} as const;

export interface RoomBossMechanicRow {
  id: 'emplacement' | 'fermeture' | 'ouverture' | 'mort' | 'recompense' | 'musee' | 'coop' | 'faille';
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
    text: 'Douze niveaux ont une salle de boss de salle : 1-09 (LE BRASIER), 2-07 (LE VERROU), 3-09 (LE VEILLEUR), 4-05 (LE BRISEUR), 4-08 (L’ŒIL DE LA FAILLE), 5-05 (LA COURONNE), 5-09 (L’ŒIL DE SALLE), 6-03 (LE RÉGULATEUR, v1.44), 6-07 (LA FORGE), 6-09 (LE CONTREPOIDS, v1.46), 7-03 (LE PILON) et 7-06 (LE LIEN) — un par chapitre 1 à 7, un second dans L’ABÎME (4-08), un second dans LE PANTHÉON (5-05, v1.43), un second dans LA PORTE DE CUIVRE (7-03) et un troisième dans LA MACHINE-MONDE (6-09, v1.46, après 6-03 en v1.44). Dans level/level.ts, roomBossForLevel(index) construit à zDoor = −0,34 × longueur de la salle une herse d’acier (solid « room-gate ») de 2 × largeur − 0,8 m, haute de hauteur − 0,9 m et épaisse de 0,5 m. Elle naît invisible et traversable (boîte de collision désactivée) : la salle reste ouverte tant que le joueur n’y entre pas.',
  },
  {
    id: 'fermeture',
    kicker: 'LA HERSE SE FERME',
    title: 'LE JOUEUR PASSE LE SEUIL (z ≤ zDoor + 2 M) → LA HERSE TOMBE, LE GARDIEN SURGIT',
    text: 'game.ts (updateRoomBoss) déclenche le combat quand le joueur vivant est dans le niveau, dans les bornes x de la salle (x ± (largeur + 3)) et à z ≤ zDoor + 2 m — hors entraînement, épreuve et Boss Rush. La herse devient visible et solide à zDoor (setRoomDoorClosed(true)), le gardien est créé à (x, 0, zDoor + 5 m) avec son type d’attaque, son nom et ses PV, le musée note « rencontré », le toast annonce « BOSS DE SALLE · LA HERSE TOMBE » et un dialogue rappelle PV, type et récompense. En 4-08 seulement, L’ŒIL DE LA FAILLE du décor (au fond de l’arène, devant la herse) s’efface et le boss « faille » prend sa place à la même position.',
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
    text: 'LE VERROU et L’ŒIL DE SALLE rechargent complètement les armes à feu (weapons.refillAmmo : 6 fers du LANCE-CUIVRE, refroidissement de la chaleur, recharge remise à zéro). LE BRASIER, LE VEILLEUR, LE BRISEUR, LE LIEN et L’ŒIL DE LA FAILLE rendent +40 PV. LA FORGE donne le crâne d’or du niveau (6-07 en cache un) s’il reste à prendre, hors coop et hors Rush, sinon +40 PV. En coop, le crâne d’or cède la place au soin +40 PV ; la recharge des armes reste accordée.',
  },
  {
    id: 'musee',
    kicker: 'ILS COMPTENT AU MUSÉE',
    title: 'SECTION « BOSS DE SALLE » : 0/12 À 12/12 VAINCUS',
    text: 'Les boss de salle ne sont pas des espèces du bestiaire (ils ne comptent pas dans les 52 espèces), mais ils comptent au musée : museum.ts ajoute roomSeen et roomDefeated à l’état sauvegardé bloodisfuel.museum.v1, avec une fiche par gardien (defeated / seen / unknown) et le compteur « BOSS DE SALLE — x/12 VAINCUS · 12 GARDIENS, CHAPITRES 1 À 7 — TROIS DANS L’ABÎME (4-05, 4-08, 5-05) » (le libellé du musée dans game.ts cite trois gardiens dans L’ABÎME dont 5-05, qui est en réalité dans LE PANTHÉON ; les douze gardiens se répartissent en un par chapitre 1 à 3, deux dans L’ABÎME, deux dans LE PANTHÉON, trois dans LA MACHINE-MONDE et deux dans LA PORTE DE CUIVRE). En coop ou en Boss Rush, roomBossRecord n’écrit rien : la coop reste hors classement et le musée reste solo.',
  },
  {
    id: 'coop',
    kicker: 'COOP',
    title: 'LA HERSE ET LE BOSS SONT DIFFUSÉS À L’INVITÉ',
    text: 'L’état de la salle (roomDoorClosed) est envoyé par l’hôte dans netState et appliqué chez l’invité par level.applyNetState ; le gardien est créé chez l’invité avec sa variante (1 à 12 : l’ŒIL DE LA FAILLE porte le code 8, LE PILON le code 9, LA COURONNE le code 10, LE RÉGULATEUR le code 11, LE CONTREPOIDS le code 12) et son nom (enemies.ts, spawn « salle »), et ses morts viennent de l’hôte. Pour L’ŒIL DE LA FAILLE, les télégraphes sont visibles des deux côtés : l’hôte dessine la bande du REGARD en quatre cercles cyan au sol et un marqueur blanc de balayage, l’invité reçoit les quatre cercles par le champ tg du snapshot (champ fb pour l’aveuglement et les paupières) ; la LENTILLE DE FAILLE brisée par l’invité envoie le message coop « lens » à l’hôte, qui seul aveugle son gardien (6 s). La vérification v1.26 a été faite en simulation dans la page (état de salle, herse, création du boss chez l’invité) ; il n’y a toujours pas eu de vraie session WebRTC entre deux machines.',
  },
  {
    id: 'faille',
    kicker: 'L’ŒIL DE LA FAILLE — 4-08 (v1.34)',
    title: 'PAUPIÈRES FERMÉES = INVULNÉRABLE ; CASSE LA LENTILLE DE FAILLE POUR L’AVEUGLER 6 S',
    text: 'En 4-08 (chapitre 4 L’ABÎME), l’ŒIL DE LA FAILLE du décor, posé au fond de l’arène devant la herse, devient le gardien : 300 PV, type zone, soin +40 PV, 8e boss de salle du musée. Il ne se déplace pas. Ses paupières s’ouvrent et se ferment pour annoncer les phases : fermées, tous les tirs ricochent (aucun dégât). REGARD : les paupières s’ouvrent, le regard balaie le sol de gauche à droite pendant 1,5 s (quatre cercles cyan dessinent la bande de 2,6 m verrouillée à la hauteur du joueur, la prunelle glisse et un marqueur blanc balaie la bande), puis frappe : 14 dégâts à quiconque reste dans la bande (le coéquipier en coop aussi). L’objet de la salle, la LENTILLE DE FAILLE (monolithe d’obsidienne à pointe cyan, 6 PV, dans l’arène à droite), une fois brisée par les tirs, aveugle le gardien 6 s : paupières closes, prunelle éteinte, halo coupé, et tous les dégâts passent — c’est la seule fenêtre pour le blesser. À la fin de l’aveuglement, la lentille se reforme et le cycle recommence.',
  },
];
