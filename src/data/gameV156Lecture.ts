// VAGUE 66 — lecture de la v1.56.0 : lot de performance seule, relu dans game-src
// (level/level.ts : mergeStaticGeometry, updateLightAndGlowBudget, index par niveau, boucle jets/fumée, update ;
// enemies.ts : TypeVisuals.update ; fx.ts : update, spawns et remises à zéro ; version.ts : GAME_VERSION).
// La mesure appariée est celle publiée dans #render-perf-v156-table (gameV156Render.ts).
//
// Écarts et réserves relevés à la relecture du code (game-src non modifié) :
//   1. RISQUE CONCRET dans le gel des matrices : level.ts protège les crânes en or (c.mesh) et l’objet de lore
//      (secretObject) avec mark() (lignes 4836 et 4854) et non markTree(). Leurs enfants (barreaux dorés de
//      makeSkull, meshes du groupe de lore) reçoivent matrixAutoUpdate = false et matrixWorldAutoUpdate = false
//      (4937-4968). En three.js r170, un enfant gelé ne recompose jamais sa matrixWorld, même quand le parent
//      tourne : les 57 crânes d’or (rotation.y, ligne 7728) et l’objet de lore (rotation et oscillation,
//      lignes 7708-7710) ne tournent plus à l’écran, alors que leur logique (ramassage, secret) reste juste.
//      Correctif futur : markTree(c.mesh) et markTree(this.secretObject).
//   2. Les portes, herses, herses de gardien, énigmes, dangers, tapis, sang, checkpoints, socles, armes au sol et
//      arbres mobiles (spinners, swings, bobs) sont bien protégés en arbre (markTree / addTree + keepUp) : ils
//      continuent de bouger. Aucune porte ni herse n’est cassée par le gel.
//   3. Les drapeaux dirty de fx.ts ne peuvent pas figer un tampon qui bouge : toute particule vivante (life > 0)
//      lève le drapeau, et les fonctions d’apparition (sang ligne 530, étincelles 561, vapeur 800) et de remise à
//      zéro (808, 828, 839) posent needsUpdate elles-mêmes.
//   4. Les index par niveau couvrent bien tous les halos, jets et fumées : ces listes ne sont remplies que pendant
//      la construction des 70 niveaux, avant le premier appel. Réserve : dispose() vide les tableaux (8240, 8252,
//      8255) sans vider les trois Map ; sans effet ici, le jeu crée un seul Level par partie (game.ts ligne 1303).
//   5. La mesure publiée de la v1.55 (14,7 ms / 27,5 ms, 247 appels, 106 744 triangles) n’est pas la référence :
//      la passe appariée avant (60be8ec) donne 15,1 ms / 19,5 ms avec 235 appels. Le gain attribuable au code est
//      de 2,8 ms de médiane ; le p95 ne s’améliore pas.

export interface V156OptReading {
  id: string;
  num: string;
  name: string;
  chapter: string;
  hp: string;
  role: string;
  speed: string;
  /** Ce qui coûtait cher avant. */
  does: string;
  /** Ce qui est fait dans le code. */
  counter: string;
  /** Risque concret ou réserve, ou « aucun trouvé ». */
  where: string;
  /** Verdict du risque, affiché comme champ séparé. */
  close: string;
  source: string;
}

