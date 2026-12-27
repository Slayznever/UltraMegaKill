// VAGUE 59 — lecture de la v1.46.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts, enemies.ts : aiRiveteur, aiPortesceau, aiBasculeur, aiClairon, updateSeals,
// aiSalleContrepoids, groundRings ; bossData.ts : ROOM_BOSSES ; level.ts : V146_FORCED ;
// engine/weaponModels.ts ; engine/renderData.ts ; engine/ambience.ts ; game.ts).

export interface V146SpeciesReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre. */
  counter: string;
  /** Niveaux où elle est posée en dur (level.ts, V146_FORCED) et pools. */
  where: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V146_SPECIES_READING: V146SpeciesReading[] = [
  {
    id: 'riveteur',
    name: 'RIVETEUR',
    hp: '40 PV',
    role: 'Tourelle ancrée en rafale',
    does: 'Tourelle immobile (vitesse 0) : dès qu’elle voit le joueur à 22 m, elle télégraphie 0,6 s (cercle bleu clair à ses pieds), puis tire une rafale de trois orbes rapides et parables (7 dégâts chacune, 19 m/s) et recharge 2,2 à 2,9 s. Sa capsule lumineuse au sommet, qui dépasse de la tourelle, est son point faible : elle prend les tirs à la tête.',
    counter: 'La tourelle ne bouge jamais : sers-toi des couverts ou tourne autour. Vise la capsule lumineuse du sommet (tirs à la tête) ou passe par un flanc pendant sa recharge. Les trois orbes se parent ou s’esquivent.',
    where: '5-02, 5-06, 6-05 et 7-05 (posée en dur dans level.ts, V146_FORCED) ; aussi dans les pools des chapitres 5 à 7.',
    source: 'enemyRoster.ts (riveteur) ; enemies.ts (aiRiveteur, groundRings) ; level.ts (V146_FORCED).',
  },
  {
    id: 'portesceau',
    name: 'PORTE-SCEAU',
    hp: '34 PV',
    role: 'Aura de sceau sur deux alliés',
    does: 'Il ne tire pas (ranged 0). Tant qu’il vit, il entoure jusqu’à deux alliés les plus proches dans 6 m d’un sceau qui absorbe 14 dégâts de tirs légers (revolver, clous, pièces) ; une fois brisé, le sceau ne revient pas tant que le porteur reste en vie. Le sceau tombe dès que l’allié s’éloigne au-delà de 6,4 m ou que le porteur meurt.',
    counter: 'Abats le PORTE-SCEAU d’abord : tous ses sceaux tombent avec lui. Sinon, perce le sceau avec des tirs soutenus, ou passe-le avec un coup lourd (explosion, railcannon, corps à corps) ou un tir à la tête.',
    where: '5-03, 5-07, 6-04 et 6-07 (posé en dur dans level.ts, V146_FORCED) ; aussi dans les pools des chapitres 5 à 7.',
    source: 'enemyRoster.ts (portesceau) ; enemies.ts (aiPortesceau, updateSeals, takeDamage).',
  },
  {
    id: 'basculeur',
    name: 'BASCULEUR',
    hp: '30 PV',
    role: 'Téléporteur dans le dos',
    does: 'Il orbite, puis se téléporte à 2,4 m dans le dos du joueur (anneau violet), télégraphie 0,55 s (cercle au sol) et frappe : 9 dégâts dans 3,3 m. Il reste ensuite 1,4 s en récupération, immobile et vulnérable, avant de repartir ; sa recharge est de 2,0 à 2,6 s.',
    counter: 'Un dash ou un demi-tour pendant les 0,55 s du télégraphe l’envoie dans le vide : il faut être à plus de 3,3 m au moment de la frappe. Pendant sa récupération de 1,4 s, il ne bouge plus et prend tous les coups.',
    where: '5-04, 5-08, 6-02 et 7-02 (posé en dur dans level.ts, V146_FORCED) ; aussi dans les pools des chapitres 5 à 7.',
    source: 'enemyRoster.ts (basculeur) ; enemies.ts (aiBasculeur, groundRings).',
  },
  {
    id: 'clairon',
    name: 'CLAIRON',
    hp: '28 PV',
    role: 'Onde sonore en anneau lent',
    does: 'Il garde 8 à 13 m, télégraphie 0,7 s (cercle bleu pâle à ses pieds), puis sonne une onde en anneau de 18 m qui met 2,4 s à se propager (7,5 m/s) : 9 dégâts au passage, un dash ou un saut passe au-dessus. Recharge 2,6 à 3,4 s ; il arme dès que le joueur est à moins de 16 m.',
    counter: 'L’anneau est lent : un dash au moment où le front arrive passe au travers, ou un saut par-dessus. Abats-le pendant sa récupération ou dès que tu es collé à lui.',
    where: '5-05, 5-09, 6-03 et 7-03 (posé en dur dans level.ts, V146_FORCED) ; aussi dans les pools des chapitres 5 à 7.',
    source: 'enemyRoster.ts (clairon) ; enemies.ts (aiClairon, spawnWave, groundRings).',
  },
];

