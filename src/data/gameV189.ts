// v1.89.0 : trois nouvelles espèces (L’ÉTEINT 134e, LE REVENANT 135e, LE CALQUE 136e ; 133 → 136),
// un 38e gardien de salle (LA GÂCHETTE, 7-02 LES PASSAGES, 324 PV, type zone, soin +40 PV, code coop 38 ;
// musée 37/37 → 38/38), une 55e disposition de salle (LA PASSERELLE, 5-10 L’ŒIL DE DIEU et 6-08 LA DYNAMO ;
// 5-10 quitte LE TIRE-BOUCHON, qui reste en 3-10 ; 6-08 quitte LE CIRQUE, qui reste en 4-03), deux correctifs
// coop (TISSERAND, ENRAYEUR, DÉDOUBLÉ gen) et une passe visuelle (matériaux, silhouettes en ambiances
// 8 à 11, barre de boss ; commentaire des ambiances v1.88 renommé).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié : la passe visuelle
// ne touche ni au gameplay ni aux collisions, et aucun décor n’est retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, weapons/weapons.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures = textes fournis avec les images (captures 1440×900 avec le HUD du jeu).

export interface V189Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V189_SHOTS: V189Shot[] = [
  {
    id: 'v189-a',
    src: 'img/captures/v189-a.webp',
    title: '4-02 LES FOSSES — L’ÉTEINT (SILHOUETTE INDIGO À YEUX BLEUS) AU VISEUR, DE JOUR, SON CERCLE INDIGO DE 3,0 m AU SOL PENDANT LA PRÉPARATION',
    legend:
      '4-02 LES FOSSES, salle éclairée — L’ÉTEINT (silhouette indigo à yeux bleus, 0x7c6cff) au viseur ; son cercle indigo de 3,0 m est tracé au sol autour du joueur pendant la préparation, avant que la salle ne s’éteigne.',
    alt: 'Capture de jeu : 4-02 LES FOSSES, L’ÉTEINT, silhouette indigo à yeux bleus au viseur ; son cercle indigo de 3,0 m est tracé au sol pendant la préparation.',
  },
  {
    id: 'v189-b',
    src: 'img/captures/v189-b.webp',
    title: '7-02 LES PASSAGES — LA GÂCHETTE, COQUE ORANGE ET CŒUR JAUNE, DEUX REPÈRES AU SOL (GRAND DISQUE CUIVRE 4,6 m ET CLIQUET VERT-D’EAU 1,8 m), DIALOGUE 324 PV · TYPE ZONE · SOIN +40 PV',
    legend:
      '7-02 LES PASSAGES — LA GÂCHETTE, gardien orange au cœur jaune et à la coque fermée ; dialogue LA GÂCHETTE — LA DÉTENTE DE LA PORTE / 324 PV · TYPE ZONE · SOIN +40 PV, barre LA GÂCHETTE / PHASE 1 ; au sol, le grand disque cuivre 0xffc070 de 4,6 m et le cercle cliquet vert d’eau 0x8ce8d0 de 1,8 m.',
    alt: 'Capture de jeu : 7-02 LES PASSAGES, LA GÂCHETTE, gardien orange au cœur jaune, dialogue LA GÂCHETTE — LA DÉTENTE DE LA PORTE, 324 PV, type zone, soin +40 PV, barre LA GÂCHETTE PHASE 1, disque cuivre de 4,6 m et cercle cliquet vert d’eau de 1,8 m au sol.',
  },
  {
    id: 'v189-c',
    src: 'img/captures/v189-c.webp',
    title: '6-08 LA DYNAMO — LA PASSERELLE : L’ALLÉE CENTRALE BORDÉE PAR LES DEUX GARDE-CORPS À LISERÉ DE CUIVRE, LES PILIERS ET LE BLOC D’ANCRAGE AU FOND',
    legend:
      '6-08 LA DYNAMO — LA PASSERELLE : l’allée centrale libre de 4,3 m, bordée de part et d’autre par les deux garde-corps bas à liseré de cuivre 0xffb050, tenus par leurs piliers hauts, jusqu’au bloc d’ancrage du fond.',
    alt: 'Capture de jeu : 6-08 LA DYNAMO, LA PASSERELLE, allée centrale bordée par deux garde-corps à liseré de cuivre, piliers hauts et bloc d’ancrage au fond.',
  },
];