export const V156_OPT_READING: V156OptReading[] = [
  {
    id: 'matrices',
    num: '01',
    name: 'GEL DES MATRICES STATIQUES DU NIVEAU',
    chapter: 'level/level.ts — mergeStaticGeometry (lignes 4937 à 4968)',
    hp: '5,1 → 1,1 ms',
    role: 'La scène recomposait 15 727 matrices à chaque trame',
    speed: 'g.scene.updateMatrixWorld() : 3,9 à 5,2 ms avant, 1,1 à 1,2 ms après (6-06 HAUTE)',
    does:
      'Sur le build v1.55.0 (60be8ec), en 6-06 HAUTE : three.js r170, scène de 16 436 objets, groupe de niveau à 10 198 enfants directs et 15 982 descendants, dont 15 727 avec matrixAutoUpdate = true. Object3D.updateMatrixWorld recompose la matrice monde de chaque objet qui a matrixAutoUpdate = true dès que la scène est mise à jour avec force ; chaque trame recomposait donc ces 15 727 matrices. Relevé à 3,9 à 5,2 ms sur g.scene.updateMatrixWorld() (passe de 5,1 ms). Le coût était processeur, pas de remplissage : à 16×16 comme à 1440×900 le rendu restait au même coût, et gl.finish ne montrait aucune attente GPU.',
    counter:
      'Après la fusion statique, level/level.ts appelle updateMatrixWorld(true), construit l’ensemble des arbres mobiles (spinners de ligne 4866-4867, swings et bobs de 4947-4948) et des objets protégés, ajoute leurs parents (keepUp, 4950-4960), puis pose matrixAutoUpdate = false et matrixWorldAutoUpdate = false sur tous les autres descendants du groupe de niveau. group.matrixAutoUpdate = false et scene.matrixAutoUpdate = false. Les objets protégés en arbre restent libres : portes de gardien (markTree, 4846), énigmes (4847-4851), herse de fin de niveau et herse du gardien (4852-4853), destructibles, caisses et cages des défis, checkpoints, tapis, sang au sol, dangers (4860-4864), arme au sol, trésor secret. Leurs rotations et translations continuent donc de s’afficher : swings (7630), bobs (7631), spinners (7757), portes (7998 et 8058), herses (7989-7992). Aucun objet retiré, aucun matériau changé.',
    where:
      'Un trou réel dans le gel : les crânes en or (c.mesh, un groupe THREE.Group) et l’objet de lore secret (secretObject, un autre groupe THREE.Group) sont protégés par mark() seul (lignes 4836 et 4854), pas par markTree(). Leurs enfants — les barreaux et plaques de makeSkull (ligne 1623) et le socle, le crâne et les deux yeux du lore (4518-4531) — reçoivent donc matrixWorldAutoUpdate = false. En three.js r170, un objet dont matrixWorldAutoUpdate est faux ne recompose jamais sa matrixWorld, même quand son parent tourne : les enfants restent figés à leur position de construction. Les crânes d’or (rotation.y += dt × 1,6, ligne 7728) et l’objet de lore (rotation.y et position.y, lignes 7708-7710) ne tournent plus et n’oscillent plus à l’écran. Leur logique reste juste : le ramassage et le secret lisent des positions et des boîtes séparées.',
    close:
      'RISQUE CONFIRMÉ PAR LECTURE DU CODE, non corrigé ici (game-src interdit de modification). Effet visible : les 57 crânes d’or ne tournent plus, l’objet de lore secret ne tourne plus et n’oscille plus. Aucun autre groupe n’est protégé par mark() seul : gate, bossGateMesh, anneaux et meshes des checkpoints sont des maillages simples. Correctif futur : remplacer mark(c.mesh) et mark(this.secretObject) par markTree(...).',
    source:
      'level/level.ts : 4827-4968 (mergeStaticGeometry), 4834-4864 (protectedSet), 1623-1675 (makeSkull), 4518-4531 (lore), 7630-7631, 7708-7710, 7728, 7757, 7989-7992, 7998, 8058.',
  },
  {
    id: 'ennemis',
    num: '02',
    name: 'ENNEMIS : PLUS D’ALLOCATION PAR TYPE ET PAR TRAME',
    chapter: 'enemies.ts — TypeVisuals.update (lignes 638 à 656)',
    hp: '70 types / trame',
    role: 'Sortie immédiate des types sans instance, temporaires hoistés',
    speed: '7 objets temporaires créés autrefois à chaque type et à chaque trame, réutilisés au niveau module',
    does:
      'TypeVisuals.update() est appelée pour chaque type d’ennemi à chaque image (70 types). Avant la v1.56, elle créait sept objets temporaires (Matrix4, Quaternion, Euler, Vector3 ×2, Matrix4, Quaternion) avant même de savoir si le type avait un ennemi vivant : 70 × 7 allocations par trame, la plupart pour des types vides.',
    counter:
      'Les drapeaux de visibilité sont posés d’abord (corps, lueur, ombres, cadavres, lignes 643-647), puis « if (!show) return; » (ligne 648) sort avant toute allocation. Les temporaires sont devenus des constantes de module, VIS_M, VIS_Q, VIS_E, VIS_S, VIS_P, VIS_SM, VIS_SQ (lignes 484-490), réutilisées d’une image à l’autre. Quand le type a des ennemis, le calcul et le rendu sont les mêmes qu’avant ; les couleurs et les matrices d’instances sont toujours marquées needsUpdate en fin de boucle (794-802).',
    where:
      'Aucun trou trouvé : quand show est faux, used est vide, donc il n’y a ni matrice, ni couleur, ni cadavre vivant à écrire ; la visibilité des cadavres est posée avant la sortie. Point resté tel quel (hors lot, déjà là avant) : release() crée encore une Matrix4 à la mort d’un ennemi (ligne 619), une fois par mort.',
    close:
      'VÉRIFIÉ SANS RISQUE. Les portes de sortie, les lueurs des ennemis, les ombres de contact et les cadavres gardent leur comportement ; seul le travail inutile des types vides disparaît.',
    source: 'enemies.ts : 484-490 (temporaires), 619 (release), 638-656 (début de update), 794-802 (fin de update).',
  },
  {
    id: 'particules',
    num: '03',
    name: 'PARTICULES : TAMPONS ENVOYÉS SEULEMENT SI UNE PARTICULE BOUGE',
    chapter: 'fx.ts — update (lignes 862 à 910 et 1019 à 1029)',
    hp: '1 400 + 400 + 220',
    role: 'Sang, étincelles et vapeur : ne plus réafficher un tampon immobile',
    speed: '1 400 × 3 + 400 × 3 + 220 × 3 flottants réaffichés au GPU chaque trame, même à vide',
    does:
      'Avant la v1.56, fx.ts marquait needsUpdate sur le tampon de position du sang (BLOOD_MAX = 1400), des étincelles (SPARK_MAX = 400) et de la vapeur (STEAM_MAX = 220) à chaque trame, même sans une seule particule vivante : 6 060 flottants réaffichés au GPU pour rien. La fumée, elle, avait déjà son drapeau smokeDirty.',
    counter:
      'Trois drapeaux locaux, bloodDirty, sparkDirty et steamDirty, partent à faux ; ils passent à vrai dès qu’une particule du lot a life > 0, puis needsUpdate n’est posé que si le drapeau est vrai (893, 909, 1029). Le résultat visible est le même : une particule vivante est mise à jour et envoyée ; une particule morte est mise à −9999 et envoyée dans la même trame.',
    where:
      'Aucun tampon ne peut rester figé alors que quelque chose bouge : toute particule qui bouge a life > 0 au début de update() et lève le drapeau. Une particule créée pendant la trame est envoyée par sa propre fonction d’apparition, qui pose needsUpdate elle-même : sang (530-531), étincelles (561-562), vapeur (800), fumée (706-707). Les remises à zéro du niveau font de même (808, 828, 839).',
    close:
      'VÉRIFIÉ SANS RISQUE. Seule conséquence : une trame sans aucune particule vivante n’envoie plus rien au GPU, ce qui est exactement le but.',
    source: 'fx.ts : 13-22 (BLOOD_MAX, SPARK_MAX, STEAM_MAX), 530-531, 561-562, 706-707, 800, 808, 828, 839, 862-910, 1019-1029.',
  },
  {
    id: 'index',
    num: '04',
    name: 'HALOS, JETS DE VAPEUR ET FUMÉES : UN INDEX PAR NIVEAU',
    chapter: 'level/level.ts — glowsByLevel, jetsByLevel, smokeByLevel (lignes 1320 et 2364 à 2373, 7763 à 7777, 7851)',
    hp: '70 salles',
    role: 'Seul le niveau actif est parcouru à chaque trame',
    speed: 'Trois listes entières parcourues à chaque image (halos de 70 salles, buses, fumées)',
    does:
      'Chaque image, updateLightAndGlowBudget parcourait tous les halos des 70 salles (tous niveaux confondus) en écartant les autres, et la boucle des jets de vapeur comme celle des évents de fumée filtraient sur jet.level === this.activeLevel. Le coût venait du nombre d’entrées des autres salles.',
    counter:
      'Trois Map sont construites une seule fois, à la première image : glowsByLevel (2364-2371), puis jetsByLevel et smokeByLevel dans la même passe (7763-7776). Les halos (2372-2373), les jets (7777) et les fumées (7851) ne parcourent plus que la liste du niveau actif. Les budgets restent les mêmes (halos plafonnés à 18 / 12 / 8 en HAUT / MOYEN / BAS, 3 buses et 2 fumées les plus proches en HAUT).',
    where:
      'Les trois listes sources ne reçoivent rien après la construction : addGlow pousse à la ligne 1618 pendant le bâti des 70 salles, steamStack à la ligne 2438, les fumées à la ligne 2712 ; aucune fonction de jeu n’en ajoute après le premier appel. L’index couvre donc bien tous les halos, jets et fumées, y compris ceux créés tard dans la construction. Les sprites des autres niveaux restent masqués par setActiveLevel (7573) et setQuality (1454), qui parcourent la liste complète. Réserve : dispose() vide this.glows, this.steamJets et this.smokeVents (8240, 8252, 8255) sans remettre les trois Map à null ; sans effet aujourd’hui, car game.ts crée un seul Level par partie (ligne 1303) et dispose() retire le groupe à la fermeture.',
    close:
      'VÉRIFIÉ, avec une réserve mineure : l’index est construit une fois et jamais invalidé si un même Level était reconstruit en place (ce n’est pas le cas). Autres niveaux masqués par setActiveLevel et setQuality, vérifié : les deux bouclent sur tous les halos.',
    source: 'level/level.ts : 1310-1320 (champs), 1454, 1611-1618 (addGlow), 2364-2373, 2436-2438 (steamStack), 2712-2718 (smokeVents), 7573, 7763-7777, 7851, 8240-8255 ; game.ts : 1303.',
  },
];

