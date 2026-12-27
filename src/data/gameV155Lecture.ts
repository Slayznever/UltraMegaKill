// VAGUE 66 — lecture de la v1.55.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts : peseor, soupape, 70 espèces ; enemies.ts : aiPeseor, aiSoupape, groundRings,
// updateSalleWarnings, damagePlayer ; level/level.ts : ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks,
// dressV155Layout, V155_FORCED, V155_POOL_CHAPTER, generatedSpawns ; game.ts : survivalPool, survivalCap ;
// engine/renderData.ts : CHAPTER_AMBIENCE ; levels.ts : CHAPTER_LEVEL_NAMES). La trame est la mesure publiée
// de la vague 66 (tableau #render-perf-v155-table) : c'est une régression.
//
// Écarts corrigés face au bloc provisoire du chat jeu :
//   1. Survie : survivalCap renvoie « wave >= 18 ? 2 : 1 » pour LE PESE-OR comme pour LA SOUPAPE, soit 1 au plus
//      jusqu'à la vague 17 et 2 dès la vague 18 (et non « 2 jusqu'à 17, 3 dès 18 ») ;
//   2. LA SOUPAPE lit le sol sous elle avec groundAt(enemy.pos.x, enemy.pos.y + 0,5, enemy.pos.z) : les 0,5 m
//      sont une hauteur au-dessus de ses pieds, pas un décalage en z ;
//   3. les deux situations de LE PESE-OR se lisent sur les centres exacts du code : rester = à 2,0 m ou moins
//      du verrou ; reculer = à 5,6 m ou moins du centre du grand cercle (verrou + 5,6 m sur l'axe balance → joueur) ;
//   4. la trame 6-06 est écrite comme une RÉGRESSION : médiane et p95 au-dessus du budget de 13 ms et au-dessus
//      de la v1.54, mesure non appariée (le pool du chapitre 6 reçoit LA SOUPAPE, le tirage initial change) ;
//   5. la table des dispositions du site (gameLayouts.ts) est régénérée : 26 dispositions, TERRASSES DE MARBRE
//      en 5-03 (elle en comptait 24, sans CLOCHES DE BASALTE ni TERRASSES DE MARBRE).

