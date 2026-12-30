// v1.88.0 : trois nouvelles espèces (LE RÉPONS 131e, LE DÉCLIC 132e, L'AVANCE 133e ; 130 → 133),
// un 37e gardien de salle (LE MANDAT, 7-10 LA PORTE DE CUIVRE, 312 PV, type invocation, soin +40 PV,
// code coop 37 ; musée 36/36 → 37/37), une 54e disposition de salle (LE CADRAN, 7-02 LES PASSAGES et
// 7-10 LA PORTE DE CUIVRE ; 7-02 quitte LE TRÉPIED, qui reste en 7-09 ; 7-10 quitte LA CLEF, qui reste
// en 7-07) et une passe visuelle (le laiton des dispositions tiré vers la patine 0x8fd8c0 dans les
// ambiances sombres du cuivre, indice 8 NUIT DE BRAISES ÉTOUFFÉES, indice 9 REFLUX DE CUIVRE et
// indice 10 SALLE DES VOLANTS).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n'est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, et aucun décor n'est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures = textes fournis avec les images (captures 1440×900 avec le HUD du jeu).

export interface V188Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V188_SHOTS: V188Shot[] = [
  {
    id: 'v188-a',
    src: 'img/captures/v188-a.webp',
    title: '6-03 LA CHAUDIÈRE — LE DÉCLIC (MACHINE VERT D’EAU) AU VISEUR, SON CERCLE CLAIR DE 3 m AU SOL AUTOUR DU JOUEUR PENDANT LA PRÉPARATION',
    legend:
      '6-03 LA CHAUDIÈRE — LE DÉCLIC (machine vert d’eau) au viseur ; son cercle clair de 3 m est tracé au sol autour du joueur pendant la préparation.',
    alt: 'Capture de jeu : 6-03 LA CHAUDIÈRE, LE DÉCLIC, machine vert d’eau au viseur ; son cercle clair de 3 m est tracé au sol autour du joueur pendant la préparation.',
  },
  {
    id: 'v188-b',
    src: 'img/captures/v188-b.webp',
    title: '7-10 LA PORTE DE CUIVRE — LE MANDAT, TROIS CERCLES DORÉS AU SOL, BANDEAU LA HERSE TOMBE',
    legend:
      '7-10 LA PORTE DE CUIVRE — LE MANDAT, grande machine cuivre et or ; dialogue LE MANDAT — L’ORDRE DE LA PORTE / 312 PV · TYPE INVOCATION · SOIN +40 PV, barre LE MANDAT / PHASE 1, trois cercles dorés au sol, bandeau LA HERSE TOMBE.',
    alt: 'Capture de jeu : 7-10 LA PORTE DE CUIVRE, LE MANDAT, grande machine cuivre et or, dialogue LE MANDAT — L’ORDRE DE LA PORTE, 312 PV, type invocation, soin +40 PV, barre LE MANDAT PHASE 1, trois cercles dorés au sol, bandeau LA HERSE TOMBE.',
  },
  {
    id: 'v188-c',
    src: 'img/captures/v188-c.webp',
    title: '7-02 LES PASSAGES — LE CADRAN : BLOCS DE LAITON SUR BASE À LISERÉ RAYÉ JAUNE ET NOIR, PANNEAU LES PASSAGES DERRIÈRE',
    legend:
      '7-02 LES PASSAGES — LE CADRAN : blocs de laiton sur leur base à liseré rayé jaune et noir, panneau LES PASSAGES derrière.',
    alt: 'Capture de jeu : 7-02 LES PASSAGES, LE CADRAN, blocs de laiton sur leur base à liseré rayé jaune et noir, panneau LES PASSAGES derrière.',
  },
];

