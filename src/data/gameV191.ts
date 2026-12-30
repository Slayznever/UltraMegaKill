// v1.91.0 : trois nouvelles espèces (LE RÂLE 140e, L’UNIQUE 141e, LE LAMINOIR 142e ; 139 → 142),
// un 40e gardien de salle (LA TUYÈRE, 3-10 CŒUR DU FOUR, 320 PV, type zone, soin +40 PV, code coop 40 ;
// musée 39/39 → 40/40), une 57e disposition de salle (LA VOIE, 3-02 LES BRAISES ; 3-02 quitte L’AMPHITHÉÂTRE,
// qui reste en 2-05 ARCHIVES FROIDES) et une passe visuelle légère (acier et carrelage d’acier un peu plus
// réfléchissants, lampe pulsée de cuivre de LA VOIE).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, aucun décor n’est retiré, aucune lampe ni appel de dessin ajouté
// hors de LA VOIE (une seule lampe pulsée, comme les autres dispositions).
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Captures 1440×900 avec le HUD du jeu ; légendes à relire sur les images avant publication.

export interface V191Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V191_SHOTS: V191Shot[] = [
  {
    id: 'v191-a',
    src: 'img/captures/v191-a.webp',
    title: '4-03 — LE LAC NOIR : LE RÂLE (140e ESPÈCE) DE FACE AU VISEUR, À ENVIRON 5 m — BANDEAU 4-03 — LE LAC NOIR / BLACK LAKE · LE CIRQUE',
    legend:
      'Salle de 4-03 LE LAC NOIR (L’ABÎME, niveau 32), build v1.91.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, bandeau de niveau : « 4-03 — LE LAC NOIR » et sous-titre « BLACK LAKE · LE CIRQUE ». Au centre, au viseur, LE RÂLE (140e espèce), de face, à environ 5 m : silhouette cubique voilée violette, capuche sombre, visage pâle luisant, bras le long du corps. C’est le seul ennemi vivant de la salle (KILLS 9 : les autres espèces ont été tuées avant la capture). Décor : sol sombre à lignes magenta et traînées violettes, murs à panneaux étoilés, plafond à poutres sombres et néons cyan, orange et violets, panneaux clairs et enseigne de la porte au fond. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style SUPREME, TEMPS 0:01, KILLS 9 · SECRETS 0/1, MORTS 0, POINTS 790 ; en bas, message du carnet de chasse : objectif et titre « CHASSEUR VIOLET » débloqués ; en haut au centre, consigne « TROUVE L’ORDRE DES SCEAUX — CHAQUE ERREUR ROMPT LA SÉQUENCE ». La capture est prise pendant l’armement d’une des trois frappes du RÂLE ; le disque violet 0x9a8cff de 3,0 m n’est pas dans le cadre : il est centré sur la position du joueur, sous la caméra.',
    alt: 'Capture v1.91-a : salle 4-03 — LE LAC NOIR (BLACK LAKE · LE CIRQUE) ; au centre, au viseur, LE RÂLE, silhouette cubique voilée violette à capuche sombre et visage pâle luisant, de face à environ 5 m ; bandeau 4-03 — LE LAC NOIR en haut ; sol sombre à lignes magenta, néons cyan et orange au plafond ; HUD SANTÉ 100, BRAS FEEDBACKER, REVOLVER PIERCER, style SUPREME.',
  },
  {
    id: 'v191-b',
    src: 'img/captures/v191-b.webp',
    title: 'LA TUYÈRE, 40e GARDIEN DE SALLE, PENDANT SON ENTRÉE : DIALOGUE « LA TUYÈRE — LA GUEULE DU FOUR », 320 PV · TYPE ZONE · SOIN +40 PV, ET MODÈLE À COURONNE DE TROIS LUMIÈRES JAUNES',
    legend:
      'Salle de 3-10 CŒUR DU FOUR (LA FOURNAISE, niveau 29), build v1.91.0, vue à la première personne, HUD du jeu, 1440×900. Au centre, LA TUYÈRE, 40e gardien de salle, de face, pendant son entrée : grand modèle voxel brun-rouge et cuivre, couronne de trois lumières jaunes, large bouche carrée à anneau cuivré et cœur rouge, deux lueurs pâles sur les flancs. Cartouche de dialogue en surimpression : « LA TUYÈRE — LA GUEULE DU FOUR » puis « 320 PV · TYPE ZONE · SOIN +40 PV » ; ligne du bas : « LA TUYÈRE — BOSS DE SALLE · LA HERSE TOMBE ». D’autres espèces sont encore debout dans la salle : à gauche, un ennemi bleu à tête jaune et un ennemi jaune pâle ; à droite, un ennemi vert à panneau clair et des éclats orange. Décor : sol de lave rouge à veines orange, murs de lave sombre, poutres et néons jaune-orange, caisses et panneaux au fond. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:01, KILLS 0 · SECRETS 0/1, MORTS 0, POINTS 0 ; en haut au centre, consigne « ACTIVE LES SCEAUX DANS L’ORDRE : BLEU — JAUNE — ROUGE ». La capture montre le modèle et le dialogue ; ni le cône 0xff9a40, ni les trois orbes 0xffb050, ni la barre du gardien ne sont dans le cadre.',
    alt: 'Capture v1.91-b : LA TUYÈRE, 40e gardien de salle, modèle voxel brun-rouge et cuivre à couronne de trois lumières jaunes et large bouche carrée à cœur rouge, de face au centre ; dialogue LA TUYÈRE — LA GUEULE DU FOUR, 320 PV · TYPE ZONE · SOIN +40 PV ; ligne LA TUYÈRE — BOSS DE SALLE · LA HERSE TOMBE ; sol de lave rouge, néons jaune-orange ; HUD SANTÉ 100, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE.',
  },
  {
    id: 'v191-c',
    src: 'img/captures/v191-c.webp',
    title: '3-02 — LES BRAISES : LA VOIE, 57e DISPOSITION — LE WAGONNET DE FONTE, SES QUATRE ROUES ET SES DEUX RAILS SOUS LE BANDEAU 3-02 — LES BRAISES / EMBERS · LA VOIE',
    legend:
      'Salle de 3-02 LES BRAISES (LA FOURNAISE, niveau 21), build v1.91.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, bandeau de niveau : « 3-02 — LES BRAISES » et sous-titre « EMBERS · LA VOIE » ; en bas : « NIVEAU 3-02 — LES BRAISES ». Au centre, la 57e disposition LA VOIE, posée derrière la herse : la caisse centrale du wagonnet (2,4 m de large, 1,4 m de haut, 3,4 m de long), sombre, à faces lisses et dessus cuivré éclairé par une lampe jaune ; de chaque côté, des roues basses cubiques sombres à dessus clair ; devant, les deux rails clairs à bandes de danger jaune et noir, parallèles, qui dépassent devant la face avant. Décor : salle de lave rouge à veines orange, poutres sombres, néons jaune-orange, caisses et panneaux à droite, porte à cadre orange et enseigne au fond. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, style DESTRUCTIVE, TEMPS 0:00, KILLS 0 · SECRETS 0/1, MORTS 0, POINTS 6. Aucun ennemi n’est visible dans le cadre.',
    alt: 'Capture v1.91-c : salle 3-02 — LES BRAISES (EMBERS · LA VOIE) ; au centre, LA VOIE : caisse centrale sombre à dessus cuivré, roues basses cubiques de chaque côté, deux rails clairs à bandes de danger jaune et noir devant ; bandeau 3-02 — LES BRAISES / EMBERS · LA VOIE ; sol de lave rouge à veines orange ; HUD SANTÉ 100, style DESTRUCTIVE.',
  },
];

