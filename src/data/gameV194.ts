// v1.94.0 : trois nouvelles espèces (LA VIGIE 149e, LA CENDRE 150e, LE GUET-APENS 151e ; 148 → 151),
// un 43e gardien de salle (LE LAMPADAIRE, 1-10 LA VEILLE, 310 PV, type zone, soin +40 PV, code coop 43 ;
// musée 42/42 → 43/43), une 60e disposition de salle (LE CÉNOTAPHE, 1-02 LES CENDRES et 1-10 LA VEILLE) et
// une passe d’arène 3D (un sceau d’arène doré au sol, commun aux 43 arènes de gardien de salle).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié ; aucun décor retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Captures 1440×900 avec le HUD du jeu ; légendes relues sur les images avant publication.

export interface V194Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V194_SHOTS: V194Shot[] = [
  {
    id: 'v194-a',
    src: 'img/captures/v194-a.webp',
    title: '1-02 LES CENDRES — LA VIGIE (149e ESPÈCE) PENDANT L’ARMEMENT DE 1,25 s : LE DISQUE VERT PÂLE 0x9fe8a0 DE 3,6 m EST TRACÉ AU SOL AUTOUR DE LA POSITION VERROUILLÉE DU JOUEUR',
    legend:
      'Salle de 1-02 LES CENDRES (LE PRÉLUDE, niveau 1, disposition LE CÉNOTAPHE), build v1.94.0, vue à la première personne, HUD du jeu, 1440×900. Au centre, à environ 9 m, LA VIGIE (149e espèce), voxel vert 0x9fe8a0 de 17 blocs, debout dans la salle ; elle est en pleine imprégnation de son attaque (état windup, 1,25 s) : le disque vert pâle 0x9fe8a0 de 3,6 m de rayon est tracé au sol autour de la position verrouillée, qui est celle du joueur au début de l’armement (au premier plan, l’arc vert pâle autour des pieds de la caméra). L’attaque ne blesse que si le joueur est encore dans les 3,6 m ET ne regarde plus LA VIGIE ; ici le joueur la regarde (produit scalaire positif entre son vecteur avant et la direction vers elle), donc la frappe ne partira pas. Les quatre autres ennemis de la salle (REPIQUEUR, PISTEUR, DÉDOUBLÉ, CRIBLÉ) ont été écartés par le script de vérification pour dégager la vue ; la carte d’espèce transitoire n’est pas dans le cadre. Décor : salle du chapitre 1 (rouages et conduites de cuivre), enseigne LES CENDRES et grille au fond. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, objectif « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. », TEMPS 0:19, KILLS 4, SECRETS 0/1, MORTS 0, POINTS 41, bandeau « ◆ MIROIR — RETARD −6,6 S · MASQUER LE FANTÔME (H) ».',
    alt: 'Capture v1.94-a : salle 1-02 — LES CENDRES ; au centre, LA VIGIE, voxel vert ; au premier plan, l’arc vert pâle du disque 0x9fe8a0 de 3,6 m tracé au sol autour du joueur ; enseigne LES CENDRES au fond ; HUD SANTÉ 100, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
  {
    id: 'v194-b',
    src: 'img/captures/v194-b.webp',
    title: '1-10 LA VEILLE — LE LAMPADAIRE, 43e GARDIEN DE SALLE (310 PV, TYPE ZONE, SOIN +40 PV) : BARRE « LE LAMPADAIRE · PHASE 1 » ET SCEAU D’ARÈNE DORÉ AU SOL',
    legend:
      'Salle de 1-10 LA VEILLE (LE PRÉLUDE, niveau 9, disposition LE CÉNOTAPHE), build v1.94.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, la barre du gardien : « LE LAMPADAIRE », jauge rouge, « PHASE 1 » ; le gardien avait 288 PV sur 310 au moment de la capture. Au centre, LE LAMPADAIRE, 43e gardien de salle : modèle voxel LAMPADAIRE_BOSS de 27 blocs, lampe de veille à trois flammes 0xffe0a0 sur fût doré et socle à gradins. Autour de lui, le sceau d’arène 0xffd27a ajouté par la v1.94 : carré de 7,0 m de côté tracé au sol par quatre barres lumineuses fines (0,10 m de large, à 7 cm du sol) et quatre éclats d’angle, centré sur le point d’apparition du gardien (x ; zDoor + 5,0) ; ses bords et ses angles sont visibles au sol devant et autour du gardien. Le joueur a encaissé une attaque du gardien (SANTÉ 41). HUD : SANTÉ 41, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:44, KILLS 5, SECRETS 0/1, MORTS 1, POINTS 0.',
    alt: 'Capture v1.94-b : LE LAMPADAIRE, 43e gardien de salle, lampe voxel dorée à trois flammes ; barre « LE LAMPADAIRE », PHASE 1, en haut ; au sol, le carré doré 0xffd27a du sceau d’arène ; HUD SANTÉ 41, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
  {
    id: 'v194-c',
    src: 'img/captures/v194-c.webp',
    title: '1-03 LE CONVOYEUR — L’ARÈNE DU GARDIEN LE TREUIL : LE SCEAU D’ARÈNE DORÉ 0xffd27a DE 7,0 m DE CÔTÉ AU SOL, COMMUN AUX 43 ARÈNES DE GARDIEN DE SALLE',
    legend:
      'Salle de 1-03 LE CONVOYEUR (LE PRÉLUDE, niveau 2, disposition L’ARÊTE), build v1.94.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, la barre du gardien : « LE TREUIL », jauge rouge pleine, « PHASE 1 » (290 PV ; gardien antérieur à la v1.94, inchangé). Au centre, LE TREUIL, gardien de salle du 1-03, dans son arène. Au sol, le sceau d’arène 0xffd27a ajouté par la v1.94 : carré de 7,0 m de côté (quatre barres de 0,10 m de large à 7 cm du sol, quatre éclats d’angle de 0,9 m), centré sur le point d’apparition du gardien (x ; zDoor + 5,0) ; ses bords et ses éclats d’angle sont visibles au premier plan et sur les côtés. Les anneaux cyan au sol autour du gardien sont ses propres télégraphes (LE TREUIL, gardien existant), pas la passe v1.94. Les cinq autres ennemis de la salle ont été écartés par le script de vérification pour dégager la vue. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, objectif « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. », TEMPS 0:10, KILLS 5, SECRETS 0/1, MORTS 0, POINTS 75.',
    alt: 'Capture v1.94-c : salle 1-03 — LE CONVOYEUR ; au centre, LE TREUIL ; au sol, le carré doré 0xffd27a du sceau d’arène avec ses éclats d’angle ; anneaux cyan de LE TREUIL ; barre « LE TREUIL », PHASE 1 ; HUD SANTÉ 100, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
];

export const V194_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA VIGIE — 149e ESPÈCE, 44 PV, 2,6 m/s, DISQUE 0x9fe8a0 DE 3,6 m, 1,25 s, 16 DÉGÂTS SEULEMENT SI TU NE LA REGARDES PLUS : REGARDE-LA',
    text:
      'enemyRoster.ts (type vigie, vague v1.94) : 44 PV, 2,6 m/s, rayon 0,56 m, hauteur 1,85 m, headY 1,60, headR 0,28, couleur 0x9fe8a0, cadavre 0x1e3a24, soin 19, 545 points, chapitre 1 = LE PRÉLUDE (fromChapter 0), première apparition en 1-02 LES CENDRES, vague de Survie 12. enemies.ts (aiVigie, VIGIE_R = 3,6 m, VIGIE_WINDUP = 1,25 s, VIGIE_DMG = 16, VIGIE_STRIKE = 0,35 s, VIGIE_RECOVER = 0,9 s) : elle garde 9 à 14 m à vue et orbite entre les deux ; depuis 5 à 14 m, à vue et recharge finie (3,0 à 3,8 s), elle s’arrête et télégraphie 1,25 s un disque 0x9fe8a0 de 3,6 m au point verrouillé (ta position au début de l’armement) ; à la fin, 16 dégâts non parables seulement si tu es encore dans les 3,6 m (|Δy| < 2,6 m) ET que tu ne la regardes plus (produit scalaire entre ton vecteur avant et la direction vers elle < 0, hémisphère de 180° devant toi) : la regarder annule la frappe. Modèle voxel VIGIE (17 blocs), sprite et halo dans NORMAL_SPRITE_TYPES / NORMAL_GLOW. Forcée en 1-02 LES CENDRES (1), 1-05 LE DÉTROIT (4), 1-07 LES FOURCHES (6) et 1-08 LE VENTRE (7), à p.x + 0,0 ; z = −8,5 (emplacement choisi hors des autres apparitions et des blocs). En coop, l’hôte calcule pour tous : le disque sort par groundRings (champ tg du snapshot) et le coéquipier est touché dès qu’il est dans le disque.',
  },
  {
    num: '02',
    title: 'LA CENDRE — 150e ESPÈCE, 50 PV, 2,0 m/s, DISQUE 0xffb070 DE 3,8 m QUI S’ÉTEINT APRÈS 1,1 s, PUIS 17 DÉGÂTS 0,5 s PLUS TARD : RESTE DEHORS 1,6 s',
    text:
      'enemyRoster.ts (type cendre, vague v1.94) : 50 PV, 2,0 m/s, rayon 0,60 m, hauteur 1,95 m, headY 1,66, headR 0,30, couleur 0xffb070, cadavre 0x3a2412, soin 20, 555 points, chapitre 3 = LA FOURNAISE (fromChapter 2), première apparition en 3-02 LES BRAISES, vague de Survie 12. enemies.ts (aiCendre, CENDRE_R = 3,8 m, CENDRE_WINDUP = 1,1 s, CENDRE_DELAY = 0,5 s, CENDRE_DMG = 17, CENDRE_STRIKE = 0,35 s, CENDRE_RECOVER = 0,9 s) : elle garde 9 à 14 m à vue ; depuis 5 à 14 m, à vue et recharge finie (2,6 à 3,4 s), elle télégraphie 1,1 s un disque 0xffb070 de 3,8 m au point verrouillé ; à la fin des 1,1 s le disque s’éteint SANS blesser, et 0,5 s plus tard la frappe tombe au même endroit : 17 dégâts non parables dans les 3,8 m (|Δy| < 2,6 m). Le télégraphe s’éteint avant la frappe : reste dehors pendant les 1,6 s, pas seulement pendant le disque. Frappe 0,35 s, récupération 0,9 s. Modèle voxel CENDRE (18 blocs). Forcée en 3-02 LES BRAISES (21) et 3-03 LE CREUSET (22) à p.x + 8,2, en 3-07 LE MARTEAU (26) et 3-10 CŒUR DU FOUR (29) à p.x + 7,0 ; z = −8,5. En coop, l’hôte calcule pour tous, disque par groundRings.',
  },
  {
    num: '03',
    title: 'LE GUET-APENS — 151e ESPÈCE, 54 PV, 3,1 m/s, DISQUE 0xffe0b0 DE 3,8 m, 1,35 s, 18 DÉGÂTS SEULEMENT SI LA LIGNE DE VUE EST COUPÉE : GARDE-LE À VUE',
    text:
      'enemyRoster.ts (type guetapens, vague v1.94) : 54 PV, 3,1 m/s, rayon 0,60 m, hauteur 2,00 m, headY 1,72, headR 0,30, couleur 0xffe0b0, cadavre 0x3a2a18, soin 22, 565 points, chapitre 7 = LA PORTE DE CUIVRE (fromChapter 6), première apparition en 7-02 LES PASSAGES, vague de Survie 12. enemies.ts (aiGuetapens, GUETAPENS_R = 3,8 m, GUETAPENS_WINDUP = 1,35 s, GUETAPENS_DMG = 18, GUETAPENS_STRIKE = 0,35 s, GUETAPENS_RECOVER = 0,9 s) : il garde 9 à 14 m à vue ; depuis 5 à 14 m, à vue et recharge finie (3,0 à 3,8 s), il télégraphie 1,35 s un disque 0xffe0b0 de 3,8 m au point verrouillé ; à la fin, 18 dégâts non parables seulement si tu es encore dans les 3,8 m (|Δy| < 2,6 m) ET que la ligne de vue entre lui et toi est coupée (canSee faux : mur, pilier, bloc de disposition ou de décor solide) : rester à découvert annule la frappe. Modèle voxel GUET-APENS (17 blocs). Forcé en 7-02 LES PASSAGES (61), 7-04 LE PONT DE LAMES (63), 7-09 LE GRAND PASSAGE (68) et 7-10 LA PORTE DE CUIVRE (69), à p.x + 3,3 ; z = −8,5. En coop, l’hôte calcule pour tous, disque par groundRings.',
  },
  {
    num: '04',
    title: 'LE LAMPADAIRE — 43e GARDIEN DE SALLE, 1-10 LA VEILLE, CHAPITRE 1 LE PRÉLUDE, 310 PV, TYPE ZONE : LA COULURE (COURONNE 2,4 → 5,0 m, 1,1 s, 14 DÉGÂTS) ET LA FLAMBE (DISQUE 3,2 m AUTOUR DE LUI, 0,9 s, 12 DÉGÂTS), RÉCUPÉRATION 1,5 s À ×1,5 APRÈS CHAQUE ATTAQUE',
    text:
      'bossData.ts (ROOM_BOSSES, id lampadaire) : LE LAMPADAIRE, sous-titre « La lampe de la Veille », 43e et dernière entrée de ROOM_BOSSES, 5e gardien du chapitre 1 LE PRÉLUDE (champ chapter = 0, indice 0, donc chapitre 1), niveau 9 = 1-10 LA VEILLE, 310 PV, type zone (attackTypes zone), soin +40 PV. Répartition des 43 gardiens : 5/5/6/5/5/7/10. enemies.ts (aiSalleLampadaire, LAMPADAIRE_BOSS 27 blocs, pool lampadaireVis, code coop 43, ROOM_BOSS_NAMES.lampadaire = LAMPADAIRE) : LES DEUX ATTAQUES ALTERNENT (patternCount 0 puis 1), toutes deux non parables et tracées au sol (groundRings, champ tg en coop) — 1) LA COULURE : 1,1 s (LAMPADAIRE_COULURE_WINDUP), deux cercles 0xffe0a0 autour du point verrouillé (ta position au début de l’armement), 2,4 m (LAMPADAIRE_COULURE_IN) et 5,0 m (LAMPADAIRE_COULURE_OUT) ; à la fin, 14 dégâts (LAMPADAIRE_COULURE_DMG) seulement dans la couronne (plus de 2,4 m et jusqu’à 5,0 m, |Δy| < 2,6 m) : le centre des 2,4 m est sûr, ou sors des 5,0 m ; 2) LA FLAMBE : 0,9 s (LAMPADAIRE_FLAMBE_WINDUP), disque 0xffb050 de 3,2 m (LAMPADAIRE_FLAMBE_R) centré sur lui ; à la fin, 12 dégâts (LAMPADAIRE_FLAMBE_DMG) dans les 3,2 m : recule hors des 3,2 m. Frappe 0,35 s (LAMPADAIRE_STRIKE), puis récupération de 1,5 s (LAMPADAIRE_RECOVER) : pendant cette fenêtre ses dégâts subis sont multipliés par 1,5 et un anneau doré 0xffe08a grandit de 1,5 à 2,5 m à ses pieds ; recharge 2,0 à 2,8 s ; il garde 8 à 13 m à 0,5 × CFG.salle.speed. À sa mort : la herse se lève (setRoomDoorClosed(false)), soin +40 PV (player.heal(40, false) — et +40 à l’invité en coop hôte), entrée du musée (43/43, code 43). HUD vérifié : « LE LAMPADAIRE — LA LAMPE DE LA VEILLE », « 310 PV · TYPE ZONE · SOIN +40 PV », barre « LE LAMPADAIRE · PHASE 1 ».',
  },
  {
    num: '05',
    title: 'LE CÉNOTAPHE — 60e DISPOSITION : TOMBEAU CENTRAL 2,4 × 1,1 × 5,4 m À (x ; cz), DEUX STÈLES 1,2 × 2,6 × 0,8 m ET DEUX DÉS DE COIN 1,6 × 0,6 × 1,6 m DERRIÈRE LA HERSE, EN 1-02 LES CENDRES ET 1-10 LA VEILLE',
    text:
      'level/level.ts (RoomLayout cenotaphe, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 1 et 9, layoutBlocks, dressV194Layout), levels.ts (ROOM_LAYOUT_COUNT = 60) : 60e disposition, LE CÉNOTAPHE, réservée au chapitre 1 LE PRÉLUDE. La 1-02 LES CENDRES (1) quitte LE DÉDALE (qui reste à la 2-06 LE PÉAGE, 15) et la 1-10 LA VEILLE (9) quitte LA DIAGONALE (qui reste à la 4-10 LE CŒUR DE L’ABÎME, 39). Cinq volumes SOLIDES derrière la herse, à z = cz = −0,56 l : le tombeau central (2,4 m de large, 1,1 m de haut, 5,4 m de long) à (x ; cz) ; les deux stèles (1,2 × 2,6 × 0,8 m) à (x − 2,9 ; cz + 2,0) et (x + 2,9 ; cz − 2,0) ; les deux dés de coin (1,6 × 0,6 × 1,6 m) à (x − 2,9 ; cz − 3,4) et (x + 2,9 ; cz + 3,4). Deux jours de 1,1 m entre le tombeau et chaque stèle, deux couloirs de flanc de 1,3 m au moins (salle de 10 à 12 m de large) et un passage central de 4,2 m derrière le tombeau ; le décor le plus avancé s’arrête au-delà de la herse, le sas et l’arène du gardien (z ≥ −0,34 l) sont libres. Dressage (dressV194Layout) : liseré d’or 0xffe0a0 au sommet du tombeau et des deux stèles, liseré de cuivre 0xffb050 au sommet des deux dés, trois halos, brume basse ; aucune lampe dynamique en plus. Cheminement vérifié par parcours en largeur (pas de 0,05 m, rayon 0,45 m) sur les 1-02 (12 × 32 m) et 1-10 (11 × 30 m) : tous les points de l’arène, des flancs, des jours et de l’arrière du tombeau sont atteints ; en jeu, la 1-02 a été parcourue à pied à la touche d’avance jusqu’au portail (niveau terminé).',
  },
  {
    num: '06',
    title: 'PASSE D’ARÈNE 3D — LE SCEAU D’ARÈNE 0xffd27a : UN CARRÉ DORÉ DE 7,0 m DE CÔTÉ AU SOL DANS LES 43 ARÈNES DE GARDIEN DE SALLE, SANS DÉCOR RETIRÉ NI LAMPE EN PLUS',
    text:
      'level/level.ts (bloc if (roomBossForLevel(info.index)), après le seuil de herse et le halo de la v1.87) : un seul ajout de décor, commun aux 43 arènes de gardien de salle (les 42 gardiens précédents et LE LAMPADAIRE) — LE SCEAU D’ARÈNE, un carré doré 0xffd27a de 7,0 m de côté tracé au sol par quatre barres lumineuses fines (0,10 m de large, 0,05 m d’épaisseur, à 7 cm du sol) et quatre éclats d’angle de 0,9 m, centré sur le point d’apparition du gardien (x ; zDoor + 5,0), où zDoor = −0,34 l. Le halo de couleur au-dessus de la herse et le seuil de la v1.87 sont conservés tels quels ; aucun décor n’est retiré. Les barres passent par lightBar (lots fusionnés par teinte) : aucune lampe dynamique, aucun matériau ni aucun appel de dessin nouveau. Contrôle de trame sur la même arène 6-08 LA DYNAMO que la v1.93 (L’ALTERNATEUR en combat, profile(24, 6), qualité medium, 1440×900, navigateur cloud) : médiane 30,3 ms au total (update 13,0 / scène 14,1 / rendu 14,3 ms), p95 70,9 ms, 323 appels, 173 606 triangles, 8 lampes ; 8 lampes comme en v1.93 (inchangé). La même salle mesurée en session locale v1.93 donnait 14,6 ms : les deux mesures ne sont pas comparables strictement (session cloud), mais le rendu médian mesuré ici (14,3 ms) reste sous le repère v1.93 (14,9 ms).',
  },
];
