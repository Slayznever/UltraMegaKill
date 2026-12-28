// Lecture v1.73 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE BATTANT et le point coop (télégraphes tg, variante 22, session locale de test).
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts) et vérifiés en jeu par script sur le build v1.73.0.

export interface V173Check {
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

export const V173_CHECKS: V173Check[] = [
  {
    id: 'crible',
    num: '01',
    name: 'LE CRIBLE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '96e ESPÈCE · 54 PV (81 EN COOP À ×1,5)',
    where: '1-02 LES CENDRES (1) · 3-03 LE CREUSET (22) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · CHAPITRE 1 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type crible, vague v1.73) · enemies.ts (aiCrible, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '54 PV · 3,3 m/s · rayon 0,60 m · hauteur 1,95 m · couleur 0xe0a84a · cadavre 0x4a3620 · soin 22 · 540 points · garde 8 à 13 m',
    does:
      'Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,2 s une grille de 3 × 3 cases centrée sur la position du joueur verrouillée au début de l’armement : huit cercles ocre 0xffc24a à liseré sombre, centrés à 2,4 m les uns des autres (de −2,4 à +2,4 m autour du point verrouillé), dont le rayon grandit de 0,8 à 1,2 m. La neuvième case, tirée au hasard à chaque armement (nextAtk, 0 à 8), reste creuse et n’est pas dessinée. À la fin des 1,2 s, 9 dégâts non parables une seule fois si le joueur est dans une des huit cases pleines (distance au centre d’un cercle ≤ 1,2 m, |Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Repère la case vide et tiens-toi dedans : huit cases sont dessinées, la neuvième est le trou ; un pas de 2,4 m suffit pour passer d’une case voisine au trou. Sinon, sors de la grille : elle s’arrête à 3,6 m du point verrouillé (2,4 + 1,2). Le crible ne bouge plus pendant son armement : c’est le moment de le tuer. Vérifié en jeu (1-02, script) : 8 cercles 0xffc24a, rayon 0,80 → 1,1 m en 0,9 s puis 1,2 m ; 100 → 91 PV dans une case pleine, 100 PV dans la case creuse et hors de la grille.',
    note:
      'Où le trouver : forcé en 1-02 LES CENDRES (1), 3-03 LE CREUSET (22) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 6,0 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-crible.',
    source: 'game-src/src/game/enemyRoster.ts (crible) ; enemies/enemies.ts (aiCrible, groundRings, netSnapshotEnemies, netApplyEnemies) ; level/level.ts (V173_FORCED_CRIBLE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'entonnoir',
    num: '02',
    name: 'L’ENTONNOIR — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '97e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '4-03 LE LAC NOIR (32) · 5-06 LA COURONNE (45) · 7-08 LA FORGE DES PORTES (67) · CHAPITRES 4, 5 ET 7 · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type entonnoir, vague v1.73) · enemies.ts (aiEntonnoir, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '50 PV · 3,2 m/s · rayon 0,62 m · hauteur 1,85 m · couleur 0x4ae0c8 · cadavre 0x1c4a44 · soin 21 · 520 points · garde 8 à 13 m',
    does:
      'Depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle turquoise 0x4ae0c8 à liseré sombre sous lui, qui grandit de 0,8 à 9,0 m. À la fin des 1,0 s, le front repart de 9,0 m et se referme vers lui jusqu’à 2,4 m (ENTONNOIR_WAVE_R1) en 1,8 s (3,67 m/s) : 12 dégâts non parables, une seule touche par attaque, si le front passe sur le joueur (|distance au gardien − rayon du front| ≤ 0,6 m, ENTONNOIR_WAVE_HALF ; |Δy| < 2,6 m). À moins de 1,8 m de lui (2,4 − 0,6), ou à l’intérieur du front, rien ne t’atteint. Frappe 1,8 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Les deux valeurs du front (2,4 m et 0,6 m) ont été ajustées pendant le lot : avec 1,5 m / 1,0 m, le front blessait encore à 1 m.',
    counter:
      'Ne recule pas : c’est l’inverse d’un anneau à esquiver. Cours vers l’entonnoir et reste à moins de 1,8 m, ou laisse le front te dépasser en allant vers lui : le front se referme toujours vers l’intérieur et ne revient jamais en arrière. Un dash vers lui marche aussi. Il ne bouge plus pendant l’armement et la fermeture (2,8 s au total) : c’est la fenêtre pour le tuer. Vérifié en jeu (script) : anneau 0x4ae0c8 de 0,8 à 9,0 m en 1,0 s, front de 9,0 à 2,4 m en 1,8 s ; 100 → 88 PV à 6 m immobile ; 100 PV à 1,0 m, à 1,7 m, à 11 m et en courant vers lui.',
    note:
      'Où le trouver : forcé en 4-03 LE LAC NOIR (32), 5-06 LA COURONNE (45) et 7-08 LA FORGE DES PORTES (67), à (p.x − 6,0 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-entonnoir.',
    source: 'game-src/src/game/enemyRoster.ts (entonnoir) ; enemies/enemies.ts (aiEntonnoir, groundRings, ENTONNOIR_WAVE_R1, ENTONNOIR_WAVE_HALF) ; level/level.ts (V173_FORCED_ENTONNOIR) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'battant',
    num: '03',
    name: 'LE BATTANT — 22e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '295 PV (443 EN COOP À ×1,5) · CODE COOP 22',
    where: '7-04 LE PONT DE LAMES (niveau 63) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id battant) · enemies.ts (aiSalleBattant, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '295 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE BATTANT surgit à (x ; zDoor + 5 m). Deux temps au même point verrouillé (lockX / lockZ posés au début du premier armement, nextAtk 0 puis 1). LA LAME : armement 0,95 s, cinq cercles orange-rouge 0xff8a5a à liseré sombre de 1,3 m, centrés à 2,2, 4,7, 7,2, 9,7 et 12,2 m du gardien le long de la direction vers ta position verrouillée (2,2 + k × 2,5 m), immobiles ; 11 dégâts non parables si tu restes dans un cercle (distance au centre ≤ 1,3 m, |Δy| < 2,6 m) ; les cercles coupés par la herse (spawnPoint.z − 5,0 + 0,55), hors du sol (pz > −0,4) ou dans un solide (pointSolid) ne comptent pas et ne se dessinent pas. Puis LE BATTANT : armement 0,9 s, un grand cercle 0xff8a5a centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m ; 14 dégâts non parables si tu es dans le cercle à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts ×1,5), recharge 1,4 à 1,9 s. À sa mort, la herse se rouvre et le soin +40 PV est donné ; en coop, l’invité le reçoit aussi.',
    counter:
      'Un pas de côté de plus de 1,3 m hors du couloir de LA LAME t’évite le premier temps ; le point verrouillé ne change pas entre les deux temps, donc éloigne-toi de plus de 3,2 m de ce point ou enchaîne un dash pour LE BATTANT. Pendant la récupération de 1,3 s, il subit ×1,5 : c’est la fenêtre pour tirer. Vérifié en jeu (7-04, script) : déclenchement à z ≤ zDoor + 2, spawn (5328 ; −5,88) = zDoor + 5, LE BATTANT 295 PV, herse fermée, tempo 1 : 0,95 s puis 100 → 89 PV, tempo 2 : 0,90 s puis 89 → 75 PV, frappe 0,37 s, récupération 1,3 s puis reprise de la poursuite, recharge 1,65 et 1,89 s, ×1,5 en récupération (10 → 15), mort : herse rouverte, soin +40 PV.',
    note:
      'Où le trouver : 7-04 LE PONT DE LAMES (niveau 63), chapitre 7 LA PORTE DE CUIVRE. LA PORTE DE CUIVRE passe de deux à trois gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-06 LE LIEN) ; les six autres chapitres comptent 2 (LE PRÉLUDE), 3 (LE COFFRE), 3 (LA FOURNAISE), 4 (L’ABÎME), 3 (LE PANTHÉON) et 4 (LA MACHINE-MONDE). Fiche du gardien de salle : #sim-room-boss-battant.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, battant) ; enemies/enemies.ts (aiSalleBattant, groundRings, CFG.salle) ; game.ts (updateRoomBoss, setCoopHostMode) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'peigne',
    num: '04',
    name: 'LE PEIGNE — 39e DISPOSITION DE SALLE',
    badge: '5 DENTS SOLIDES · 2-10 ET 6-10',
    where: '2-10 LE BUTIN (19, LE COFFRE) · 6-10 LE CŒUR DE LA MACHINE (59, LA MACHINE-MONDE)',
    role: 'level/level.ts (RoomLayout peigne, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV173Layout)',
    stats: '5 dents · 0,6 m × 2,2 m × 1,2 m · dx −3,8, −1,9, 0, +1,9, +3,8 m · passages de 1,3 m · z = −0,56 l',
    does:
      'Cinq dents solides (base y = 0) à z = −0,56 × longueur, décalées de dx = −3,8, −1,9, 0, +1,9 et +3,8 m autour du centre de la salle : passages de 1,3 m entre les dents. En 2-10 LE BUTIN (x 1464, longueur 28) : zc = −15,68, dents de z −16,28 à −15,08 ; en 6-10 LE CŒUR DE LA MACHINE (x 5112) : zc = −16,8. Décor non solide (dressV173Layout) : pieds zébrés jaune et noir des dents, colonne de lumière au-dessus de la rangée, halos. Vérifié en jeu (2-10) : boîtes des cinq dents confirmées (x 1459,9..1468,1 ; y 0..2,2 ; z −16,28..−15,08), world.moveBox droit bloqué à z −14,70 devant les dents, marche réelle par le passage à x0 + 0,95 (touches W + D) jusqu’à z −17,48. Le niveau 19 a été joué jusqu’au portail : énigme des trois interrupteurs résolue, gardien LA LITANIE (218 PV) vaincu, portail, « NIVEAU TERMINÉ ».',
    counter:
      'Traverse par l’un des quatre passages de 1,3 m entre les dents, ou saute par-dessus (2,2 m de haut : un dash sauté depuis un bloc voisin, pas un saut simple). Les dents barrent toute la largeur de la salle : il n’y a pas de contournement par les côtés.',
    note:
      'Où la trouver : 2-10 LE BUTIN (19) et 6-10 LE CŒUR DE LA MACHINE (59) seulement ; aucun autre niveau ne l’utilise. La capture v173-c montre la rangée en 2-10.',
    source: 'game-src/src/game/level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 19 et 59, layoutBlocks, dressV173Layout) ; src/data/gameLayouts.ts (LE PEIGNE, 2-10 et 6-10).',
  },
  {
    id: 'coop',
    num: '05',
    name: 'COOP — TÉLÉGRAPHES tg PAR LE SNAPSHOT EXISTANT, VARIANTE 22, SESSION À DEUX PAGES',
    badge: 'tg : 8, 1 + 1, 5 + 1 CERCLES · VARIANTE 22',
    where: 'LE CRIBLE, L’ENTONNOIR, LE BATTANT · SNAPSHOT netSnapshotEnemies / netApplyEnemies · ?test=1&local=1',
    role: 'enemies.ts (netSnapshotEnemies, netApplyEnemies, groundRings, roomBossVariantCode) · game.ts (setCoopHostMode)',
    stats: 'tg : cercles des télégraphes · v : variante 22 (LE BATTANT) · n : nom du gardien · PV ×1,5 côté hôte',
    does:
      'Les télégraphes passent par le champ tg du snapshot existant, sans champ réseau nouveau ni changement du net. LE CRIBLE : 8 cercles 0xffc24a pendant son armement. L’ENTONNOIR : 1 cercle 0x4ae0c8 pendant l’armement, puis 1 cercle qui se referme de 9,0 à 2,4 m pendant le front. LE BATTANT : 5 cercles 0xff8a5a au plus au tempo 1 puis 1 cercle au tempo 2, et 1 anneau doré pendant sa récupération ; variante 22 dans le champ v (roomBossVariantCode : 22 → battant), nom dans n. Vérifié en vraie session à deux pages du build v1.73.0 (interface réelle : créer, code UMK-XXXX, rejoindre, salon, CAMPAGNE) avec la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC.',
    counter:
      'Rien de nouveau n’est calculé seulement chez l’hôte pour les télégraphes : l’invité reçoit les cercles par tg. En coop, les PV des trois nouveautés passent à ×1,5 côté hôte (setCoopHostMode) : LE BATTANT 443 PV (round(295 × 1,5)), LE CRIBLE 81 PV, L’ENTONNOIR 75 PV. Relevé de la session : LE CRIBLE en 1-02, cercles de l’invité à r 1,0 → 1,17, 81/81 PV ; L’ENTONNOIR en 4-03 (niveau 32), cercles 0x4ae0c8 de l’invité r 5,72 puis 7,9 en attaque, 1 anneau visible, 75/75 PV ; LE BATTANT en 7-04 (niveau 63), variante « battant », nom « LE BATTANT », 443 PV, 2 cercles 0xff8a5a r 1,11 puis 1 cercle r 3,05, 2 puis 1 anneaux visibles côté invité.',
    note:
      'NON TESTÉ : toute liaison WebRTC réelle ; le jeu manuel au clavier en coop ; les dégâts au coéquipier des trois nouveautés, non mesurés en session ; la partie a été pilotée par script dans les pages (g.update, téléportations, takeDamage). Le musée n’a pas été revérifié à l’écran.',
    source: 'game-src/src/game/enemies/enemies.ts (netSnapshotEnemies, netApplyEnemies, groundRings, roomBossVariantCode) ; game.ts (setCoopHostMode).',
  },
];

