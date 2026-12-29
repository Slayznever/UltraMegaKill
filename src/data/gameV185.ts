// v1.85.0 : trois nouvelles espèces (LA RANCUNE 122e, LA DÎME 123e, LE CORTÈGE 124e ; 121 → 124),
// un 34e gardien de salle (LE NOYAU, 6-10 LE CŒUR DE LA MACHINE, 316 PV, soin +40 PV, code coop 34 ;
// musée 33/33 → 34/34), une 51e disposition de salle (LE CARREFOUR, 6-05 L'HORLOGE MÈRE et 7-07 LE LABYRINTHE D'ÉTAIN ;
// LE CHAS reste en 7-08 seulement) et une passe de lisibilité des salles sombres (ambiances 8 à 11 : lampe locale,
// contraste des silhouettes ×1,22, télégraphes au sol à opacité 1 avec liseré sombre).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n'est modifié : la passe de lisibilité
// ne touche ni au gameplay ni aux collisions, et aucun décor n'est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures écrites après ouverture des images (captures 1440×900 avec le HUD du jeu).

export interface V185Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V185_SHOTS: V185Shot[] = [
  {
    id: 'v185-a',
    src: 'img/captures/v185-a.webp',
    title: '5-03 LE CHŒUR DE MARBRE — LA RANCUNE DANS L’ENCADREMENT ROUGE',
    legend:
      'LA RANCUNE, silhouette voxel rose à bicorne et plumet, debout dans l’encadrement rouge de la salle, sous le réticule ; au premier plan, l’anneau rose 0xff4a7a à liseré sombre de 3,0 m du cercle verrouillé, au sol autour du joueur (armement 1,0 s). HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, consigne ACTIVE LES SCEAUX DANS L’ORDRE : TURQUOISE → ROSE → JAUNE, NIVEAU 5-03 — LE CHŒUR DE MARBRE.',
    alt: 'Capture de jeu : LA RANCUNE, silhouette rose, dans l’encadrement rouge de la salle de 5-03 LE CHŒUR DE MARBRE, anneau rose au sol au premier plan, santé 100.',
  },
  {
    id: 'v185-b',
    src: 'img/captures/v185-b.webp',
    title: '6-10 LE CŒUR DE LA MACHINE — LE NOYAU, PHASE 1',
    legend:
      'LE NOYAU, bloc-machine cyan et jaune à cœur lumineux sur socle de fonte, de face dans l’arène sombre ; en haut, barre rouge pleine « LE NOYAU · PHASE 1 » ; au centre, le dialogue « LE NOYAU — LE CŒUR SOUS SCELLÉS » et « 316 PV · TYPE ZONE · SOIN +40 PV » ; au sol devant le joueur, l’anneau orange 0xff7a3a à liseré sombre de 1,8 m du COURT-CIRCUIT ; en bas, « LE NOYAU — BOSS DE SALLE · LA HERSE TOMBE ». HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER.',
    alt: 'Capture de jeu : LE NOYAU, bloc-machine cyan et jaune à cœur lumineux, barre LE NOYAU PHASE 1, anneau orange du COURT-CIRCUIT au sol, santé 100.',
  },
  {
    id: 'v185-c',
    src: 'img/captures/v185-c.webp',
    title: '6-05 L’HORLOGE MÈRE — LE CARREFOUR',
    legend:
      'LE CARREFOUR : allée centrale de 3,0 m au sol rouge et lignes cyan, bordée par les deux rangées de deux blocs bas sombres — liserés cyan 0x8ce8d0 sur la rangée avant, cuivre 0xffb050 sur la rangée arrière, plots de laiton aux angles intérieurs ; au fond, la porte-rouage dorée. HUD : SANTÉ 100, DASH, FEEDBACKER, REVOLVER PIERCER, consigne TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS., NIVEAU 6-05 — L’HORLOGE MÈRE.',
    alt: 'Capture de jeu : LE CARREFOUR de 6-05 L’HORLOGE MÈRE, allée centrale bordée de deux rangées de blocs bas à liserés cyan et cuivre, porte-rouage dorée au fond, santé 100.',
  },
];

