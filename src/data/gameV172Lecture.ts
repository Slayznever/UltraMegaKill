// Lecture v1.72 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE MOULIN et le point coop (gel du dash transmis par gi, télégraphes tg).
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, player/player.ts, version.ts). Aucune mesure de jeu n’est reprise ici.

export interface V172Check {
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

export const V172_CHECKS: V172Check[] = [
  {
    id: 'verglas',
    num: '01',
    name: 'LE VERGLAS — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '94e ESPÈCE · 38 PV (57 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 6-05 L’HORLOGE MÈRE (54) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · CHAPITRES 5 À 7 · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type verglas, vague v1.72) · enemies.ts (aiVerglas, groundRings, netSnapshotEnemies, netApplyEnemies) · player.ts (applyIce)',
    stats: '38 PV · 3,6 m/s · rayon 0,58 m · hauteur 1,85 m · couleur 0xbfe8ff · cadavre 0x3a5266 · soin 20 · 480 points · garde 7 à 12 m',
    does:
      'Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 0,9 s un cercle bleu pâle 0xaef0ff à liseré sombre, de 0,9 à 2,4 m, centré sur la position du joueur verrouillée au début de l’armement : le cercle ne suit plus le joueur. À la fin des 0,9 s, aucun dégât : si le joueur est dans le cercle, son dash est gelé 3,0 s (player.applyIce : le dash est refusé ; marcher, sauter, tirer et parer restent possibles ; les charges reprennent leur recharge normale). Frappe 0,35 s, récupération 0,6 s, recharge 2,4 à 3,2 s. En coop, le coéquipier dans le cercle est gelé aussi : l’hôte envoie les secondes restantes dans le champ gi du snapshot.',
    counter:
      'Sors du cercle pendant les 0,9 s d’armement : le verrou se pose au début, un pas de côté suffit, et le dash lui-même marche encore pour sortir. Un gel ne blesse pas mais te prive de dash 3 s : ne le prends pas juste avant un gardien de salle ou une charge. Le verglas ne bouge plus pendant son armement : c’est le moment de le tuer.',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41), 6-05 L’HORLOGE MÈRE (54) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 4,5 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-verglas.',
    source: 'game-src/src/game/enemyRoster.ts (verglas) ; enemies/enemies.ts (aiVerglas, groundRings, netSnapshotEnemies, netApplyEnemies) ; player/player.ts (applyIce) ; level/level.ts (V172_FORCED_VERGLAS) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'voute',
    num: '02',
    name: 'LA VOÛTE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '95e ESPÈCE · 34 PV (51 EN COOP À ×1,5)',
    where: '5-07 LE TRÔNE VIDE (46) · 6-08 LA DYNAMO (57) · 7-08 LA FORGE DES PORTES (67) · CHAPITRES 5 À 7 · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type voute, vague v1.72) · enemies.ts (aiVoute, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '34 PV · 3,4 m/s · rayon 0,60 m · hauteur 2,0 m · couleur 0xd0b0e8 · cadavre 0x453055 · soin 20 · 500 points · garde 8 à 13 m',
    does:
      'Depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 0,9 s un cercle rose-lilas 0xe0b0f0 à liseré sombre sous elle, de 0,8 à 1,8 m. À la fin des 0,9 s, une onde part de ses pieds et balaie la salle de 1,5 à 14,5 m en 0,8 s (16,25 m/s) : 11 dégâts non parables, une seule touche par onde, seulement si la cible est en l’air au passage du front (joueur : !grounded, et |distance − rayon| ≤ 1,2 m ; coéquipier : plus de 0,6 m et moins de 3,0 m au-dessus d’elle). Au sol, l’onde passe sans rien faire. Frappe 0,8 s, récupération 0,7 s, recharge 2,6 à 3,4 s.',
    counter:
      'Reste au sol quand l’onde passe : c’est l’inverse d’un anneau à sauter. Ne saute pas, ne monte pas sur un bloc au moment du front, et garde tes dashes (un dash ne blesse pas ici, il sert seulement à sortir de portée avant le front). La voûte ne bouge plus pendant son armement : tire-la pendant les 0,9 s.',
    note:
      'Où la trouver : forcée en 5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57) et 7-08 LA FORGE DES PORTES (67), à (p.x − 4,5 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-voute.',
    source: 'game-src/src/game/enemyRoster.ts (voute) ; enemies/enemies.ts (aiVoute, groundRings, netSnapshotEnemies, netApplyEnemies) ; level/level.ts (V172_FORCED_VOUTE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'moulin',
    num: '03',
    name: 'LE MOULIN — 21e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '300 PV (450 EN COOP À ×1,5) · CODE COOP 21',
    where: '2-06 LE PÉAGE (niveau 15) · CHAPITRE 2 LE COFFRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id moulin) · enemies.ts (aiSalleMoulin, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '300 PV · type zone · type(s) d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m · vitesse de poursuite 0,55 × CFG.salle.speed',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE MOULIN surgit à (x ; zDoor + 5 m). Un seul motif, LES AILES : armement 1,0 s avec deux ailes opposées (180°) de 10 m, chacune en cinq cercles ambre 0xffd05a de 1,0 m (centres à 1, 3, 5, 7 et 9 m), alignées sur la direction du joueur et immobiles. Puis rotation de 2,4 s à 1,2 rad/s (environ 165°) : 12 dégâts non parables une seule fois par rotation si un cercle te touche (distance au centre ≤ 1,0 m, |Δy| < 2,6 m). Les cercles au-delà de la herse ou dans un bloc ne comptent pas et ne se dessinent pas. Récupération 1,3 s (anneau doré 0xffe08a au sol, dégâts ×1,5), recharge 1,3 à 1,8 s. À sa mort, la herse se rouvre et le soin +40 PV est donné ; en coop, l’invité le reçoit aussi.',
    counter:
      'Suis le secteur libre en tournant autour de lui, ou reste au-delà des 10 m (texte de l’attaque dans bossData.ts). La rotation dure 2,4 s : les deux ailes balaient environ 165°, pas le tour complet. Pendant la récupération de 1,3 s, il subit ×1,5 : c’est la fenêtre pour tirer. En coop, ses PV passent à 450 (×1,5) et l’invité voit les 10 cercles par tg.',
    note:
      'Où le trouver : 2-06 LE PÉAGE (niveau 15), chapitre 2 LE COFFRE. LE COFFRE passe de deux à trois gardiens ; les six autres chapitres comptent 2 (LE PRÉLUDE), 3 (LA FOURNAISE), 4 (L’ABÎME), 3 (LE PANTHÉON), 4 (LA MACHINE-MONDE) et 2 (LA PORTE DE CUIVRE). Fiche du gardien de salle : #sim-room-boss-moulin.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, moulin) ; enemies/enemies.ts (aiSalleMoulin, groundRings, CFG.salle) ; game.ts (updateRoomBoss, setCoopHostMode) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'echiquier',
    num: '04',
    name: 'L’ÉCHIQUIER — 38e DISPOSITION DE SALLE',
    badge: '5 PILIERS BAS SOLIDES · 3-06 ET 5-05',
    where: '3-06 MÉTAL EN FUSION (25, gardien LE FONDEUR) · 5-05 LES GRANDES ORGUES (44, gardienne LA COURONNE)',
    role: 'level/level.ts (RoomLayout echiquier, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV172Layout)',
    stats: '5 piliers · 0,95 m de haut · 1,9 m de côté · damier de 8,3 m · centres à ±3,2 m · couloirs de 1,3 m · z = −0,56 l',
    does:
      'Cinq piliers bas de pierre aux quatre coins et au centre d’un damier de 8,3 m de côté centré à z = −0,56 × longueur (z = −0,56 l ± 3,2 m), couloirs de 1,3 m entre les blocs. Les cinq blocs sont solides (layoutBlocks) et tous derrière la herse (zDoor = −0,34 l) : le sas d’entrée et l’arène du gardien restent libres. Décor non solide (dressV172Layout) : liseré turquoise 0x9ae0d0 au sommet des piliers, lanterne crème 0xffe6b0 au-dessus du pilier central, quatre halos aux coins, arche, brume basse, deux lampes.',
    counter:
      'Traverse les couloirs de 1,3 m entre les piliers ou passe par-dessus (0,95 m de haut) ; l’arène du gardien, devant la herse, ne contient aucun bloc. Aucune capture de ce lot ne montre cette salle.',
    note:
      'Où la trouver : 3-06 MÉTAL EN FUSION (25) et 5-05 LES GRANDES ORGUES (44) seulement ; aucun autre niveau ne l’utilise. Le décor de L’ÉCHIQUIER n’apparaît sur aucune des deux captures v1.72.',
    source: 'game-src/src/game/level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 25 et 44, layoutBlocks, dressV172Layout) ; bossData.ts (niveaux 25 et 44).',
  },
  {
    id: 'coop',
    num: '05',
    name: 'COOP — GEL DU DASH TRANSMIS PAR gi, TÉLÉGRAPHES PAR tg',
    badge: 'tg : 1, 1 ET 10 CERCLES AU PLUS · PLAFOND 18 INCHANGÉ',
    where: 'LE VERGLAS, LA VOÛTE, LE MOULIN · SNAPSHOT netSnapshotEnemies / netApplyEnemies',
    role: 'enemies.ts (netSnapshotEnemies, netApplyEnemies, groundRings) · player.ts (applyIce)',
    stats: 'gi : secondes de gel du dash restantes · v : variante 21 (LE MOULIN) · n : nom du gardien · tg : jusqu’à 18 cercles',
    does:
      'Les télégraphes passent par le champ tg du snapshot, plafonné à 18 cercles (inchangé). LE VERGLAS : 1 cercle 0xaef0ff pendant son armement. LA VOÛTE : 1 cercle 0xe0b0f0 pendant l’armement, puis 1 cercle qui grandit de 1,5 à 14,5 m pendant l’onde. LE MOULIN : jusqu’à 10 cercles 0xffd05a pendant l’armement et la rotation (moins si un bloc ou la herse en coupe un), et 1 anneau doré 0xffe08a pendant sa récupération. Champ gi : l’hôte y met les secondes de gel du dash restantes du VERGLAS pour l’invité, et l’invité applique player.applyIce. Champ v : variante 21 pour LE MOULIN (roomBossVariantFromCode : 21 → moulin), nom dans n.',
    counter:
      'Rien de nouveau n’est calculé seulement chez l’hôte : l’invité reçoit les cercles par tg et le gel par gi. Les dégâts au coéquipier de LA VOÛTE (partner) et du MOULIN (partnerSweep) sont calculés par l’hôte. En coop, les PV des trois nouveautés passent à ×1,5 côté hôte (setCoopHostMode) : LE MOULIN 450 PV, LE VERGLAS 57 PV, LA VOÛTE 51 PV.',
    note:
      'Le champ tg n’a pas gagné de place : 10 cercles au plus pour LE MOULIN, 1 pour LE VERGLAS, 1 pour LA VOÛTE, il reste 8 cercles sous le plafond de 18. Le gi n’est envoyé que tant qu’il reste positif.',
    source: 'game-src/src/game/enemies/enemies.ts (netSnapshotEnemies, netApplyEnemies, groundRings, roomBossVariantCode) ; player/player.ts (applyIce) ; game.ts (setCoopHostMode).',
  },
];