// Mesure appariée 6-06 LE CARILLON en HAUTE (gameV156Render.ts, #render-perf-v156-table).
export const V156_PAIRED_READING = {
  protocol:
    'Mesure appariée : v1.55.0 (commit 60be8ec) servi par GitHub Pages et v1.56.0 servi par la prévisualisation Vite, sur la même machine et la même méthode, en alternance. Onglets neufs, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, un seul profile(24, 6) par onglet. Sur chaque onglet : ▶ JOUER, g.resize(), boucle rAF coupée, Math.random remplacé par la graine 20261227, g.applyQuality(« high »), g.state = « ready », g.begin(55) (6-06 LE CARILLON), état « playing », 140 pas de marche de z = 6 à z = −10 (1/60 s), 100 pas sur place, puis g.profile(24, 6).',
  living:
    'Même liste de vivants relevée avant et après la marche dans les deux builds : 12 au départ (LA COULÉE, MARTYR, SOLDIER, SCHISM, SOUDEUR, MALICIOUS FACE, BASCULEUR, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY), 11 à la fin (MARTYR tombé). 3 passes avant, 4 passes après.',
  before: {
    label: 'AVANT — v1.55.0 APPARIÉE (60be8ec, 3 PASSES)',
    median: '15,1 ms',
    p95: '19,5 ms de p95',
    passes:
      'Passe 1 : 15,0 ms / 19,0 ms (218 appels) · Passe 2 : 17,6 ms / 23,6 ms (235 appels) · Passe 3 : 15,1 ms / 19,5 ms (235 appels). Médiane des passes : 15,1 ms / 19,5 ms.',
    stats: [
      ['MÉDIANE / p95', '15,1 ms / 19,5 ms (médiane des 3 passes)'],
      ['PASSES', '15,0 / 19,0 · 17,6 / 23,6 · 15,1 / 19,5 ms'],
      ['APPELS DE DESSIN', '218 à 235 (218, 235, 235)'],
      ['UPDATE', '3,9 à 4,7 ms (3,9 / 4,7 / 3,9)'],
      ['SCÈNE', '9,6 à 10,6 ms'],
      ['updateMatrixWorld()', '2,1 à 5,2 ms (5,2 / 5,1 / 2,1)'],
      ['PROGRAMMES / LUMIÈRES', '53 programmes, 8 lumières'],
    ] as [string, string][],
  },
  after: {
    label: 'APRÈS — v1.56.0 APPARIÉE (4 PASSES)',
    median: '12,3 ms',
    p95: '20,4 ms de p95',
    passes:
      'Passe 1 : 11,4 ms / 22,4 ms (235 appels) · Passe 2 : 14,9 ms / 25,5 ms (218 appels) · Passe 3 : 12,9 ms / 17,7 ms (235 appels) · Passe 4 : 11,7 ms / 18,4 ms (235 appels). Médiane des passes : 12,3 ms / 20,4 ms.',
    stats: [
      ['MÉDIANE / p95', '12,3 ms / 20,4 ms (médiane des 4 passes)'],
      ['PASSES', '11,4 / 22,4 · 14,9 / 25,5 · 12,9 / 17,7 · 11,7 / 18,4 ms'],
      ['APPELS DE DESSIN', '235, 218, 235, 235'],
      ['UPDATE', '3,2 à 3,8 ms (3,7 / 3,2 / 3,8 / 3,3)'],
      ['SCÈNE', '7,6 à 9,2 ms (7,7 / 8,4 / 9,2 / 7,6)'],
      ['updateMatrixWorld()', '1,1 à 1,2 ms (1,1 / 1,2 / 1,2 / 1,1)'],
      ['TRIANGLES / PROGRAMMES / LUMIÈRES', '99 120 triangles sur la passe à 218 appels, 53 programmes, 8 lumières'],
    ] as [string, string][],
  },
  delta: '−2,8 ms de médiane (15,1 → 12,3 ms) ; p95 : 19,5 → 20,4 ms (+0,9 ms, pas d’amélioration).',
};

