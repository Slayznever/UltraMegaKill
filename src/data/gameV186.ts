// v1.86.0 : trois nouvelles espèces (LA POIGNE 125e, LE PALET 126e, LA NOURICE 127e ; 124 → 127),
// un 35e gardien de salle (LE LOQUET, 7-09 LE GRAND PASSAGE, 322 PV, soin +40 PV, code coop 35 ;
// musée 34/34 → 35/35), une 52e disposition de salle (LE TRÉPIED, 7-02 LES PASSAGES et 7-09 LE GRAND PASSAGE ;
// L'ENCLUME reste à 2-07 et LE RÉDUIT reste à 3-07) et une passe visuelle (carte d'ombre 3072 au lieu de 2048
// dans les ambiances 8 à 11, en qualité haute seulement ; lampe d'extrémité dans l'axe du COULOIR CENTRAL).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n'est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, et aucun décor n'est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures écrites après ouverture des images (captures 1440×900 avec le HUD du jeu).

export interface V186Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V186_SHOTS: V186Shot[] = [
  {
    id: 'v186-a',
    src: 'img/captures/v186-a.webp',
    title: '5-07 LE TRÔNE VIDE — LA POIGNE ET SON CERCLE ROUGE DE 2,8 m CENTRÉ SUR ELLE',
    legend:
      'LA POIGNE, silhouette voxel rouge 0xff2e2e debout au centre de la salle dorée à colonnes, sous le réticule ; autour d’elle, à ses pieds, le grand anneau rouge 0xff2e2e à liseré sombre de rayon 2,8 m, centré sur ELLE et non sur le joueur (armement 1,0 s) ; au fond à droite, une roue dorée clouée. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, consigne ACTIVE LES SCEAUX DANS L’ORDRE : TURQUOISE → ROSE, NIVEAU 5-07 — LE TRÔNE VIDE.',
    alt: 'Capture de jeu : LA POIGNE, silhouette rouge, debout au centre de la salle dorée de 5-07 LE TRÔNE VIDE, anneau rouge de 2,8 m centré sur elle au sol, santé 100.',
  },
  {
    id: 'v186-b',
    src: 'img/captures/v186-b.webp',
    title: '7-09 LE GRAND PASSAGE — LE LOQUET, PHASE 1',
    legend:
      'LE LOQUET, bloc-machine orange cuivré à serrure carrée lumineuse, de face dans l’arène aux murs orangés ; en haut, barre rouge pleine « LE LOQUET · PHASE 1 » ; au centre, le dialogue « LE LOQUET — LA SERRURE QUI TOURNE » et « 322 PV · TYPE ZONE · SOIN +40 PV » ; au sol, les disques de cuivre jaune 0xffb050 à liseré sombre du TOUR DE CLEF — un à gauche du gardien, un au premier plan à droite, un autre plus loin à droite ; autour, des silhouettes d’ennemis roses. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER.',
    alt: 'Capture de jeu : LE LOQUET, bloc-machine orange à serrure lumineuse, barre LE LOQUET PHASE 1, dialogue 322 PV TYPE ZONE SOIN +40 PV, disques de cuivre jaunes au sol, santé 100.',
  },
  {
    id: 'v186-c',
    src: 'img/captures/v186-c.webp',
    title: '7-02 LES PASSAGES — LE TRÉPIED',
    legend:
      'LE TRÉPIED vu depuis l’allée centrale : deux blocs bas sombres de 2,6 m de côté et 1,2 m de haut à gauche et à droite, liserés vert-de-gris 0x8ce8d0 ; au fond, le bloc haut de 3,4 × 2,4 × 3,0 m à liseré de cuivre 0xffb050, devant la porte éclairée ; entre les deux blocs bas, l’allée centrale reste libre sur 4,2 m. Au sol, plusieurs anneaux orange de télégraphe ; au premier plan, le bras du joueur. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, SECRETS 0/1, NIVEAU 7-02 — LES PASSAGES.',
    alt: 'Capture de jeu : LE TRÉPIED de 7-02 LES PASSAGES, deux blocs bas sombres à liserés vert-de-gris de part et d’autre de l’allée centrale, bloc haut à liseré de cuivre au fond devant la porte éclairée, santé 100.',
  },
];

