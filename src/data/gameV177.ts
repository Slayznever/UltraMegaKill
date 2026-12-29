// v1.77.0 : deux nouvelles espèces (LA NICHE 104e, LE BASILIC 105e ; 103 → 105), un 26e gardien
// de salle (LE RELIQUAIRE, 5-04 LA NEF BLANCHE, LE PANTHÉON, 310 PV, soin +40 PV, code coop 26 ;
// musée 25/25 → 26/26) et une 43e disposition de salle (LA DIAGONALE, 1-10 LA VEILLE et 4-10 LE CŒUR DE L’ABÎME),
// plus une passe visuelle (modèles voxel de LA NICHE et LE BASILIC, lueur d’impact de fx.impact, décor de LA DIAGONALE).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, engine/enemyModels.ts, fx/fx.ts, version.ts. Légendes des captures écrites après
// ouverture des images (captures 1440×900 avec le HUD du jeu, prises dans le navigateur).

export interface V177Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V177_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA NICHE — 104e ESPÈCE, 52 PV, CERCLE-REFUGE TURQUOISE : RESTE DANS LE CERCLE, DEHORS TOUT BLESSE',
    text:
      'enemyRoster.ts (type niche, vague v1.77) : 52 PV, 3,0 m/s, rayon 0,58 m, hauteur 1,92 m, headY 1,66, headR 0,31, couleur 0x3ae8c0, cadavre 0x14483c, soin 21, 530 points, chapitre 1 = LE PRÉLUDE (fromChapter 0), première apparition en 1-07 LES FOURCHES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiNiche, nicheRefuge) : elle garde 8 à 13 m à vue ; depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s (NICHE_WINDUP) un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon FIXE 2,6 m (NICHE_R), centré à 4,0 m (NICHE_OFF) du point verrouillé (lockX / lockZ, ta position au début de l’armement) sur la perpendiculaire à l’axe elle → toi, à ta gauche (si ce centre tombe dans un solide ou derrière la herse, il passe à droite). À la fin des 1,1 s, 12 dégâts non parables une seule fois si tu es HORS du cercle (distance au centre du refuge > 2,6 m, |Δy| < 2,6 m) : le cercle est le seul abri, tout le reste de la salle est frappé. Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé (V177_FORCED_NICHE) : 1-07 LES FOURCHES (6), 3-10 CŒUR DU FOUR (29, emplacement élite) et 7-09 LE GRAND PASSAGE (68) à (p.x + 8,5 ; −8,5).',
  },
  {
    num: '02',
    title: 'LE BASILIC — 105e ESPÈCE, 46 PV, CERCLE VERROUILLÉ VERT : NE LE REGARDE PAS PENDANT L’ARMEMENT',
    text:
      'enemyRoster.ts (type basilic, vague v1.77) : 46 PV, 3,2 m/s, rayon 0,55 m, hauteur 1,88 m, headY 1,64, headR 0,30, couleur 0x8ee04a, cadavre 0x2c4a16, soin 20, 520 points, chapitre 4 = L’ABÎME (fromChapter 3), première apparition en 4-02 LES FOSSES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiBasilic, basilicGaze) : il garde 8 à 13 m à vue ; depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s (BASILIC_WINDUP) un cercle vert 0x8ee04a à liseré sombre de rayon FIXE 3,0 m (BASILIC_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, 11 dégâts non parables une seule fois si tu es dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET si tu le regardes : ton regard est dans un cône de 50° (BASILIC_GAZE = cos 50°) autour de la direction qui va de toi à lui (vecteur avant (−sin yaw, −cos yaw), player.yaw). Sortir du cercle ou détourner les yeux annule le coup. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Placement forcé (V177_FORCED_BASILIC) : 4-02 LES FOSSES (31), 2-10 LE BUTIN (19) et 6-04 LE CONVOYEUR CÉLESTE (53) à (p.x − 8,5 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE RELIQUAIRE — 26e GARDIEN DE SALLE, 5-04 LA NEF BLANCHE (LE PANTHÉON), 310 PV, LA RELIQUE PUIS LA RIPOSTE',
    text:
      'bossData.ts (ROOM_BOSSES, id reliquaire, chapitre 4 = LE PANTHÉON (indice 4), niveau 43 = 5-04 LA NEF BLANCHE) : 310 PV, type zone, sous-titre « Châsse d’or de la nef », soin +40 PV, 1 500 points (CFG.salle), code coop 26. enemies.ts (aiSalleReliquaire) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,88 en 5-04, longueur 32) et LE RELIQUAIRE surgit à (x ; zDoor + 5 m) = (4032 ; −5,88) ; il garde 8 à 13 m à 0,55 × la vitesse de CFG.salle. DEUX TEMPS AU MÊME POINT : LA RELIQUE — armement 1,0 s (RELIQUE_WINDUP), un cercle or blanc 0xffe9b0 à liseré sombre de rayon FIXE 3,2 m (RELIQUE_R) centré sur ta position verrouillée au début de l’armement (lockX / lockZ) ; à la fin, 12 dégâts non parables si tu es dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Frappe 0,35 s (RELIQUE_STRIKE). Puis LA RIPOSTE — 0,5 s plus tard (RIPOSTE_WINDUP), le MÊME cercle 0xffe9b0 de 3,2 m se rallume au même point : 11 dégâts non parables si tu y es encore. Ensuite il s’ouvre 1,5 s (RELIQUE_RECOVER, dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné. LE PANTHÉON passe de trois à quatre gardiens (5-04 LE RELIQUAIRE, 5-05 LA COURONNE, 5-08 LE CARROUSEL, 5-09 L’ŒIL DE SALLE) ; les sept chapitres comptent 3 (LE PRÉLUDE, LA PORTE DE CUIVRE) et 4 (LE COFFRE, LA FOURNAISE, L’ABÎME, LE PANTHÉON, LA MACHINE-MONDE) gardiens.',
  },
  {
    num: '04',
    title: 'LA DIAGONALE — 43e DISPOSITION, 1-10 LA VEILLE ET 4-10 LE CŒUR DE L’ABÎME',
    text:
      'level/level.ts (RoomLayout diagonale, layoutBlocks) : un escalier de pierre de six marches SOLIDES jointives qui monte en diagonale de la gauche-sur (basse) vers la droite-sur (haute) : marches de 1,4 m de large, 2,2 m de profondeur, à x = x − 3,5, − 2,1, − 0,7, + 0,7, + 2,1 et + 3,5 m, à z = −0,46 l, −0,51 l, −0,56 l, −0,61 l, −0,66 l et −0,71 l, base y = 0, hauteurs en gradins 0,40 / 0,80 / 1,20 / 1,60 / 2,00 / 2,40 m (un pas de 0,40 m). Les six blocs se touchent en x et se recouvrent en z ; tous sont solides. Passages latéraux de 5,8 m (w = 10), 6,8 m (w = 11) ou 7,8 m (w = 12) de chaque côté ; on monte les marches depuis la gauche ou on contourne par les flancs. Deux niveaux seulement l’utilisent : 1-10 LA VEILLE (9, LE PRÉLUDE, largeur 11, longueur 30) et 4-10 LE CŒUR DE L’ABÎME (39, L’ABÎME, largeur 11, longueur 32), deux niveaux sans gardien de salle. L’escalier est derrière la herse (première marche à −0,46 l : −13,8 en 1-10, −14,72 en 4-10) : le sas d’entrée et l’arène du boss de fin restent libres. Décor non solide (dressV177Layout) : liseré d’or 0xffd870 sur la crête de chacune des six marches, liseré d’ivoire 0xfff2d8 sur la contremarche (face vers l’entrée), liseré d’or bas, halo doré par marche, fanal d’ivoire au sommet de l’escalier (halo et faisceau), arche d’acier à liseré d’or, brume dorée basse, deux lampes à arc.',
  },
  {
    num: '05',
    title: 'PASSE VISUELLE : MODÈLES VOXEL DES DEUX ESPÈCES, LUEUR D’IMPACT, DÉCOR DE LA DIAGONALE — SANS TOUCHER AUX HITBOX',
    text:
      'engine/enemyModels.ts : LA NICHE et LE BASILIC reçoivent chacun un modèle voxel dédié de 23 voxels (LA NICHE : socle sombre, deux piliers et un linteau formant une niche, panneau lumineux au creux, chapiteau à pointe, petits bras latéraux, seuil éclairé ; LE BASILIC : serpent vert debout, spire sombre au sol, torse et cou verts, tête large à museau, trois épis de couronne sur la tête dont un lumineux, écailles de poitrine et yeux luisants 0xc8ff70 / 0xf0ffd0, queue dressée derrière). engine/enemySprites.ts : les deux types entrent dans NORMAL_SPRITE_TYPES et NORMAL_GLOW (halo 0x0e3a32 pour LA NICHE, 0x243a10 pour LE BASILIC). fx/fx.ts (impact) : chaque impact de balle sur le décor ajoute une petite lueur (this.light(_v, color, 9 + 7 × power, 0,09 s, 5 + 2 × power), pool de lumières existant, 0,09 s) sans changer la gerbe, l’éclat, la marque ni la fumée. level/level.ts (dressV177Layout) : décor non solide de LA DIAGONALE décrit au point 04. Aucune hitbox, aucun rayon, aucune hauteur, aucun chiffre de jeu ne change ; aucun décor existant n’est supprimé.',
  },
];