export const V189_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'L’ÉTEINT — 134e ESPÈCE, 52 PV, COQUE DE LUMIÈRE : TANT QUE LA SALLE EST ÉCLAIRÉE, TOUS LES COUPS RICOCHENT ; SON CERCLE INDIGO 0x7c6cff DE 3,0 m (1,0 s, 12 DÉGÂTS) ÉTEINT LA SALLE 5,0 s ET BAIXE LA COQUE',
    text:
      'enemyRoster.ts (type eteint, vague v1.89) : 52 PV, 2,9 m/s, rayon 0,64 m, hauteur 2,04 m, headY 1,76, headR 0,32, couleur 0x7c6cff, cadavre 0x2a2450, soin 21, 560 points, chapitre 4 = L’ABÎME (fromChapter 3), première apparition en 4-02 LES FOSSES, vague de Survie 12. enemies.ts (aiEteint, ETEINT_R, ETEINT_WINDUP, ETEINT_DMG, ETEINT_DARK, ETEINT_STRIKE, ETEINT_RECOVER, takeDamage, darknessAt) : il garde 8 à 13 m (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (ETEINT_WINDUP) un cercle indigo 0x7c6cff de rayon FIXE 3,0 m (ETEINT_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : 12 dégâts non parables (ETEINT_DMG) pour toute cible dans le cercle (≤ 3,0 m, |Δy| < 2,6 m), puis la salle s’éteint 5,0 s (ETEINT_DARK : darkT = 5,0 ; darknessAt passe à 0,82, les lumières de la salle sont multipliées par 0,36). COQUE DE LUMIÈRE : tant que darkT ≤ 0, takeDamage renvoie le coup (ricochet, aucun PV perdu). Pendant les 5,0 s de noir, il est vulnérable à tous les coups et ne lance aucun nouvel armement. À la fin du noir, la coque se referme (anneau 2,2 m, étincelles, clic). Frappe 0,35 s (ETEINT_STRIKE), récupération 0,9 s (ETEINT_RECOVER), recharge 2,6 à 3,4 s. Placement forcé (V189_FORCED_ETEINT) : 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L’ABÎME (39) à (p.x − 7,0 ; −8,5).',
  },
  {
    num: '02',
    title: 'LE REVENANT — 135e ESPÈCE, 50 PV, CERCLE OR PÂLE 0xfff0a8 DE 3,0 m (1,0 s, 13 DÉGÂTS) : SON PREMIER COUP MORTEL LE MET À GENOU 2,5 s À 1 PV — UN COUP AU BUT L’ACHÈVE, SINON IL SE RELÈVE À PV PLEINS',
    text:
      'enemyRoster.ts (type revenant, vague v1.89) : 50 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,02 m, headY 1,75, headR 0,32, couleur 0xfff0a8, cadavre 0x4a4024, soin 20, 560 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-02 LES COLONNES, vague de Survie 12. enemies.ts (aiRevenant, REVENANT_R, REVENANT_WINDUP, REVENANT_DMG, REVENANT_KNEEL, REVENANT_STRIKE, REVENANT_RECOVER, takeDamage) : il garde 8 à 13 m (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il télégraphie 1,0 s (REVENANT_WINDUP) un cercle or pâle 0xfff0a8 de rayon FIXE 3,0 m (REVENANT_R) au point verrouillé ; à la fin, 13 dégâts non parables (REVENANT_DMG) dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). AGENOUILLEMENT : le premier coup qui devait le tuer le laisse à 1 PV, à genoux en état « recover » pendant 2,5 s (REVENANT_KNEEL : anneau 0xffe08a de 1,4 → 2,2 m, il bob de −0,28 m, il ne bouge ni n’attaque) ; un seul coup au but pendant ces 2,5 s l’achève ; s’il survit, il se relève à PV pleins (hp = maxHp) et revived = vrai : il ne se relèvera plus. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. Placement forcé (V189_FORCED_REVENANT) : 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x + 5,4 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE CALQUE — 136e ESPÈCE, 46 PV, ANNEAU 0xd0a0ff DE 2,4 m (1,0 s, AUCUN DÉGÂT) PUIS IL TIRE DES ORBES PARABLES COPIES DE TA DERNIÈRE FAMILLE D’ARME : REVOLVER 10, SHOTGUN 5 × 3, NAILGUN 4 × 2, RAIL 16, ROCKET 12, ARC 6 × 3, COPPER 9, BRAS 12',
    text:
      'enemyRoster.ts (type calque, vague v1.89) : 46 PV, 2,9 m/s, rayon 0,62 m, hauteur 2,04 m, headY 1,76, headR 0,32, couleur 0xd0a0ff, cadavre 0x3a2a52, soin 20, 555 points, chapitre 6 = LA MACHINE-MONDE (fromChapter 5), première apparition en 6-04 LE CONVOYEUR CÉLESTE, vague de Survie 12. enemies.ts (aiCalque, CALQUE_R, CALQUE_WINDUP, CALQUE_STRIKE, CALQUE_RECOVER, CALQUE_COPIES) et weapons/weapons.ts (lastFiredFamily) : il garde 8 à 13 m (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (CALQUE_WINDUP) un anneau violet 0xd0a0ff de 2,4 m (CALQUE_R) centré sur LUI, sans aucun dégât. À la fin, il tire des orbes PARABLES copies de la dernière famille d’arme que TU as utilisée (Weapons.lastFiredFamily, −1 = REVOLVER) : 0 REVOLVER 10 dégâts / 16 m/s / 1 orbe ; 1 SHOTGUN 5 / 15 / 3 orbes en éventail de 0,36 rad ; 2 NAILGUN 4 / 21 / 2 orbes, 0,14 rad ; 3 RAIL 16 / 30 / 1 orbe ; 4 ROCKET 12 / 9 / 1 orbe, échelle 1,6 ; 5 ARC 6 / 22 / 3 orbes, 0,42 rad ; 6 LANCE-CUIVRE 9 / 13 / 1 orbe ; 7 BRAS 12 / 11 / 1 orbe. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. Placement forcé (V189_FORCED_CALQUE) : 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54), 6-08 LA DYNAMO (57) et 6-10 LE CŒUR DE LA MACHINE (59) à (p.x − 2,8 ; −8,5).',
  },
  {
    num: '04',
    title: 'LA GÂCHETTE — 38e GARDIEN DE SALLE, 7-02 LES PASSAGES, CHAPITRE 7, 324 PV, TYPE ZONE : LE COUP DE GÂCHETTE, 1,2 s, GRAND DISQUE CUIVRE 0xffc070 DE 4,6 m ET CLIQUET VERT D’EAU 0x8ce8d0 DE 1,8 m À 4,0 m DU GARDIEN — UNE CIBLE DANS LE CLIQUET BLOQUE LA DÉTENTE : 0 DÉGÂT, COQUE OUVERTE 2,4 s',
    text:
      'bossData.ts (ROOM_BOSSES, id gachette) : LA GÂCHETTE, sous-titre « La détente de la Porte », 38e et dernière entrée de ROOM_BOSSES, 9e gardien du chapitre 7 (champ chapter = 6, indice 0), niveau 61 = 7-02 LES PASSAGES, 324 PV, type zone, soin +40 PV, code coop 38, musée 38/38. enemies.ts (aiSalleGachette, gachetteLever, GACHETTE_R, GACHETTE_DMG, GACHETTE_WINDUP, GACHETTE_STRIKE, GACHETTE_RECOVER, GACHETTE_JAM_RECOVER, GACHETTE_LEVER_R, GACHETTE_LEVER_DIST, variante 38 « gachette », GACHETTE_BOSS) : coque fermée hors récupération — tous les coups ricochent (takeDamage) ; en récupération la coque est ouverte et les dégâts sont multipliés par 1,5. Une seule attaque, LE COUP DE GÂCHETTE : armement 1,2 s (GACHETTE_WINDUP) ; au point verrouillé (ta position au début de l’armement), un grand disque cuivre 0xffc070 de rayon 4,6 m (GACHETTE_R) ; et, sur la ligne qui va du gardien au point verrouillé, un cercle cliquet vert d’eau 0x8ce8d0 de rayon 1,8 m (GACHETTE_LEVER_R) centré à 4,0 m (GACHETTE_LEVER_DIST) du gardien. À la fin des 1,2 s : si le joueur ou le coéquipier vivant est dans le cliquet (≤ 1,8 m, |Δy| < 2,6 m), la détente est bloquée — aucun dégât nulle part, étincelles de patine, la coque s’ouvre 2,4 s (GACHETTE_JAM_RECOVER, patternCount = 1) ; sinon 16 dégâts non parables (GACHETTE_DMG) à toute cible dans le grand disque (≤ 4,6 m, |Δy| < 2,6 m) et la coque s’ouvre 1,5 s (GACHETTE_RECOVER : anneau doré 1,5 → 2,5 m, dégâts ×1,5). Frappe 0,35 s (GACHETTE_STRIKE). Recharge 2,2 à 3,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
  },
  {
    num: '05',
    title: 'LA PASSERELLE — 55e DISPOSITION : DEUX GARDE-CORPS DE 0,9 × 1,0 × min(6,0 ; 0,22 l) m À x ± 2,6 m, QUATRE PILIERS 1,5 × 2,1 × 1,4 m, UN BLOC D’ANCRAGE 3,2 × 2,4 × 1,8 m AU FOND, ALLÉE CENTRALE LIBRE DE 4,3 m, EN 5-10 L’ŒIL DE DIEU ET 6-08 LA DYNAMO',
    text:
      'level/level.ts (RoomLayout passerelle, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV189Layout), levels.ts (ROOM_LAYOUT_COUNT = 55) : 55e disposition, LA PASSERELLE. Une passerelle d’acier posée derrière la herse, centre à z = −0,56 l : deux garde-corps bas (0,9 m de large, 1,0 m de haut, longueur sz = min(6,0 ; 0,22 l) m) à x ± 2,6 m autour de z = −0,56 l ; chacun est tenu par deux piliers hauts (1,5 × 2,1 × 1,4 m) à ses deux extrémités (z = cz ± (sz / 2 + 0,7 m)) ; un bloc d’ancrage (3,2 × 2,4 × 1,8 m) au fond, à z = cz − sz / 2 − 2,6 m. Tous ces blocs sont SOLIDES. L’allée centrale est libre de 4,3 m (x − 2,15 à x + 2,15) de bout en bout ; les passages latéraux entre chaque garde-corps et le mur restent libres (1,95 m en 6-08, salle de 10 m ; 2,45 m en 5-10, salle de 11 m) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV189Layout) : liseré de cuivre 0xffb050 sur les garde-corps, liseré d’acier 0xa8e8e0 sur les piliers et le bloc d’ancrage, halos de cuivre et d’acier, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf. Utilisée en 5-10 L’ŒIL DE DIEU (49, ex-TIRE-BOUCHON) et 6-08 LA DYNAMO (57, ex-CIRQUE). LE TIRE-BOUCHON reste en 3-10 (29) ; LE CIRQUE reste en 4-03 (32). Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) sur les deux niveaux : tous les points clés sont atteignables. 70 niveaux inchangés.',
  },
  {
    num: '06',
    title: 'CORRECTIFS COOP — LE FIL DU TISSERAND COUPE ET RALENTIT AUSSI LE COÉQUIPIER (7 DÉGÂTS, ×0,5 PENDANT 1,5 s), L’ENRAYEUR ENRAYE AUSSI LE COÉQUIPIER (8 DÉGÂTS, ×0,45 PENDANT 3,0 s), LA COPIE DU DÉDOUBLÉ ENVOIE ENFIN SON gen À L’INVITÉ',
    text:
      'enemies/enemies.ts (updateWires, aiEnrayeur, snapshot, netCreateEnemy, netApplyEnemies, clear) : (a) TISSERAND : le fil coupe et ralentit désormais aussi le coéquipier, décidé par l’hôte (7 dégâts × dmgMul, ×0,5 de vitesse pendant 1,5 s, un fil toutes les 0,8 s au plus par partenaire — partnerWireCd) ; l’hôte envoie le champ gw du snapshot (secondes restantes) et l’invité applique gw à son propre wireSlowT, donc son joueur local ralentit comme l’hôte. ENRAYEUR : le coéquipier pris dans le cercle de 3,0 m est enrayé comme l’hôte (8 dégâts × dmgMul, ×0,45 pendant 3,0 s) ; l’hôte envoie le champ gg et l’invité l’applique à son gripSlowT. (b) DÉDOUBLÉ : la copie porte o.g = 1 dans le snapshot ; netCreateEnemy / netApplyEnemies la recréent avec gen = 1, donc l’invité voit la même copie que l’hôte. Aucun autre chiffre de la coop v1.33.1 (UMK-XXXX, PeerJS, 6 modes) n’est changé ; gardien 4-08 et 107 boss existants intacts.',
  },
  {
    num: '07',
    title: 'PASSE VISUELLE — ACIER, GRILLE, BÉTON ET MARBRE UN PEU PLUS RÉFLÉCHISSANTS, SILHOUETTES DES AMBIANCES 8 À 11 ÉCLAIRCIES ×1,28, BARRE DE BOSS AVEC REFLET ET LISERÉ ; LE COMMENTAIRE DES AMBIANCES v1.88 NOMME ENFIN NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE CUIVRE, SALLE DES VOLANTS',
    text:
      'level/level.ts (SURFACE_PBR, surfaceMat, commentaires) : acier rugosité 0,27 → 0,25 et environnement 1,25 → 1,32 ; grille rugosité 0,42 → 0,40 et environnement 0,95 → 1,02 ; béton environnement 0,42 → 0,48 ; marbre environnement 0,95 → 1,02 — mêmes teintes, mêmes formes, aucune lumière ni appel de dessin en plus. game.ts (setReadability) : dans les ambiances 8 à 11, les silhouettes des ennemis ordinaires passent de ×1,22 à ×1,28 (facteur 1 partout ailleurs). styles.css : la barre de boss gagne un reflet haut, un liseré interne et une ombre douce (CSS seul, `.boss-track` / `.boss-fill`). Nettoyage sans changement de comportement : le commentaire de level.ts qui citait « 8, 9, 10 : REFLUX DE CUIVRE, SALLE DES VOLANTS, SEUIL DE PATINE » nomme maintenant les indices réels de renderData.ts : 8 NUIT DE BRAISES ÉTOUFFÉES, 9 REFLUX DE CUIVRE, 10 SALLE DES VOLANTS (11 = SEUIL DE PATINE). Aucune valeur d’effet ne bouge. Aucune mesure de trame n’est publiée pour la v1.89 ; la 6-06 LE CARILLON (55) garde son décor et son tirage.',
  },
];