export const V186_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA POIGNE — 125e ESPÈCE, 50 PV, CERCLE ROUGE 0xff2e2e DE 2,8 m CENTRÉ SUR ELLE : 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DANS LE CERCLE ET DANS SON ARC FRONTAL DE 130°',
    text:
      'enemyRoster.ts (type poigne, vague v1.86) : 50 PV, 3,2 m/s, rayon 0,66 m, hauteur 2,02 m, headY 1,76, headR 0,32, couleur 0xff2e2e, cadavre 0x481212, soin 21, 555 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-07 LE TRÔNE VIDE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiPoigne) : espèce de mêlée rapprochée, elle avance droit sur toi (3,2 m/s, 3,0 m/s × COLERE de chapitre) et ne garde pas ses distances. Dès qu’elle est à 6,0 m ou moins, à vue et que sa recharge est finie, elle s’arrête, verrouille son regard sur toi (yaw) et télégraphie 1,0 s (POIGNE_WINDUP) un cercle rouge 0xff2e2e à liseré sombre de rayon FIXE 2,8 m (POIGNE_R) CENTRÉ SUR ELLE (pas sur toi). Pendant les 1,0 s elle ne bouge plus et ne se retourne plus. À la fin des 1,0 s, tu prends 13 dégâts non parables (POIGNE_DMG) si tu es à 2,8 m ou moins d’elle (|Δy| < 2,6 m) ET dans son arc frontal : à 65° près de part et d’autre de son regard au début de l’armement (POIGNE_ARC = cos 65°), soit 130° au total. Derrière elle : aucun dégât, même collé à elle. À la frappe : anneau rouge de 2,8 m centré sur elle, étincelles, son « slam ». Frappe 0,35 s (POIGNE_STRIKE), récupération 0,9 s (POIGNE_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V186_FORCED_POIGNE) : 5-07 LE TRÔNE VIDE (46), 6-03 LA CHAUDIÈRE (52) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 6,5 ; −8,5).',
  },
  {
    num: '02',
    title: 'LE PALET — 126e ESPÈCE, 46 PV, CERCLE VERT 0x8aff3a DE 2,8 m SUR TA POSITION : 1,05 s, UN PALET À 5,0 m/s, 14 DÉGÂTS PARABLES SEULEMENT SI TU ES ENCORE DANS LE CERCLE',
    text:
      'enemyRoster.ts (type palet, vague v1.86) : 46 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,04 m, headY 1,76, headR 0,32, couleur 0x8aff3a, cadavre 0x28480e, soin 20, 550 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-05 L’HORLOGE MÈRE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiPalet) : lanceur de palet, il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,05 s (PALET_WINDUP) un cercle vert 0x8aff3a à liseré sombre de rayon FIXE 2,8 m (PALET_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s : si tu es encore dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), il lance vers le centre verrouillé un PALET lent — orbe vert 0x8aff3a, 5,0 m/s (PALET_SPEED), 14 dégâts (PALET_DMG), PARABLE : une parade le renvoie et il blesse les ennemis. Sorti du cercle pendant l’armement : aucun palet ne part. En coop, la condition est lue sur le joueur de l’hôte ; le palet est répliqué et peut toucher le coéquipier. À la frappe : anneau vert de 2,8 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (PALET_STRIKE), récupération 0,9 s (PALET_RECOVER), recharge 2,8 à 3,6 s. Placement forcé (V186_FORCED_PALET) : 5-02 LES COLONNES (41), 6-05 L’HORLOGE MÈRE (54) et 7-02 LES PASSAGES (61) à (p.x − 6,0 ; −8,5).',
  },
  {
    num: '03',
    title: 'LA NOURRICE — 127e ESPÈCE, 48 PV, SOIN +20 PV À L’ALLIÉ BÉLESSÉ LE PLUS PROCHE À 10,0 m, PUIS CERCLE ROSE 0xff8fd0 DE 3,0 m SUR CET ALLIÉ : 1,0 s, 14 DÉGÂTS SEULEMENT SI TU ES DEDANS',
    text:
      'enemyRoster.ts (type nourrice, vague v1.86) : 48 PV, 2,9 m/s, rayon 0,64 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xff8fd0, cadavre 0x4a2438, soin 21, 560 points, chapitre 7 = LA PORTE DE CUIVRE (fromChapter 6), première apparition en 7-03 LA FONTE DES CLOCHES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiNourrice) : soutien, elle garde 8 à 13 m à vue (2,9 m/s) et ne te vise pas. Dès que sa recharge est finie, elle cherche l’ennemi ordinaire vivant et blessé (PV < PV max, hors gardien de salle, boss, cible et sentinelle, hors elle-même) le plus proche dans 10,0 m (NOURRICE_MATE) ; s’il n’y en a pas, elle tourne sans attaquer. Elle s’arrête et télégraphie 1,0 s (NOURRICE_WINDUP) un cercle rose 0xff8fd0 à liseré sombre de rayon FIXE 3,0 m (NOURRICE_R) centré sur la position de l’allié choisi (lockX / lockZ). À la fin des 1,0 s, si l’allié est toujours vivant et à 10,0 m ou moins : il regagne 20 PV (NOURRICE_HEAL, plafonné à ses PV max) et le soin éclate — 14 dégâts non parables (NOURRICE_DMG) si tu es dans le cercle (distance ≤ 3,0 m, |Δy| < 2,6 m). Allié mort ou parti pendant l’armement : le soin échoue et personne n’est touché. En coop, l’hôte calcule pour tous ; le coéquipier est frappé selon les mêmes conditions. À la frappe : anneau rose de 3,0 m sur l’allié soigné, étincelles, son « slam ». Frappe 0,35 s (NOURRICE_STRIKE), récupération 0,9 s (NOURRICE_RECOVER), recharge 3,0 à 3,8 s. Placement forcé (V186_FORCED_NOURRICE) : 5-09 LE SANCTUAIRE (48), 6-08 LA DYNAMO (57) et 7-03 LA FONTE DES CLOCHES (62) à (p.x + 4,4 ; −8,5).',
  },
  {
    num: '04',
    title: 'LE LOQUET — 35e GARDIEN DE SALLE, 7-09 LE GRAND PASSAGE, CHAPITRE 7 LA PORTE DE CUIVRE, 322 PV : COQUE FERMÉE, LE TOUR DE CLEF, QUATRE DISQUES DE CUIVRE DE 2,0 m EN ORBITE À 5,0 m',
    text:
      'bossData.ts (ROOM_BOSSES, id loquet) : LE LOQUET, sous-titre « La serrure qui tourne », 35e et dernière entrée de ROOM_BOSSES, 6e et dernier gardien du chapitre 7 (champ chapter = 6, indice 0), niveau 68 = 7-09 LE GRAND PASSAGE, 322 PV, type zone, soin +40 PV, code coop 35, musée 35/35. enemies.ts (aiSalleLoquet, loquetDiscs, LOQUET_BOSS, loquetVis) : COQUE FERMÉE — hors récupération, il est invulnérable et tous les coups ricochent (takeDamage, étincelles cuivre, son « coinBounce »). Il garde 8 à 13 m à 0,5 × la vitesse de CFG.salle et orbite ; il attaque dès que sa recharge est finie et que tu es à moins de 26 m. Une seule attaque, LE TOUR DE CLEF : armement 1,2 s (LOQUET_WINDUP) ; quatre disques de cuivre 0xffb050 à liseré sombre de rayon 2,0 m (LOQUET_DISC), dont les centres tournent autour du gardien à 5,0 m du centre (rayon de l’orbite, LOQUET_ORBIT) et sont répartis tous les 90° : la croix des quatre disques fait un quart de tour (90°) pendant les 1,2 s, dans le sens des aiguilles d’une montre (LOQUET_SPIN = π/2 / 1,2 ≈ 1,309 rad/s). À la fin : 15 dégâts non parables (LOQUET_DMG) si tu es à 2,0 m ou moins de l’un des quatre centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 3,0 m ou moins du gardien (5,0 − 2,0), aucun disque ne t’atteint ; l’extérieur aussi : au-delà de 7,0 m du gardien (5,0 + 2,0). Entre les deux, suis la rotation ou traverse vite l’anneau. Frappe 0,35 s (LOQUET_STRIKE). Ensuite la coque s’ouvre 1,5 s (LOQUET_RECOVER) : tous les coups portent, SANS multiplicateur, et un anneau doré 0xffe08a de 1,5 à 2,5 m s’affiche au sol — c’est la seule fenêtre de dégâts. Recharge 1,5 à 2,0 s. À la frappe : anneaux de cuivre aux quatre centres, étincelles 0xffb050, son « slam ». À sa mort : la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LE TRÉPIED — 52e DISPOSITION : DEUX BLOCS BAS DE 2,6 m ET UN BLOC HAUT AU FOND AUTOUR D’UNE ALLÉE LIBRE DE 4,2 m, EN 7-02 LES PASSAGES ET 7-09 LE GRAND PASSAGE',
    text:
      'level/level.ts (RoomLayout trepied, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV186Layout), levels.ts (ROOM_LAYOUT_COUNT = 52) : 52e disposition, LE TRÉPIED. Trois volumes SOLIDES seulement : deux blocs bas de 2,6 m de côté et 1,2 m de haut (sx 2,6 ; sy 1,2 ; sz 2,6) à x ± 3,4 m et z = −0,46 l, et un bloc haut de 3,4 × 2,4 × 3,0 m (sx 3,4 ; sy 2,4 ; sz 3,0) au fond, à z = −0,68 l. L’allée centrale reste libre sur 4,2 m entre les deux blocs bas (x − 2,1 à x + 2,1), et les passages latéraux restent libres de chaque côté du bloc du fond ; le sas et l’arène du gardien (z ≥ −0,34 l) ne sont pas touchés (l ≥ 26). Décor non solide (dressV186Layout) : liserés vert-de-gris 0x8ce8d0 sur les deux blocs bas, liserés de cuivre 0xffb050 sur le bloc haut, halos, brume basse et une lampe — kits existants, aucun shader neuf. Utilisée en 7-02 LES PASSAGES (61, ex-ENCLUME, qui reste à 2-07 CHAMBRE 404) et 7-09 LE GRAND PASSAGE (68, ex-RÉDUIT, qui reste à 3-07 LE MARTEAU). LE CARREFOUR reste en 6-05 L’HORLOGE MÈRE et 7-07 LE LABYRINTHE D’ÉTAIN ; LE CHAS reste en 7-08 LA FORGE DES PORTES. La 6-06 LE CARILLON (55) garde son décor et son tirage (salle de trame). 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE — CARTE D’OMBRE 3072 AU LIEU DE 2048 DANS LES AMBIANCES 8 À 11 EN QUALITÉ HAUTE, LAMPE D’EXTRÉMITÉ DANS L’AXE DU COULOIR CENTRAL : AUCUN CHANGEMENT DE GAMEPLAY',
    text:
      'game.ts (setShadowSharp, render) : dans les salles des ambiances 8 à 11 (NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE CUIVRE, SALLE DES VOLANTS, SEUIL DE PATINE : ambienceIndexForLevel(currentLevel) >= 8), la carte d’ombre de la lumière directionnelle passe de 2048² à 3072² (mapSize.set(3072, 3072), ancienne carte libérée puis recuite une fois) ; partout ailleurs elle reste à 2048². Les ombres ne sont actives qu’en qualité haute (dirLight.castShadow = hi, q === \'high\') : la carte 3072 ne s’applique donc qu’en qualité haute, et aucun autre réglage n’est changé. level/level.ts (dressV186Layout, layout couloir) : une lampe d’extrémité est posée dans l’axe du COULOIR CENTRAL, à −0,72 l et à min(h − 1,6 ; 4,0), teintée selon l’ambiance (0xffb070, 0xffc890, 0xa8e8e0, 0xbfe0ff pour les ambiances 8 à 11), intensité 24, portée 26. Aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché. Aucune mesure de trame n’est publiée pour la v1.86.',
  },
];
