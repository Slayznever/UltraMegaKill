// VAGUE 66 — lecture de la v1.54.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts : miroir, loupe, 68 espèces ; enemies.ts : aiMiroir, miroirReflect, takeDamage,
// aiLoupe, damagePlayer, groundRings, updateSalleWarnings ; weapons/weapons.ts : sources de dégâts ;
// level/level.ts : V154_FORCED, V154_POOL_CHAPTER, generatedSpawns ; game.ts : survivalPool, survivalCap ;
// engine/renderData.ts : CHAPTER_AMBIENCE ; levels.ts : noms de niveaux). La trame est la mesure publiée
// de la vague 66 (tableau #render-perf-v154-table).
//
// Écarts corrigés face au bloc provisoire du chat jeu :
//   1. le pool n'entre pas « dès le 2e niveau (2-02, 3-02) » : stage = plancher((n − 1)/2) pour l'emplacement n,
//      donc le premier niveau servi est 2-04 (slot 3, stage 1) et 3-04 ; 2-02, 2-03, 3-02 et 3-03 restent au stage 0
//      (LE MIROIR en 2-03 et LA LOUPE en 3-02 sont posés en dur par V154_FORCED) ;
//   2. ce qui passe la glace du MIROIR : en plus des explosions, de la railcannon, du corps à corps, de
//      l'environnement, du renvoi et du dos, le code exempte aussi l'arc et le fouet (whiplash), et un MIROIR
//      étourdi ; la face est un cône (facing < −0,2, soit moins d'environ 78° de son axe) ;
//   3. le foyer de LA LOUPE ne se juge qu'en distance horizontale (x, z) : le saut ne sort pas du cercle de
//      2,4 m ; LA LOUPE n'arme qu'entre 5 et 18 m, à vue.
//   4. la trame : la scène de 6-06 n'est pas touchée par la v1.54, mais les vivants relevés à la fin du profil
//      diffèrent de ceux de la v1.53 (scène non appariée) ; les compteurs de dessin sont identiques.

