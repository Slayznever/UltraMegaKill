// VAGUE 66 — lecture de la v1.53.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts : balayeur, cloison, 66 espèces ; enemies.ts : aiBalayeur, aiCloison, dropCloison,
// releaseCloison, updateCloisons, groundRings, updateSalleWarnings, netSnapshotCloisons, netApplyCloisons ;
// level/level.ts : V153_FORCED, V153_POOL_CHAPTER, generatedSpawns ; game.ts : survivalPool, survivalCap ;
// renderData.ts : CHAPTER_AMBIENCE). La trame est la mesure publiée de la vague 66
// (tableau #render-perf-v153-table).

export interface V153SpeciesReading {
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
  /** Niveaux où elle est posée en dur (V153_FORCED), pool de chapitre et Survie. */
  where: string;
  /** En quoi elle diffère de l'espèce la plus proche. */
  close: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V153_SPECIES_READING: V153SpeciesReading[] = [
  {
    id: 'balayeur',
    name: 'LE BALAYEUR',
    chapter: 'CHAPITRE 6 — LA MACHINE-MONDE (ambiance CŒUR DE CUIVRE)',
    hp: '36 PV',
    speed: '2,6 m/s (garde 8 à 14 m, orbite à mi-vitesse, 1,3 m/s)',
    role: 'Rideau de courant qui balaie la salle',
    does: 'Machine de LA MACHINE-MONDE (chapitre 6). Elle garde 8 à 14 m du joueur (elle avance au-delà de 14 m, recule sous 8 m, tourne autour de lui à mi-vitesse, 1,3 m/s, entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à moins de 20 m et à vue, elle s’arrête et télégraphie 0,9 s : six cercles turquoise (0x7af0e0) de 1,3 m de rayon, alignés sur la largeur de la salle à sa ligne de départ (centres à ±1,6, ±4,8 et ±8 m de son axe). À la fin des 0,9 s, un rideau de courant de 28 m de large (±14 m) part de cette ligne et balaie la salle vers +z, du côté où le joueur entre, à 9,5 m/s pendant 3,2 s, soit 30,4 m : 12 dégâts si le rideau traverse le joueur (|z joueur − z rideau| ≤ 0,6 m, |x joueur − x balayeur| ≤ 14 m, |y joueur − y balayeur| < 2,0 m), non parable, un seul coup par rideau ; un dash (dashing) passe au travers. Un saut simple monte à 2,56 m (12,4 m/s, gravité 30 m/s²) : l’écart vertical dépasse alors 2,0 m et le rideau ne touche pas, mais seulement près du sommet du saut. Pendant les 3,2 s elle reste immobile, puis recharge 2,8 à 3,6 s.',
    counter: 'Recule devant le rideau ou traverse-le au dash : il ne se pare pas et ne s’arrête pas (30,4 m en 3,2 s). Abats-la pendant les 3,2 s où elle reste immobile ou pendant sa recharge de 2,8 à 3,6 s.',
    where: '6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO (posé en dur, V153_FORCED, quatrième emplacement imposé par niveau, à (p.x − 0,5 ; −5,5)) ; pool du chapitre 6 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi est 6-04 (slot 3, stage 1 ; 6-03, slot 2, reste au stage 0) ; en Survie à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    close: 'Le plus proche est LE CLAIRON (onde sonore en anneau de 18 m centrée sur lui, 2,4 s à 7,5 m/s, 9 dégâts, qui se saute au dash ou au saut). LE CLAIRON étend un anneau autour de lui ; LE BALAYEUR fait translater un mur droit de 28 m de large sur 30,4 m, de sa ligne vers l’entrée de la salle : on recule devant lui ou on le traverse au dash ; un saut ne passe qu’au sommet (au-delà de 2,0 m d’écart vertical).',
    source: 'enemyRoster.ts (balayeur) ; enemies.ts (aiBalayeur, groundRings, updateSalleWarnings) ; level.ts (V153_FORCED, V153_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'cloison',
    name: 'LA CLOISON',
    chapter: 'CHAPITRE 7 — LA PORTE DE CUIVRE (ambiance SEUIL DE CUIVRE)',
    hp: '38 PV',
    speed: '2,8 m/s (garde 7 à 13 m ; derrière sa cloison, glisse de côté à 0,45×)',
    role: 'Dresse une cloison de cuivre qui coupe la ligne de vue',
    does: 'Ouvrière de LA PORTE DE CUIVRE (chapitre 7) : elle ne frappe pas et n’inflige aucun dégât direct. Elle garde 7 à 13 m du joueur (elle avance au-delà de 13 m, recule sous 7 m, tourne autour de lui à mi-vitesse entre les deux). Toutes les 2,2 à 3,0 s, dès que le joueur est entre 5 et 16 m, à vue, et qu’elle n’a pas déjà une cloison debout, elle s’arrête et télégraphie 0,9 s : un cercle cuivre (0xffb050) de 1,4 m de rayon marque le point de pose, à 2,6 m devant elle sur la ligne vers le joueur, l’axe de la cloison perpendiculaire à cette ligne. À la fin des 0,9 s, si le joueur n’est pas à moins de 1,6 m du point de pose et que le sol est libre, une cloison de cuivre de 2,6 m de large, 1,9 m de haut et 0,3 m d’épaisseur est dressée (boîte solide du monde, tag « cloison ») et reste 6 s. Elle arrête les tirs du joueur (raycast) comme ceux des autres ennemis et coupe la ligne de vue (canSee) ; si LA CLOISON meurt, sa cloison tombe. Pendant qu’elle tient, LA CLOISON glisse de côté sans avancer et n’en pose pas une seconde : au moins 6 s entre deux poses. Pool de 8 cloisons réutilisées.',
    counter: 'Contourne la cloison (2,6 m de large) ou abats LA CLOISON pendant les 0,9 s d’armement : la cloison tombe avec elle. Elle ne frappe pas : prendre un flanc ou aller au corps à corps ne coûte rien.',
    where: '7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LE LABYRINTHE D’ÉTAIN et 7-08 LA FORGE DES PORTES (posée en dur, V153_FORCED, quatrième emplacement imposé par niveau, à (p.x − 0,5 ; −5,5)) ; pool du chapitre 7 aux paliers 2 à 5 (stage 1 à 4) : le premier niveau servi est 7-04 (slot 3, stage 1 ; 7-03, slot 2, reste au stage 0) ; en Survie à la vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    close: 'Les plus proches sont LE PAVIOS (grand pavois porté qui bloque les tirs de face et de flanc, cassé par trois coups dans le dos) et LE REMPART (pavois porté devant lui, qui bloque les tirs légers de face et s’ouvre après son tir) : leur bouclier est porté et ne protège que leur porteur ; LA CLOISON dresse un mur libre dans la salle, à 2,6 m devant elle, qui ne blesse pas mais coupe la ligne de vue dans les deux sens pendant 6 s.',
    source: 'enemyRoster.ts (cloison) ; enemies.ts (aiCloison, dropCloison, releaseCloison, updateCloisons, ensureCloisonPool, groundRings, updateSalleWarnings, netSnapshotCloisons, netApplyCloisons) ; level.ts (V153_FORCED, V153_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap).',
  },
];

/** Fiche signature de LA CLOISON : aucun dégât direct. */
export const V153_SIGNATURE_READING = {
  id: 'cloison-aucun-degat',
  name: 'LA CLOISON NE FAIT AUCUN DÉGÂT — C’EST SA SIGNATURE',
  badge: '0 DÉGÂT',
  chapter: 'CHAPITRE 7 — LA PORTE DE CUIVRE (ambiance SEUIL DE CUIVRE)',
  role: 'Un mur, pas une arme',
  meta: '38 PV, 2,8 m/s ; aucun dégât direct, ni au contact ni à distance (ranged 0)',
  fields: [
    {
      label: 'CE QU’ELLE FAIT',
      text: 'aiCloison n’appelle jamais damagePlayer : elle ne frappe pas, ne tire pas, et sa cloison ne blesse pas non plus. Ses seuls effets sont la cloison de cuivre (2,6 m de large × 1,9 m de haut × 0,3 m d’épaisseur, 6 s) et la gêne qu’elle crée.',
      highlight: false,
    },
    {
      label: 'CE QU’ELLE CHANGE AU COMBAT',
      text: 'La cloison est une boîte solide du monde (tag « cloison ») : elle arrête les tirs du joueur (raycast) comme ceux des autres ennemis (les orbes non perçantes ; le PERFORATEUR traverse), coupe la ligne de vue (canSee) dans les deux sens tant qu’elle tient et bloque les déplacements.',
      highlight: false,
    },
    {
      label: 'COMMENT LA CONTRE',
      text: 'Comme elle ne blesse pas, on peut l’ignorer et prendre un flanc, ou contourner la cloison (2,6 m de large). L’abattre pendant les 0,9 s d’armement ou pendant qu’elle tient fait tomber la cloison avec elle.',
      highlight: false,
    },
    {
      label: 'EN QUOI C’EST SA SIGNATURE',
      text: 'Dans enemyRoster.ts, LA PRIEURE (soin) et LE PORTE-SCEAU (absorption) ne blessent pas non plus ; LA CLOISON est la seule dont l’action est un mur : aucun dégât direct, ni au contact ni à distance, et sa cloison ne blesse pas. Elle ferme une ligne (tirs et vue) pendant 6 s au lieu de frapper.',
      highlight: true,
    },
  ],
  source: 'enemyRoster.ts (cloison : ranged 0) ; enemies.ts (aiCloison, dropCloison, updateCloisons, canSee, updateProjectiles) ; engine/physics.ts (addBox « cloison », raycast).',
};

export interface V153MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V153_MECHANICS_READING: V153MechanicsReading[] = [
  {
    id: 'balayeur',
    name: 'LE BALAYEUR',
    stats: [
      ['PV', '36'],
      ['VITESSE', '2,6 m/s (orbite 1,3 m/s)'],
      ['TÉLÉGRAPHE', '0,9 s (six cercles turquoise 0x7af0e0 de 1,3 m, à ±1,6 / ±4,8 / ±8 m de son axe, sur sa ligne)'],
      ['RIDEAU', '28 m de large (±14 m), 9,5 m/s pendant 3,2 s, soit 30,4 m vers +z (côté entrée)'],
      ['DÉGÂTS', '12 si |z joueur − z rideau| ≤ 0,6 m, non parable, un coup par rideau'],
      ['DASH', 'passe au travers (dashing) ; un saut ne passe qu’au sommet (au-delà de 2,0 m d’écart vertical)'],
      ['CADENCE', '2,8 à 3,6 s ; immobile pendant les 3,2 s'],
      ['GARDE', '8 à 14 m ; arme sous 20 m, à vue'],
      ['SURVIE', 'vague 14 (1, puis 2 dès la vague 16)'],
    ],
  },
  {
    id: 'cloison',
    name: 'LA CLOISON',
    stats: [
      ['PV', '38'],
      ['VITESSE', '2,8 m/s (glisse de côté à 0,45× derrière sa cloison)'],
      ['TÉLÉGRAPHE', '0,9 s (cercle cuivre 0xffb050 de 1,4 m, à 2,6 m devant elle, sur la ligne vers le joueur)'],
      ['CLOISON', '2,6 m de large × 1,9 m de haut × 0,3 m d’épaisseur, 6 s, pool de 8'],
      ['EFFET', 'boîte solide tag « cloison » : tirs du joueur (raycast) et des autres ennemis arrêtés, ligne de vue coupée (canSee)'],
      ['DÉGÂTS', 'aucun dégât direct'],
      ['CADENCE', '2,2 à 3,0 s ; une seule cloison à la fois (au moins 6 s entre deux poses)'],
      ['GARDE', '7 à 13 m ; arme entre 5 et 16 m, à vue'],
      ['SURVIE', 'vague 16 (1, puis 2 dès la vague 18)'],
    ],
  },
];

export const V153_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '66 (enemyRoster.ts, 64 avant la v1.53 : LE BALAYEUR, LA CLOISON)'],
  ['DISPOSITIONS DE SALLE', '25 (ROOM_LAYOUT_NAMES, aucune disposition neuve en v1.53)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES + REFLUX DE CUIVRE)'],
  ['BOSS', '85 au total : 70 boss de niveau + 15 gardiens de salle'],
  ['GARDIENS DE SALLE', '15 (ROOM_BOSSES, aucun gardien neuf en v1.53)'],
  ['MUSÉE', '15/15 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V153_PERF_READING = {
  title: 'LA TRAME DE LA v1.53 (6-06 HAUTE) — 10,7 ms DE MÉDIANE, 15,3 ms DE p95 : MÉDIANE SOUS 13 ms, p95 AU-DESSUS',
  text: '6-06 HAUTE, profil 24/6 sur onglet rechargé, 12 ennemis vivants, une seule passe : 10,7 ms de médiane / 15,3 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,0 ms). La v1.52 donnait 12,5 ms / 17,1 ms, 231 appels, 98 978 triangles, 53 programmes, 9 vivants. La scène n’est plus la même : le pool du chapitre 6 reçoit LE BALAYEUR aux paliers 2 à 5, et la 6-06 (55, slot 5) est au stage 2, donc le tirage change. Les 12 vivants relevés sont LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON, SENTRY et FILTH en double (à la v1.52 : LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON). LE BALAYEUR n’est pas parmi eux. L’écart de scène (12 vivants au lieu de 9, 244 appels au lieu de 231, 105 688 triangles au lieu de 98 978, +6 710) vient de ce tirage, pas d’un décor ou d’un shader neuf.',
  frank:
    'Franchement : la médiane est à 10,7 ms, sous le budget de 13 ms, et le p95 à 15,3 ms, au-dessus, contre 12,5 ms et 17,1 ms à la v1.52 (−1,8 ms sur les deux). Ce recul de 1,8 ms ne peut pas être mis au crédit du code : la scène mesurée n’est pas la même (tirage du pool changé par LE BALAYEUR, 3 ennemis vivants de plus, +13 appels, +6 710 triangles) et c’est une passe unique dans un navigateur cloud, pas une comparaison appariée sur la machine d’un joueur. Aucun décor n’a été retiré, aucun shader ajouté, la 6-06 garde sa disposition et son ambiance CŒUR DE CUIVRE. Les salles où vivent LE BALAYEUR et LA CLOISON n’ont pas été mesurées une par une.',
  source: 'Mesure publiée de la vague 66 ; protocole dans gameV153Render.ts ; tableau #render-perf-v153-table.',
};
