// VAGUE 76 — lecture v1.73 : LE CRIBLE (96e espèce, grille de 8 cercles, une case creuse), L’ENTONNOIR (97e espèce,
// un front qui revient de 9 m vers lui), LE BATTANT (22e gardien de salle, 7-04 LE PONT DE LAMES, 295 PV, DEUX TEMPS),
// LE PEIGNE (39e disposition, 2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE), trame 6-06 LE CARILLON HAUTE v1.73.0
// (protocole v1.69, même salle que la référence).
// Chiffres relus dans game-src/src/game (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, game.ts,
// version.ts) et mesurés en jeu pour la trame et les vérifications.

export const RENDER_PERF_V173 = {
  version: 'v1.73',
  measured: true,
  budget: 13,
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6).',
  protocol:
    'Onglet du jeu rechargé avant chaque passe, g.applyQuality(« high »), g.begin(55) = 6-06 LE CARILLON (même salle et même protocole que la mesure v1.69 : départ au point de contrôle, 140 pas vers −z (touche W), 100 pas sur place, rAF coupé, g.profile(24, 6)). Pendant les 140 pas, le joueur avance jusqu’à (4821,44 ; −11,53) en passe 1 et (4823,06 ; −12,05) en passe 2 ; 12 ennemis au départ, 11 à la fin ; 100 PV à l’arrivée dans les deux passes (en passe 1 le joueur a été protégé par invulnerable = 999). Deux passes en v1.73.0.',
  before:
    'v1.69.0, 6-06 LE CARILLON, même salle et même protocole : passe 1 : 9,7 ms de médiane / 13,4 ms de p95 ; 247 appels, 99 168 triangles, 53 programmes, 8 lumières ; 12 vivants au départ, 11 à la fin ; arrivée (4821,49 ; −11,55). Passe 2 : 8,8 ms de médiane / 10,6 ms de p95 ; 245 appels, 98 062 triangles, 53 programmes, 8 lumières ; 12 vivants au départ, 10 à la fin ; arrivée (4821,47 ; −11,22).',
  after:
    'v1.73.0, 6-06 LE CARILLON, passe 1 : 11,9 ms de médiane / 15,1 ms de p95 ; 247 appels, 97 984 triangles, 53 programmes, 8 lumières, ombres actives ; update 3,6 ms, scène 7,8 ms, rendu 8,3 ms, ennemis 1,5 ms ; 12 ennemis au départ, 11 à la fin ; arrivée (4821,44 ; −11,53). Passe 2 : 10,9 ms de médiane / 21,9 ms de p95 ; 245 appels, 97 774 triangles, 53 programmes, 8 lumières, ombres actives ; update 2,9 ms, scène 7,9 ms, rendu 8,1 ms, ennemis 1,3 ms ; 12 ennemis au départ, 11 à la fin ; arrivée (4823,06 ; −12,05) ; 100 PV.',
  note:
    'Écart v1.69 → v1.73 sur la moyenne des deux passes : médiane 11,4 ms (contre 9,25 ms), p95 18,5 ms (contre 12,0 ms), appels 246 (contre 246), triangles 97 879 (contre 98 615, −0,7 %), programmes 53 (contre 53), lumières 8 (contre 8). Les deux passes v1.73 ne donnent pas la même arrivée (4821,44 ; −11,53) et (4823,06 ; −12,05) : l’écart de p95 (15,1 → 21,9 ms) montre la variabilité de la mesure.',
  caveat:
    'NON-RÉGRESSION NON PROUVÉE : médiane 11,9 et 10,9 ms contre 9,7 et 8,8 ms en v1.69 (moyenne 11,4 contre 9,25 ms, +2,15 ms), p95 15,1 et 21,9 ms contre 13,4 et 10,6 ms (moyenne 18,5 contre 12,0 ms), 247 et 245 appels (identiques), 97 984 et 97 774 triangles contre 99 168 et 98 062 (−0,7 %), 53 programmes (identiques), 8 lumières, ombres actives. La médiane reste sous le budget de 13 ms sur les deux passes ; le p95 est au-dessus. La v1.73 ne touche ni la salle 6-06, ni son décor, ni le rendu : l’écart vient probablement du bruit de mesure de la machine de test, mais il n’est pas prouvé que ce soit le cas, et il ne dit rien des autres salles du lot (1, 19, 22, 32, 45, 55, 59, 63, 66, 67), non profilées.',
  passes: [
    {
      label: 'Passe 1',
      median: '11,9 ms',
      p95: '15,1 ms',
      calls: '247',
      tris: '97 984',
      programs: '53',
      lights: '8',
      update: '3,6 ms',
      scene: '7,8 ms',
      render: '8,3 ms',
      enemies: '1,5 ms',
      alive: '12 → 11 vivants',
      arrival: '(4821,44 ; −11,53)',
    },
    {
      label: 'Passe 2',
      median: '10,9 ms',
      p95: '21,9 ms',
      calls: '245',
      tris: '97 774',
      programs: '53',
      lights: '8',
      update: '2,9 ms',
      scene: '7,9 ms',
      render: '8,1 ms',
      enemies: '1,3 ms',
      alive: '12 → 11 vivants',
      arrival: '(4823,06 ; −12,05)',
    },
  ],
  refV169: [
    { pass: 'Passe 1', median: '9,7 ms', p95: '13,4 ms', calls: '247', tris: '99 168', programs: '53', lights: '8' },
    { pass: 'Passe 2', median: '8,8 ms', p95: '10,6 ms', calls: '245', tris: '98 062', programs: '53', lights: '8' },
  ],
};

