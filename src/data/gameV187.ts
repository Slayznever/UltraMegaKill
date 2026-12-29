// v1.87.0 : trois nouvelles espèces (LE FARAUD 128e, LA BIELLE 129e, LE COULIS 130e ; 127 → 130),
// un 36e gardien de salle (LE PIGNON, 7-07 LE LABYRINTHE D'ÉTAIN, 318 PV, type zone, soin +40 PV,
// code coop 36 ; musée 35/35 → 36/36), une 53e disposition de salle (LA CLEF, 7-07 LE LABYRINTHE D'ÉTAIN
// et 7-10 LA PORTE DE CUIVRE ; 7-07 quitte LE CARREFOUR, qui reste en 6-05 ; 7-10 quitte LE CROISILLON,
// qui reste en 5-09 ; LE TRÉPIED reste en 7-02 et 7-09, LE CHAS reste en 7-08, la 6-06 est intacte)
// et une passe visuelle (seuil de gardien devant la herse des 36 salles à gardien : deux bandes au sol,
// deux montants sur les parois, un halo, teintés par l'ambiance, sans lampe dynamique).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n'est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, et aucun décor n'est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures écrites après ouverture des images (captures 1440×900 avec le HUD du jeu).

export interface V187Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V187_SHOTS: V187Shot[] = [
  {
    id: 'v187-a',
    src: 'img/captures/v187-a.webp',
    title: '5-02 LES COLONNES — PANNEAU ROUGE AU PREMIER PLAN, CERCLES OR ET ROSE AU SOL, LA FOULE DE LA SALLE (LE FARAUD PEU LISIBLE)',
    legend:
      '5-02 LES COLONNES au début du niveau : au premier plan, un grand panneau rouge vertical dressé au centre du cadre masque une partie de la scène ; au sol, deux grands arcs de cercle concentriques, or/jaune à l’extérieur et rose à l’intérieur ; autour, la foule d’ennemis voxel de la salle (verts, jaunes, roses, un violet à droite) et, sur les murs, des rouages dorés. LE FARAUD (0xffd23a) est dans la salle mais n’est pas lisible sur cette capture : la foule, le panneau rouge et les arcs au sol prennent le cadre. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, consigne TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS, fiche NOUVELLE ESPÈCE LE RIVETEUR, NIVEAU 5-02 — LES COLONNES.',
    alt: 'Capture de jeu : 5-02 LES COLONNES, grand panneau rouge au premier plan, arcs de cercle or et rose au sol, foule d’ennemis voxel autour, santé 100, le FARAUD n’est pas lisible.',
  },
  {
    id: 'v187-b',
    src: 'img/captures/v187-b.webp',
    title: '7-07 LE LABYRINTHE D’ÉTAIN — LE PIGNON, PHASE 1',
    legend:
      'LE PIGNON, amas de blocs de cuivre orangé en engrenage, de face au centre de l’arène ; en haut, barre rouge pleine « LE PIGNON · PHASE 1 » ; au centre, le dialogue « LE PIGNON — L’ENGRENAGE QUI MORD » et « 318 PV · TYPE ZONE · SOIN +40 PV » ; en bas, le bandeau « LE PIGNON — BOSS DE SALLE · LA HERSE TOMBE ». Au sol, des zones colorées (vert, bleu, rose) et des traits de télégraphe ; à gauche, la fiche NOUVELLE ESPÈCE LE SCELLEUR. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, TEMPS 0:03, POINTS 12.',
    alt: 'Capture de jeu : LE PIGNON, engrenage de cuivre au centre, barre LE PIGNON PHASE 1, dialogue 318 PV TYPE ZONE SOIN +40 PV, bandeau LA HERSE TOMBE, santé 100.',
  },
  {
    id: 'v187-c',
    src: 'img/captures/v187-c.webp',
    title: '7-07 LE LABYRINTHE D’ÉTAIN — LA STRUCTURE DE LAITON DE LA CLEF AU CENTRE',
    legend:
      'La salle 7-07 LE LABYRINTHE D’ÉTAIN vue depuis l’entrée : au centre, derrière la herse, la structure de laiton de LA CLEF — un assemblage de blocs dorés (tige, dents latérales et anneau) posé sur le sol de pierre, entre les colonnes à liserés cuivre et vert-de-gris ; au premier plan, un grand cercle rouge translucide au sol et un trait doré qui traverse la salle. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, consigne ACTIVE LES SCEAUX DANS L’ORDRE : VERT-DE-GRIS → CUIVRE → ORANGE, carton 7-07 — LE LABYRINTHE D’ÉTAIN et fiche NOUVELLE ESPÈCE MALICIOUS FACE, NIVEAU 7-07 — LE LABYRINTHE D’ÉTAIN.',
    alt: 'Capture de jeu : 7-07 LE LABYRINTHE D’ÉTAIN, structure de laiton de LA CLEF au centre, grand cercle rouge au sol, consigne ACTIVE LES SCEAUX DANS L’ORDRE : VERT-DE-GRIS → CUIVRE → ORANGE, santé 100.',
  },
];