export const V185_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA RANCUNE — 122e ESPÈCE, 47 PV, CERCLE ROSE 0xff4a7a DE 3,0 m VERROUILLÉ : 1,0 s, 13 DÉGÂTS SEULEMENT SI TU L’AS BLESSÉE PENDANT L’ARMEMENT',
    text:
      'enemyRoster.ts (type rancune, vague v1.85) : 47 PV, 3,1 m/s, rayon 0,64 m, hauteur 2,04 m, headY 1,76, headR 0,32, couleur 0xff4a7a, cadavre 0x4a1828, soin 21, 555 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-03 LE CHŒUR DE MARBRE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiRancune) : elle garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s (RANCUNE_WINDUP) un cercle rose 0xff4a7a à liseré sombre de rayon FIXE 3,0 m (RANCUNE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu l’as blessée pendant l’armement (drapeau v185Hit, posé dans takeDamage dès qu’elle reçoit un coup, corps à corps ou à distance, coéquipier compris) : 13 dégâts non parables (RANCUNE_DMG). Ne pas la toucher : aucun dégât, même dans le cercle. À la frappe : anneau rose de 3,0 m au point verrouillé, vapeur, étincelles, son « slam ». Frappe 0,35 s (RANCUNE_STRIKE), récupération 0,9 s (RANCUNE_RECOVER), recharge 2,8 à 3,6 s. Placement forcé (V185_FORCED_RANCUNE) : 5-03 LE CHŒUR DE MARBRE (42), 6-10 LE CŒUR DE LA MACHINE (59) et 7-02 LES PASSAGES (61) à (p.x + 1,8 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA DÎME — 123e ESPÈCE, 46 PV, CERCLE OR PÂLE 0xffe066 DE 3,2 m VERROUILLÉ : 1,05 s, 15 DÉGÂTS SEULEMENT SI TES PV ONT AUGMENTÉ PENDANT L’ARMEMENT',
    text:
      'enemyRoster.ts (type dime, vague v1.85) : 46 PV, 3,0 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,74, headR 0,32, couleur 0xffe066, cadavre 0x4a3c14, soin 20, 550 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-02 LES COLONNES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiDime) : elle garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,05 s (DIME_WINDUP) un cercle or pâle 0xffe066 à liseré sombre de rayon FIXE 3,2 m (DIME_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET que tes PV ont augmenté depuis le début de l’armement (soin, gorgée de sang, élimination : health > gHeal0, mémorisé à l’armement) : 15 dégâts non parables (DIME_DMG). Sans soin pendant l’armement : aucun dégât, même dans le cercle. En coop, la condition est lue sur les PV du joueur de l’hôte ; le coéquipier dans le cercle est frappé quand elle est remplie. À la frappe : anneau or pâle de 3,2 m au point verrouillé, vapeur, étincelles, son « slam ». Frappe 0,35 s (DIME_STRIKE), récupération 0,9 s (DIME_RECOVER), recharge 2,8 à 3,6 s. Placement forcé (V185_FORCED_DIME) : 5-02 LES COLONNES (41), 6-04 LE CONVOYEUR CÉLESTE (53) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 1,9 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE CORTÈGE — 124e ESPÈCE, 49 PV, CERCLE CYAN 0x5ac8ff DE 3,2 m VERROUILLÉ : 1,05 s, 15 DÉGÂTS SEULEMENT SI UN AUTRE ENNEMI ORDINAIRE VIVANT EST À 8,0 m OU MOINS',
    text:
      'enemyRoster.ts (type cortege, vague v1.85) : 49 PV, 2,9 m/s, rayon 0,66 m, hauteur 2,08 m, headY 1,78, headR 0,32, couleur 0x5ac8ff, cadavre 0x183848, soin 21, 560 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-07 LE TRÔNE VIDE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiCortege) : il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (CORTEGE_WINDUP) un cercle cyan 0x5ac8ff à liseré sombre de rayon FIXE 3,2 m (CORTEGE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,05 s, il ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET qu’un AUTRE ennemi ordinaire vivant (hors salle, boss, cible et sentinelle, |Δy| < 3,0 m) se trouve à 8,0 m ou moins de lui (CORTEGE_MATE) : 15 dégâts non parables (CORTEGE_DMG). Seul : aucun dégât, même dans le cercle. À la frappe : anneau cyan de 3,2 m au point verrouillé, vapeur, étincelles, son « slam ». Frappe 0,35 s (CORTEGE_STRIKE), récupération 0,9 s (CORTEGE_RECOVER), recharge 2,8 à 3,6 s. Placement forcé (V185_FORCED_CORTEGE) : 5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57) et 7-09 LE GRAND PASSAGE (68) à (p.x + 8,9 ; −8,5).',
  },
  {
    num: '04',
    title: 'LE NOYAU — 34e GARDIEN DE SALLE, 6-10 LE CŒUR DE LA MACHINE, CHAPITRE 6 LA MACHINE-MONDE, 316 PV : COQUE FERMÉE, LE COURT-CIRCUIT ET LES DEUX PÔLES EN ALTERNANCE',
    text:
      'bossData.ts (ROOM_BOSSES, id noyau) : LE NOYAU, sous-titre « Le cœur sous scellés », 34e entrée de ROOM_BOSSES, 6e gardien du chapitre 6 (champ chapter = 5, indice 0), niveau 59 = 6-10 LE CŒUR DE LA MACHINE, 316 PV, type zone, soin +40 PV, code coop 34, musée 34/34. enemies.ts (aiSalleNoyau, noyauCross) : COQUE FERMÉE — invulnérable hors récupération, tous les coups ricochent (takeDamage). Il garde 8 à 13 m à 0,5 × la vitesse de CFG.salle et orbite ; deux attaques ALTERNÉES (nextAtk : la première est LE COURT-CIRCUIT, puis LES DEUX PÔLES, puis on recommence). LE COURT-CIRCUIT : armement 1,0 s (NOYAU_CROSS_WINDUP), quatre cercles orange 0xff7a3a à liseré sombre de rayon 1,8 m (NOYAU_CROSS_R) centrés à 3,6 m (NOYAU_CROSS_DIST) du point verrouillé, en croix : deux sur l’axe gardien → point verrouillé et deux sur sa perpendiculaire ; à la fin, 14 dégâts non parables (NOYAU_CROSS_DMG) si tu es dans l’un des quatre cercles (|Δy| < 2,6 m) — le centre de la croix est sûr. LES DEUX PÔLES : armement 1,1 s (NOYAU_POLES_WINDUP), deux cercles cyan 0x7ae0ff à liseré sombre de rayon 2,8 m (NOYAU_POLES_R), l’un au point verrouillé et l’autre sur le gardien ; à la fin, 15 dégâts non parables (NOYAU_POLES_DMG) si tu es dans l’un des deux cercles (|Δy| < 2,6 m). Frappe 0,35 s (NOYAU_STRIKE). Récupération 1,6 s (NOYAU_RECOVER) : la coque s’ouvre, TOUS les coups portent sans multiplicateur, anneau doré 0xffe08a de 1,5 à 2,5 m — c’est la seule fenêtre de dégâts. Recharge 1,5 à 2,0 s. Modèle voxel NOYAU_BOSS et pool de rendu noyauVis. À sa mort : la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LE CARREFOUR — 51e DISPOSITION : QUATRE BLOCS BAS DE 1,1 m AUTOUR D’UNE ALLÉE DE 3,0 m, EN 6-05 L’HORLOGE MÈRE ET 7-07 LE LABYRINTHE D’ÉTAIN ; LE CHAS RESTE EN 7-08',
    text:
      'level/level.ts (RoomLayout carrefour, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV185Layout), levels.ts (ROOM_LAYOUT_COUNT = 51) : 51e disposition, LE CARREFOUR. Quatre blocs SOLIDES bas de 1,1 m (sy 1,1), en deux rangées de deux de part et d’autre d’une allée centrale : x ± 2,9 m, sx 2,8 m → allée libre de 3,0 m (x − 1,5 à x + 1,5) ; rangée avant à z = −0,52 l, rangée arrière à z = −0,78 l, sz = min(3,8 ; 0,14 l) : une allée transversale libre entre les deux rangées et au moins 2,6 m derrière le bord avant pour la herse et l’arène du gardien. Décor non solide (dressV185Layout) : liserés cyan 0x8ce8d0 sur la rangée avant, cuivre 0xffb050 sur la rangée arrière, plots de laiton aux angles intérieurs, halos, brume basse, deux arcs et une lampe — acier et kits existants, aucun shader neuf. Utilisée en 6-05 L’HORLOGE MÈRE (54, ex-TURBINES) et 7-07 LE LABYRINTHE D’ÉTAIN (66, ex-CHAS). 7-08 LA FORGE DES PORTES (67) garde LE CHAS : LE CHAS ne sort plus qu’en 7-08 (gameLayouts.ts). La 6-06 LE CARILLON (55) garde son décor et son tirage (salle de trame). 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE DE LISIBILITÉ DES SALLES SOMBRES — LAMPE LOCALE DANS LES AMBIANCES 8 À 11, SILHOUETTES ×1,22, TÉLÉGRAPHES AU SOL À OPACITÉ 1 AVEC LISERÉ SOMBRE : AUCUN CHANGEMENT DE GAMEPLAY',
    text:
      'level/level.ts : dans les salles des ambiances 8 à 11 (NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE CUIVRE, SALLE DES VOLANTS, SEUIL DE PATINE : ambienceIndexForLevel(info.index) >= 8), une lampe locale de salle (pulseLamp) est posée au-dessus du passage central, à −0,34 l, teintée selon l’ambiance (0xffb070, 0xffc890, 0xa8e8e0, 0xbfe0ff), intensité 22, portée 24. enemies.ts (TypeVisuals.setReadability, EnemyManager.setReadability) et game.ts (render) : dans ces mêmes salles, le contraste des silhouettes des ennemis ordinaires passe à ×1,22 sur le corps et la lueur (1 partout ailleurs) ; les espèces sans teinte de famille explicite reçoivent la leur depuis leur couleur de roster (CFG[type].color). enemies.ts (updateSalleWarnings) : TOUS les télégraphes au sol passent à opacité 1 avec le même liseré sombre 0x10140a (7 % plus large, 1 cm plus bas), pour tenir aussi sur les sols sombres. Aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché. La salle de trame 6-06 LE CARILLON (niveau 55) reste en ambiance 5 (CŒUR DE CUIVRE) : ni lampe de lisibilité, ni ×1,22. Aucune mesure de trame n’est publiée pour la v1.85.',
  },
];