export const V172_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '95 (93 → 95 : LE VERGLAS, LA VOÛTE)'],
  ['DISPOSITIONS', '38 (37 → 38 : L’ÉCHIQUIER)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '21 (20 → 21 : LE MOULIN, code coop 21)'],
  ['BOSS', '91 (70 + 21)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '21/21 (20/20 → 21/21)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 10 au plus ici)'],
  ['VERSION', '1.72.0 — 2026-12-28'],
];

export const V172_VERDICT = {
  intro:
    'La v1.72.0 ajoute deux espèces (LE VERGLAS, LA VOÛTE ; 93 → 95), un 21e gardien de salle (LE MOULIN, 2-06 LE PÉAGE, LE COFFRE, 300 PV, soin +40 PV, code coop 21 ; musée 20/20 → 21/21) et une 38e disposition de salle (L’ÉCHIQUIER, 3-06 et 5-05). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), et un emplacement de 5-02, 6-05, 7-07, 5-07, 6-08 et 7-08 change de type au profit des deux nouvelles espèces ; 3-06 et 5-05 passent à L’ÉCHIQUIER. Compteurs : 95 espèces, 38 dispositions, 70 niveaux, 21 gardiens, 91 boss, 57 crânes, musée 21/21. Version 1.72.0, GAME_UPDATED 2026-12-28.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, player/player.ts, version.ts), avec les compteurs recomptés dans le code (ENEMY_ROSTER.length = 95, ROOM_BOSSES.length = 21, ROOM_LAYOUT_NAMES = 38 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.72.0). Aucune mesure de jeu ni aucun relevé de session n’est publié dans cette page : le jeu n’a pas été relancé pour ce lot. Ce que le site a vérifié : le build, l’affichage à 1440 et 390 px, les ancres, la recherche et les deux captures ouvertes avant légende.',
  gaps:
    'À SAVOIR SUR LE CODE ET LES CAPTURES : le commentaire de level.ts au-dessus de V172_FORCED_VERGLAS annonce « quatre niveaux précis par espèce », mais les deux cartes n’en contiennent que trois chacune (41, 54, 66 et 46, 57, 67) ; ce sont les cartes qui font foi. Le champ survivalWave d’enemyRoster.ts diffère de survivalPool pour 11 espèces historiques (filth, stray, schism, streetcleaner, malicious, cerberus, soldier, drone, guepe, ballista, tisseur) : la section « Où trouver chaque espèce » lit survivalPool. La capture v172-b montre six anneaux ambre et non les dix du télégraphe complet ; la capture v172-a montre le cercle de gel mais pas un dash gelé.',
  verdict:
    'VERDICT : LE VERGLAS (gel du dash 3,0 s sans dégât), LA VOÛTE (11 dégâts seulement en l’air), LE MOULIN (21e gardien, 2-06 LE PÉAGE, 300 PV, soin +40 PV, code coop 21), L’ÉCHIQUIER (38e disposition, cinq piliers, 3-06 et 5-05), le champ gi et les télégraphes tg sont dans game-src du build 1.72.0. Les chiffres annoncés par le jeu sont exacts ; les écarts trouvés étaient dans les textes du site et sont corrigés (chapitre 5 et non 4 pour la première apparition, six anneaux visibles sur la capture et non neuf, pas de mesure de jeu reprise).',
};