export const V187_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE FARAUD — 128e ESPÈCE, 45 PV, CERCLE OR 0xffd23a DE 3,0 m VERROUILLÉ : 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DANS LE CERCLE ET QUE TU ES INTACT (TOUS TES PV)',
    text:
      'enemyRoster.ts (type faraud, vague v1.87) : 45 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xffd23a, cadavre 0x4a3a12, soin 20, 545 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-02 LES COLONNES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiFaraud, FARAUD_R, FARAUD_WINDUP, FARAUD_DMG, FARAUD_STRIKE, FARAUD_RECOVER) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (FARAUD_WINDUP) un cercle or 0xffd23a de rayon FIXE 3,0 m (FARAUD_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s : 13 dégâts non parables (FARAUD_DMG) SEULEMENT si tu es encore dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET que tu n’as aucune blessure — tous tes PV pleins (player.health ≥ player.maxHealth − 0,001). Une seule égratignure, et son cercle ne fait rien. En coop, l’hôte calcule pour tous : la condition « intact » est lue sur les PV du joueur de l’hôte. À la frappe : anneau or de 3,0 m au point verrouillé, étincelles 0xffd23a, son « slam ». Frappe 0,35 s (FARAUD_STRIKE), récupération 0,9 s (FARAUD_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V187_FORCED_FARAUD) : 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x − 0,5 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA BIELLE — 129e ESPÈCE, 52 PV, CERCLE BLEU ACIER 0x6ab8ff DE 3,0 m QUI SE FEND APRÈS 1,0 s EN DEUX DISQUES DE 1,4 m FILANT DE PART ET D’AUTRE LE LONG DE L’AXE : 10,0 m/s, 6,0 m EN 0,6 s, 14 DÉGÂTS AU PREMIER CONTACT',
    text:
      'enemyRoster.ts (type bielle, vague v1.87) : 52 PV, 2,8 m/s, rayon 0,64 m, hauteur 2,06 m, headY 1,78, headR 0,32, couleur 0x6ab8ff, cadavre 0x18304a, soin 21, 560 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-02 LES GRANDS ROUAGES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiBielle, bielleDiscs, BIELLE_R, BIELLE_WINDUP, BIELLE_HALF, BIELLE_SPEED, BIELLE_REACH, BIELLE_SPLIT, BIELLE_DMG, BIELLE_RECOVER) : elle garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,0 s (BIELLE_WINDUP) un cercle bleu acier 0x6ab8ff de rayon FIXE 3,0 m (BIELLE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, le cercle se fend : deux disques de 1,4 m (BIELLE_HALF) partent du centre verrouillé, de part et d’autre le long de l’axe bielle → point verrouillé, à 10,0 m/s (BIELLE_SPEED), et parcourent 6,0 m chacun (BIELLE_REACH) en 0,6 s (BIELLE_SPLIT). Pendant cette course : 14 dégâts non parables (BIELLE_DMG) au premier contact (≤ 1,4 m d’un disque, |Δy| < 2,6 m ; une seule fois par attaque). Le centre est balayé au tout début de la course : écarte-toi sur le côté, perpendiculairement à l’axe. En coop, l’hôte calcule pour tous ; le coéquipier est blessé au premier contact d’un disque (une fois par attaque). Frappe/ course 0,6 s, récupération 0,9 s (BIELLE_RECOVER), recharge 2,8 à 3,6 s. Placement forcé (V187_FORCED_BIELLE) : 6-02 LES GRANDS ROUAGES (51), 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54) et 6-08 LA DYNAMO (57) à (p.x + 5,6 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE COULIS — 130e ESPÈCE, 49 PV, TRAIT LATÉRAL DE ONZE DISQUES 0xf0f0ff DE 1,0 m EN TRAVERS DE LA SALLE, 1,0 s, 13 DÉGÂTS DANS LA BANDE : AVANCE OU RECULE D’UN PAS',
    text:
      'enemyRoster.ts (type coulis, vague v1.87) : 49 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xf0f0ff, cadavre 0x34343a, soin 20, 555 points, chapitre 7 = LA PORTE DE CUIVRE (fromChapter 6), première apparition en 7-02 LES PASSAGES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiCoulis, coulisMarks, COULIS_HALF, COULIS_STEP, COULIS_COUNT, COULIS_WINDUP, COULIS_DMG, COULIS_STRIKE, COULIS_RECOVER) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (COULIS_WINDUP) un trait latéral : onze disques 0xf0f0ff de 1,0 m (COULIS_HALF), espacés de 1,8 m (COULIS_STEP, k de −5 à +5), alignés perpendiculairement à l’axe coulis → toi et centrés sur ta position au début de l’armement (lockX / lockZ) — le disque central est sous tes pieds. À la fin : 13 dégâts non parables (COULIS_DMG) si tu es à 1,0 m ou moins du centre de l’un des onze disques (|Δy| < 2,6 m). Le trait barre la salle dans la largeur, pas dans la profondeur : un pas vers lui ou un pas à l’opposé te sort de la bande. En coop, l’hôte calcule pour tous ; le coéquipier est blessé dans la bande. À la frappe : anneau 0xf0f0ff de 1,0 m sur chacun des onze centres, étincelles, son « slam ». Frappe 0,35 s (COULIS_STRIKE), récupération 0,9 s (COULIS_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V187_FORCED_COULIS) : 7-02 LES PASSAGES (61), 7-05 LA SALLE DES SERRURES (64), 7-08 LA FORGE DES PORTES (67) et 7-10 LA PORTE DE CUIVRE (69) à (p.x + 5,0 ; −8,5).',
  },
  {
    num: '04',
    title: 'LE PIGNON — 36e GARDIEN DE SALLE, 7-07 LE LABYRINTHE D’ÉTAIN, CHAPITRE 7 LA PORTE DE CUIVRE, 318 PV : LA ROUE DENTÉE, SIX DISQUES DE CUIVRE 0xffc070 DE 1,3 m SUR UN ANNEAU DE 3,6 m AUTOUR DU POINT VERROUILLÉ',
    text:
      'bossData.ts (ROOM_BOSSES, id pignon) : LE PIGNON, sous-titre « L’engrenage qui mord », 36e et dernière entrée de ROOM_BOSSES, 7e et dernier gardien du chapitre 7 (champ chapter = 6, indice 0), niveau 66 = 7-07 LE LABYRINTHE D’ÉTAIN, 318 PV, type zone, soin +40 PV, code coop 36, musée 36/36. enemies.ts (aiSallePignon, pignonTeeth, PIGNON_RING, PIGNON_DISC, PIGNON_WINDUP, PIGNON_SPIN, PIGNON_DMG, PIGNON_STRIKE, PIGNON_RECOVER, variante 36 « pignon ») : modèle voxel PIGNON_BOSS. Vulnérable à tout moment (aucune coque, aucune fenêtre). Il garde 8 à 13 m à 0,5 × la vitesse de CFG.salle et orbite ; il attaque dès que sa recharge est finie et que tu es à moins de 26 m. Une seule attaque, LA ROUE DENTÉE : armement 1,2 s (PIGNON_WINDUP) ; six disques de cuivre 0xffc070 à liseré sombre de rayon 1,3 m (PIGNON_DISC), dont les centres sont sur un anneau de 3,6 m de rayon (PIGNON_RING) autour du POINT VERROUILLÉ (ta position au début de l’armement, lockX / lockZ), répartis tous les 60° sur l’axe gardien → point verrouillé ; la roue fait un sixième de tour (60°) pendant les 1,2 s du télégraphe, dans le sens des aiguilles d’une montre (PIGNON_SPIN = π/3 / 1,2 ≈ 0,8727 rad/s). À la fin : 14 dégâts non parables (PIGNON_DMG) si tu es à 1,3 m ou moins de l’un des six centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 2,3 m ou moins du point verrouillé (3,6 − 1,3), aucune dent ne t’atteint ; l’extérieur aussi : au-delà de 4,9 m du point verrouillé (3,6 + 1,3). Entre les deux, reste dans le creux entre deux dents ou sors de l’anneau. En coop, l’hôte calcule pour tous ; le coéquipier est blessé dans l’un des six disques. À la frappe : anneaux de cuivre aux six centres, étincelles 0xffc070, son « slam ». Frappe 0,35 s (PIGNON_STRIKE). Ensuite 1,3 s de récupération (PIGNON_RECOVER : anneau doré 0xffe08a de 1,5 à 2,5 m, au gardien) et recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LA CLEF — 53e DISPOSITION : SEPT BLOCS SOLIDES DE LAITON DERRIÈRE LA HERSE (TIGE 1,2 × 1,6 × JUSQU’À 4,6 m, ANNEAU AU FOND, DEUX DENTS), EN 7-07 LE LABYRINTHE D’ÉTAIN ET 7-10 LA PORTE DE CUIVRE',
    text:
      'level/level.ts (RoomLayout clef, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV187Layout), levels.ts (ROOM_LAYOUT_COUNT = 53) : 53e disposition, LA CLEF. Une clef de laiton posée derrière la herse, en SEPT volumes SOLIDES (matière laiton) : la tige centrale (x, cz = −0,64 l ; 1,2 m de large, 1,6 m de haut, longueur sz = min(4,6 ; 0,16 l)) ; l’anneau au fond, quatre blocs de 2,4 m de haut — deux côtés de 1,3 m d’épaisseur et 4,2 m de long à x ± 2,15 m (z = bz), une traverse avant et une traverse arrière de 3,0 × 1,3 m (z = zf et z = bz − 1,45 m), soit un cadre de 5,6 m de large sur 4,2 m de long (ouverture intérieure 3,0 × 1,6 m) centré sur l’axe, avec zf = cz − sz/2 − 0,3 m et bz = zf − 1,45 m ; les deux dents latérales (x ± 1,6 m ; 2,0 × 1,5 × 1,2 m) près de l’avant de la tige (z = cz + sz/2 − 0,9 m). On passe sur les côtés (|x| > 2,6 m) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV187Layout) : liserés de cuivre 0xffb050 sur la tige et les barres de l’anneau, liserés vert-de-gris 0x8ce8d0 et halos sur les dents, halos, brume basse et une lampe — kits existants, aucun shader neuf. Utilisée en 7-07 LE LABYRINTHE D’ÉTAIN (66, ex-CARREFOUR) et 7-10 LA PORTE DE CUIVRE (69, ex-CROISILLON). LE CARREFOUR reste en 6-05 L’HORLOGE MÈRE (54) ; LE CROISILLON reste en 5-09 LE SANCTUAIRE (48) ; LE TRÉPIED reste en 7-02 LES PASSAGES (61) et 7-09 LE GRAND PASSAGE (68) ; LE CHAS reste en 7-08 LA FORGE DES PORTES (67). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE — SEUIL DE GARDIEN DEVANT LA HERSE DES 36 SALLES À GARDIEN : DEUX BANDES AU SOL, DEUX MONTANTS SUR LES PAROIS, UN HALO, TEINTÉS PAR L’AMBIANCE, SANS LAMPE DYNAMIQUE',
    text:
      'level/level.ts (buildLevel, dans le bloc if (roomBossForLevel(info.index))) : dans les 36 salles à gardien, à l’aplomb de la herse (zDoor = −0,34 l, le même seuil que setRoomDoorClosed), un décor lumineux non solide : deux bandes au sol (largeur w × 2 − 1,8 m, 0,12 m de profondeur, à zDoor + 0,45 d’opacité 0,5 et zDoor − 0,45 d’opacité 0,32), deux montants sur les parois (0,12 × 1,6 × 0,14 m à x ± (w − 0,25), y = 1,1, opacité 0,45) et un halo au-dessus de la herse (5,0 × 2,4 m, opacité 0,14, à (x, 2,6, zDoor)). La teinte suit l’ambiance de la salle (ambienceIndexForLevel : 0xff9a70, 0x9ad8ff, 0xffb060, 0xc8a0ff, 0xffe6a8, 0x8af0e4, 0xffc080, 0xffb070, 0xffc890, 0xa8e8e0, 0xbfe0ff). Aucune lampe dynamique n’est ajoutée, aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché. La salle de trame 6-06 LE CARILLON (55) n’est pas touchée. Aucune mesure de trame n’est publiée pour la v1.87.',
  },
];