export const V173_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '97 (95 → 97 : LE CRIBLE, L’ENTONNOIR)'],
  ['DISPOSITIONS', '39 (38 → 39 : LE PEIGNE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '22 (21 → 22 : LE BATTANT, code coop 22)'],
  ['BOSS', '92 (70 + 22)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '22/22 (21/21 → 22/22)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 8 au plus pour LE CRIBLE, 2 pour L’ENTONNOIR, 6 pour LE BATTANT)'],
  ['VERSION', '1.73.0 — 2026-12-28'],
];

export const V173_VERDICT = {
  intro:
    'La v1.73.0 ajoute deux espèces (LE CRIBLE, L’ENTONNOIR ; 95 → 97), un 22e gardien de salle (LE BATTANT, 7-04 LE PONT DE LAMES, LA PORTE DE CUIVRE, 295 PV, soin +40 PV, code coop 22 ; musée 21/21 → 22/22) et une 39e disposition de salle (LE PEIGNE, 2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-02, 3-03, 7-07, 4-03, 5-06 et 7-08 change de type au profit des deux nouvelles espèces, 2-10 et 6-10 passent au PEIGNE, et 7-04 gagne un gardien de salle. Compteurs : 97 espèces, 39 dispositions, 70 niveaux, 22 gardiens, 92 boss (70 + 22), 57 crânes, musée 22/22. Version 1.73.0, GAME_UPDATED 2026-12-28.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, version.ts), avec les compteurs recomptés dans le code (ENEMY_ROSTER.length = 97, ROOM_BOSSES.length = 22, ROOM_LAYOUT_NAMES = 39 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.73.0). Les vérifications de jeu ont été faites par script dans le navigateur sur le build v1.73.0 (g.update(1/60), téléportations, damageBox, takeDamage) : LE CRIBLE, L’ENTONNOIR, LE BATTANT en 7-04, LE PEIGNE en 2-10 (salle jouée jusqu’au portail), et une session coop à deux pages en liaison locale de test ?test=1&local=1. Trame 6-06 HAUTE en deux passes (tableau #render-perf-v173-table). Le site a été vérifié à 1440 et 390 px, ancres, recherche et images.',
  gaps:
    'À SAVOIR : le commentaire de level.ts au-dessus de V173_FORCED_CRIBLE annonçait « quatre niveaux précis par espèce » (repris des lots précédents) alors que les deux cartes n’en contiennent que trois chacune (1, 22, 66 et 32, 45, 67) ; il est corrigé, ce sont les cartes qui font foi. Les valeurs du front de L’ENTONNOIR ont été changées pendant le lot : ENTONNOIR_WAVE_R1 = 2,4 m et ENTONNOIR_WAVE_HALF = 0,6 m (avec 1,5 m / 1,0 m, le front blessait encore à 1 m) ; la zone sûre est donc à moins de 1,8 m. La capture v173-a montre huit anneaux et la case creuse, pas un impact ; la capture v173-b montre trois cercles sur les cinq du tempo 1 ; la capture v173-c montre quatre dents sur les cinq. La coop a été vérifiée en liaison locale de test, pas en WebRTC réel. Le jeu n’a pas été joué à la main au clavier, sauf la marche dans le passage du PEIGNE en 2-10 : les autres vérifications sont des scripts dans la page.',
  verdict:
    'VERDICT : LE CRIBLE (grille de huit cercles, une case creuse, 9 dégâts), L’ENTONNOIR (front qui revient de 9,0 à 2,4 m, sûr à moins de 1,8 m, 12 dégâts), LE BATTANT (22e gardien, 7-04 LE PONT DE LAMES, 295 PV, LA LAME puis LE BATTANT au même point verrouillé, soin +40 PV, code coop 22), LE PEIGNE (39e disposition, cinq dents, 2-10 et 6-10) et la coop (télégraphes tg, variante 22) sont dans game-src du build 1.73.0 et vérifiés par script dans le navigateur. Trame 6-06 HAUTE : médiane 11,9 et 10,9 ms, p95 15,1 et 21,9 ms, contre 9,7 / 13,4 et 8,8 / 10,6 ms en v1.69 sur la même salle : +2,15 ms en médiane, non-régression NON prouvée (salle non touchée par le lot, bruit probable, mais l’écart n’est pas expliqué).',
};