export interface V154SpeciesReading {
  id: string;
  name: string;
  /** Chapitre de l'espèce (roster : fromChapter) et ambiance relue dans renderData.ts. */
  chapter: string;
  hp: string;
  speed: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre. */
  counter: string;
  /** Niveaux où elle est posée en dur (V154_FORCED), pool de chapitre et Survie. */
  where: string;
  /** En quoi elle diffère de l'espèce la plus proche. */
  close: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V154_SPECIES_READING: V154SpeciesReading[] = [
  {
    id: 'miroir',
    name: 'LE MIROIR',
    chapter: 'CHAPITRE 2 — LE COFFRE (ambiance HEURE BLEUE)',
    hp: '34 PV',
    speed: '3,2 m/s (garde 9 à 14 m, orbite à mi-vitesse, 1,6 m/s)',
    role: 'Glace à tirs : renvoie les balles',
    does: 'Automate de LE COFFRE (chapitre 2). Il garde 9 à 14 m du joueur (il avance au-delà de 14 m, recule sous 9 m, tourne autour de lui à mi-vitesse, 1,6 m/s, entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à moins de 18 m et à vue, il s’arrête et télégraphie 0,9 s : un cercle doré (0xffd870) à ses pieds, qui grandit de 0,9 à 1,5 m, et trois cercles dorés (0xffd870) de 0,7 m de rayon, centrés à 2,5, 5,0 et 7,5 m de lui sur la ligne vers le joueur. À la fin des 0,9 s, il lève sa glace 1,3 s : un cercle doré de 1,2 m à ses pieds, il ne bouge plus, et les tirs légers qui l’atteignent de face ne le blessent pas. La face est testée par le produit scalaire entre sa direction (sin yaw ; cos yaw) et la direction du tir : il doit valoir moins de −0,2, soit un tir dirigé contre lui à moins d’environ 78° de son axe ; un tir de flanc ou de dos passe. Chaque tir léger ainsi arrêté fait une étincelle dorée ; il repart vers le joueur en orbe dorée (0xffe9a0) parable, 7 dégâts, 18 m/s, tirée depuis sa tête : une seule orbe par 0,2 s (les tirs suivants sont absorbés sans orbe). Passent toujours la glace : explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet (whiplash), les flancs et le dos, et un MIROIR étourdi. Puis recharge 2,8 à 3,6 s.',
    counter: 'Ne tire pas sur sa glace pendant les 1,3 s où elle est levée : attends qu’elle retombe, tire-lui de flanc ou dans le dos, ou utilise une explosion, la railcannon, l’arc, le fouet ou le corps à corps. L’orbe renvoyée se pare (7 dégâts, 18 m/s).',
    where: '2-03 COFFRE-FORT 02, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES et 2-08 LA CHAMBRE FORTE (posé en dur, V154_FORCED, cinquième emplacement imposé par niveau, à (p.x + 2,5 ; −5,5)) ; pool du chapitre 2 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi par le pool est 2-04 (slot 3, stage 1 ; 2-02 et 2-03, slots 1 et 2, restent au stage 0, mais LE MIROIR est posé en dur en 2-03) ; en Survie à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    close: 'Le plus proche est LE REMPART, tireur à pavois des chapitres 5 à 7 : son pavois bloque les tirs légers de face tant qu’il charge ou avance, puis s’ouvre 1,7 s après son tir ; explosions, railcannon et corps à corps passent toujours. LE MIROIR ne tire pas d’orbe de lui-même : il ne bloque les tirs légers que de face pendant 1,3 s et les renvoie en orbe dorée parable (7 dégâts, 18 m/s, une par 0,2 s). Le BOUCLIER, lui, ne protège que son flanc droit sans rien renvoyer.',
    source: 'enemyRoster.ts (miroir) ; enemies.ts (aiMiroir, takeDamage, miroirReflect, groundRings, updateSalleWarnings) ; weapons/weapons.ts (explode, arcZap, hitscan, coups de poing : sources de dégâts) ; level.ts (V154_FORCED, V154_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'loupe',
    name: 'LA LOUPE',
    chapter: 'CHAPITRE 3 — LA FOURNAISE (ambiance CŒUR DE BRAISE)',
    hp: '40 PV',
    speed: '3,0 m/s (garde 9 à 14 m, orbite à mi-vitesse, 1,5 m/s)',
    role: 'Foyer qui brûle l’endroit où tu restes',
    does: 'Fournaise de LA FOURNAISE (chapitre 3). Elle garde 9 à 14 m du joueur (elle avance au-delà de 14 m, recule sous 9 m, tourne autour de lui à mi-vitesse, 1,5 m/s, entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à 5 m ou plus et à moins de 18 m, à vue, elle s’arrête, verrouille la position du joueur à cet instant et télégraphie 0,9 s : un cercle orange (0xff9a40) de 2,4 m de rayon est tracé au sol autour de ce point verrouillé. Si le joueur sort du cercle (distance horizontale supérieure à 2,4 m) avant la fin des 0,9 s, le foyer s’éteint sans blesser et elle récupère 0,5 s avant sa recharge. S’il reste dans les 2,4 m jusqu’au bout, le foyer éclate : 12 dégâts non parables (aucun projectile à parer) et une secousse de 0,2 ; elle reste alors immobile 0,3 s de plus, puis recharge 2,8 à 3,6 s. Seule la distance horizontale compte : un saut ne sort pas du cercle.',
    counter: 'Sors des 2,4 m dès que le cercle orange apparaît sous tes pieds : le foyer s’éteint sans dégât et elle récupère 0,5 s. Elle ne bouge ni pendant l’armement, ni pendant la récupération.',
    where: '3-02 LES BRAISES, 3-04 SOUFFLET 03, 3-05 LA COULÉE et 3-08 SCORIES (posée en dur, V154_FORCED, cinquième emplacement imposé par niveau, à (p.x + 2,5 ; −5,5)) ; pool du chapitre 3 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi par le pool est 3-04 (slot 3, stage 1 ; 3-02 et 3-03, slots 1 et 2, restent au stage 0, mais LA LOUPE est posée en dur en 3-02) ; en Survie à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    close: 'Le plus proche est LE SCELLEUR, qui pose lui aussi un cercle au sol sous les pieds du joueur et inflige 12 dégâts, mais avec la règle inverse : son sceau de 1,0 m est posé à la fin de son armement de 0,7 s (cercle cuivré à ses pieds) et reste 1,5 s ; rester dedans l’efface, en sortir le fait éclater. LA LOUPE verrouille la position au début de son armement de 0,9 s (cercle orange de 2,4 m) : rester dedans jusqu’au bout fait éclater le foyer (12 dégâts), en sortir l’éteint sans dégât. La SOURICIÈRE, elle, pose un piège de 2 m qui reste 7 s et blesse de 10 dégâts (plus un ralentissement) tant qu’on reste dedans ; LA LOUPE ne frappe qu’une fois, à la fin des 0,9 s.',
    source: 'enemyRoster.ts (loupe) ; enemies.ts (aiLoupe, damagePlayer, groundRings, updateSalleWarnings) ; level.ts (V154_FORCED, V154_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
];

export interface V154MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V154_MECHANICS_READING: V154MechanicsReading[] = [
  {
    id: 'miroir',
    name: 'LE MIROIR',
    stats: [
      ['PV', '34'],
      ['VITESSE', '3,2 m/s (orbite 1,6 m/s)'],
      ['TÉLÉGRAPHE', '0,9 s (cercle doré 0xffd870 à ses pieds 0,9 → 1,5 m ; trois cercles dorés 0,7 m à 2,5 / 5,0 / 7,5 m sur la ligne vers le joueur)'],
      ['GLACE', '1,3 s (cercle doré 1,2 m à ses pieds) : tirs légers de face (facing < −0,2, moins d’environ 78° de son axe) non blessants'],
      ['ORBE RENVOYÉE', '0xffe9a0, parable, 7 dégâts, 18 m/s, une seule par 0,2 s'],
      ['PASSE LA GLACE', 'explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet (whiplash), flancs et dos, MIROIR étourdi'],
      ['CADENCE', '2,8 à 3,6 s ; immobile pendant l’armement (0,9 s) et la glace (1,3 s)'],
      ['GARDE', '9 à 14 m ; arme sous 18 m, à vue'],
      ['SURVIE', 'vague 12 (2, puis 3 dès la vague 14)'],
    ],
  },
  {
    id: 'loupe',
    name: 'LA LOUPE',
    stats: [
      ['PV', '40'],
      ['VITESSE', '3,0 m/s (orbite 1,5 m/s)'],
      ['TÉLÉGRAPHE', '0,9 s (cercle orange 0xff9a40 de 2,4 m de rayon au point verrouillé sur le joueur au début)'],
      ['FOYER', '2,4 m de rayon ; distance horizontale seule (un saut ne sort pas du cercle)'],
      ['DÉGÂTS', '12, non parables, si le joueur reste dans les 2,4 m jusqu’au bout (+ secousse 0,2)'],
      ['SORTIE', 'foyer éteint sans dégât, récupération 0,5 s'],
      ['CADENCE', '2,8 à 3,6 s ; immobile pendant l’armement et la récupération (+ 0,3 s après l’éclat)'],
      ['GARDE', '9 à 14 m ; arme entre 5 et 18 m, à vue'],
      ['SURVIE', 'vague 12 (2, puis 3 dès la vague 14)'],
    ],
  },
];

export const V154_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '68 (enemyRoster.ts, 66 avant la v1.54 : LE MIROIR, LA LOUPE)'],
  ['DISPOSITIONS DE SALLE', '25 (ROOM_LAYOUT_NAMES, aucune disposition neuve en v1.54)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES + REFLUX DE CUIVRE)'],
  ['BOSS', '85 au total : 70 boss de niveau + 15 gardiens de salle'],
  ['GARDIENS DE SALLE', '15 (ROOM_BOSSES, aucun gardien neuf en v1.54)'],
  ['MUSÉE', '15/15 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V154_PERF_READING = {
  title: 'LA TRAME DE LA v1.54 (6-06 HAUTE) — 11,6 ms DE MÉDIANE, 17,0 ms DE p95 : MÉDIANE SOUS 13 ms, p95 AU-DESSUS',
  text: '6-06 HAUTE, profil 24/6 sur onglet rechargé, 12 ennemis vivants, une seule passe : 11,6 ms de médiane / 17,0 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,8 ms). La v1.53 donnait 10,7 ms / 15,3 ms, 244 appels, 105 688 triangles, 53 programmes, 12 vivants (update 2,6 ms, rendu 8,0 ms). La scène de 6-06 (55) n’est pas touchée par la v1.54 : aucune des deux espèces neuves n’entre dans le pool du chapitre 6, V154_FORCED ne la concerne pas et les compteurs de dessin sont identiques. Mais la mesure n’est pas appariée : les 12 vivants relevés à la fin du profil diffèrent de ceux de la v1.53 — le DRONE a explosé et le TISSEUR a invoqué un FILTH (LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY, FILTH ; contre LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON, SENTRY et FILTH ×2 à la v1.53).',
  frank:
    'Franchement : la médiane est à 11,6 ms, sous le budget de 13 ms, et le p95 à 17,0 ms, au-dessus, contre 10,7 ms et 15,3 ms à la v1.53 (+0,9 ms de médiane, +1,7 ms de p95). Cet écart est dans la mesure : c’est une passe unique par build dans un navigateur cloud (une seule passe à la v1.54, ANGLE Metal), pas une comparaison appariée sur la machine d’un joueur, et la scène n’est pas appariée (les vivants de fin diffèrent, comme le montrent les listes ci-dessus). Aucun décor n’a été retiré, aucun shader ajouté, la 6-06 garde sa disposition et son ambiance CŒUR DE CUIVRE. Les salles où vivent LE MIROIR et LA LOUPE (2-03, 2-04, 2-05, 2-08, 3-02, 3-04, 3-05, 3-08) n’ont pas été mesurées une par une.',
  source: 'Mesure publiée de la vague 66 ; protocole dans gameV154Render.ts ; tableau #render-perf-v154-table.',
};
