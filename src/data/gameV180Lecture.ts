// Lecture v1.80 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE MASSICOT, la 46e disposition LE CROISILLON et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, engine/enemyModels.ts, engine/enemySprites.ts, game.ts, version.ts).

export interface V180Check {
  id: string;
  num: string;
  name: string;
  badge: string;
  where: string;
  role: string;
  stats: string;
  does: string;
  counter: string;
  note: string;
  source: string;
}

export const V180_CHECKS: V180Check[] = [
  {
    id: 'filet',
    num: '01',
    name: 'LE FILET — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '110e ESPÈCE · 48 PV',
    where: '2-03 COFFRE-FORT 02 · 4-03 LE LAC NOIR · 6-08 LA DYNAMO · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type filet, vague v1.80) · enemies.ts (aiFilet, groundRings, tg du snapshot)',
    stats: '48 PV · 3,0 m/s · rayon 0,60 m · hauteur 2,0 m · tête 1,72 / 0,32 m · couleur 0x8a7aff · cadavre 0x2a2450 · soin 21 · 545 points',
    does:
      'Un cercle traqueur indigo 0x8a7aff à liseré sombre, de rayon FIXE 2,6 m (FILET_R), est posé sur ta position au début de l’armement (lockX / lockZ). Pendant les 1,1 s de l’armement (FILET_WINDUP), le CENTRE du cercle glisse vers toi à 2,6 m/s (FILET_TRACK), en ligne droite, puis s’arrête. À la fin, 11 dégâts non parables (FILET_DMG) une seule fois si tu es dans le cercle (distance au centre mobile ≤ 2,6 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s.',
    counter:
      'Bouge : le cercle te suit à 2,6 m/s, moins vite que ta course. Un pas de côté ou un dash le sème. Rester immobile ou reculer trop lentement te garde dedans. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 2-03 COFFRE-FORT 02, 4-03 LE LAC NOIR et 6-08 LA DYNAMO ; il entre dans la Survie à partir de la vague 12. Fiche complète : #espece-filet.',
    source:
      'game-src/src/game/enemyRoster.ts (filet) ; enemies/enemies.ts (aiFilet, groundRings, FILET_R, FILET_WINDUP, FILET_TRACK, FILET_DMG, FILET_STRIKE, FILET_RECOVER) ; level/level.ts (V180_FORCED_FILET) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'van',
    num: '02',
    name: 'LE VAN — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '111e ESPÈCE · 54 PV',
    where: '3-02 LES BRAISES · 5-02 LES COLONNES · 7-07 LE LABYRINTHE D’ÉTAIN · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type van, vague v1.80) · enemies.ts (aiVan, groundRings, tg du snapshot)',
    stats: '54 PV · 2,9 m/s · rayon 0,66 m · hauteur 2,12 m · tête 1,78 / 0,34 m · couleur 0xff6ad8 · cadavre 0x4a1648 · soin 22 · 555 points',
    does:
      'Télégraphe 1,0 s (VAN_WINDUP) d’un petit cercle fuchsia 0xff6ad8 à liseré sombre de 0,9 m (VAN_R0) à ses pieds ; puis un anneau qui grandit de 0,9 à 5,6 m (VAN_R1) en 0,9 s (VAN_T) et blesse AU PASSAGE : 12 dégâts non parables (VAN_DMG), une fois par lâcher, si ta distance à lui est à 0,55 m près du rayon courant (|distance − rayon| ≤ 0,55 m, |Δy| < 2,6 m). Récupération 0,9 s (VAN_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'L’anneau balaie la salle du centre vers l’extérieur : après son passage à ta distance, dash vers lui ou cours vers lui pour passer derrière le front, ou tiens-toi au-delà de 5,6 m. Reculer en même temps que l’anneau le laisse collé à toi. Sauter ne suffit pas. Il ne bouge pas pendant son armement ni pendant le lâcher : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 3-02 LES BRAISES, 5-02 LES COLONNES et 7-07 LE LABYRINTHE D’ÉTAIN ; il entre dans la Survie à partir de la vague 12. Fiche complète : #espece-van.',
    source:
      'game-src/src/game/enemyRoster.ts (van) ; enemies/enemies.ts (aiVan, groundRings, VAN_R0, VAN_R1, VAN_WINDUP, VAN_T, VAN_HALF, VAN_DMG, VAN_RECOVER) ; level/level.ts (V180_FORCED_VAN) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'massicot',
    num: '03',
    name: 'LE MASSICOT — 29e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '310 PV · TYPE ZONE · CODE COOP 29',
    where: '3-05 LA COULÉE (niveau 24) · CHAPITRE 3 LA FOURNAISE · RÉCOMPENSE SOIN +40 PV · MUSÉE 29/29',
    role: 'bossData.ts (ROOM_BOSSES, id massicot) · enemies.ts (aiSalleMassicot, groundRings, roomBossVariantCode, massicotVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '310 PV · type Zone · type d’attaque : zone · soin +40 PV · code coop 29',
    does:
      'DEUX ATTAQUES ALTERNÉES, TÉLÉGRAPHIÉES. LE COULOIR — armement 1,0 s : deux rangées parallèles de quatre cercles cuivre 0xffb050 de 1,5 m, à 2,4 m de part et d’autre de l’axe gardien → ta position verrouillée, de 2,5 à 13,6 m ; à la fin, 13 dégâts si tu es dans un cercle (le couloir central sous 0,9 m de l’axe et l’extérieur au-delà de 3,9 m sont sûrs). LE POINÇON — armement 0,9 s : un cercle cuivre 0xffb050 de 3,2 m centré sur ta position ; à la fin, 15 dégâts si tu es dedans. Récupération 1,4 s (dégâts subis ×1,5, anneau doré), recharge 1,5 à 2,0 s.',
    counter:
      'Pour LE COULOIR, reste sur l’axe (à moins de 0,9 m) ou fais un pas de côté hors des rangées (au-delà de 3,9 m de l’axe). Pour LE POINÇON, sors du cercle de 3,2 m à pied ou en dash pendant les 0,9 s. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 3-05 LA COULÉE (niveau 24), chapitre 3 LA FOURNAISE (le champ chapter: 2 du code est un index à partir de 0 ; le site affiche le numéro du chapitre). Répartition réelle des 29 gardiens : 4 / 4 / 5 / 4 / 4 / 4 / 4 (LA FOURNAISE en a cinq, les six autres chapitres quatre). Fiche du gardien de salle : #sim-room-boss-massicot ; fiche dans la page des gardiens : #gardien-massicot.',
    source:
      'game-src/src/game/bossData.ts (ROOM_BOSSES, massicot) ; enemies/enemies.ts (aiSalleMassicot, groundRings, MASSICOT_ROW_OFF, MASSICOT_ROW_R, MASSICOT_ROW_D, MASSICOT_ROW_WINDUP, MASSICOT_ROW_DMG, MASSICOT_PIN_R, MASSICOT_PIN_WINDUP, MASSICOT_PIN_DMG, MASSICOT_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'croisillon',
    num: '04',
    name: 'LE CROISILLON — 46e DISPOSITION DE SALLE',
    badge: 'CROIX SOLIDE AU CENTRE ET QUATRE COUVERTS BAS · 5-09 ET 7-10',
    where: '5-09 LE SANCTUAIRE (48, LE PANTHÉON) · 7-10 LA PORTE DE CUIVRE (69, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout croisillon, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV180Layout)',
    stats: '2 murs en croix de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m · 4 couverts bas de 1,6 × 0,95 × 1,6 m à ± 3,2 m (z = −0,46 l et −0,76 l) · 6 blocs solides',
    does:
      'Une croix solide de deux murs de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m se dresse au centre de la salle (z = −0,56 l), plus quatre couverts bas de 1,6 × 0,95 × 1,6 m à ± 3,2 m (z = −0,46 l et −0,76 l) ; 6 blocs solides au total. Décor non solide (dressV180Layout) : liserés de cuivre sur la croix, halos orange aux quatre bras, liserés et couronnements des quatre couverts, halo au cœur de la croix, arche d’acier, brume basse et deux lampes à arc.',
    counter:
      'On contourne la croix par les côtés, ou on passe entre les couverts bas ; les couverts font 0,95 m de haut et la croix 2,4 m : la croix ne se saute pas, les couverts se franchissent d’un saut. Les couverts et la croix sont des blocs solides.',
    note:
      'Où la trouver : 5-09 LE SANCTUAIRE (48) et 7-10 LA PORTE DE CUIVRE (69) seulement ; aucun autre niveau ne l’utilise. Les autres dispositions gardent leurs deux niveaux (LE PEIGNE reste en 19 et 59) ; HERSES DE CUIVRE n’est plus tirée par aucun niveau.',
    source:
      'game-src/src/game/level/level.ts (RoomLayout croisillon, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 48 et 69, layoutBlocks, dressV180Layout) ; src/data/gameLayouts.ts (LE CROISILLON, 5-09 et 7-10).',
  },
];

