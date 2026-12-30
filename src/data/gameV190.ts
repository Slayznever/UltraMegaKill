// v1.90.0 : trois nouvelles espèces (LE BÂILLANT 137e, LA VRILLE 138e, LE RENVOI 139e ; 136 → 139),
// un 39e gardien de salle (LE TAMPON, 2-04 LE GRAND LIVRE, 318 PV, type zone, soin +40 PV, code coop 39 ;
// musée 38/38 → 39/39), une 56e disposition de salle (LE CHARIOT, 3-03 LE CREUSET et 3-07 LE MARTEAU ;
// 3-03 quitte LES STALLES, qui reste en 5-06 ; 3-07 quitte LE RÉDUIT, qui ne sort plus d’aucun niveau en v1.90 : 7-09 porte LE TRÉPIED depuis la v1.86 (FORCED_LAYOUT[68] = 'trepied', roomLayoutFor(68) rend LE TRÉPIED ; le commentaire de level.ts qui dit « LE RÉDUIT reste à la 7-09 (68) » ne suit pas le code) et une passe visuelle
// légère (rouille, balisage et braise un peu plus réfléchissants).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, aucun décor n’est retiré, aucune lampe ni appel de dessin ajouté.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures = textes fournis avec les images (captures 1440×900 avec le HUD du jeu).

export interface V190Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V190_SHOTS: V190Shot[] = [
  {
    id: 'v190-a',
    src: 'img/captures/v190-a.webp',
    title: '2-02 SALLE DES COMPTES (LE GRADIN) — LE BÂILLANT AU VISEUR, COQUILLE OUVERTE, SON CERCLE AMBRE 0xffd27a DE 3,0 m AU SOL PENDANT LES 0,9 s D’ARMEMENT',
    legend:
      '2-02 SALLE DES COMPTES (disposition LE GRADIN), niveau 11 — LE BÂILLANT (coquille de bronze et corps ambre, 0xffd27a) au viseur ; tant qu’il n’attaque pas sa coquille est fermée et tous les coups ricochent ; pendant les 0,9 s d’armement elle est ouverte et son cercle ambre 0xffd27a de 3,0 m est tracé au sol autour du joueur.',
    alt: 'Capture de jeu : 2-02 SALLE DES COMPTES, LE BÂILLANT au viseur, coquille ouverte pendant l’armement ; son cercle ambre de 3,0 m est tracé au sol.',
  },
  {
    id: 'v190-b',
    src: 'img/captures/v190-b.webp',
    title: '2-04 LE GRAND LIVRE — LE TAMPON, SCEAU DE CUIVRE À MANCHE DE BOIS ET TAMPON D’ENCRE VIOLETTE, DISQUE CENTRAL CUIVRE 0xffb050 DE 2,2 m ET ANNEAU D’ENCRE 0xb07cff DE 4,6 m, DIALOGUE 318 PV · TYPE ZONE · SOIN +40 PV',
    legend:
      '2-04 LE GRAND LIVRE, niveau 13 — LE TAMPON, 39e gardien de salle : sceau de cuivre à manche de bois à trois étages, plateau cuivre et tampon d’encre violette posé à côté ; dialogue LE TAMPON — LE SCEAU DU GRAND LIVRE / 318 PV · TYPE ZONE · SOIN +40 PV, barre LE TAMPON / PHASE 1 ; au sol, le disque central cuivre 0xffb050 de 2,2 m et l’anneau d’encre violet 0xb07cff de 4,6 m autour du même point verrouillé.',
    alt: 'Capture de jeu : 2-04 LE GRAND LIVRE, LE TAMPON, gardien sceau de cuivre, dialogue LE TAMPON — LE SCEAU DU GRAND LIVRE, 318 PV, type zone, soin +40 PV, barre LE TAMPON PHASE 1, disque cuivre de 2,2 m et anneau violet de 4,6 m au sol.',
  },
  {
    id: 'v190-c',
    src: 'img/captures/v190-c.webp',
    title: '3-07 LE MARTEAU — LE CHARIOT, 56e DISPOSITION : LA CAISSE DE FONTE DE 3,0 × 1,8 × 5,0 m VUE DE BIAIS AU CENTRE DE LA SALLE',
    legend:
      '3-07 LE MARTEAU, niveau 26 — LE CHARIOT (56e disposition) : la caisse centrale de fonte du chariot au centre de la salle, vue de biais, avec un bloc bas à sa base côté gauche ; le panneau de niveau annonce 3-07 — LE MARTEAU / THE HAMMER · LE CHARIOT.',
    alt: 'Capture de jeu : 3-07 LE MARTEAU, LE CHARIOT, caisse de fonte du chariot au centre de la salle, panneau 3-07 — LE MARTEAU / THE HAMMER · LE CHARIOT.',
  },
];

