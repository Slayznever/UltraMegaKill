// v1.92.0 : trois nouvelles espèces (LA GUEUSE 143e, LE CARREAU 144e, LE BLINDEUR 145e ; 142 → 145),
// un 41e gardien de salle (LE HUBLOT, 7-01 LE SEUIL DE CUIVRE, 320 PV, type zone, soin +40 PV, code coop 41 ;
// musée 40/40 → 41/41), une 58e disposition de salle (LA BASCULE, 7-04 LE PONT DE LAMES ; 7-04 quitte
// LES CONDUITES, qui restent en 6-03 LA CHAUDIÈRE) et une passe visuelle légère (laiton un peu plus réfléchissant,
// deux liserés de cuivre sur les flancs de la caisse de LA VOIE, halos et lumières des trois nouveaux ennemis,
// du gardien et de LA BASCULE).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, aucun décor n’est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Captures 1440×900 avec le HUD du jeu ; légendes à relire sur les images avant publication.

export interface V192Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V192_SHOTS: V192Shot[] = [
  {
    id: 'v192-a',
    src: 'img/captures/v192-a.webp',
    title: '5-04 — LA NEF BLANCHE : LE CARREAU (144e ESPÈCE) DERRIÈRE SON CADRE CARRÉ 0xfff4d0 DE 4,6 m DE CÔTÉ, PENDANT L’ARMEMENT DE 1,2 s',
    legend:
      'Salle de 5-04 LA NEF BLANCHE (LE PANTHÉON, niveau 43, disposition LA ROTONDE), build v1.92.0, vue à la première personne, HUD du jeu, 1440×900. Au sol, devant le joueur : le cadre carré 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m, CARREAU_HALF) tracé pendant l’armement de 1,2 s (CARREAU_WINDUP), doublé de son liseré sombre 0x10140a ; il est centré sur la position verrouillée au début de l’armement (lockX / lockZ) et c’est un cadre carré, pas un cercle. LE CARREAU (144e espèce) est la silhouette cubique crème 0xfff4d0 à halo chaud, debout derrière le bord droit du carré, à sa position forcée (p.x + 2,5 ; −8,5), à une dizaine de mètres de la caméra, juste à droite du grand pilier clair. D’autres espèces sont encore debout dans la salle (dont un CRISÉ violet et un TOURNIQUET à gauche du carré) ; la barre du haut est celle de la SENTINELLE du niveau, hors cadre, et le bandeau rouge « FRÉNÉSIE DE SANG » est le bonus de style du jeu. Décor : nef de béton clair et de cuivre, piliers massifs, poutres rouges, sang au sol. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:28, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0. La capture est prise pendant l’armement, avant la frappe de 16 dégâts ; l’orbe et le cercle n’existent pas pour LE CARREAU.',
    alt: 'Capture v1.92-a : salle 5-04 — LA NEF BLANCHE (LA ROTONDE) ; au sol devant le joueur, un grand cadre carré crème 0xfff4d0 à liseré sombre ; derrière son bord droit, LE CARREAU, silhouette cubique crème à halo chaud ; d’autres espèces debout dans la salle ; barre SENTINELLE en haut ; HUD SANTÉ 100, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
  {
    id: 'v192-b',
    src: 'img/captures/v192-b.webp',
    title: 'LE HUBLOT, 41e GARDIEN DE SALLE (7-01 LE SEUIL DE CUIVRE) : BARRE « LE HUBLOT · PHASE 1 » EN HAUT, COQUE DE CUIVRE ET ANNEAU DORÉ D’ARMEMENT AU SOL',
    legend:
      'Salle de 7-01 LE SEUIL DE CUIVRE (LA PORTE DE CUIVRE, niveau 60), build v1.92.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, la barre du gardien : « LE HUBLOT », jauge rouge presque pleine, « PHASE 1 ». Elle affiche 305 / 320 PV : la fenêtre du hublot avait été cassée par le script de vérification des dégâts (70 points absorbés, puis 1,8 s de récupération à ×1,5 : 10 dégâts → 15, 320 → 305 PV), puis s’est reformée à 70 points. Au centre, très près de la caméra (environ 3 m), LE HUBLOT, 41e gardien de salle : grand modèle voxel de cuivre et de laiton (24 blocs), fenêtre centrale claire, en armement du JET DE BRAISES (0,6 s, patternCount 1) ; un large anneau doré 0xffc070 est tracé au sol autour de lui. Le bandeau rouge « FRÉNÉSIE DE SANG » est le bonus de style du jeu. Décor : salle du seuil, poutres et néons cuivre et vert d’eau, cuve et machines au fond. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:00, KILLS 0, MORTS 0. Les trois orbes du JET DE BRAISES ne sont pas encore partis au moment de la capture ; le carré 0xffc070 de LA PLAQUE DE CUIVRE n’est pas dans le cadre.',
    alt: 'Capture v1.92-b : LE HUBLOT, 41e gardien de salle, modèle voxel de cuivre et de laiton à fenêtre centrale claire, vu de très près au centre ; large anneau doré au sol autour de lui ; barre « LE HUBLOT », PHASE 1, en haut ; bandeau FRÉNÉSIE DE SANG ; HUD SANTÉ 100, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
  {
    id: 'v192-c',
    src: 'img/captures/v192-c.webp',
    title: '7-04 — LE PONT DE LAMES : LA BASCULE, 58e DISPOSITION — LE PLATEAU BAS AU PREMIER PLAN, LE FLÉAU CENTRAL ET LES DEUX CONTREPOIDS DERRIÈRE LA HERSE',
    legend:
      'Salle de 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE, niveau 63), build v1.92.0, vue à la première personne, HUD du jeu, 1440×900. Au premier plan, le plateau bas de LA BASCULE (3,4 × 0,55 × 1,3 m, à (x ; cz + 4,4)) : dalle sombre à liseré de laiton 0xffe08a, bandes de danger jaune et noir sur la tranche. Derrière, au centre, le fléau (1,8 × 2,6 × 5,2 m, à (x ; cz)) : monolithe sombre à arêtes de cuivre 0xffb050 et halo de cuivre au centre ; à gauche, le contrepoids gauche (1,3 × 1,5 × 1,5 m, à (x − 3,4 ; cz + 2,0)) à liseré d’acier 0xa8e8e0 ; à droite, le contrepoids droit (1,3 × 1,5 × 1,5 m, à (x + 3,4 ; cz − 2,0)) est le volume clair surexposé par la lampe de cuivre de la disposition. Au fond, l’enseigne « LE PONT DE LAMES » au-dessus de la herse. Le gardien du niveau, LE BATTANT (7-04), avait été éliminé par le script de vérification avant la capture pour dégager la vue : la barre du gardien n’est plus affichée et sa carte de dialogue n’est pas dans le cadre. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:11, KILLS 1, SECRETS 0/1, MORTS 0, POINTS 0 ; en haut, l’objectif du niveau « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. ». Aucun ennemi vivant n’est visible dans le cadre.',
    alt: 'Capture v1.92-c : salle 7-04 — LE PONT DE LAMES (LA BASCULE) ; au premier plan, le plateau bas à liseré de laiton et bandes de danger jaune et noir ; derrière, le fléau central sombre à arêtes de cuivre et halo ; à gauche, le contrepoids gauche à liseré d’acier ; à droite, le contrepoids droit clair et surexposé ; enseigne LE PONT DE LAMES au fond ; HUD SANTÉ 100, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
];

export const V192_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA GUEUSE — 143e ESPÈCE, 54 PV, ORBE LENTE ET LOURDE 0xd8c890 (ÉCHELLE 2,0, NON PARABLE, 8,5 m/s, 20 DÉGÂTS) APRÈS UN TÉLÉGRAPHE DE 1,4 s (ANNEAU 0xd8bc78 DE 2,0 m) : ON BOUGE',
    text:
      'enemyRoster.ts (type gueuse, vague v1.92) : 54 PV, 2,2 m/s, rayon 0,72 m, hauteur 2,10 m, headY 1,76, headR 0,34, couleur 0xd8bc78, cadavre 0x2e2618, soin 22, 555 points, chapitre 4 = L’ABÎME (fromChapter 3), première apparition en 4-04 LES CLOCHES, vague de Survie 12. enemies.ts (aiGueuse, GUEUSE_WINDUP = 1,4 s, GUEUSE_DMG = 20, GUEUSE_ORB_SPEED = 8,5 m/s, GUEUSE_ORB_COLOR = 0xd8c890, GUEUSE_ORB_SCALE = 2,0, GUEUSE_STRIKE = 0,35 s, GUEUSE_RECOVER = 0,9 s) : il garde 8 à 13 m à vue (2,2 m/s). Depuis 6 à 16 m, à vue et recharge finie, il s’arrête et télégraphie 1,4 s (anneau 0xd8bc78 de 2,0 m à ses pieds) : à la fin, une grosse orbe lente 0xd8c890 (échelle 2,0, NON parable) part vers la position de la cible à cet instant (prédiction 0, elle ne se corrige pas) à 8,5 m/s et frappe 20 dégâts. Frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. Modèle voxel GUEUSE (18 blocs, matière et halos v1.92). Placement forcé (V192_FORCED_GUEUSE) : 4-04 LES CLOCHES (33), 4-05 LE LABYRINTHE (34), 4-07 LE SILENCE (36) et 4-08 LES NOYÉS (37) à (p.x − 2,5 ; −8,5).',
  },
  {
    num: '02',
    title: 'LE CARREAU — 144e ESPÈCE, 50 PV, GÉOMÉTRIE : UN CADRE CARRÉ 0xfff4d0 DE 4,6 m DE CÔTÉ (DEMI-CÔTÉ 2,3 m), 1,2 s, 16 DÉGÂTS DANS LE CARRÉ, 0 DEHORS — JAMAIS UN CERCLE DE PLUS',
    text:
      'enemyRoster.ts (type carreau, vague v1.92) : 50 PV, 2,4 m/s, rayon 0,64 m, hauteur 2,00 m, headY 1,70, headR 0,32, couleur 0xfff4d0, cadavre 0x3a3428, soin 20, 550 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-04 LA NEF BLANCHE, vague de Survie 12. enemies.ts (aiCarreau, CARREAU_WINDUP = 1,2 s, CARREAU_HALF = 2,3 m, CARREAU_DMG = 16, CARREAU_STRIKE = 0,35 s, CARREAU_RECOVER = 0,9 s) : il garde 8 à 13 m à vue (2,4 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,2 s un cadre CARRÉ 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m) centré sur la position verrouillée au début de l’armement (lockX / lockZ) : le télégraphe est un cadre carré au sol (pool dédié salleSquares / guestSquares, 7e champ du télégraphe = 2), jamais un cercle. À la fin : 16 dégâts non parables pour toute cible dans le carré (|Δx| ≤ 2,3 m et |Δz| ≤ 2,3 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. Modèle voxel CARREAU (18 blocs, matière et halos v1.92). Placement forcé (V192_FORCED_CARREAU) : 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44), 5-08 LES MARCHES D’OR (47) et 5-09 LE SANCTUAIRE (48) à (p.x + 2,5 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE BLINDEUR — 145e ESPÈCE, 44 PV, SOUTIEN : BOUCLIER TEMPORAIRE RENFORT 18 POINTS PENDANT 8,0 s À TROIS ALLIÉS AU PLUS DANS 6,5 m, APRÈS 0,8 s D’ARMEMENT (ANNEAU 0x9ae8ff DE 3,0 m) ET 5,0 À 6,2 s DE RECHARGE — IL NE VISE JAMAIS LE JOUEUR',
    text:
      'enemyRoster.ts (type blinde, vague v1.92) : 44 PV, 2,7 m/s, rayon 0,60 m, hauteur 1,95 m, headY 1,68, headR 0,30, couleur 0x58d8f0, cadavre 0x16303a, soin 19, 550 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-02 LES GRANDS ROUAGES, vague de Survie 12. enemies.ts (aiBlinde, blindeHasTarget, applyBlindeShield, BLINDE_WINDUP = 0,8 s, BLINDE_RADIUS = 6,5 m, BLINDE_SHIELD = 18, BLINDE_SHIELD_T = 8,0 s, BLINDE_MAX = 3, BLINDE_STRIKE = 0,35 s) : il garde 9 à 15 m à vue (2,7 m/s) et ne vise jamais le joueur. Dès que sa recharge est finie et qu’un allié ordinaire vivant (hors gardien, boss, cible et sentinelle) à 6,5 m ou moins n’a pas de bouclier, il s’arrête et télégraphie 0,8 s (anneau 0x9ae8ff de 3,0 m à ses pieds). À la fin : bouclier temporaire (champ renfort) de 18 points pendant 8,0 s à trois alliés au plus dans 6,5 m (anneau doré 0xffe070 sous chacun) ; un renfort déjà actif n’est pas remplacé. Frappe 0,35 s, recharge 5,0 à 6,2 s. Modèle voxel BLINDE (18 blocs, matière et halos v1.92). Placement forcé (V192_FORCED_BLINDEUR) : 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x + 2,4 ; −8,5) (mêmes niveaux que LE LAMINOIR, choisis pour leurs faibles effectifs forcés).',
  },
  {
    num: '04',
    title: 'LE HUBLOT — 41e GARDIEN DE SALLE, 7-01 LE SEUIL DE CUIVRE, CHAPITRE 7, 320 PV, TYPE ZONE (ZONE + TIR) : UNE FENÊTRE À CASSER (70 POINTS), PUIS 1,8 s DE COQUE OUVERTE À ×1,5 ; LA PLAQUE DE CUIVRE (CARRÉ 0xffc070 DE 4,4 m DE CÔTÉ, 1,2 s, 16 DÉGÂTS) ET LE JET DE BRAISES (0,6 s, TROIS ORBES PARABLES 0xffc070, 8 DÉGÂTS, 12 m/s)',
    text:
      'bossData.ts (ROOM_BOSSES, id hublot) : LE HUBLOT, sous-titre « La fenêtre du foyer », 41e et dernière entrée de ROOM_BOSSES, 10e gardien du chapitre 7 LA PORTE DE CUIVRE (champ chapter = 6, indice 0), niveau 60 = 7-01 LE SEUIL DE CUIVRE (seul niveau du chapitre 7 qui n’avait pas de gardien), 320 PV, type zone (attackTypes zone et tir), soin +40 PV, code coop 41, musée 41/41. enemies.ts (aiSalleHublot, HUBLOT_WINDOW = 70, HUBLOT_RECOVER = 1,8 s, HUBLOT_PLAQUE_HALF = 2,2 m, HUBLOT_PLAQUE_DMG = 16, HUBLOT_PLAQUE_WINDUP = 1,2 s, HUBLOT_JET_WINDUP = 0,6 s, HUBLOT_ORB_DMG = 8, HUBLOT_ORB_SPEED = 12 m/s, HUBLOT_STRIKE = 0,35 s, variante 41 « hublot », HUBLOT_BOSS) : FENÊTRE À CASSER — hors récupération, la coque reste fermée et tous les coups sont absorbés par le hublot (70 points, takeDamage) ; quand il tombe à zéro, le hublot se brise, la coque s’ouvre 1,8 s (state recover, dégâts ×1,5, anneau doré 1,5 → 2,5 m), puis le hublot se reforme à 70 points. DEUX ATTAQUES en alternance (patternCount 0 puis 1) : LA PLAQUE DE CUIVRE — 1,2 s d’armement, un cadre CARRÉ 0xffc070 de 4,4 m de côté (demi-côté 2,2 m) centré sur la position verrouillée, 16 dégâts non parables dans le carré (|Δx| ≤ 2,2 m, |Δz| ≤ 2,2 m, |Δy| < 2,6 m) ; LE JET DE BRAISES — 0,6 s d’armement, puis trois orbes parables 0xffc070 (8 dégâts chacune, 12 m/s) en éventail (écart latéral ±0,24), parables et renvoyables à la parade. Frappe 0,35 s, recharge 2,0 à 2,8 s, garde 8 à 13 m à 0,5 × vitesse des gardiens (CFG.salle.speed). Modèle voxel HUBLOT_BOSS (24 blocs, cuivre et laiton, fenêtre claire, lumière et halos v1.92). En coop, l’hôte calcule pour tous. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LA BASCULE — 58e DISPOSITION : FLÉAU 1,8 × 2,6 × 5,2 m AU CENTRE, DEUX CONTREPOIDS 1,3 × 1,5 × 1,5 m EN DIAGONALE (x − 3,4 ; cz + 2,0 ET x + 3,4 ; cz − 2,0), PLATEAU BAS 3,4 × 0,55 × 1,3 m À (x ; cz + 4,4), CIRCULATION EN S, EN 7-04 LE PONT DE LAMES',
    text:
      'level/level.ts (RoomLayout bascule, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 63, layoutBlocks, dressV192Layout), levels.ts (ROOM_LAYOUT_COUNT = 58) : 58e disposition, LA BASCULE. Quatre volumes SOLIDES derrière la herse, centre à z = cz = −0,58 l : le fléau (1,8 m de large, 2,6 m de haut, 5,2 m de long) à (x ; cz) ; le contrepoids gauche (1,3 × 1,5 × 1,5 m) à (x − 3,4 ; cz + 2,0) ; le contrepoids droit (1,3 × 1,5 × 1,5 m) à (x + 3,4 ; cz − 2,0) ; le plateau bas (3,4 × 0,55 × 1,3 m) à (x ; cz + 4,4). Quatre blocs SOLIDES. Circulation en S : on entre par un côté du fléau, on passe entre le fléau et le contrepoids (1,85 m de jour), puis on ressort de l’autre côté ; en 7-04 (salle de 11 m), le passage extérieur entre chaque contrepoids et le mur fait 1,45 m (1,0 m libre pour le rayon joueur de 0,45 m). Le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV192Layout) : liserés de cuivre 0xffb050 sur le fléau et de laiton 0xffe08a sur le plateau, liserés d’acier 0xa8e8e0 sur les deux contrepoids, trois halos de cuivre, brume basse d’acier, une lampe pulsée de cuivre — kits existants, aucun shader neuf. Utilisée en 7-04 LE PONT DE LAMES (63) seulement, qui quitte LES CONDUITES (restées en 6-03 LA CHAUDIÈRE, 53). Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) : tous les points clés sont atteignables, aucun bloc ne s’interpénètre. 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE v1.92 — LAITON ENVIRONNEMENT 1,45 → 1,50, DEUX LISERÉS DE CUIVRE SUR LES FLANCS DE LA CAISSE DE LA VOIE (3-02), HALOS ET LUMIÈRES DES TROIS NOUVEAUX ENNEMIS, DE LE HUBLOT ET DE LA BASCULE : MÊMES TEINTES, MÊMES FORMES, AUCUN CHIFFRE DE GAMEPLAY',
    text:
      'level/level.ts (SURFACE_PBR, commentaire v1.92) : laiton (brass) environnement 1,45 → 1,50 — rugosité (0,20), métallicité (0,95), relief (0,16) et teintes sans changement. Décor existant amélioré sans rien retirer : dans dressV191Layout (LA VOIE, 3-02 LES BRAISES seulement), deux liserés de cuivre 0xffb050 sont ajoutés sur les flancs de la caisse du wagonnet (x ± 1,21 ; y 1,02 ; 3,0 m de long). Nouveaux venus : LA GUEUSE, LE CARREAU et LE BLINDEUR reçoivent leurs entrées FAMILY_GLOW, leurs halos dans le modèle voxel et dans les sprites (NORMAL_GLOW) ; LE HUBLOT reçoit son corps et son halo teintés (2,3 / 1,6 / 1,0 et 2,6 / 1,8 / 1,1) et ses halos dans HUBLOT_BOSS ; LA BASCULE (dressV192Layout) allume ses liserés, trois halos, une brume basse et une lampe pulsée de cuivre, comme les autres dispositions. Aucune lumière ajoutée hors de LA BASCULE, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay touché. La 6-06 LE CARILLON (55) garde son décor et son tirage (passe v1.87 inchangée). La passe v1.91 (acier, carrelage d’acier, lampe de LA VOIE) et les précédentes restent en place. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.92 : LE HUBLOT passe par le même chemin générique que les 40 autres gardiens (valeur de variante 41 dans le snapshot, télégraphes au sol dans tg, hôte qui calcule pour tous) et les trois espèces par celui des espèces ordinaires. Aucune mesure de trame n’est publiée pour la v1.92 ; dernier relevé réel : v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro, #render-perf-v180-table).',
  },
];
