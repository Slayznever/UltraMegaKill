// Boss de salle (v1.26–v1.96) : lus dans game-src/src/game/bossData.ts (ROOM_BOSSES), joués par
// enemies.ts (type 'salle', aiSalle) et affichés par game.ts (updateRoomBoss / onRoomBossKilled, relais roomBossFollowUp).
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

/** Chiffres communs aux quarante-cinq boss de salle, lus dans bossData.ts et game.ts. */
export const ROOM_BOSS_STATS = {
  count: ROOM_BOSSES.length,
  /** La plage réelle des quarante-cinq gardiens courts, de 190 à 330 PV (lue dans ROOM_BOSSES). */
  hpRangeMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpRangeMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  hpMin: Math.min(...ROOM_BOSSES.map((def) => def.hp)),
  hpMax: Math.max(...ROOM_BOSSES.map((def) => def.hp)),
  chapters: [...new Set(ROOM_BOSSES.map((def) => def.chapter))].length,
  chapterCodes: 'chapitres 1 à 7 : cinq dans LE PRÉLUDE (1-03 LE TREUIL v1.74, 1-04 LE PISTON v1.78, 1-06 LE FOURCHEUR v1.62, 1-09 LE BRASIER, 1-10 LE LAMPADAIRE v1.94), cinq dans LE COFFRE (2-04 LE TAMPON v1.90, 2-06 LE MOULIN v1.72, 2-07 LE VERROU, 2-08 LE RESSORT v1.76, 2-09 LE SOUPIRAIL v1.47), six dans LA FOURNAISE (3-04 LE TAMBOUR v1.57, 3-05 LE MASSICOT v1.80, 3-06 LE FONDEUR v1.49, 3-08 LE LINGOT v1.75, 3-09 LE VEILLEUR, 3-10 LA TUYÈRE v1.91), six dans L’ABÎME (4-04 LE SONNEUR v1.52, 4-05 LE BRISEUR, 4-06 LE GOUFFRE v1.81, 4-07 LE NOYEUR v1.60, 4-08 L’ŒIL DE LA FAILLE, 4-09 LE REMOUS v1.95), cinq dans LE PANTHÉON (5-04 LE RELIQUAIRE v1.77, 5-05 LA COURONNE, 5-06 LE LUSTRE v1.84, 5-08 LE CARROUSEL v1.67, 5-09 L’ŒIL DE SALLE), sept dans LA MACHINE-MONDE (6-02 L’ÉQUERRE v1.70, 6-03 LE RÉGULATEUR v1.44, 6-04 LE BALANCIER v1.82, 6-07 LA FORGE, 6-08 L’ALTERNATEUR v1.93, 6-09 LE CONTREPOIDS v1.46, 6-10 LE NOYAU v1.85) et onze dans LA PORTE DE CUIVRE (7-01 LE CIBOIRE v1.96 puis LE HUBLOT v1.92, 7-02 LA GÂCHETTE v1.89, 7-03 LE PILON v1.42, 7-04 LE BATTANT v1.73, 7-05 LE PÊNE v1.79, 7-06 LE LIEN, 7-07 LE PIGNON v1.87, 7-08 LE VANTAIL v1.83, 7-09 LE LOQUET v1.86, 7-10 LE MANDAT v1.88) — 45 gardiens de salle ; LE LAMPADAIRE est le 5e du chapitre 1, LE TAMPON est le 5e du chapitre 2, LA TUYÈRE est le 6e du chapitre 3, LE REMOUS est le 6e du chapitre 4, LE NOYAU est le 7e du chapitre 6, L’ALTERNATEUR le 5e du chapitre 6, LE HUBLOT est le 10e du chapitre 7, LE PIGNON le 7e du chapitre 7, LE LOQUET le 6e du chapitre 7, LE MANDAT le 8e du chapitre 7 et LA GÂCHETTE le 9e du chapitre 7 ; LE CIBOIRE (v1.96) est le 45e gardien de salle et le 11e du chapitre 7 : en 7-01 LE SEUIL DE CUIVRE, LE CIBOIRE surgit d’abord et LE HUBLOT prend le relais à sa mort, herse fermée (roomBossForLevel rend le dernier listé du niveau, roomBossFollowUp le précédent).',
  /** Points de base du type 'salle' dans enemies.ts CFG.salle (awardPoints garde max(500, points)). */
  basePoints: 1500,
  /** Barre de vie nommée et récompense à la mort (HUD), comme les sentinelles. */
  namedHealthBar: true,
  /** Section du musée : roomSeen / roomDefeated, compteur VAINCUS sur ROOM_BOSSES.length (45). */
  museumKey: 'bloodisfuel.museum.v1',
  museumTotal: ROOM_BOSSES.length,
  /** 70 boss de niveau + 45 boss de salle = 115 boss dans la page « boss par type d’attaque ». */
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
    text: 'Quarante-quatre niveaux ont une salle de boss de salle (45 gardiens : en 7-01, LE CIBOIRE et LE HUBLOT se relaient dans la même salle) : 1-03 (LE TREUIL, v1.74), 1-04 (LE PISTON, v1.78), 1-06 (LE FOURCHEUR, v1.62), 1-09 (LE BRASIER), 1-10 (LE LAMPADAIRE, v1.94), 2-04 (LE TAMPON, v1.90), 2-06 (LE MOULIN, v1.72), 2-07 (LE VERROU), 2-08 (LE RESSORT, v1.76), 2-09 (LE SOUPIRAIL, v1.47), 3-04 (LE TAMBOUR, v1.57), 3-05 (LE MASSICOT, v1.80), 3-06 (LE FONDEUR, v1.49), 3-08 (LE LINGOT, v1.75), 3-09 (LE VEILLEUR), 3-10 (LA TUYÈRE, v1.91), 4-04 (LE SONNEUR, v1.52), 4-05 (LE BRISEUR), 4-06 (LE GOUFFRE, v1.81), 4-07 (LE NOYEUR, v1.60), 4-08 (L’ŒIL DE LA FAILLE), 4-09 (LE REMOUS, v1.95), 5-04 (LE RELIQUAIRE, v1.77), 5-05 (LA COURONNE), 5-06 (LE LUSTRE, v1.84), 5-08 (LE CARROUSEL, v1.67), 5-09 (L’ŒIL DE SALLE), 6-02 (L’ÉQUERRE, v1.70), 6-03 (LE RÉGULATEUR, v1.44), 6-04 (LE BALANCIER, v1.82), 6-07 (LA FORGE), 6-08 (L’ALTERNATEUR, v1.93), 6-09 (LE CONTREPOIDS, v1.46), 6-10 (LE NOYAU, v1.85), 7-01 (LE CIBOIRE, v1.96, puis LE HUBLOT, v1.92), 7-02 (LA GÂCHETTE, v1.89), 7-03 (LE PILON, v1.42), 7-04 (LE BATTANT, v1.73), 7-05 (LE PÊNE, v1.79), 7-06 (LE LIEN), 7-07 (LE PIGNON, v1.87), 7-08 (LE VANTAIL, v1.83), 7-09 (LE LOQUET, v1.86) et 7-10 (LE MANDAT, v1.88) — 45 gardiens de salle : cinq dans LE PRÉLUDE, cinq dans LE COFFRE, six dans LA FOURNAISE, six dans L’ABÎME, cinq dans LE PANTHÉON, sept dans LA MACHINE-MONDE et onze dans LA PORTE DE CUIVRE.'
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
    text: 'Quand le gardien meurt (onRoomBossKilled), setRoomDoorClosed(false) ouvre la herse : sa boîte de collision redevient inactive et elle monte au plafond, à sa position fermée + (hauteur − 0,9) × 0,5 + 0,8 m. Le musée note « vaincu », le toast « LA HERSE S’OUVRE » accompagne la récompense, et le joueur gagne un gain de style d’élite et 1 500 points (awardPoints garde max(500, points)). En 7-01 LE SEUIL DE CUIVRE seulement, la mort de LE CIBOIRE ne lève pas la herse : LE HUBLOT prend le relais dans la même salle (roomBossFollowUp), la herse reste fermée (toast « LE HUBLOT — BOSS DE SALLE · LA HERSE RESTE FERMÉE ») et ne remonte qu’à la mort du second gardien.',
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
    text: 'LE VERROU et L’ŒIL DE SALLE rechargent complètement les armes à feu (weapons.refillAmmo : 6 fers du LANCE-CUIVRE, refroidissement de la chaleur, recharge remise à zéro). LE BRASIER, LE VEILLEUR, LE BRISEUR, LE LIEN, L’ŒIL DE LA FAILLE, LE TAMBOUR, LE NOYEUR, LE FOURCHEUR, LE CARROUSEL (v1.67), L’ÉQUERRE (v1.70), LE MOULIN (v1.72), LE BATTANT (v1.73), LE TREUIL (v1.74), LE LINGOT (v1.75), LE RESSORT (v1.76), LE RELIQUAIRE (v1.77), LE PISTON (v1.78), LE PÊNE (v1.79), LE GOUFFRE (v1.81), LE BALANCIER (v1.82), LE VANTAIL (v1.83), LE NOYAU (v1.85), LE LOQUET (v1.86), LE PIGNON (v1.87), LE MANDAT (v1.88), LA GÂCHETTE (v1.89), L’ALTERNATEUR (v1.93), LE LAMPADAIRE (v1.94), LE REMOUS (v1.95) et LE CIBOIRE (v1.96) rendent +40 PV. LA FORGE donne le crâne d’or du niveau (6-07 en cache un) s’il reste à prendre, hors coop et hors Rush, sinon +40 PV. En coop, le crâne d’or cède la place au soin +40 PV ; la recharge des armes reste accordée.',
  },
  {
    id: 'musee',
    kicker: 'ILS COMPTENT AU MUSÉE',
    title: 'SECTION « BOSS DE SALLE » : 0/45 À 45/45 VAINCUS',
    text: 'Les boss de salle ne sont pas des espèces du bestiaire (ils ne comptent pas dans les 157 espèces), mais ils comptent au musée : museum.ts ajoute roomSeen et roomDefeated à l’état sauvegardé bloodisfuel.museum.v1 ; la section « BOSS DE SALLE » du musée affiche 0/45 à 45/45 gardiens vaincus (titre « BOSS DE SALLE (v1.26–v1.96) ») ; en 7-01 LE SEUIL DE CUIVRE, LE CIBOIRE et LE HUBLOT comptent comme deux entrées distinctes. Elle donne 115 boss au total (70 de niveau + 45 de salle) dans la page « boss par type d’attaque ».',
  },
  {
    id: 'coop',
    kicker: 'COOP',
    title: 'LA HERSE ET LE BOSS SONT DIFFUSÉS À L’INVITÉ',
    text: 'L’état de la salle (roomDoorClosed) est envoyé par l’hôte dans netState et appliqué chez l’invité par level.applyNetState ; le gardien est créé chez l’invité avec sa variante (1 à 45 : l’ŒIL DE LA FAILLE porte le code 8, LE PILON le code 9, LA COURONNE le code 10, LE RÉGULATEUR le code 11, LE CONTREPOIDS le code 12, LE SOUPIRAIL le code 13, LE FONDEUR le code 14, LE SONNEUR le code 15, LE TAMBOUR le code 16, LE NOYEUR le code 17, LE FOURCHEUR le code 18, LE CARROUSEL le code 19, L’ÉQUERRE le code 20, LE MOULIN le code 21, LE BATTANT le code 22, LE TREUIL le code 23, LE LINGOT le code 24, LE RESSORT le code 25, LE RELIQUAIRE le code 26, LE PISTON le code 27, LE PÊNE le code 28, LE GOUFFRE le code 30, LE BALANCIER le code 31, LE VANTAIL le code 32, LE LUSTRE le code 33, LE NOYAU le code 34, LE LOQUET le code 35, LE PIGNON le code 36, LE MANDAT le code 37, LA GÂCHETTE le code 38, LE TAMPON le code 39, LA TUYÈRE le code 40, LE HUBLOT le code 41, L’ALTERNATEUR le code 42, LE LAMPADAIRE le code 43, LE REMOUS le code 44, LE CIBOIRE le code 45) et son nom (enemies.ts, spawn « salle »), et ses morts viennent de l’hôte. Pour L’ŒIL DE LA FAILLE, les télégraphes sont visibles des deux côtés : l’hôte dessine la bande du REGARD en quatre cercles cyan au sol et un marqueur blanc de balayage, l’invité reçoit les quatre cercles par le champ tg du snapshot (champ fb pour l’aveuglement et les paupières) ; la LENTILLE DE FAILLE brisée par l’invité envoie le message coop « lens » à l’hôte, qui seul aveugle son gardien (6 s). La vérification v1.26 a été faite en simulation dans la page (état de salle, herse, création du boss chez l’invité) ; il n’y a toujours pas eu de vraie session WebRTC entre deux machines.',
  },
  {
    id: 'faille',
    kicker: 'L’ŒIL DE LA FAILLE — 4-08 (v1.34)',
    title: 'PAUPIÈRES FERMÉES = INVULNÉRABLE ; CASSE LA LENTILLE DE FAILLE POUR L’AVEUGLER 6 S',
    text: 'En 4-08 (chapitre 4 L’ABÎME), l’ŒIL DE LA FAILLE du décor, posé au fond de l’arène devant la herse, devient le gardien : 300 PV, type zone, soin +40 PV, 8e boss de salle du musée. Il ne se déplace pas. Ses paupières s’ouvrent et se ferment pour annoncer les phases : fermées, tous les tirs ricochent (aucun dégât). REGARD : les paupières s’ouvrent, le regard balaie le sol de gauche à droite pendant 1,5 s (quatre cercles cyan dessinent la bande de 2,6 m verrouillée à la hauteur du joueur, la prunelle glisse et un marqueur blanc balaie la bande), puis frappe : 14 dégâts à quiconque reste dans la bande (le coéquipier en coop aussi). L’objet de la salle, la LENTILLE DE FAILLE (monolithe d’obsidienne à pointe cyan, 6 PV, dans l’arène à droite), une fois brisée par les tirs, aveugle le gardien 6 s : paupières closes, prunelle éteinte, halo coupé, et tous les dégâts passent — c’est la seule fenêtre pour le blesser. À la fin de l’aveuglement, la lentille se reforme et le cycle recommence.',
  },
];

/**
 * Vrai si le résumé d'attaque porte un chiffre (durée, dégâts, distance, vitesse, couleur) absent de la liste
 * structurée des attaques (nom, télégraphe, dégâts, texte). Dans ce cas seulement la fiche l'affiche en plus de
 * la liste ; sinon le résumé ne ferait que répéter l'attaque décrite juste au-dessus.
 */
export function attackSummaryAddsInfo(
  summary: string,
  attacks: { name: string; windup: number; damage: number; text: string }[],
): boolean {
  const norm = (value: string): string => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const facts = (value: string): Set<string> =>
    new Set(
      (norm(value).match(/0x[0-9a-f]+|\d+(?:[.,]\d+)?/g) ?? []).map((token) =>
        token.startsWith('0x') ? token : `n:${Number(token.replace(',', '.'))}`,
      ),
    );
  const structured = attacks.map((attack) => `${attack.name} ${attack.windup} ${attack.damage} ${attack.text}`).join(' ');
  const known = facts(structured);
  return [...facts(summary)].some((fact) => !known.has(fact));
}