export const V191_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE RÂLE — 140e ESPÈCE, 46 PV, RAFALE DE TROIS DISQUES 0x9a8cff DE 3,0 m RE-VERROUILLÉS (0,6 s CHACUN, 10 DÉGÂTS) : CHAQUE DISQUE SE VERROUILLE SUR TA POSITION AU DÉBUT DE SA PROPRE FRAPPE',
    text:
      'enemyRoster.ts (type rale, vague v1.91) : 46 PV, 2,8 m/s, rayon 0,62 m, hauteur 1,98 m, headY 1,72, headR 0,30, couleur 0x9a8cff, cadavre 0x241c4a, soin 20, 545 points, chapitre 4 = L’ABÎME (fromChapter 3), première apparition en 4-02 LES FOSSES, vague de Survie 12. enemies.ts (aiRale, RALE_R, RALE_DMG, RALE_WINDUP, RALE_HITS, RALE_STRIKE, RALE_RECOVER) : il garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et enchaîne TROIS frappes de 0,6 s (RALE_WINDUP) chacune : à chaque frappe, un disque violet 0x9a8cff de rayon FIXE 3,0 m (RALE_R) est centré sur ta position au début de CETTE frappe (lockX / lockZ re-verrouillés à chaque frappe, RALE_HITS = 3). À la fin de chaque 0,6 s : 10 dégâts non parables (RALE_DMG) pour toute cible dans le disque (≤ 3,0 m, |Δy| < 2,6 m). Après la 3e frappe : frappe 0,35 s (RALE_STRIKE), récupération 0,9 s (RALE_RECOVER), recharge 2,6 à 3,4 s. Modèle voxel RALE (18 blocs). Placement forcé (V191_FORCED_RALE) : 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L’ABÎME (39) à (p.x + 3,8 ; −8,5).',
  },
  {
    num: '02',
    title: 'L’UNIQUE — 141e ESPÈCE, 48 PV, ISOLEMENT : SON DISQUE 0xffb8d8 DE 3,0 m (1,0 s, 13 DÉGÂTS) NE FRAPPE QUE S’IL EST SEUL — AUCUN AUTRE ENNEMI ORDINAIRE À 6,0 m OU MOINS DE LUI',
    text:
      'enemyRoster.ts (type unique, vague v1.91) : 48 PV, 2,6 m/s, rayon 0,60 m, hauteur 1,90 m, headY 1,66, headR 0,30, couleur 0xffb8d8, cadavre 0x3a1c2e, soin 19, 550 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-02 LES COLONNES, vague de Survie 12. enemies.ts (aiUnique, UNIQUE_R, UNIQUE_MATE, UNIQUE_DMG, UNIQUE_WINDUP, UNIQUE_STRIKE, UNIQUE_RECOVER) : il garde 8 à 13 m à vue (2,6 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (UNIQUE_WINDUP) un disque rose 0xffb8d8 de rayon FIXE 3,0 m (UNIQUE_R) centré sur ta position au début de l’armement. À la fin : le disque frappe 13 dégâts non parables (UNIQUE_DMG) dans le disque (≤ 3,0 m, |Δy| < 2,6 m) SEULEMENT s’il est SEUL : aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui (UNIQUE_MATE) à cet instant (hors gardien de salle, boss, cible et sentinelle). Sinon le cercle s’éteint sans dégât. Frappe 0,35 s (UNIQUE_STRIKE), récupération 0,9 s (UNIQUE_RECOVER), recharge 2,6 à 3,4 s. Modèle voxel UNIQUE (18 blocs). Placement forcé (V191_FORCED_UNIQUE) : 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x + 0,7 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE LAMINOIR — 142e ESPÈCE, 52 PV, LE LAMINAGE : CÔNE DIRECTIONNEL VERROUILLÉ 0x8cf0c0 DE 7,0 m ET 60° (1,0 s, 13 DÉGÂTS) — SÛR DERRIÈRE OU SUR LES CÔTÉS',
    text:
      'enemyRoster.ts (type laminoir, vague v1.91) : 52 PV, 2,9 m/s, rayon 0,66 m, hauteur 2,06 m, headY 1,76, headR 0,32, couleur 0x8cf0c0, cadavre 0x183038, soin 21, 560 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-02 LES GRANDS ROUAGES, vague de Survie 12. enemies.ts (aiLaminoir, LAMINOIR_R, LAMINOIR_HALF, LAMINOIR_DMG, LAMINOIR_WINDUP, LAMINOIR_STRIKE, LAMINOIR_RECOVER) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête, verrouille la direction qui va de lui à ta position au début de l’armement (coneDirX / coneDirZ), et télégraphie 1,0 s (LAMINOIR_WINDUP) un cône vert d’eau 0x8cf0c0 de 7,0 m (LAMINOIR_R) et de 60° (demi-angle 30°) tracé au sol par un éventail de neuf cercles. À la fin : 13 dégâts non parables (LAMINOIR_DMG) à toute cible dans le cône (≤ 7,0 m de lui, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Frappe 0,35 s (LAMINOIR_STRIKE), récupération 0,9 s (LAMINOIR_RECOVER), recharge 2,6 à 3,4 s. Modèle voxel LAMINOIR (18 blocs). Placement forcé (V191_FORCED_LAMINOIR) : 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x − 2,2 ; −8,5).',
  },
  {
    num: '04',
    title: 'LA TUYÈRE — 40e GARDIEN DE SALLE, 3-10 CŒUR DU FOUR, CHAPITRE 3, 320 PV, TYPE ZONE : LE JET DE TUYÈRE, CÔNE 0xff9a40 DE 6,5 m ET 60° (1,2 s, 15 DÉGÂTS) PUIS TROIS ORBES PARABLES 0xffb050 (0,55 s, 8 DÉGÂTS CHACUNE, 14 m/s)',
    text:
      'bossData.ts (ROOM_BOSSES, id tuyere) : LA TUYÈRE, sous-titre « La gueule du four », 40e et dernière entrée de ROOM_BOSSES, 6e gardien du chapitre 3 LA FOURNAISE (champ chapter = 2, indice 0), niveau 29 = 3-10 CŒUR DU FOUR, 320 PV, type zone, soin +40 PV, code coop 40, musée 40/40. enemies.ts (aiSalleTuyere, TUYERE_CONE_R, TUYERE_CONE_HALF, TUYERE_DMG, TUYERE_WINDUP, TUYERE_VOLLEY_WINDUP, TUYERE_ORB_DMG, TUYERE_ORB_SPEED, TUYERE_STRIKE, TUYERE_RECOVER, variante 40 « tuyere », TUYERE_BOSS) : coque fermée hors récupération — tous les coups ricochent (takeDamage) ; en récupération la coque est ouverte et les dégâts sont multipliés par 1,5. Une attaque à deux temps, LE JET DE TUYÈRE : armement 1,2 s (TUYERE_WINDUP) ; la direction est verrouillée au début de l’armement (de LA TUYÈRE vers ta position, lockX / lockZ) et un cône cuivre 0xff9a40 de 6,5 m (TUYERE_CONE_R) et de 60° (demi-angle 30°) est tracé au sol par un éventail de neuf cercles. À la fin des 1,2 s : 15 dégâts non parables (TUYERE_DMG) dans le cône (≤ 6,5 m de lui, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Second temps : la tuyère s’arme 0,55 s (TUYERE_VOLLEY_WINDUP) puis tire TROIS orbes parables 0xffb050 (8 dégâts, 14 m/s), en éventail, parables et renvoyables à la parade. Frappe 0,35 s (TUYERE_STRIKE), récupération 1,4 s (TUYERE_RECOVER : coque ouverte, dégâts ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 2,0 à 2,8 s. Modèle voxel TUYERE_BOSS (24 blocs). À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LA VOIE — 57e DISPOSITION : WAGONNET DE FONTE 2,4 × 1,4 × 3,4 m AU CENTRE, QUATRE ROUES 0,9 × 0,9 × 0,9 m À x ± 1,7 m, DEUX RAILS 0,3 × 0,12 × 1,56 m, PASSAGES LATÉRAUX DE 3,35 m, EN 3-02 LES BRAISES',
    text:
      'level/level.ts (RoomLayout voie, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV191Layout), levels.ts (ROOM_LAYOUT_COUNT = 57) : 57e disposition, LA VOIE. Un wagonnet de fonte posé derrière la herse, centre à z = −0,58 l : une caisse centrale de 2,4 m de large, 1,4 m de haut et 3,4 m de long ; quatre roues de 0,9 × 0,9 × 0,9 m dont les centres sont à x ± 1,7 m et z = cz ± 1,2 m (faces intérieures à 1,25 m du centre, 5 cm après la caisse : aucun bloc ne s’interpénètre) ; deux rails de 0,3 × 0,12 × 1,56 m à x ± 0,7 m, à z = cz + 2,5 m (2 cm devant la face avant de la caisse). Sept blocs SOLIDES au total. Les passages latéraux entre chaque roue et le mur restent libres (3,35 m en 3-02, salle de 11 m) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV191Layout) : liseré de cuivre 0xffb050 sur le dessus de la caisse, liseré d’acier 0xa8e8e0 sur les moyeux des quatre roues et sur les deux rails, halos, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf. Utilisée en 3-02 LES BRAISES (21, ex-AMPHITHÉÂTRE, qui reste en 2-05 ARCHIVES FROIDES, 14). Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) : tous les points clés sont atteignables, aucun bloc ne s’interpénètre. 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE v1.91 — ACIER ET CARRELAGE D’ACIER UN PEU PLUS RÉFLÉCHISSANTS (ENVIRONNEMENT 1,32 → 1,36 ET 1,25 → 1,30), LAMPE PULSÉE DE CUIVRE DE LA VOIE : MÊMES TEINTES, MÊMES FORMES, AUCUN CHIFFRE DE GAMEPLAY',
    text:
      'level/level.ts (SURFACE_PBR, commentaire v1.91) : acier (steel) environnement 1,32 → 1,36 ; carrelage d’acier (tile) environnement 1,25 → 1,30 — rugosité, métallicité, relief et teintes inchangés. Dans la nouvelle disposition LA VOIE seulement, dressV191Layout allume les liserés de cuivre et d’acier et une lampe pulsée de cuivre (kits existants, comme les autres dispositions) ; aucune lumière ajoutée ailleurs, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay touché. La passe v1.90 (rouille, balisage, braise) et la passe v1.89 restent en place. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.91 : le gardien LA TUYÈRE passe par le même chemin générique que les 39 autres gardiens (valeur de variante 40 dans le snapshot, télégraphes au sol dans tg, hôte qui calcule pour tous). Aucune mesure de trame n’est publiée pour la v1.91 ; dernier relevé réel : v1.80.',
  },
];
