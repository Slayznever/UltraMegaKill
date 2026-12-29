// Lecture v1.83 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE VANTAIL, la 49e disposition LE CHAS et la passe visuelle des chapitres 6 et 7.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts,
// engine/renderData.ts, engine/textures.ts, version.ts).

export interface V183Check {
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

export const V183_CHECKS: V183Check[] = [
  {
    id: 'lice',
    num: '01',
    name: 'LA LICE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '116e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '5-06 LA COURONNE (45) · 6-05 LE CARILLON (54) · 7-09 LE GRAND PASSAGE (68) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type lice, vague v1.83) · enemies.ts (aiLice, groundRings, LICE_APPROACH, gDist0 / gMateDist0, tg du snapshot)',
    stats: '50 PV · 3,1 m/s · rayon 0,64 m · hauteur 2,06 m · headY 1,76 · headR 0,32 · couleur 0xd8ff5a · cadavre 0x3a4418 · soin 21 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s (LICE_WINDUP) un cercle vert lime 0xd8ff5a à liseré sombre de rayon FIXE 3,0 m (LICE_R) centré sur ta position au début de l’armement (lockX / lockZ). Au début de l’armement, elle note ta distance à elle (gDist0) ; à la fin des 1,0 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu t’es rapproché d’elle d’au moins 0,5 m depuis ce moment (ta distance à elle ≤ distance notée − 0,5 m, LICE_APPROACH) : 13 dégâts non parables (LICE_DMG). Rester sur place, reculer ou s’écarter latéralement ne rapproche pas : aucun dégât. En coop, le coéquipier est frappé selon la même règle, avec sa propre distance notée (gMateDist0, calculée par l’hôte). Frappe 0,35 s (LICE_STRIKE), récupération 0,85 s (LICE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Ne t’approche pas d’elle pendant les 1,0 s : reste sur place, recule ou contourne, et la frappe ne fait rien même si tu es dans le cercle. Tu peux aussi sortir du cercle de 3,0 m : il est verrouillé sur ta position d’alors. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (50 PV).',
    note:
      'Où la trouver : forcée en 5-06 LA COURONNE (45) à (p.x + 1,8 ; −8,5), 6-05 LE CARILLON (54) à (p.x + 1,8 ; −8,5) et 7-09 LE GRAND PASSAGE (68) à (p.x + 1,8 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-lice.',
    source: 'game-src/src/game/enemyRoster.ts (lice) ; enemies/enemies.ts (aiLice, groundRings, LICE_R, LICE_WINDUP, LICE_DMG, LICE_APPROACH, LICE_STRIKE, LICE_RECOVER, gDist0, gMateDist0) ; level/level.ts (V183_FORCED_LICE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'boulet',
    num: '02',
    name: 'LE BOULET — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '117e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '5-10 L’ŒIL DE DIEU (49) · 6-08 LA DYNAMO (57) · 7-02 LES PASSAGES (61) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type boulet, vague v1.83) · enemies.ts (aiBoulet, projectile « orb » à drapeau roll de spawnProjectile et updateProjectiles, BOULET_ROLL_Y, tg du snapshot)',
    stats: '46 PV · 2,9 m/s · rayon 0,70 m · hauteur 2,00 m · headY 1,70 · headR 0,34 · couleur 0xf0a03a · cadavre 0x4a3018 · soin 21 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,75 s (BOULET_WINDUP) en verrouillant la direction vers toi (lockX / lockZ : il ne corrige plus sa trajectoire). Puis il lance un projectile « orb » à échelle 2,1 (rayon de collision 0,59 m), couleur 0xf0a03a, 15 dégâts (BOULET_DMG), parables (la parade le renvoie), à 9 m/s (BOULET_SPEED), sans rebond, durée de vie 5 s. Le boulet roule au ras du sol, à 0,35 m au-dessus du relief (BOULET_ROLL_Y, p.pos.y = groundAt + 0,35 à chaque image) : il suit les pentes et se brise sur un mur ou un obstacle. Un saut de plus de 0,65 m le laisse passer sous toi (la fenêtre de collision verticale ne prend que de −0,3 m à +1,9 m autour des pieds de la cible, et le boulet est à 0,35 m du sol). À la mise à feu : étincelles et vapeur cuivrées, son « slam » aigu. Frappe 0,35 s (BOULET_STRIKE), récupération 0,6 s (BOULET_RECOVER), recharge 2,4 à 3,2 s.',
    counter:
      'Saute par-dessus le boulet au moment où il arrive (au-delà de 0,65 m du sol, il passe sous toi), ou décale-toi sur le côté : il roule droit dans la direction verrouillée et se brise sur un mur. Le fouet ou l’épée peuvent aussi le renvoyer. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (46 PV).',
    note:
      'Où le trouver : forcé en 5-10 L’ŒIL DE DIEU (49) à (p.x − 1,9 ; −8,5), 6-08 LA DYNAMO (57) à (p.x − 1,9 ; −8,5) et 7-02 LES PASSAGES (61) à (p.x − 1,9 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-boulet.',
    source: 'game-src/src/game/enemyRoster.ts (boulet) ; enemies/enemies.ts (aiBoulet, BOULET_WINDUP, BOULET_SPEED, BOULET_ROLL_Y, BOULET_DMG, BOULET_STRIKE, BOULET_RECOVER, drapeau roll de Projectile) ; level/level.ts (V183_FORCED_BOULET) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'meneur',
    num: '03',
    name: 'LE MENEUR — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '118e ESPÈCE · 42 PV (63 EN COOP À ×1,5) · AUCUNE ATTAQUE',
    where: '5-02 LES COLONNES (41) · 6-10 LE CŒUR DE LA MACHINE (59) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type meneur, vague v1.83) · enemies.ts (aiMeneur, groundRings branche meneur, MENEUR_AURA, MENEUR_HASTE, tg du snapshot)',
    stats: '42 PV · 3,3 m/s · rayon 0,60 m · hauteur 2,08 m · headY 1,78 · headR 0,32 · couleur 0x6a8aff · cadavre 0x1c2a4a · soin 20 · 540 points · garde 8 à 12 m · aucune attaque',
    does:
      'Il ne frappe jamais et n’inflige aucun dégât. Il garde 8 à 12 m de toi (3,3 m/s) et orbite : à plus de 12 m il approche, sous 8 m il recule, entre les deux il tourne. Tant qu’il vit, chaque autre ennemi ordinaire vivant dans son aura de 9,0 m (MENEUR_AURA, |Δy| < 3,0 m) voit sa recharge d’attaque s’écouler 0,6 s de plus par seconde (MENEUR_HASTE : attackCd −= dt × 0,6), soit 1,6 fois plus vite ; sont exclus les gardiens de salle, boss, cibles, sentinelles et autres MENEURS. Au sol : un anneau bleu-roi 0x6a8aff de 9,0 m autour du MENEUR et un petit anneau de 1,1 m sur chaque ennemi accéléré (six au plus). Le télégraphe est affiché en permanence, hors armement. Le tuer coupe l’aura immédiatement.',
    counter:
      'Tue-le d’abord : sans lui, les autres reprennent leur cadence normale. Il ne frappe pas et ne bouge pas pendant que tu le vises (42 PV). Ou éloigne-toi de ses alliés de plus de 9,0 m pour sortir de l’aura ; les gardiens de salle, boss, cibles et sentinelles n’en profitent jamais.',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41) à (p.x + 8,9 ; −8,5), 6-10 LE CŒUR DE LA MACHINE (59) à (p.x + 8,9 ; −8,5) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x + 8,9 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-meneur.',
    source: 'game-src/src/game/enemyRoster.ts (meneur) ; enemies/enemies.ts (aiMeneur, groundRings branche meneur, MENEUR_AURA, MENEUR_HASTE) ; level/level.ts (V183_FORCED_MENEUR) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'vantail',
    num: '04',
    name: 'LE VANTAIL — 32e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '312 PV (468 EN COOP À ×1,5) · CODE COOP 32',
    where: '7-08 LA FORGE DES PORTES (niveau 67) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id vantail) · enemies.ts (aiSalleVantail, vantailLeaves, groundRings, roomBossVariantCode, vantailVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '312 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle · sous-titre « La porte qui se referme »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE VANTAIL surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et orbite. UNE SEULE ATTAQUE, LA FERMETURE : armement 1,1 s (VANTAIL_WINDUP) ; deux disques de rayon 2,4 m (VANTAIL_R), couleur cuivre 0xffa860 à liseré sombre, centrés sur la perpendiculaire à l’axe gardien → point verrouillé (lockX / lockZ). Ils partent à 5,0 m (VANTAIL_START) de part et d’autre du point verrouillé et glissent l’un vers l’autre pendant les 1,1 s pour se refermer à 1,4 m (VANTAIL_END) du point. À la fin : 15 dégâts (VANTAIL_DMG) si tu es à 2,4 m ou moins de l’un des deux centres (|Δy| < 2,6 m). En coop, le coéquipier est touché de même (calculé par l’hôte). Frappe 0,35 s (VANTAIL_STRIKE). Ensuite il s’ouvre 1,4 s (VANTAIL_RECOVER : dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. À la frappe : anneaux cuivrés de 2,4 m, vapeur, étincelles cuivre, son « slam ». À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Sors par le milieu de la salle : avance ou recule de plus de 2,0 m dans l’axe gardien → point verrouillé, ou recule au-delà de 3,8 m du point verrouillé ; les deux battants se referment sur la perpendiculaire et ne couvrent pas l’axe au-delà de 1,4 m du centre. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 7-08 LA FORGE DES PORTES (niveau 67), chapitre 7 LA PORTE DE CUIVRE (indice 6). LA PORTE DE CUIVRE passe de quatre à cinq gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-08 LE VANTAIL, niveaux 62, 63, 64, 65 et 67) ; les sept chapitres comptent 4/4/5/5/4/5/5 = 32 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-vantail ; fiche dans la page des gardiens : #gardien-vantail.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, vantail) ; enemies/enemies.ts (aiSalleVantail, vantailLeaves, groundRings, VANTAIL_R, VANTAIL_START, VANTAIL_END, VANTAIL_WINDUP, VANTAIL_DMG, VANTAIL_STRIKE, VANTAIL_RECOVER, takeDamage ×1,5 en recover) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'chas',
    num: '05',
    name: 'LE CHAS — 49e DISPOSITION DE SALLE',
    badge: 'DEUX PILIERS SOLIDES 1,6 × 3,2 × 1,6 m · 7-07 ET 7-08',
    where: '7-07 LE LABYRINTE D’ÉTAIN (66, LA PORTE DE CUIVRE) · 7-08 LA FORGE DES PORTES (67, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout chas, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV183Layout)',
    stats: '2 piliers solides 1,6 × 3,2 × 1,6 m · à x ± 2,4 m autour de (x ; z = −0,58 l) · porte de passage 3,2 m entre les deux · hauteur 3,2 m',
    does:
      'Deux piliers massifs et SOLIDES de 1,6 m de côté et 3,2 m de haut sont posés à x ± 2,4 m autour de (x ; z = −0,58 l), laissant entre eux une porte étroite de 3,2 m (le chas) sur l’axe de la salle. Le sas d’entrée (z de 0 à −7 m) et l’arène du gardien de salle (z de −0,34 l à 0) restent libres : les piliers sont derrière la herse. Décor non solide (dressV183Layout) : linteau de cuivre à liseré vert-de-gris, liserés des faces intérieures, cercle de seuil, brume basse, une lampe à arc.',
    counter:
      'La porte fait 3,2 m de large sur l’axe : on la passe de front ou par les côtés de la salle ; les deux piliers sont solides et hauts (3,2 m), on ne les saute pas et on ne les traverse pas. En 7-08, l’arène du VANTAIL reste libre devant la herse.',
    note:
      'Où la trouver : 7-07 LE LABYRINTE D’ÉTAIN (66) et 7-08 LA FORGE DES PORTES (67) seulement ; aucun autre niveau ne l’utilise. 7-07 quitte L’ARÊTE, qui reste en 1-03 ; 7-08 quitte GALERIES DE CONDUITES, qui restent en 6-03 et 7-03 (gameLayouts.ts) ; 6-06 LE CARILLON (55, salle de trame) reste intacte.',
    source: 'game-src/src/game/level/level.ts (RoomLayout chas, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 66 et 67, layoutBlocks, dressV183Layout) ; src/data/gameLayouts.ts (LE CHAS, 7-07 et 7-08).',
  },
];