export const V180_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '111 (109 → 111 : LE FILET, LE VAN)'],
  ['DISPOSITIONS', '46 (45 → 46 : LE CROISILLON)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '29 (28 → 29 : LE MASSICOT, code coop 29)'],
  [
    'RÉPARTITION PAR CHAPITRE',
    '4 / 4 / 5 / 4 / 4 / 4 / 4 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 4, LE PANTHÉON 4, LA MACHINE-MONDE 4, LA PORTE DE CUIVRE 4)',
  ],
  ['BOSS', '99 (70 + 29)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '29/29 (28/28 → 29/29)'],
  ['SURVIE', 'vague 12 pour LE FILET et LE VAN'],
  ['VERSION', '1.80.0 — 2026-12-29'],
];

export const V180_VERDICT = {
  intro:
    'La v1.80.0 ajoute deux espèces (LE FILET, LE VAN ; 109 → 111), un 29e gardien de salle (LE MASSICOT, 3-05 LA COULÉE, LA FOURNAISE, 310 PV, type Zone, soin +40 PV, code coop 29 ; musée 28/28 → 29/29), une 46e disposition de salle (LE CROISILLON, 5-09 LE SANCTUAIRE et 7-10 LA PORTE DE CUIVRE) et une passe visuelle (modèles voxel de LE FILET, LE VAN et LE MASSICOT, télégraphes au sol, effets d’impact et de mort). Compteurs : 111 espèces, 46 dispositions, 70 niveaux, 29 gardiens de salle (répartition 4 / 4 / 5 / 4 / 4 / 4 / 4), 99 boss (70 + 29), 57 crânes, musée 29/29. Version 1.80.0, date 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 111) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 46 clés ; roomLayoutFor : 48 et 69 = LE CROISILLON), ROOM_BOSSES.length = 29, répartition par chapitre 4/4/5/4/4/4/4, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.80.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot ; les télégraphes tg (1 cercle indigo pour LE FILET ; 1 cercle fuchsia puis l’anneau pour LE VAN ; huit cercles cuivre du COULOIR ou un cercle cuivre du POINÇON et l’anneau doré de récupération pour LE MASSICOT) et la variante 29 sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v180-a (2-03 COFFRE-FORT 02), v180-b (3-05 LA COULÉE) et v180-c (7-10 LA PORTE DE CUIVRE) ont été ouvertes et regardées une par une avant rédaction des légendes. La trame 6-06 publiée pour la v1.80 est un relevé fourni par le chat jeu, avec sa machine (ANGLE Metal sur Apple M4 Pro, machine partagée, pas un GPU physique dédié).',
  verdict:
    'VERDICT : LE FILET (cercle traqueur indigo 0x8a7aff de rayon fixe 2,6 m posé sur ta position, dont le centre glisse vers toi à 2,6 m/s pendant 1,1 s, 11 dégâts non parables si tu es dedans, frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s), LE VAN (télégraphe 1,0 s d’un cercle fuchsia 0xff6ad8 de 0,9 m, puis anneau de 0,9 à 5,6 m en 0,9 s, 12 dégâts au passage, récupération 0,9 s, recharge 2,8 à 3,6 s), LE MASSICOT (29e gardien, 3-05 LA COULÉE, LA FOURNAISE, 310 PV, type Zone, soin +40 PV, code coop 29, LE COULOIR 1,0 s / 13 dégâts puis LE POINÇON 0,9 s / 15 dégâts, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s) et LE CROISILLON (46e disposition, croix solide de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m et quatre couverts bas de 1,6 × 0,95 × 1,6 m, 5-09 et 7-10) sont dans game-src du build 1.80.0. Ces faits sont lus dans le code et recomptés.',
};