export const V188_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE RÉPONS — 131e ESPÈCE, 47 PV, CERCLE OR BLANC 0xfff0c8 DE 3,0 m VERROUILLÉ : 0,95 s, 13 DÉGÂTS, PUIS LE MÊME CERCLE REPREND 0,55 s AU MÊME POINT ET FRAPPE ENCORE 13 DÉGÂTS',
    text:
      'enemyRoster.ts (type repons, vague v1.88) : 47 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xfff0c8, cadavre 0x4a4028, soin 20, 550 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-04 LA NEF BLANCHE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiRepons, REPONS_R, REPONS_WINDUP, REPONS_SECOND, REPONS_DMG, REPONS_STRIKE, REPONS_RECOVER) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,95 s (REPONS_WINDUP) un cercle or blanc 0xfff0c8 de rayon FIXE 3,0 m (REPONS_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin du premier temps : 13 dégâts non parables (REPONS_DMG) si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). Le cercle ne s’efface pas : il reprend aussitôt 0,55 s (REPONS_SECOND) au même point verrouillé et frappe une seconde fois, 13 dégâts, au même endroit. En coop, l’hôte calcule pour tous : le coéquipier est blessé s’il est dans le cercle à l’un des deux temps. À chaque frappe : anneau 0xfff0c8 de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (REPONS_STRIKE), récupération 0,9 s (REPONS_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V188_FORCED_REPONS) : 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44), 5-08 LES MARCHES D’OR (47) et 5-09 LE SANCTUAIRE (48) à (p.x + 6,0 ; −8,5).',
  },
  {
    num: '02',
    title: 'LE DÉCLIC — 132e ESPÈCE, 50 PV, CERCLE VERT D’EAU 0xa8ffd8 DE 3,0 m PARABLE : 1,0 s, 14 DÉGÂTS — DÈS 0,6 s, UN COUP DE MÊLÉE (F) FACE À ELLE À MOINS DE 3,6 m LA PARE, L’ÉTOURDIT 2,4 s, LUI COÛTE 8 PV ET ANNULE LA FRAPPE',
    text:
      'enemyRoster.ts (type declic, vague v1.88) : 50 PV, 2,8 m/s, rayon 0,64 m, hauteur 2,06 m, headY 1,78, headR 0,32, couleur 0xa8ffd8, cadavre 0x1c3a30, soin 21, 560 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-03 LA CHAUDIÈRE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiDeclic, DECLIC_R, DECLIC_WINDUP, DECLIC_PARRY, DECLIC_DMG, DECLIC_STRIKE, DECLIC_RECOVER) : elle garde 4 à 7 m à vue (2,8 m/s), plus près que les autres. Depuis 4 à 8 m, à vue et recharge finie, elle s’arrête et télégraphie 1,0 s (DECLIC_WINDUP) un cercle vert d’eau 0xa8ffd8 de rayon FIXE 3,0 m (DECLIC_R) centré sur ta position au début de l’armement (lockX / lockZ). Le cercle est PARABLE : parryWindow est vrai à partir de 0,6 s d’armement (DECLIC_PARRY). Dans cette fenêtre, un coup de mêlée (F) porté face à elle et à moins de 3,6 m (enemies.parry : distance ≤ 3,6 m, alignement ≥ 0,45) la passe en « stunned », annule le cercle, l’étourdit 2,4 s et lui coûte 8 PV (coup de tête). Sinon, à la fin des 1,0 s : 14 dégâts non parables (DECLIC_DMG) si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). En coop, l’hôte calcule pour tous. À la frappe : anneau 0xa8ffd8 de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (DECLIC_STRIKE), récupération 0,9 s (DECLIC_RECOVER), recharge 2,4 à 3,2 s. Placement forcé (V188_FORCED_DECLIC) : 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56), 6-09 LE VERROU (58) et 6-10 LE CŒUR DE LA MACHINE (59) à (p.x + 7,0 ; −8,5).',
  },
  {
    num: '03',
    title: 'L’AVANCE — 133e ESPÈCE, 48 PV, CERCLE CUIVRE ROUGE 0xff8a4a DE 3,0 m À NOURRIR : 0,95 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QU’IL N’A PERDU AUCUN PV PENDANT L’ARMEMENT — UN SEUL COUP AU BUT VIDE LE CERCLE',
    text:
      'enemyRoster.ts (type avance, vague v1.88) : 48 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xff8a4a, cadavre 0x4a2414, soin 20, 555 points, chapitre 7 = LA PORTE DE CUIVRE (fromChapter 6), première apparition en 7-03 LA FONTE DES CLOCHES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiAvance, AVANCE_R, AVANCE_WINDUP, AVANCE_DMG, AVANCE_STRIKE, AVANCE_RECOVER) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,95 s (AVANCE_WINDUP) un cercle cuivre rouge 0xff8a4a de rayon FIXE 3,0 m (AVANCE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : 13 dégâts non parables (AVANCE_DMG) SEULEMENT si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET que l’ennemi n’a perdu aucun PV pendant l’armement (enemy.hp ≥ lockHp). Un seul coup au but (balle, mêlée, explosif) pendant les 0,95 s vide le cercle : il ne fait rien. En coop, l’hôte calcule pour tous. À la frappe : anneau 0xff8a4a de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (AVANCE_STRIKE), récupération 0,9 s (AVANCE_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V188_FORCED_AVANCE) : 7-03 LA FONTE DES CLOCHES (62), 7-04 LE PONT DE LAMES (63), 7-06 LES GOULOTTES (65) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 4,6 ; −8,5).',
  },
  {
    num: '04',
    title: 'LE MANDAT — 37e GARDIEN DE SALLE, 7-10 LA PORTE DE CUIVRE, CHAPITRE 7, 312 PV, TYPE INVOCATION : L’ORDRE DE LA PORTE, 1,2 s, TROIS CERCLES DORÉS 0xffb050 DE 1,8 m, CHAQUE CERCLE VIDE INVOQUE UN L’AVANCE (DEUX SERVITEURS VIVANTS AU PLUS), UN CERCLE TENU EST BRISÉ',
    text:
      'bossData.ts (ROOM_BOSSES, id mandat) : LE MANDAT, sous-titre « L’ordre de la Porte », 37e et dernière entrée de ROOM_BOSSES, 8e gardien du chapitre 7 (champ chapter = 6, indice 0), niveau 69 = 7-10 LA PORTE DE CUIVRE, 312 PV, type invocation (attaque et catégorie : invocation), soin +40 PV, code coop 37, musée 37/37. enemies.ts (aiSalleMandat, mandatCircles, MANDAT_R, MANDAT_OFFSET, MANDAT_WINDUP, MANDAT_STRIKE, MANDAT_RECOVER, MANDAT_MAX_SERVANTS, variante 37 « mandat ») : modèle voxel MANDAT_BOSS. Vulnérable à tout moment (aucune coque, aucune fenêtre). Il garde 8 à 13 m à 0,5 × la vitesse de CFG.salle et orbite ; il attaque dès que sa recharge est finie et que tu es à moins de 26 m. Une seule attaque, LE MANDAT (L’ORDRE DE LA PORTE) : armement 1,2 s (MANDAT_WINDUP) ; trois cercles d’invocation cuivre 0xffb050 de rayon 1,8 m (MANDAT_R) — un centré sur le POINT VERROUILLÉ (ta position au début de l’armement, lockX / lockZ) et deux à 3,4 m (MANDAT_OFFSET) de part et d’autre sur l’axe perpendiculaire à l’axe gardien → point verrouillé. À la fin des 1,2 s : chaque cercle où aucune cible vivante ne se tient (à 1,8 m ou moins du centre, |Δy| < 2,6 m) invoque un L’AVANCE (summonerId = le gardien) au centre du cercle, dans la limite de deux serviteurs vivants à la fois (MANDAT_MAX_SERVANTS) et si le centre n’est pas dans un solide (world.pointSolid) ; un cercle tenu par le joueur (ou le coéquipier) est brisé et n’invoque rien. Aucun dégât direct : le danger, ce sont les serviteurs. En coop, l’hôte calcule pour tous. À la fin de l’armement : anneau 0xffb050 de 1,8 m sur chaque centre ; anneau 2,2 m et étincelles 0xffb050 sur chaque invocation. Frappe 0,35 s (MANDAT_STRIKE). Ensuite 1,2 s de récupération (MANDAT_RECOVER : anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 2,0 à 2,6 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LE CADRAN — 54e DISPOSITION : UN TOUR DE HUIT BLOCS DE LAITON DE 1,2 m SUR UN RAYON DE 3,0 m (CARDINAUX BAS, DIAGONAUX HAUTS), UN MOYEU 1,0 × 1,1 × 1,0 m ET UNE AIGUILLE 0,4 × 0,8 × 2,4 m VERS LE FOND, EN 7-02 LES PASSAGES ET 7-10 LA PORTE DE CUIVRE',
    text:
      'level/level.ts (RoomLayout cadran, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV188Layout), levels.ts (ROOM_LAYOUT_COUNT = 54) : 54e disposition, LE CADRAN. Un cadran de laiton posé derrière la herse, centre à z = −0,62 l : le tour, huit blocs SOLIDES de 1,2 × 1,2 × 1,2 m dont les centres sont à 3,0 m du centre (x + sin(a) × 3,0 ; zc − cos(a) × 3,0, a = k × π/4) — les quatre blocs cardinaux (k pair) sont bas (1,2 m de haut), les quatre blocs diagonaux (k impair) sont hauts (1,9 m) ; le moyeu central, 1,0 × 1,1 × 1,0 m à z = zc ; l’aiguille, 0,4 × 0,8 × 2,4 m, du moyeu vers le fond (z = zc − 1,4 m). On passe entre les blocs du tour ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Chaque bloc repose sur une bande au sol rayée « danger » (floorBand hazard, le liseré jaune et noir visible sur la capture). Décor non solide (dressV188Layout) : liseré de cuivre 0xffb050 sur les quatre blocs cardinaux, liseré de patine 0x8ce8d0 sur les quatre blocs diagonaux et sur le moyeu, liseré de cuivre sur l’aiguille et halo de patine à sa pointe (vers le fond), halo de cuivre au moyeu, brume basse de patine, une lampe pulsée de cuivre au-dessus du moyeu — kits existants, aucun shader neuf. Utilisée en 7-02 LES PASSAGES (61, ex-LE TRÉPIED) et 7-10 LA PORTE DE CUIVRE (69, ex-LA CLEF). LE TRÉPIED reste en 7-09 LE GRAND PASSAGE (68) ; LA CLEF reste en 7-07 LE LABYRINTHE D’ÉTAIN (66). 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE — LE LAITON DES DISPOSITIONS TIRÉ VERS LA PATINE 0x8fd8c0 ET UN PEU PLUS MAT DANS LES AMBIANCES SOMBRES DU CUIVRE (INDICE 8 NUIT DE BRAISES ÉTOUFFÉES : 10 %, INDICE 9 REFLUX DE CUIVRE : 14 %, INDICE 10 SALLE DES VOLANTS : 20 %)',
    text:
      'level/level.ts (surfaceBase et surfaceMat) : dans les ambiances 8 (NUIT DE BRAISES ÉTOUFFÉES), 9 (REFLUX DE CUIVRE) et 10 (SALLE DES VOLANTS), la couleur du laiton (kind « brass », matière des blocs de dispositions comme des ponts de cuivre) est tirée vers la patine 0x8fd8c0 de 10 % (ambiance 8), 14 % (ambiance 9) et 20 % (ambiance 10) ; la rugosité du même laiton augmente de +0,04 / +0,07 / +0,10 et sa réflexion d’environnement est multipliée par 0,94 / 0,90 / 0,86 (surfaceMat, qualité moyenne et haute). Aucune couleur de mur, de sol ou de plafond n’est touchée, aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est modifié. Aucune lampe dynamique n’est ajoutée : la brume, les halos et la lampe du CADRAN sont ceux de dressV188Layout. La salle de trame 6-06 LE CARILLON (55) n’est pas touchée. Aucune mesure de trame n’est publiée pour la v1.88.',
  },
];