export const V156_PERF_READING = {
  title:
    'LA TRAME DE LA v1.56 (6-06 HAUTE, APPARIÉE) — 12,3 ms DE MÉDIANE, 20,4 ms DE p95 : MÉDIANE SOUS LE BUDGET DE 13 ms SANS MARGE NETTE, p95 ENCORE AU-DESSUS',
  alert:
    'BUDGET DE 13 ms : MÉDIANE TENUE (12,3 ms) MAIS SANS MARGE NETTE — UNE PASSE APRÈS MESURE 14,9 ms ; p95 AU-DESSUS (17,7 à 25,5 ms SELON LA PASSE) ; UNE PARTIE DES POINTES VIENT AUSSI DU NAVIGATEUR CLOUD',
  publishedV155:
    'Pourquoi le chiffre publié de la v1.55 (14,7 ms / 27,5 ms, 247 appels, 106 744 triangles, 12 vivants au départ, 11 à la fin) n’est pas comparable : c’était une passe unique, non appariée, avec un tirage et des compteurs différents. La passe appariée avant, même graine, même marche, mêmes vivants, donne 15,1 ms / 19,5 ms avec 235 appels. L’écart entre 14,7 et 15,1 ms (0,4 ms) ne vient pas de la v1.56 : il vient de la mesure et du tirage. Le gain réel attribuable au code est donc de 2,8 ms de médiane (15,1 → 12,3 ms), pas de 2,4 ms contre 14,7. Il contient 3,9 ms de updateMatrixWorld() en moins, en partie absorbés par le bruit de la machine : update et scène varient de ±0,8 ms entre passes.',
  budget:
    'Franchement : la médiane passe sous 13 ms (12,3 ms) mais sans marge nette — une passe après mesure 14,9 ms, au-dessus du budget, et deux passes sur quatre dépassent 22 ms en p95 (22,4 et 25,5 ms). Le p95 ne s’améliore pas (19,5 ms apparié avant, 20,4 ms après) : les pointes viennent aussi du navigateur cloud (l’update p95 atteint 11 à 22 ms sur certaines passes, sans rapport avec un coût constant du jeu), pas seulement du jeu. Rien ici ne permet d’affirmer que la 6-06 est tenue sous 13 ms avec de la marge sur la machine d’un joueur.',
  limits:
    'Limites vérifiées : une seule salle profilée (6-06 LE CARILLON en HAUTE), une seule graine ; les salles 5-03 (MOYEN) et 2-01 (BAS) n’ont été contrôlées qu’au pas-à-pas, pas profilées ; la part exacte du bruit de mesure dans les passes après ne peut pas être séparée ; aucun profil sur une machine de joueur ni sur un autre navigateur ; les 4 passes après viennent d’onglets neufs distincts (le navigateur cloud passe en rendu logiciel après plusieurs profils).',
  source: 'Mesure appariée de la vague 66 ; protocole dans gameV156Render.ts ; tableau #render-perf-v156-table.',
};