export const V190_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE BÂILLANT — 137e ESPÈCE, 44 PV, COQUILLE FERMÉE HORS ARMEMENT : TOUS LES COUPS RICOCHENT TANT QU’IL N’ATTAQUE PAS ; SON CERCLE AMBRE 0xffd27a DE 3,0 m (0,9 s, 11 DÉGÂTS) OUVRE SA COQUILLE PENDANT TOUT L’ARMEMENT',
    text:
      'enemyRoster.ts (type baillant, vague v1.90) : 44 PV, 2,6 m/s, rayon 0,60 m, hauteur 1,90 m, headY 1,66, headR 0,30, couleur 0xffd27a, cadavre 0x4a3a1c, soin 18, 540 points, chapitre 2 = LE COFFRE (fromChapter 1), première apparition en 2-02 SALLE DES COMPTES, vague de Survie 12. enemies.ts (aiBaillant, BAILLANT_R, BAILLANT_DMG, BAILLANT_WINDUP, BAILLANT_STRIKE, BAILLANT_RECOVER, takeDamage) : il garde 8 à 13 m à vue (2,6 m/s). COQUILLE FERMÉE HORS ARMEMENT : tant que son état n’est pas « windup », takeDamage renvoie le coup (ricochet, aucun PV perdu). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,9 s (BAILLANT_WINDUP) un cercle ambre 0xffd27a de rayon FIXE 3,0 m (BAILLANT_R) centré sur ta position au début de l’armement (lockX / lockZ) : sa coquille est ouverte pendant tout l’armement. À la fin : 11 dégâts non parables (BAILLANT_DMG) pour toute cible dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) et la coquille se referme. Frappe 0,35 s (BAILLANT_STRIKE), récupération 0,9 s (BAILLANT_RECOVER), recharge 2,6 à 3,4 s. Modèle voxel BAILLANT (18 blocs). Placement forcé (V190_FORCED_BAILLANT) : 2-02 SALLE DES COMPTES (11), 2-03 COFFRE-FORT 02 (12), 2-05 ARCHIVES FROIDES (14) et 2-10 LE BUTIN (19) à (p.x − 0,6 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA VRILLE — 138e ESPÈCE, 50 PV, DISQUE VERT D’EAU 0x9be8c8 DE 5,0 m (1,1 s, 13 DÉGÂTS) SAUF SI TU ES À 2,0 m OU MOINS D’ELLE : LE REFUGE EST COLLÉ À ELLE',
    text:
      'enemyRoster.ts (type vrille, vague v1.90) : 50 PV, 2,7 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,74, headR 0,31, couleur 0x9be8c8, cadavre 0x173b34, soin 20, 555 points, chapitre 3 = LA FOURNAISE (fromChapter 2), première apparition en 3-02 LES BRAISES, vague de Survie 12. enemies.ts (aiVrille, VRILLE_R, VRILLE_SAFE, VRILLE_DMG, VRILLE_WINDUP, VRILLE_STRIKE, VRILLE_RECOVER) : mécanique de position — elle garde 8 à 13 m à vue (2,7 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,1 s (VRILLE_WINDUP) un disque vert d’eau 0x9be8c8 de rayon FIXE 5,0 m (VRILLE_R) centré sur ta position au début de l’armement. À la fin : 13 dégâts non parables (VRILLE_DMG) dans le disque (≤ 5,0 m du point verrouillé, |Δy| < 2,6 m) SAUF si la cible se tient à 2,0 m ou moins (VRILLE_SAFE) de l’ennemi lui-même : collé à elle, le disque ne blesse pas. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. Modèle voxel VRILLE (18 blocs). Placement forcé (V190_FORCED_VRILLE) : 3-02 LES BRAISES (21), 3-03 LE CREUSET (22), 3-07 LE MARTEAU (26) et 3-09 LA CHEMINÉE (28) à (p.x + 0,4 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE RENVOI — 139e ESPÈCE, 42 PV, PLAQUES À RÉFLEXION : SEUL UN PROJECTILE RENVOYÉ PAR LA PARADE LE BLESSE (12 DÉGÂTS), TOUS LES AUTRES COUPS RICOCHENT ; ANNEAU 0xc8e0ff DE 2,4 m (0,8 s) PUIS ORBE LENT PARABLE (10 DÉGÂTS, 12 m/s)',
    text:
      'enemyRoster.ts (type renvoi, vague v1.90) : 42 PV, 2,7 m/s, rayon 0,62 m, hauteur 2,0 m, headY 1,74, headR 0,31, couleur 0xc8e0ff, cadavre 0x25324a, soin 17, 550 points, ranged 1, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-03 LA CHAUDIÈRE, vague de Survie 12. enemies.ts (aiRenvoi, RENVOI_AURA_R, RENVOI_WINDUP, RENVOI_ORB_DMG, RENVOI_ORB_SPEED, RENVOI_STRIKE, RENVOI_RECOVER, takeDamage) : il garde 8 à 13 m à vue (2,7 m/s). PLAQUES À RÉFLEXION : takeDamage ne laisse passer que la source « reflect » (un projectile renvoyé par la parade, 12 dégâts par orbe renvoyé) ; balles, mêlée, explosifs, LANCE-CUIVRE et bras ricochent. Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,8 s (RENVOI_WINDUP) un anneau bleu 0xc8e0ff de rayon 2,4 m (RENVOI_AURA_R) centré sur LUI (aucun dégât), puis tire vers toi un orbe lent et PARABLE : 10 dégâts (RENVOI_ORB_DMG), 12 m/s (RENVOI_ORB_SPEED). Frappe 0,35 s, récupération 0,5 s, recharge 2,4 à 3,2 s. 42 PV : quatre orbes renvoyés suffisent. Modèle voxel RENVOI (18 blocs). Placement forcé (V190_FORCED_RENVOI) : 6-03 LA CHAUDIÈRE (52), 6-05 L’HORLOGE MÈRE (54), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x − 3,8 ; −8,5).',
  },
  {
    num: '04',
    title: 'LE TAMPON — 39e GARDIEN DE SALLE, 2-04 LE GRAND LIVRE, CHAPITRE 2, 318 PV, TYPE ZONE : LE COUP DE TAMPON, DEUX TEMPS QUI SE RÉPONDENT — DISQUE CUIVRE 0xffb050 DE 2,2 m (1,2 s, 15 DÉGÂTS) PUIS ANNEAU D’ENCRE 0xb07cff DE 2,2 À 4,6 m AUTOUR DU MÊME POINT (0,55 s, 15 DÉGÂTS)',
    text:
      'bossData.ts (ROOM_BOSSES, id tampon) : LE TAMPON, sous-titre « Le sceau du Grand Livre », 39e et dernière entrée de ROOM_BOSSES, 5e gardien du chapitre 2 LE COFFRE (champ chapter = 1, indice 0), niveau 13 = 2-04 LE GRAND LIVRE, 318 PV, type zone, soin +40 PV, code coop 39, musée 39/39. enemies.ts (aiSalleTampon, TAMPON_INNER_R, TAMPON_OUTER_R, TAMPON_DMG, TAMPON_WINDUP, TAMPON_RING_WINDUP, TAMPON_STRIKE, TAMPON_RECOVER, variante 39 « tampon », TAMPON_BOSS) : coque fermée hors récupération — tous les coups ricochent (takeDamage) ; en récupération la coque est ouverte et les dégâts sont multipliés par 1,5. Une attaque à deux temps qui se répondent, LE COUP DE TAMPON : armement 1,2 s (TAMPON_WINDUP) ; au point verrouillé (ta position au début de l’armement), un disque central cuivre 0xffb050 de rayon 2,2 m (TAMPON_INNER_R). À la fin des 1,2 s : 15 dégâts non parables (TAMPON_DMG) dans le disque (≤ 2,2 m, |Δy| < 2,6 m), puis l’anneau d’encre violet 0xb07cff de 2,2 à 4,6 m (TAMPON_OUTER_R) AUTOUR DU MÊME POINT s’arme 0,55 s (TAMPON_RING_WINDUP) : à la fin, 15 dégâts non parables dans la bande (plus de 2,2 m et jusqu’à 4,6 m du point verrouillé, |Δy| < 2,6 m). Pour ne rien prendre : dehors à la première frappe, puis dash à l’intérieur des 2,2 m avant la seconde. Frappe 0,35 s (TAMPON_STRIKE), récupération 1,6 s (TAMPON_RECOVER : anneau doré 1,5 → 2,5 m, dégâts ×1,5), recharge 2,2 à 3,0 s. Modèle voxel TAMPON_BOSS (24 blocs). À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LE CHARIOT — 56e DISPOSITION : CAISSE DE FONTE 3,0 × 1,8 × 5,0 m AU CENTRE, QUATRE ROUES 1,0 × 1,0 × 1,2 m À x ± 2,0 m, DEUX BRANCARDS 0,4 × 0,4 × 1,5 m, PASSAGES LATÉRAUX DE 2,5 m, EN 3-03 LE CREUSET ET 3-07 LE MARTEAU',
    text:
      'level/level.ts (RoomLayout chariot, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV190Layout), levels.ts (ROOM_LAYOUT_COUNT = 56) : 56e disposition, LE CHARIOT. Un chariot de mine de fonte posé derrière la herse, centre à z = −0,56 l : une caisse centrale de 3,0 m de large, 1,8 m de haut et 5,0 m de long ; quatre roues basses de 1,0 × 1,0 × 1,2 m dont les centres sont à x ± 2,0 m et z = cz ± 1,4 m (leurs faces intérieures touchent la caisse sans l’entamer) ; deux brancards de 0,4 × 0,4 × 1,5 m à x ± 1,0 m, à z = cz + 3,26 m (1 cm devant la face avant, sans l’interpénétrer). Sept blocs SOLIDES au total. Les passages latéraux entre chaque roue et le mur restent libres (2,5 m en 3-03, salle de 10 m ; 3,0 m en 3-07, salle de 11 m) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV190Layout) : liseré de cuivre 0xffb050 sur le dessus de la caisse, liseré d’acier 0xa8e8e0 sur les moyeux des quatre roues et sur les brancards, halos, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf. Utilisée en 3-03 LE CREUSET (22, ex-STALLES) et 3-07 LE MARTEAU (26, ex-RÉDUIT). LES STALLES reste en 5-06 (45) ; LE RÉDUIT ne sort plus d’aucun niveau en v1.90 (3-07 passe au CHARIOT, et 7-09 porte LE TRÉPIED depuis la v1.86 : FORCED_LAYOUT[68] = « trepied », roomLayoutFor(68) rend LE TRÉPIED ; le commentaire de level.ts qui dit « LE RÉDUIT reste à la 7-09 (68) » ne suit pas le code). Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) sur les deux niveaux : tous les points clés sont atteignables, aucun bloc ne s’interpénètre. 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'PASSE VISUELLE v1.90 — ROUILLE, BALISAGE ET BRAISE UN PEU PLUS RÉFLÉCHISSANTS (ENVIRONNEMENT 0,85 → 0,92, 0,70 → 0,78, 0,85 → 0,90) : MÊMES TEINTES, MÊMES FORMES, AUCUNE LAMPE NI APPEL DE DESSIN EN PLUS, AUCUN CHIFFRE DE GAMEPLAY',
    text:
      'level/level.ts (SURFACE_PBR, commentaire v1.90) : rouille (rust) environnement 0,85 → 0,92 ; balisage (hazard) 0,70 → 0,78 ; braise (ember) 0,85 → 0,90 — rugosité, métallicité, relief et teintes inchangés. Aucune lumière ajoutée, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay touché. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée par la v1.90 : les champs coop du gardien LE TAMPON passent par le même chemin générique que les 38 autres gardiens (valeur de variante 39 dans le snapshot, télégraphes au sol dans tg, hôte qui calcule pour tous). Aucune mesure de trame n’est publiée pour la v1.90 ; dernier relevé réel : v1.80.',
  },
];