export const V183_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '118 (115 → 118 : LA LICE, LE BOULET, LE MENEUR)'],
  ['DISPOSITIONS', '49 (48 → 49 : LE CHAS)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '32 (31 → 32 : LE VANTAIL, code coop 32)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 4 / 5 / 5 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 4, LA MACHINE-MONDE 5, LA PORTE DE CUIVRE 5)'],
  ['BOSS', '102 (70 + 32)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '32/32 (31/31 → 32/32)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle pour LA LICE, 1 anneau 9,0 m + 6 anneaux de 1,1 m au plus pour LE MENEUR, 2 disques cuivrés puis 1 anneau doré en récupération pour LE VANTAIL)'],
  ['SURVIE', 'vague 12 pour LA LICE, LE BOULET et LE MENEUR (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['TRAME', 'aucune mesure de trame v1.83 ; dernier relevé : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité medium, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table)'],
  ['VERSION', '1.83.0 — 2026-12-29'],
];

export const V183_VERDICT = {
  intro:
    'La v1.83.0 ajoute trois espèces (LA LICE, LE BOULET, LE MENEUR ; 115 → 118), un 32e gardien de salle (LE VANTAIL, 7-08 LA FORGE DES PORTES, chapitre 7 LA PORTE DE CUIVRE, 312 PV, soin +40 PV, code coop 32 ; musée 31/31 → 32/32), une 49e disposition de salle (LE CHAS, 7-07 LE LABYRINTHE D’ÉTAIN et 7-08 LA FORGE DES PORTES) et une passe visuelle des chapitres 6 et 7 (ambiances SALLE DES VOLANTS et SEUIL DE PATINE, usure acier et cuivre, décor non solide, modèles voxel de LA LICE, du BOULET, du MENEUR et du VANTAIL). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 5-06, 6-05, 7-09, 5-10, 6-08, 7-02, 5-02, 6-10 et 7-07 change de type au profit des trois nouvelles espèces, 7-07 et 7-08 passent à LE CHAS (7-07 quitte L’ARÊTE, qui reste en 1-03 ; 7-08 quitte GALERIES DE CONDUITES, qui restent en 6-03 et 7-03), 7-08 gagne un gardien de salle, la coop reçoit la variante 32 et les télégraphes des trois espèces et du gardien par le champ tg, et deux ambiances et un décor non solide sont ajoutés aux chapitres 6 et 7 sans rien retirer. Compteurs : 118 espèces, 49 dispositions, 70 niveaux, 32 gardiens (4/4/5/5/4/5/5), 102 boss (70 + 32), 57 crânes, musée 32/32. Version 1.83.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/renderData.ts, engine/textures.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 118) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 49 clés ; roomLayoutFor : 66 et 67 = LE CHAS), ROOM_BOSSES.length = 32, répartition par chapitre 4/4/5/5/4/5/5, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.83.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 32 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v183-a, v183-b et v183-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame pour la v1.83 : le tableau #render-perf-v183-table n’existe pas et aucun chiffre de trame v1.83 n’est avancé ; le dernier relevé réel reste celui de la v1.80 (6-06, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité medium, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LA LICE (116e espèce, 50 PV, 3,1 m/s, cercle vert lime 0xd8ff5a de 3,0 m verrouillé, 1,0 s, 13 dégâts seulement si tu es dedans ET que tu t’es rapproché d’elle d’au moins 0,5 m, 0,35 s / 0,85 s, recharge 2,8 à 3,6 s), LE BOULET (117e espèce, 46 PV, 2,9 m/s, armement 0,75 s, boulet de cuivre 0xf0a03a à 0,35 m du sol et 9 m/s, 15 dégâts parables, un saut de plus de 0,65 m le laisse passer dessous, 0,35 s / 0,6 s, recharge 2,4 à 3,2 s), LE MENEUR (118e espèce, 42 PV, 3,3 m/s, aucune attaque, aura bleu-roi 0x6a8aff de 9,0 m qui accélère la recharge des autres ennemis ordinaires ×1,6, anneau de 1,1 m sur six alliés au plus), LE VANTAIL (32e gardien, 7-08 LA FORGE DES PORTES, 312 PV, LA FERMETURE : 1,1 s, deux disques cuivrés 0xffa860 de 2,4 m qui glissent de ±5,0 m à ±1,4 m, 15 dégâts, frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s, soin +40 PV, code coop 32) et LE CHAS (49e disposition, deux piliers solides 1,6 × 3,2 × 1,6 m à x ± 2,4 m, 7-07 et 7-08) sont dans game-src du build 1.83.0. Ces faits sont lus dans le code et recomptés.',
};