export const V156_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '70 (enemyRoster.ts, ENEMY_ROSTER : inchangé depuis la v1.55)'],
  ['DISPOSITIONS DE SALLE', '26 (ROOM_LAYOUT_NAMES, avec « standard » : inchangé depuis la v1.55)'],
  ['BOSS', '85 au total : 70 boss de niveau + 15 gardiens de salle'],
  ['GARDIENS DE SALLE', '15 (ROOM_BOSSES : aucun gardien neuf)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['MUSÉE', '15/15 gardiens de salle'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 de chapitre + 3 hors chapitre)'],
  ['VERSION DU MODULE', 'GAME_VERSION 1.56.0 (version.ts, GAME_UPDATED 2026-12-27) — seul changement de version.ts'],
];

export const V156_WHAT_CHANGED = {
  files:
    'Le commit 3f595b4 (« Optimise level, enemy, particle and glow updates for v1.56 ») ne touche que quatre fichiers de game-src : level/level.ts, enemies/enemies.ts, fx/fx.ts et version.ts (GAME_VERSION 1.55.0 → 1.56.0, GAME_UPDATED inchangé) : 98 lignes ajoutées, 23 retirées au total. Aucun chiffre de dégâts, PV, vitesse, seuil, cadence, portée, pool, difficulté ni Survie ; aucune disposition, ambiance, shader, matériau, décor ou effet retiré ou retouché. Le diag temporaire de game.ts a été retiré avant le build publié.',
  risk:
    'Seul défaut trouvé : le gel des matrices fige les enfants des crânes d’or et de l’objet de lore secret (mark() au lieu de markTree(), level.ts lignes 4836 et 4854), qui ne tournent plus à l’écran (effet visuel seulement). Tout le reste du décor animé est protégé en arbre et bouge encore. game-src n’est pas modifié par ce lot de lecture.',
};