export const V146_CONTREPOIDS_READING = {
  id: 'contrepoids',
  name: 'LE CONTREPOIDS',
  subtitle: 'Poids suspendu de la Machine-Monde',
  facts: [
    ['SALLE', '6-09 (niveau 58), LA MACHINE-MONDE — 12e entrée de ROOM_BOSSES, code de variante coop 12'],
    ['FORCE', '315 PV, type zone, récompense soin +40 PV'],
    ['MUSÉE', '12/12 gardiens de salle ; 82 boss au total (70 de niveau + 12 de salle)'],
  ] as [string, string][],
  attacks: [
    {
      name: 'BALAYAGE',
      text: 'Bande au sol sur toute la largeur de la nef (cinq cercles de télégraphe, 0,9 s), verrouillée à la hauteur du joueur. Puis le poids traverse la nef de gauche à droite (ou l’inverse) en 1,4 s : 16 dégâts au passage et une poussée latérale (7 m/s).',
    },
    {
      name: 'CHARGE',
      text: 'Quatre points tirés dans la salle, un cercle au sol de rayon 2 pour chacun (télégraphe 0,7 s). Puis les quatre poids tombent du plafond : 12 dégâts chacun.',
    },
  ],
  window:
    'Fenêtre de récupération : 1,4 s entre deux attaques. Le point faible (le crochet sous le poids) est alors découvert et le gardien prend 1,5 fois les dégâts. Recharge ensuite 1,6 à 2,2 s.',
  counter:
    'Sors de la bande ou du cercle avant la fin du télégraphe, puis frappe pendant la récupération de 1,4 s où il prend 1,5 fois les dégâts.',
  source:
    'bossData.ts (ROOM_BOSSES, contrepoids) ; enemies.ts (aiSalleContrepoids, takeDamage, groundRings) ; museum.ts (markRoomBoss).',
};

export const V146_ARMS_AIR_READING = {
  arms: {
    title: 'LES ARMES : UN MÉTAL SOMBRE, RAYÉ, DÉTACHÉ DES MURS CLAIRS',
    text: 'engine/weaponModels.ts (MAT_FRAG et makeMats) : le métal de base de chaque arme de main est plus sombre (acier 0x101318, acier clair 0x1f242b, canon 0x07080b, chrome 0x333942, laiton 0x4c3410, bois 0x24110a, gant 0x0d0b0c). L’usure et les rayures fines sont calculées dans le fragment shader (aucun triangle ni texture en plus) : le métal se détache des murs clairs. Les parties émissives colorées propres à chaque arme restent allumées mais plus bas (accentGlow 1,75 → 1,1, lentille 2,2 → 1,5, facteur 1,5 → 1,0) pour ressortir sans brûler. Le bloom général n’est pas touché et aucun chiffre d’arme (dégât, cadence, mode) ne change.',
  },
  air: {
    title: 'L’AIR : UNE FAMILLE PAR CHAPITRE',
    text: 'engine/renderData.ts (airKind) et engine/ambience.ts (AmbienceParticles, un seul nuage de 180 points, un appel de dessin) : braises montantes aux chapitres 1 et 3, poussière en suspension aux chapitres 4 et 5 (et poussière froide au chapitre 2), moucherons de cuivre aux chapitres 6 et 7. Chaque famille a sa couleur, sa densité, son sens de montée et son scintillement. En qualité BAS, les particules sont masquées et ne sont plus mises à jour (game.ts, applyQuality) ; c’est un effet d’ambiance, pas une promesse de jeu.',
  },
};