export const DESIGN_V173 = {
  resume:
    'v1.73.0 sur main : lot de contenu, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié. Deux espèces (95 → 97) : LE CRIBLE (54 PV, 3,3 m/s, 0xe0a84a), qui télégraphie 1,2 s une grille de 3 × 3 cases centrée sur ta position verrouillée, huit cercles ocre 0xffc24a de 1,2 m et une case creuse tirée au hasard, puis 9 dégâts si tu restes dans une case pleine ; L’ENTONNOIR (50 PV, 3,2 m/s, 0x4ae0c8), qui télégraphie 1,0 s un cercle turquoise sous lui (0,8 → 9,0 m), puis un front qui revient de 9,0 m à 2,4 m en 1,8 s (12 dégâts au passage) : sûr à moins de 1,8 m ou à l’intérieur du front. Un 22e gardien de salle, LE BATTANT (7-04 LE PONT DE LAMES, LA PORTE DE CUIVRE, niveau 63, 295 PV, type zone, soin +40 PV, code coop 22) : DEUX TEMPS au même point verrouillé, LA LAME (0,95 s, cinq cercles 0xff8a5a de 1,3 m le long de la direction verrouillée, 11 dégâts) puis LE BATTANT (0,9 s, un cercle de 1,2 → 3,2 m au même point, 14 dégâts). Une 39e disposition, LE PEIGNE (2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE) : cinq dents solides de 2,2 m sous une colonne de lumière, passages de 1,3 m. Commentaire « quatre niveaux précis par espèce » de level.ts corrigé (les cartes en contiennent trois). Compteurs : 97 espèces, 39 dispositions, 70 niveaux, 22 gardiens de salle, 92 boss (70 + 22), 57 crânes, musée 22/22. Version 1.73.0, GAME_UPDATED 2026-12-28.',
  crible:
    'enemyRoster.ts : 96e entrée, type « crible », nom LE CRIBLE, rôle « Grille à trou : huit cercles au sol, une seule case creuse où se tenir », 54 PV, 3,3 m/s, rayon 0,60, hauteur 1,95, headY 1,66, headR 0,32, couleur 0xe0a84a, cadavre 0x4a3620, soin 22, 540 points, portée 0, Survie vague 12, chapitre 1 = LE PRÉLUDE (indice 0, fromChapter 0), depuis 1-02 LES CENDRES, vague « v1.73 ». Placement forcé (V173_FORCED_CRIBLE) : 1-02 LES CENDRES (niveau 1), 3-03 LE CREUSET (22) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 6,0 ; −8,5).',
  cribleGrille:
    'enemies.ts (aiCrible, branche crible de groundRings) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,2 s une grille de 3 × 3 cases centrée sur la position du joueur verrouillée au début de l’armement : huit cercles ocre 0xffc24a à liseré sombre, centrés à 2,4 m les uns des autres (de −2,4 à +2,4 m autour du point verrouillé), dont le rayon grandit de 0,8 à 1,2 m ; la neuvième case (nextAtk, 0 à 8) est creuse et n’est pas dessinée. À la fin des 1,2 s, 9 dégâts non parables une seule fois si le joueur est dans une des huit cases pleines (distance au centre d’un cercle ≤ 1,2 m, |Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Vérifié en jeu (1-02, script sur le build v1.73.0) : 8 cercles 0xffc24a, rayon 0,80 → 1,1 m en 0,9 s puis 1,2 m, 8 cases pleines et une case creuse = nextAtk ; 100 → 91 PV dans une case pleine, 100 PV dans la case creuse et hors de la grille. Le plus proche : L’AURÉOLE (un seul cercle au sol) ; ici huit cercles et un trou.',
  entonnoir:
    'enemyRoster.ts : 97e entrée, type « entonnoir », nom L’ENTONNOIR, rôle « Ressac : un front qui revient de 9 m vers lui, il faut se coller à lui », 50 PV, 3,2 m/s, rayon 0,62, hauteur 1,85, headY 1,6, headR 0,32, couleur 0x4ae0c8, cadavre 0x1c4a44, soin 21, 520 points, portée 0, Survie vague 12, chapitre 4 = L’ABÎME (indice 3, fromChapter 3), depuis 4-03 LE LAC NOIR, vague « v1.73 ». Placement forcé (V173_FORCED_ENTONNOIR) : 4-03 LE LAC NOIR (niveau 32), 5-06 LA COURONNE (45) et 7-08 LA FORGE DES PORTES (67), à (p.x − 6,0 ; −8,5).',
  entonnoirFront:
    'enemies.ts (aiEntonnoir, branche entonnoir de groundRings) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle turquoise 0x4ae0c8 à liseré sombre sous lui, qui grandit de 0,8 à 9,0 m. À la fin des 1,0 s, le front repart de 9,0 m et se referme vers lui jusqu’à 2,4 m (ENTONNOIR_WAVE_R1) en 1,8 s (3,67 m/s) : 12 dégâts non parables, une seule touche par attaque, si le front passe sur le joueur (|distance au gardien − rayon du front| ≤ 0,6 m, ENTONNOIR_WAVE_HALF ; |Δy| < 2,6 m). À moins de 1,8 m de lui (2,4 − 0,6) ou à l’intérieur du front, rien ne t’atteint. Frappe 1,8 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Vérifié en jeu (script sur le build v1.73.0) : anneau 0x4ae0c8 de 0,8 à 9,0 m en 1,0 s, front de 9,0 à 2,4 m en 1,8 s ; 100 → 88 PV à 6 m immobile ; 100 PV à 1,0 m, à 1,7 m, à 11 m et en courant vers lui. Les deux valeurs du front (2,4 m et 0,6 m) ont été ajustées pendant le lot : avec 1,5 m / 1,0 m, le front blessait encore à 1 m.',
  battant:
    'bossData.ts : 22e entrée ROOM_BOSSES, id « battant », nom LE BATTANT, sous-titre « Heurtoir du pont de lames », chapitre 6 = LA PORTE DE CUIVRE (indice 6), niveau 63 = 7-04 LE PONT DE LAMES (x 5328, herse zDoor), 295 PV, type d’attaque « zone » (attackTypes [« zone »]), récompense « soin » (+40 PV), 1 500 points (CFG.salle). C’est le premier gardien de 7-04 et LA PORTE DE CUIVRE passe de deux à trois gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-06 LE LIEN). enemies.ts : RoomBossVariant reçoit « battant », ROOM_BOSS_NAMES.battant = « BATTANT », code de variante coop 22, télégraphe 0xff8a5a ; aiSalleBattant. Vérifié en jeu (7-04, script sur le build v1.73.0) : le joueur franchit le seuil (z ≤ zDoor + 2), la herse se ferme, LE BATTANT surgit à (5328 ; −5,88) = (x ; zDoor + 5) avec 295 PV ; tempo 1 : 0,95 s puis 100 → 89 PV ; tempo 2 : 0,90 s puis 89 → 75 PV ; frappe 0,37 s, récupération 1,3 s puis reprise de la poursuite, recharge 1,65 et 1,89 s, dégâts ×1,5 en récupération (10 → 15) ; à sa mort : herse rouverte, soin +40 PV, musée index 21 marqué vaincu. Musée non revérifié à l’écran dans cette session.',
  battantMotif:
    'enemies.ts (aiSalleBattant, branche battant de groundRings) : il garde 8 à 13 m. DEUX TEMPS au même point verrouillé (lockX / lockZ posés au début du premier armement, nextAtk 0 puis 1). LA LAME : armement 0,95 s, cinq cercles orange-rouge 0xff8a5a à liseré sombre de 1,3 m, centrés à 2,2, 4,7, 7,2, 9,7 et 12,2 m du gardien le long de la direction gardien → point verrouillé (2,2 + k × 2,5 m) ; 11 dégâts non parables si tu restes dans un cercle (distance au centre ≤ 1,3 m, |Δy| < 2,6 m) ; les cercles coupés par la herse (spawnPoint.z − 5,0 + 0,55), hors du sol (pz > −0,4) ou dans un solide (pointSolid) ne comptent pas et ne se dessinent pas. LE BATTANT : armement 0,9 s, un grand cercle 0xff8a5a centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m ; 14 dégâts non parables si tu es dans le cercle à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts ×1,5), recharge 1,4 à 1,9 s. Vérifié en jeu (7-04) : deux cercles de lane visibles au tempo 1 (0xff8a5a, rayon 1,17 m), puis un cercle au tempo 2 (rayon 3,05 m).',
  peigne:
    'level/level.ts (RoomLayout peigne, ROOM_LAYOUT_NAMES.peigne = « LE PEIGNE », 39e ; FORCED_LAYOUT 19 et 59 ; layoutBlocks ; dressV173Layout) : cinq dents solides de 0,6 m × 2,2 m × 1,2 m (base y = 0), à z = −0,56 × longueur, décalées de dx = −3,8, −1,9, 0, +1,9 et +3,8 m autour du centre de la salle : passages de 1,3 m entre les dents. Deux niveaux seulement l’utilisent : 2-10 LE BUTIN (19, LE COFFRE) et 6-10 LE CŒUR DE LA MACHINE (59, LA MACHINE-MONDE). En 2-10 (x 1464, longueur 28) : zc = −15,68, dents de z −16,28 à −15,08 ; en 6-10 (x 5112) : zc = −16,8. Décor non solide (dressV173Layout) : pieds zébrés jaune et noir des dents, colonne de lumière au-dessus de la rangée, halos. Vérifié en jeu (2-10) : boîtes des cinq dents confirmées (x 1459,9..1468,1 ; y 0..2,2 ; z −16,28..−15,08), world.moveBox droit bloqué à z −14,70 devant les dents, marche réelle au clavier par le passage à x0 + 0,95 jusqu’à z −17,48. Le niveau 19 a été joué jusqu’au portail : énigme des trois interrupteurs résolue, gardien LA LITANIE (218 PV) vaincu, portail, « NIVEAU TERMINÉ ».',
  equilibrage:
    'Aucun chiffre existant touché : les 95 espèces de la v1.72, les 21 gardiens de salle de la v1.72, les 70 boss de niveau, les 38 dispositions existantes, les armes, la Survie (hors ajout du CRIBLE et de l’ENTONNOIR à partir de la vague 12) restent ceux de la v1.72.0. Seuls ajouts : LE CRIBLE (54 PV dans la plage 40–60, 540 points, soin 22, télégraphe 1,2 s ≥ 0,9 s, grille de 8 cercles 0xffc24a de 0,8 → 1,2 m, pas 2,4 m, 9 dégâts), L’ENTONNOIR (50 PV, 520 points, soin 21, télégraphe 1,0 s + fermeture 1,8 s, cercle 0x4ae0c8 de 0,8 → 9,0 m, front 9,0 → 2,4 m, 12 dégâts), LE BATTANT (295 PV dans la plage 190–330, 1 500 points, soin +40 PV, LA LAME 0,95 s / 11 dégâts, LE BATTANT 0,9 s / 14 dégâts, frappe 0,35 s, récupération 1,3 s à ×1,5, recharge 1,4 à 1,9 s), LE PEIGNE (5 dents, 2 niveaux), 2 entrées de pool de Survie à partir de la vague 12 (plafonnées comme les espèces v1.72 : 1 jusqu’à la vague 15, 2 dès la vague 16) et 2 emplacements imposés de plus par niveau pour les espèces, 2 niveaux passés au PEIGNE (19 et 59) et 1 niveau à gardien de plus (63).',
  coop:
    'enemies.ts : le CRIBLE et L’ENTONNOIR passent par le snapshot existant ; télégraphes par tg (CRIBLE : 8 cercles 0xffc24a au plus ; ENTONNOIR : 1 cercle 0x4ae0c8 pendant l’armement puis 1 cercle qui se referme de 9,0 à 2,4 m pendant le front) ; la variante « battant » est la 22e de la table des codes coop (code 22 dans spawn « salle ») et ROOM_BOSS_NAMES.battant = « BATTANT » ; aucun champ réseau nouveau, aucun changement du net. VÉRIFIÉ EN VRAIE SESSION À DEUX PAGES du build v1.73.0 (interface réelle : créer, code UMK-XXXX, rejoindre, salon, CAMPAGNE) avec la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC : LE CRIBLE en 1-02, l’invité reçoit 8 cercles tg r 1,0 → 1,17, 81/81 PV ; L’ENTONNOIR en 4-03 (niveau 32), l’invité reçoit tg 0x4ae0c8 (5,72 puis 7,9 en attaque), 75/75 PV, 1 anneau visible ; LE BATTANT en 7-04 (niveau 63), l’invité voit la variante « battant », le nom « LE BATTANT », 443 PV (= round(295 × 1,5)), tg 2 cercles 0xff8a5a r 1,11 puis 1 cercle r 3,05, 2 puis 1 anneaux visibles côté invité.',
  version:
    'version.ts : GAME_VERSION = 1.73.0, GAME_UPDATED = 2026-12-28. level/level.ts : commentaire « quatre niveaux précis par espèce » corrigé (les cartes V173 en contiennent trois : 1, 22, 66 pour LE CRIBLE ; 32, 45, 67 pour L’ENTONNOIR). game.ts : titre du musée « BOSS DE SALLE (v1.26–v1.73) », comptage ROOM_BOSSES.length (22) ; survivalPool pousse « crible » et « entonnoir » dès la vague 12, avec le même plafond que les espèces v1.72. site dans le même push : section #v173, lecture #lecture-v173, bloc #design-v173, tableau #render-perf-v173-table, captures v173-a, v173-b et v173-c, bestiaire 97 espèces, dispositions 39, boss de salle 22, musée 22/22, 92 boss. gameLayouts.ts et gameSpeciesLevels.ts régénérés : GAME_LAYOUT_COUNT = 39, 97 espèces.',
  perf:
    'Trame 6-06 LE CARILLON en HAUTE, 1440×900, profile(24, 6), même salle et même protocole que la v1.69 : passe 1 : 11,9 ms / 15,1 ms (247 appels, 97 984 triangles, 53 programmes, 8 lumières, 12 → 11 vivants, arrivée (4821,44 ; −11,53)) ; passe 2 : 10,9 ms / 21,9 ms (245 appels, 97 774 triangles, 53 programmes, 8 lumières, 12 → 11 vivants, arrivée (4823,06 ; −12,05), 100 PV). Référence v1.69 sur la même salle : 9,7 / 13,4 ms puis 8,8 / 10,6 ms (247 et 245 appels, 99 168 et 98 062 triangles). Médiane +2,15 ms en moyenne, p95 +6,5 ms en moyenne, appels identiques, triangles −0,7 %, programmes identiques. Non-régression NON prouvée : la salle n’est pas touchée par v1.73, l’écart est probablement du bruit, mais il n’est pas démontré. Voir le tableau ci-dessous.',
  captures:
    'Trois captures réelles 1440×900 du build v1.73.0, ouvertes et regardées avant rédaction des légendes : v173-a LE CRIBLE en 1-02 LES CENDRES (grille 3 × 3 de huit anneaux jaunes 0xffc24a au sol, case creuse visible, mur rouille, cartouche « LES CENDRES »), v173-b LE BATTANT en 7-04 LE PONT DE LAMES (gardien robot orange au centre, cercles orange au sol de la lane), v173-c LE PEIGNE en 2-10 LE BUTIN (rangée de dents sombres à pieds zébrés jaune et noir sous une colonne de lumière, quatre des cinq dents visibles). Chaque légende décrit ce que montre l’image.',
  limites:
    'Vérifications faites par script dans les pages du jeu (g.update(1/60), téléportations, g.level.damageBox, boss.takeDamage), pas à la main au clavier, sauf la marche dans le passage du PEIGNE en 2-10 (touches W + D envoyées au jeu) et la salle 2-10 jouée jusqu’au portail par script. Coop vérifiée en liaison locale de test ?test=1&local=1, pas en WebRTC réel. Le musée n’a pas été revérifié à l’écran. Les autres salles du lot n’ont pas été parcourues entièrement.',
};