export interface V155Reading {
  id: string;
  name: string;
  /** Chapitre (roster : fromChapter) et ambiance relue dans renderData.ts, ou chapitre pour une salle. */
  chapter: string;
  hp: string;
  speed: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre (ou comment on y survit pour une salle). */
  counter: string;
  /** Niveaux où elle est posée en dur (V155_FORCED), pool de chapitre et Survie, ou niveau de la salle. */
  where: string;
  /** Libellé du dernier champ (espèce ou disposition). */
  closeLabel?: string;
  /** En quoi elle diffère de l'espèce (ou de la disposition) la plus proche. */
  close: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V155_SPECIES_READING: V155Reading[] = [
  {
    id: 'peseor',
    name: 'LE PESE-OR',
    chapter: 'CHAPITRE 5 — LE PANTHÉON (ambiance AURORE D’IVOIRE)',
    hp: '38 PV',
    speed: '3,1 m/s (garde 9 à 15 m, orbite à mi-vitesse, 1,55 m/s)',
    role: 'Balance d’or : pèse tes pas',
    does: 'Automate de LE PANTHÉON (chapitre 5). Elle garde 9 à 15 m du joueur (elle avance au-delà de 15 m, recule sous 9 m, tourne autour de lui à mi-vitesse, 1,55 m/s, entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à 5 m ou plus et à moins de 18 m, à vue, elle s’arrête, verrouille la position du joueur et l’axe balance → joueur, et télégraphie 0,9 s deux cercles jaune-vert (0xf4ff4a) : un cercle sous le joueur verrouillé, qui grandit de 1,4 à 2,0 m de rayon, et un grand cercle derrière lui, tangent sous ses pieds, centré à 5,6 m du verrou sur l’axe balance → joueur (donc jusqu’à 11,2 m derrière le joueur), qui grandit de 4,4 à 5,6 m de rayon. À la fin des 0,9 s, elle pèse les pas : si le joueur est à 2,0 m ou moins du verrou (il est resté) ou à 5,6 m ou moins du centre du grand cercle (il a reculé), elle frappe : 12 dégâts non parables et une secousse de 0,2 ; sinon, clic sans dégât. Avancer de plus de 2,0 m vers elle sort du petit cercle et éloigne du grand ; se décaler de plus de 2,0 m sur le côté sans reculer sort aussi des deux. Elle reste immobile 0,3 s, puis recharge 2,8 à 3,6 s.',
    counter: 'Ne reste pas planté et ne recule pas : pendant les 0,9 s, avance de plus de 2,0 m vers elle ou décale-toi de plus de 2,0 m sur le côté sans reculer ; tu sors alors des deux cercles. Le grand cercle va jusqu’à 11,2 m derrière le joueur : par l’arrière, seul un dash ou une glissade le franchit. Elle ne bouge pas pendant l’armement. La hauteur ne protège pas : les cercles et la frappe se jugent en distance horizontale, un degré de marbre ne met pas à l’abri.',
    where: '5-03 LE CHŒUR DE MARBRE, 5-04 LA NEF BLANCHE, 5-06 LA COURONNE et 5-08 LES MARCHES D’OR (posée en dur, V155_FORCED, sixième emplacement imposé par niveau, à (p.x − 2,5 ; −5,5)) ; pool du chapitre 5 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi par le pool est 5-04 (slot 3, stage 1 ; 5-02 et 5-03, slots 1 et 2, restent au stage 0, mais LE PESE-OR est posée en dur en 5-03) ; en Survie à la vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    close: 'La plus proche est LE SCELLEUR (chapitre 7, LA PORTE DE CUIVRE) : il pose lui aussi un cercle sous le joueur et inflige 12 dégâts, mais sa règle est inverse — un sceau de 1,0 m posé à la fin de son armement de 0,7 s, qui attend 1,5 s : rester dedans l’efface, en sortir le fait éclater. LE PESE-OR frappe celui qui reste dans les 2,0 m et celui qui recule dans le grand cercle, et épargne celui qui avance de plus de 2,0 m ou se décale de plus de 2,0 m. Aucune autre espèce ne juge le déplacement du joueur entre le verrouillage et la frappe.',
    source: 'enemyRoster.ts (peseor) ; enemies.ts (aiPeseor, damagePlayer, groundRings, updateSalleWarnings) ; level.ts (V155_FORCED, V155_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'soupape',
    name: 'LA SOUPAPE',
    chapter: 'CHAPITRE 6 — LA MACHINE-MONDE (ambiance CŒUR DE CUIVRE)',
    hp: '44 PV',
    speed: '3,4 m/s (garde 9 à 14 m, orbite à mi-vitesse, 1,7 m/s)',
    role: 'Buse à vapeur : frappe le sol, pas les airs',
    does: 'Buse de LA MACHINE-MONDE (chapitre 6). Elle garde 9 à 14 m du joueur (elle avance au-delà de 14 m, recule sous 9 m, tourne autour de lui à mi-vitesse, 1,7 m/s, entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à 5 m ou plus et à moins de 16 m, à vue, elle s’arrête, verrouille la position du joueur à cet instant et télégraphie 0,9 s deux cercles magenta (0xff3ad0) concentriques à ce point verrouillé : extérieur, qui grandit de 2,2 à 3,2 m de rayon, et buse centrale, de 0,7 à 1,0 m. À la fin des 0,9 s, la vapeur jaillit du sol : 12 dégâts non parables et une secousse de 0,2 si le joueur est à 3,2 m ou moins du verrou (distance horizontale) ET si ses pieds sont à moins de 0,6 m au-dessus du sol lu sous LA SOUPAPE ; sinon, clic sans dégât. Un saut, un dash ou un appui sur un bloc à 0,6 m ou plus passe au-dessus ; sortir du cercle aussi. Elle reste immobile 0,3 s, puis recharge 2,8 à 3,6 s.',
    counter: 'Saute au bon moment (la vapeur ne frappe qu’un instant, à la fin des 0,9 s), quitte les 3,2 m ou monte sur un bloc à 0,6 m ou plus : elle ne frappe que les pieds à moins de 0,6 m au-dessus du sol lu sous elle. Elle ne bouge pas pendant l’armement.',
    where: '6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO (posée en dur, V155_FORCED, sixième emplacement imposé par niveau, à (p.x − 2,5 ; −5,5)) ; pool du chapitre 6 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi par le pool est 6-04 (slot 3, stage 1 ; 6-02 et 6-03, slots 1 et 2, restent au stage 0, mais LA SOUPAPE est posée en dur en 6-02) ; en Survie à la vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    close: 'La plus proche est LA LOUPE (chapitre 3, LA FOURNAISE) : même armement de 0,9 s, même cercle au sol verrouillé sur la position du joueur, mêmes 12 dégâts non parables. Elles diffèrent sur la sortie et la hauteur : LA LOUPE trace un cercle orange de 2,4 m et frappe en distance horizontale seulement — un saut ne sort pas de son cercle ; LA SOUPAPE trace deux cercles magenta (3,2 m et 1,0 m), juge les pieds à moins de 0,6 m au-dessus du sol lu sous elle, et laisse donc passer un saut, un dash ou un bloc de 0,6 m. LA LOUPE éteint son foyer sans dégât et récupère 0,5 s si on sort ; LA SOUPAPE reste simplement immobile 0,3 s.',
    source: 'enemyRoster.ts (soupape) ; enemies.ts (aiSoupape, damagePlayer, groundRings, updateSalleWarnings) ; level.ts (V155_FORCED, V155_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'terrasses',
    name: 'TERRASSES DE MARBRE',
    chapter: 'CHAPITRE 5 — LE PANTHÉON (ambiance AURORE D’IVOIRE)',
    hp: '26e DISPOSITION',
    speed: '5-03 LE CHŒUR DE MARBRE (index 42) — 8 blocs de marbre',
    role: 'Trois degrés de marbre au fond, deux balustrades basses',
    does: 'Disposition de salle n° 26 (ROOM_LAYOUT_NAMES, avec « standard »), posée en dur en 5-03 LE CHŒUR DE MARBRE (index 42) par FORCED_LAYOUT. De chaque côté de la nef (x ± 5,1), trois degrés de marbre de 7,4 m de large (0,3, 0,6 puis 0,9 m de haut ; z = −0,43 l, −0,50 l, −0,57 l) et une balustrade de marbre de 1,1 m de haut (0,5 m d’épaisseur, à x ± 3,9, z = −0,27 l, de −0,20 l à −0,34 l) : 8 blocs solides, tous en marbre. Les terrasses laissent entre elles un escalier central libre de 2,8 m (bords intérieurs à x ± 1,4 m) ; les blocs arrêtent les tirs bas et ne se franchissent pas. Le décor (liserés d’or 0xffd870 sur le nez des marches, liserés et barres ivoire 0xfff2d8, halos dorés aux extrémités des balustrades, colonnes engagées de marbre, arche de plafond, faisceaux de lumière froids, brume dorée basse, deux lampes à arc) est sans collision : seuls les 8 blocs comptent. Le lot ne signale aucun shader neuf.',
    counter: 'Traverse par l’escalier central de 2,8 m, ouvert de bout en bout : c’est le passage large entre les terrasses. Les degrés (0,3, 0,6, 0,9 m) sont pleins : ils arrêtent les tirs bas et servent de couvertures. La hauteur ne protège pas de LE PESE-OR, dont les cercles et la frappe se jugent en distance horizontale — un joueur monté sur un degré dans le petit cercle ou dans le grand cercle est frappé comme au sol ; en revanche, un degré de 0,6 m ou 0,9 m met les pieds à 0,6 m ou plus au-dessus du sol et esquive LA SOUPAPE. Les balustrades de 1,1 m bordent la nef à x ± 3,9 : passe à côté ou baisse-toi.',
    where: '5-03 LE CHŒUR DE MARBRE (LE PANTHÉON, chapitre 5, index 42), ambiance AURORE D’IVOIRE (index 4). FORCED_LAYOUT[42] = « terrasses » : c’est le seul niveau qui porte la disposition. Ce n’est ni un niveau à gardien de salle ni une fin de chapitre, et 6-06 (la salle de trame) reste sur sa disposition.',
    closeLabel: 'EN QUOI ELLE DIFFÈRE DE LA DISPOSITION LA PLUS PROCHE',
    close: 'La plus proche est le JUBÉ DES ORANTS (5-07 LE TRÔNE VIDE, 22e disposition, v1.50) : deux galeries latérales de 0,9 m et une tribune du fond relient les murs, avec quatre balustrades de marbre de 1,35 m au sol. TERRASSES DE MARBRE ne fait pas de galerie : ce sont trois degrés pleins de 7,4 m de large et deux balustrades de 1,1 m, qui ferment le fond de la salle en laissant un escalier central de 2,8 m. La TRÉMIE DES ROUAGES (6-02, 23e) barre la salle en travers (tranchée de 0,95 m, deux passerelles de 1,9 m) ; les terrasses, elles, ne barrent pas : elles encadrent.',
    source: 'level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV155Layout, roomLayoutFor) ; levels.ts (CHAPTER_LEVEL_NAMES, LEVEL_META) ; engine/renderData.ts (CHAPTER_AMBIENCE).',
  },
];

export interface V155MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V155_MECHANICS_READING: V155MechanicsReading[] = [
  {
    id: 'peseor',
    name: 'LE PESE-OR',
    stats: [
      ['PV', '38'],
      ['VITESSE', '3,1 m/s (orbite 1,55 m/s)'],
      ['GARDE', '9 à 15 m ; arme entre 5 et 18 m, à vue'],
      ['TÉLÉGRAPHE', '0,9 s : cercle 0xf4ff4a au verrou, 1,4 → 2,0 m ; grand cercle 4,4 → 5,6 m centré à 5,6 m derrière le verrou, jusqu’à 11,2 m'],
      ['FRAPPE', '12 dégâts non parables (+ secousse 0,2) si le joueur est à 2,0 m ou moins du verrou, ou à 5,6 m ou moins du centre du grand cercle'],
      ['SORTIE', 'plus de 2,0 m vers la balance, ou plus de 2,0 m sur le côté sans reculer ; par l’arrière, dash ou glissade pour franchir les 11,2 m'],
      ['RECUL', 'rester dans le grand cercle (reculer) est frappé'],
      ['CADENCE', '2,8 à 3,6 s ; immobile pendant l’armement (0,9 s) et 0,3 s après'],
      ['SURVIE', 'vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18)'],
      ['AUTRES', 'soin 22, 520 points, couleur 0xd8b048, cadavre 0x5a4a1e'],
    ],
  },
  {
    id: 'soupape',
    name: 'LA SOUPAPE',
    stats: [
      ['PV', '44'],
      ['VITESSE', '3,4 m/s (orbite 1,7 m/s)'],
      ['GARDE', '9 à 14 m ; arme entre 5 et 16 m, à vue'],
      ['TÉLÉGRAPHE', '0,9 s : cercles 0xff3ad0 concentriques au verrou, 2,2 → 3,2 m et buse 0,7 → 1,0 m'],
      ['FRAPPE', '12 dégâts non parables (+ secousse 0,2) à 3,2 m ou moins du verrou (distance horizontale) ET pieds à moins de 0,6 m au-dessus du sol lu sous LA SOUPAPE'],
      ['ESQUIVE', 'saut, dash, bloc à 0,6 m ou plus, ou sortie du cercle'],
      ['CADENCE', '2,8 à 3,6 s ; immobile pendant l’armement (0,9 s) et 0,3 s après'],
      ['SURVIE', 'vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18)'],
      ['AUTRES', 'soin 22, 540 points, couleur 0x6a5a62, cadavre 0x30262c'],
    ],
  },
  {
    id: 'terrasses',
    name: 'TERRASSES DE MARBRE',
    stats: [
      ['RANG', '26e de ROOM_LAYOUT_NAMES (avec « standard »)'],
      ['NIVEAU', '5-03 LE CHŒUR DE MARBRE (index 42) — FORCED_LAYOUT[42] = « terrasses »'],
      ['BLOCS', '8, tous en marbre et solides : 2 × 3 degrés + 2 balustrades'],
      ['DEGRÉS', '7,4 m de large, 0,3 / 0,6 / 0,9 m de haut, à x ± 5,1, z = −0,43 l / −0,50 l / −0,57 l'],
      ['BALUSTRADES', '1,1 m de haut, 0,5 m d’épaisseur, à x ± 3,9, z = −0,27 l (de −0,20 l à −0,34 l)'],
      ['ESCALIER CENTRAL', '2,8 m libres entre les terrasses (bords intérieurs à x ± 1,4 m)'],
      ['DÉCOR', 'liserés d’or 0xffd870, liserés et barres ivoire 0xfff2d8, halos dorés ; sans collision'],
      ['AMBIANCE', 'AURORE D’IVOIRE (index 4)'],
      ['SHADER', 'aucun shader neuf selon le lot'],
    ],
  },
];

export const V155_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '70 (enemyRoster.ts, 68 avant la v1.55 : LE PESE-OR, LA SOUPAPE)'],
  ['DISPOSITIONS DE SALLE', '26 (ROOM_LAYOUT_NAMES, 25 avant la v1.55 : TERRASSES DE MARBRE)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES + REFLUX DE CUIVRE)'],
  ['BOSS', '85 au total : 70 boss de niveau + 15 gardiens de salle'],
  ['GARDIENS DE SALLE', '15 (ROOM_BOSSES, aucun gardien neuf en v1.55)'],
  ['MUSÉE', '15/15 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V155_PERF_READING = {
  title: 'LA TRAME DE LA v1.55 (6-06 HAUTE) — 14,7 ms DE MÉDIANE, 27,5 ms DE p95 : RÉGRESSION, MÉDIANE ET p95 AU-DESSUS DU BUDGET DE 13 ms',
  text: '6-06 LE CARILLON HAUTE, profil 24/6, 12 ennemis vivants au départ, 11 à la fin du profil, une seule passe : 14,7 ms de médiane / 27,5 ms de p95, 247 appels, 106 744 triangles, 53 programmes, 8 lumières (update 3,9 ms, rendu 10,9 ms). La v1.54 donnait 11,6 ms / 17,0 ms, 244 appels, 105 688 triangles, 53 programmes, 12 vivants (update 2,6 ms, rendu 8,8 ms). La scène de 6-06 n’est pas touchée par la v1.55 : ni disposition, ni ambiance, ni décor, ni espèce imposée. Mais le pool du chapitre 6 reçoit LA SOUPAPE aux paliers 2 à 5, donc le tirage initial de la 6-06 change : 12 vivants au départ ici (LA COULÉE, MARTYR, SOLDIER, SCHISM, SOUDEUR, MALICIOUS FACE, BASCULEUR, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY), aucun SOUPAPE tiré ; 11 à la fin (MARTYR et SCHISM tombés, un FILTH invoqué). À la v1.54, la liste de fin était LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY et FILTH.',
  frank:
    'Franchement : c’est une RÉGRESSION. La médiane (14,7 ms) comme le p95 (27,5 ms) sont au-dessus du budget de 13 ms, et au-dessus de la v1.54 (11,6 ms / 17,0 ms) : +3,1 ms de médiane, +10,5 ms de p95. Les compteurs de dessin montent de 3 appels et 1 056 triangles (53 programmes et 8 lumières inchangés). La mesure n’est pas appariée : la 6-06 n’est pas modifiée, mais son pool reçoit LA SOUPAPE et le tirage initial change ; c’est une passe unique par build dans un navigateur cloud (ANGLE Metal), pas une comparaison sur la machine d’un joueur. La part de l’écart qui vient du tirage différent et celle qui vient de la mesure ne peuvent pas être séparées ici. Rien ne permet de dire que la v1.55 est stable sous 13 ms. Les salles où vivent LE PESE-OR et LA SOUPAPE (5-03, 5-04, 5-06, 5-08, 6-02, 6-04, 6-05, 6-08) n’ont pas été mesurées une par une.',
  source: 'Mesure publiée de la vague 66 ; protocole dans gameV155Render.ts ; tableau #render-perf-v155-table.',
};