// Captures 1440×900 du build v1.77.0 (page du jeu avec son HUD), ouvertes et regardées avant rédaction des légendes.
export const V177_SHOTS: V177Shot[] = [
  {
    id: 'v177-a',
    src: 'img/captures/v177-a.webp',
    title: 'LE RELIQUAIRE, GRAND GARDIEN BLANC ET OR DEBOUT DANS LA SALLE DORÉE, ARC DE CERCLE OR BLANC AU PREMIER PLAN (v1.77.0)',
    legend:
      'Salle dorée vue à la première personne, 1440×900, avec le HUD du jeu. Au centre, un grand gardien voxel blanc et or se tient debout, de face : large buste blanc à cœur doré lumineux, bras écartés à épaules et avant-bras dorés, jambes sombres ; il occupe presque toute la hauteur de l’image. Au premier plan, au bas de l’image, un large arc de cercle or blanc à liseré sombre passe devant les pieds du joueur (le cercle d’or blanc de LA RELIQUE, coupé par le bord bas du cadre). Sol et murs dorés ; de chaque côté, des bandeaux dorés horizontaux le long des murs ; au fond, une porte ouverte sur un ciel orange et violet, encadrée de petits piliers ; au sol, trois petites créatures voxel colorées (violette à gauche, crème et orange à droite), un écran bleu allumé en haut à gauche, des carreaux lumineux au mur de droite. HUD : en haut à gauche « TEMPS 0:01 », « KILLS 0 · SECRETS 0/1 », « MORTS 0 · POINTS 0 » ; en haut au centre, le nom « LE RELIQUAIRE » avec la barre de vie et « 310 » ; au centre, le dialogue « LE RELIQUAIRE — CHÂSE D’OR DE LA NEF » et « 310 PV · TYPE ZONE · SOIN +40 PV » (en partie masqués par le gardien) ; en bas à gauche « SANTÉ 100 », « DASH » et « BRAS FEEDBACKER » (avec « 2 CHANGER ») ; en bas à droite « REVOLVER PIERCER » ; au bas de l’image, le bandeau « LE RELIQUAIRE — BOSS DE SALLE · LA HERSE TOMBE ». La capture montre le gardien pendant l’armement et le cercle au sol, pas un impact ni un PV perdu.',
    alt: 'Capture v177-a : salle dorée avec le HUD du jeu ; au centre, un grand gardien voxel blanc et or au buste blanc à cœur doré lumineux, bras écartés ; au premier plan en bas, un large arc de cercle or blanc à liseré sombre ; sol et murs dorés, bandeaux dorés sur les murs, porte ouverte sur un ciel orange et violet au fond, trois petites créatures voxel colorées au sol, écran bleu en haut à gauche ; HUD TEMPS 0:01, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, « LE RELIQUAIRE », « 310 », « CHÂSE D’OR DE LA NEF », « 310 PV · TYPE ZONE · SOIN +40 PV », SANTÉ 100, BRAS FEEDBACKER, REVOLVER PIERCER, bandeau « BOSS DE SALLE · LA HERSE TOMBE ».',
  },
  {
    id: 'v177-b',
    src: 'img/captures/v177-b.webp',
    title: 'ARC DE CERCLE-REFUGE TURQUOISE AU PREMIER PLAN À GAUCHE, CRÉATURE VOXEL TURQUOISE LUMINEUSE AU CENTRE DERRIÈRE LE REVOLVER, PLAQUE « 1-07 — LES FOURCHES » (v1.77.0)',
    legend:
      'Salle rouge-orangé à murs de plaques quadrillées, vue à la première personne, 1440×900, avec le HUD du jeu. Au premier plan à gauche, au bas de l’image, un large arc de cercle turquoise à liseré sombre et halo turquoise passe devant le joueur (le cercle-refuge de LA NICHE, coupé par le bord gauche et le bord bas du cadre). Au centre, juste derrière le revolver, une créature voxel turquoise et blanche se tient debout : socle sombre et large, deux montants turquoise et un panneau central très lumineux, halo turquoise autour d’elle ; une créature orange se tient plus loin à gauche, et d’autres petites silhouettes sombres sont au fond. Au centre en haut, la plaque du niveau affiche « 1-07 — LES FOURCHES » et, en dessous, « THE FORKS · MACHOIRES DE PIERRE » ; au-dessus, l’objectif « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; en bas, le bandeau « NIVEAU 1-07 — LES FOURCHES ». Décor : plafond à poutres et bandes orange, plaques rouges à rivets, caisses claires à gauche, anneau orange lumineux au plafond. HUD : « TEMPS 0:01 », « KILLS 0 · SECRETS 0/1 », « MORTS 0 · POINTS 0 » ; en bas à gauche « SANTÉ 100 », « DASH » et « BRAS FEEDBACKER » ; en bas à droite « REVOLVER PIERCER ». La capture montre le cercle-refuge turquoise au sol pendant l’armement, pas un impact ni un PV perdu.',
    alt: 'Capture v177-b : salle rouge-orangé avec le HUD du jeu ; au premier plan en bas à gauche, un large arc de cercle turquoise à liseré sombre et halo ; au centre derrière le revolver, une créature voxel turquoise et blanche à panneau central très lumineux et halo turquoise ; une créature orange plus loin à gauche ; plaque « 1-07 — LES FOURCHES », « THE FORKS · MACHOIRES DE PIERRE », objectif « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. », bandeau « NIVEAU 1-07 — LES FOURCHES » ; plafond à poutres et bandes orange, murs de plaques rouges à rivets, anneau orange au plafond ; HUD TEMPS 0:01, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, SANTÉ 100, BRAS FEEDBACKER, REVOLVER PIERCER.',
  },
  {
    id: 'v177-c',
    src: 'img/captures/v177-c.webp',
    title: 'ESCALIER DE SIX MARCHES NOIRES À LISERÉS OR ET IVOIRE QUI MONTE DE GAUCHE À DROITE SOUS LA PLAQUE « LA VEILLE », PETIT ENNEMI ORANGE AU PREMIER PLAN (v1.77.0)',
    legend:
      'Salle rouge vif à murs de plaques quadrillées et poutres, vue à la première personne, 1440×900, avec le HUD du jeu. À gauche et au centre, un escalier de six marches noires (LA DIAGONALE) monte de la gauche du premier plan vers la droite du fond : chaque marche porte sur sa crête un liseré or et ivoire lumineux, et des barres en croix or et ivoire brillent sur les blocs de gauche ; les marches se touchent et montent en gradins jusqu’au bas de la plaque du fond. Au fond, au centre, la plaque lumineuse affiche « LA VEILLE » (sous-titre en trop petits caractères pour être lu) ; au-dessus d’elle pend un losange doré lumineux, et un large faisceau de lumière blanche descend du plafond jusqu’au sol au centre. Devant, au centre au premier plan, un petit ennemi voxel orange et crème (tête carrée à deux yeux jaunes, bras et jambes courts) se tient sur une ombre ronde sombre ; derrière lui, des flammes orange montent d’un bloc. À gauche, deux petits drones voxel clairs flottent près du mur ; à droite, un écran cyan allumé sur un bloc rouge et un anneau orange lumineux au mur. HUD : en haut à gauche « TEMPS 0:07 », « KILLS 0 », « SECRETS 0/1 », « MORTS 0 », « POINTS 6 » ; en haut au centre « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; en bas à gauche « SANTÉ 100 », « DASH » et « BRAS FEEDBACKER » (avec « 2 CHANGER ») ; en bas à droite « REVOLVER PIERCER ». La capture montre l’escalier et la salle en début de niveau, pas un impact ni un PV perdu.',
    alt: 'Capture v177-c : salle rouge vif avec le HUD du jeu ; à gauche et au centre, un escalier de six marches noires à crêtes or et ivoire lumineuses qui monte de la gauche du premier plan vers la droite du fond, barres en croix or et ivoire sur les blocs de gauche ; plaque « LA VEILLE » au fond, losange doré lumineux au-dessus, faisceau de lumière blanche du plafond au sol ; au centre au premier plan, un petit ennemi voxel orange et crème à tête carrée et deux yeux jaunes sur une ombre ronde sombre ; deux drones voxel clairs à gauche, écran cyan et anneau orange au mur à droite ; HUD TEMPS 0:07, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 6, « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. », SANTÉ 100, DASH, BRAS FEEDBACKER, REVOLVER PIERCER.',
  },
];
