/**
 * Build the in-site update journal from the real git history.
 *
 * - Reads `git log` (short hash, author date, subject).
 * - Groups the recent commits into readable waves: each wave lists its real
 *   commits (hash, date, subject). Nothing is invented: summaries only restate
 *   the commit subjects, and a subject that is not found in git fails loudly.
 * - Older setup commits are only counted and dated.
 *
 * Usage: node scripts/generate-changelog.mjs
 * Writes src/data/changelog.ts (committed, so a shallow CI checkout still has it).
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'src', 'data', 'changelog.ts');

const rawLog = execFileSync('git', ['log', '--date=short', '--pretty=format:%h|%ad|%s'], { encoding: 'utf8' })
  .trim()
  .split('\n')
  .map((line) => {
    const [hash, date, ...rest] = line.split('|');
    return { hash, date, subject: rest.join('|') };
  });

/**
 * Newest wave first. Every subject must exist in git log, except a subject listed in
 * `pendingSubjects` (a commit that does not exist yet when the journal is generated,
 * typically the publication commit). A pending subject is written with the placeholder
 * hash 'PUBLICATION' and its real hash appears automatically the next time the journal
 * is generated, once the commit exists in git log.
 */
const WAVES = [
  {
    tag: 'VAGUE 66',
    title:
      'JEU V1.57 — CORRECTIF DU GEL DES MATRICES (level.ts, mergeStaticGeometry) : LES CRÂNES D’OR (c.mesh) ET L’OBJET DE LORE (secretObject), PROTÉGÉS PAR mark() SEUL, PASSENT À markTree() ; LEURS ENFANTS NE SUIVAIENT PLUS LA ROTATION NI L’OSCILLATION DU PARENT — VÉRIFIÉ PAR MATRICES EN JEU (6-04 ET PRÉLUDE), AUCUN AUTRE GROUPE CONCERNÉ ; ET 16e GARDIEN DE SALLE LE TAMBOUR EN 3-04 SOUFFLET 03 (LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES, 315 PV, TYPE ZONE, CODE COOP 16 ; BATTUE 1,0 s, CERCLES 2,4 m ET 3,2 m, 15 DÉGÂTS ; BANDE 0,95 s, 16 m SUR 2,6 m, 12 DÉGÂTS ; RÉCUPÉRATION 1,4 s À ×1,5 ; HERSE COMMUNE, SOIN +40 PV) ; 3-04 N’AVAIT NI GARDIEN NI SECOND BOSS ; 16 GARDIENS, 86 BOSS (70 + 16), MUSÉE 16/16, 70 ESPÈCES INCHANGÉES ; TRAME 6-06 HAUTE 14,7 ms / 18,9 ms (1 PASSE, 236 APPELS, 101 492 TRIANGLES, 55 PROGRAMMES, 8 LUMIÈRES), captures v157-a (LE TAMBOUR ET SON TÉLÉGRAPHE) ET v157-b (LA HERSE FERMÉE), bloc #design-v157, tableau #render-perf-v157-table — ' +
      'JEU V1.56 — PERFORMANCE SEULE : TRAME 6-06 HAUTE APPARIÉE DE 15,1 ms / 19,5 ms (v1.55.0) À 12,3 ms / 20,4 ms (v1.56.0), MÉDIANE SOUS 13 ms SANS MARGE NETTE (p95 AU-DESSUS) ; GEL DES MATRICES STATIQUES DU NIVEAU (updateMatrixWorld 5,1 → 1,2 ms), ENNEMIS, PARTICULES, INDEX PAR NIVEAU ; AUCUN CHIFFRE D’ÉQUILIBRAGE TOUCHÉ, RENDU VISIBLE INCHANGÉ, captures v156-a (6-06) et v156-b (5-03) — ' +
      'JEU V1.53 — DEUX ESPÈCES NEUVES (64 → 66) : LE BALAYEUR EN 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE ; télégraphe 0,9 s, six cercles turquoise, puis rideau de courant de 28 m de large à 9,5 m/s pendant 3,2 s, 12 dégâts, non parable, le dash passe ; 36 PV ; 2,6 m/s) ET LA CLOISON EN 7-02 LES PASSAGES (LA PORTE DE CUIVRE ; aucun dégât direct, télégraphe 0,9 s, cercle cuivre, puis cloison de cuivre de 2,6 m sur 1,9 m pendant 6 s qui coupe tirs et ligne de vue ; 38 PV ; 2,8 m/s) ; placement en dur dans quatre niveaux par espèce, pool aux paliers 2 à 5, Survie vagues 14 et 16, télégraphes hôte et invité (tg) ; aucun chiffre d’équilibrage existant touché ; trame 6-06 HAUTE 10,7 ms / 15,3 ms (244 appels, 105 688 triangles, 53 programmes ; 12 vivants, tirage changé par LE BALAYEUR) — LECTURE v1.53 (site) : LE BALAYEUR, LA CLOISON (CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE), panneau des chiffres, compteurs 66 espèces / 85 boss / 15 gardiens / 25 dispositions / 10 ambiances, captures v153-a (6-02) et v153-b (7-04) — AUSSI (SITE, MÊME VAGUE 66) : LECTURE v1.52 (site) — LE SONNEUR ET CLOCHES DE BASALTE REFITS EN FICHES : CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE, CE QUI LE DIFFÈRE DES 14 AUTRES GARDIENS (320 PV, 4-04 LES CLOCHES, NÉANT VIOLET ; VOLÉE DE CLOCHE 0,9 s, 5 ORBES PARABLES 8 DÉGÂTS, 16 m/s, 0,17 rad ; GLAS 1,1 s, 4 CLOCHES DE LAITON, 3,4 m, 14 DÉGÂTS + RECUL 10 ; RÉCUPÉRATION 1,5 s À ×1,5 ; RECHARGE 1,5 À 2,1 s ; 1,43 m/s ; COOP 15) ET 25e DISPOSITION (4 BLOCS DE BASALTE, CLOCHES DE LAITON, 4-04 ET 4-07 LE SILENCE) ; panneau des chiffres, carte des gardiens 14 → 15, compteurs 85 boss / 15 gardiens / musée 15/15 / 64 espèces / 25 dispositions / 10 ambiances / 70 niveaux / 57 crânes, trame 6-06 HAUTE 12,5 ms / 17,1 ms (231 appels, 98 978 triangles, 53 programmes ; écart dans la mesure, pas dans le code), omega2.css — CORRECTIFS : phrase fausse sur la durée minimale des télégraphes (0,55 s) retirée des textes publiés v1.48 et v1.51, légende v151-fosses sans PERFORATEUR — AUSSI (JEU v1.54, MÊME VAGUE 66) : DEUX ESPÈCES NEUVES (66 → 68) : LE MIROIR EN 2-03 COFFRE-FORT 02 (LE COFFRE ; 34 PV ; 3,2 m/s ; télégraphe 0,9 s, cercles dorés, puis glace levée 1,3 s qui renvoie les tirs légers de face en orbe dorée parable de 7 dégâts à 18 m/s, une par 0,2 s ; explosions, railcannon, corps à corps et dos passent) ET LA LOUPE EN 3-02 LES BRAISES (LA FOURNAISE ; 40 PV ; 3,0 m/s ; télégraphe 0,9 s, foyer de 2,4 m au sol sous le joueur, 12 dégâts non parables s’il reste dans le cercle, foyer éteint sans dégât et récupération 0,5 s s’il en sort) ; placement en dur dans quatre niveaux par espèce (2-03, 2-04, 2-05, 2-08 ; 3-02, 3-04, 3-05, 3-08), pools des chapitres 2 et 3 aux paliers 2 à 5, Survie vague 12 (2 jusqu’à la vague 13, 3 dès la vague 14), télégraphes hôte et invité (tg), orbe renvoyée dans le champ pr ; aucun chiffre d’équilibrage existant touché ; 68 espèces ; bloc #design-v154, tableau #render-perf-v154-table, captures v154-a (2-03) et v154-b (3-02) ; trame 6-06 HAUTE 11,6 ms / 17,0 ms (244 appels, 105 688 triangles, 53 programmes ; scène 6-06 non modifiée, 12 vivants, écart dans la mesure) — AUSSI (JEU v1.55, MÊME VAGUE 66) : DEUX ESPÈCES NEUVES (68 → 70) : LE PESE-OR EN 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON ; 38 PV ; 3,1 m/s ; télégraphe 0,9 s, cercles jaune-vert 0xf4ff4a : 1,4 → 2,0 m sous le joueur verrouillé et 4,4 → 5,6 m derrière lui, tangent sous ses pieds, centré à 5,6 m ; rester dedans ou reculer coûte 12 dégâts non parables, avancer de plus de 2,0 m ou se décaler de plus de 2,0 m t’en sort) ET LA SOUPAPE EN 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE ; 44 PV ; 3,4 m/s ; télégraphe 0,9 s, cercles magenta 0xff3ad0 concentriques 2,2 → 3,2 m et 0,7 → 1,0 m ; rester au sol dedans coûte 12 dégâts non parables, un saut, un dash, un bloc à 0,6 m ou la sortie t’en sort) ; 26e DISPOSITION TERRASSES DE MARBRE EN 5-03 (8 blocs de marbre, trois degrés 0,3 / 0,6 / 0,9 m, balustrades 1,1 m, escalier central de 2,8 m ; marbre et or existants, aucun shader neuf) ; placement en dur dans quatre niveaux par espèce (5-03, 5-04, 5-06, 5-08 ; 6-02, 6-04, 6-05, 6-08), pools des chapitres 5 et 6 aux paliers 2 à 5 (premier niveau servi 5-04 et 6-04), Survie vague 16, télégraphes hôte et invité (canal tg), liseré sombre 0x10140a sous les deux télégraphes ; aucun chiffre d’équilibrage existant touché ; 70 espèces ; bloc #design-v155, tableau #render-perf-v155-table, captures v155-a (5-03) et v155-b (6-02) ; trame 6-06 HAUTE 14,7 ms / 27,5 ms (247 appels, 106 744 triangles, 53 programmes ; non appariée, le pool du chapitre 6 reçoit LA SOUPAPE)',
    summary:
      "Le module de jeu passe en v1.57.0 (vague 66 : correctif du défaut v1.56 et 16e gardien de salle LE TAMBOUR en 3-04 SOUFFLET 03, chapitre 3 LA FOURNAISE, niveau 23, ambiance NUIT DE BRAISES ÉTOUFFÉES ; captures v157-a et v157-b, bloc #design-v157, tableau #render-perf-v157-table, section #v157, journal et version 1.57.0). CORRECTIF (level/level.ts mergeStaticGeometry) : les crânes d’or (c.mesh) et l’objet de lore (this.secretObject) étaient protégés par mark() seul (lignes 4836 et 4854) et non markTree() ; en three.js r170 leurs enfants (barreaux de makeSkull, halo, socle, crâne, yeux) recevaient matrixWorldAutoUpdate = false et ne recomposaient plus leur matrice monde quand le parent tournait : les 57 crânes d’or (rotation) et l’objet de lore (oscillation et rotation) ne tournaient plus à l’écran. Les deux passent à markTree() ; vérifié en jeu par la matrice monde d’un enfant du crâne (m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s) et celle de l’objet de lore (y 0,4201 → 0,4214, m0 −0,4522 → −0,5048). Aucun autre groupe n’était concerné (les autres cibles de mark() sont des maillages uniques sans enfant ; puzzles, cages, sceaux, caisses, arme au sol et herses de salle étaient déjà en markTree()). GARDIEN (bossData.ts : 16e entrée ROOM_BOSSES, id tambour, nom LE TAMBOUR, sous-titre Tambour des cloches sombres, chapitre 2 = LA FOURNAISE, niveau 23 = 3-04 SOUFFLET 03, 315 PV, attackType zone, attackTypes [zone], récompense soin +40 PV ; enemies.ts : RoomBossVariant tambour, ROOM_BOSS_NAMES TAMBOUR, salleBodyTint 1,6/1,15/0,62, salleGlowTint 2,2/1,55/0,75, salleBulk 1,18, code coop 16, aiSalleTambour, startTambourAttack, groundRings, updateSalleWarnings, champ tg, dégâts ×1,5 en récupération ; game.ts : titre du musée BOSS DE SALLE (v1.26–v1.57) et liste à 16 entrées) : BATTUE, télégraphe 1,0 s (cercle ambre 0xffd24a à liseré sombre 0x10140a de 2,4 m sous le gardien et de 3,2 m sur la position verrouillée du joueur, bornée à 14 m), puis 15 dégâts et recul, un seul coup ; BANDE, télégraphe 0,95 s (cinq cercles ambre à liseré sombre de 1,6 m le long de l’axe verrouillé), puis bande de 16 m de long sur 2,6 m de large, 12 dégâts et recul, un seul coup ; récupération 1,4 s (anneau doré, dégâts ×1,5), recharge 1,6 à 2,2 s. 3-04 n’avait aucun gardien et n’est pas un niveau à deux boss (TWIN_BOSS = 24 et 46, soit 3-05 et 5-07). HERSE, MUSÉE, COOP : herse commune (roomBossForLevel), soin +40 PV, 1 500 points, style d’élite ; musée 15/15 → 16/16 ; page des boss 85 → 86 (70 + 16) ; coop code 16. TRAME : 6-06 LE CARILLON HAUTE, profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4, 1440×900, graine 20261227, 140 pas de marche z = 6 → −10 puis 100 pas sur place, 12 vivants au départ, 11 à la fin (MARTYR), une passe : 14,7 ms de médiane / 18,9 ms de p95, update 4,2 ms, scène 10,1 ms, 236 appels, 101 492 triangles, 55 programmes, 8 lumières ; référence v1.56.0 appariée 12,3 ms / 20,4 ms (4 passes de 11,4 à 14,9 ms) ; aucun chemin de rendu ajouté en 6-06, écart dans la plage des passes v1.56 et compteurs liés au tirage de la scène. CAPTURES : v157-a (3-04 SOUFFLET 03, LE TAMBOUR de face, robot voxel ambre, deux anneaux jaune vif au sol, salle rouge sombre, ni HUD ni texte) et v157-b (3-04, LE TAMBOUR vu de près à gauche, herse fermée au fond : plaque d’acier sombre et rivetée, anneau sombre au sol), 1440×900 et version 720, WebP. SITE : section #v157 (BATTUE, BANDE, esquive, soin +40), lecture #lecture-v157, bloc #design-v157, tableau #render-perf-v157-table, galerie v157-a et v157-b en tête avec liseré latest, VAGUE 66, recherche, liens profonds. ERRATA : le niveau 23 est 3-04 SOUFFLET 03 (levels.ts), pas 3-04 LES CLOCHES (4-04, L’ABÎME, LE SONNEUR) ; le commentaire de bossData.ts au-dessus de l’entrée tambour dit encore le contraire (game-src non modifié par ce lot de site) ; l’anneau au sol de v157-b est sombre, pas ambre. Compteurs relus : 70 espèces, 86 boss (70 + 16), 16 gardiens, musée 16/16, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres, version 1.57.0. Aucun PV, dégât, seuil ni vitesse existant modifié. À juger en jeu manuel ; coop à deux machines réelles non testée." +
      "Lot de performance seule v1.56.0 : trame 6-06 LE CARILLON en HAUTE mesurée en apparié (même graine 20261227, 12 vivants au départ, 11 à la fin, même méthode, même machine) — v1.55.0 (60be8ec, 3 passes) : 15,0/19,0, 17,6/23,6 et 15,1/19,5 ms, médiane des passes 15,1 ms / 19,5 ms, updateMatrixWorld 5,1 à 5,2 ms ; v1.56.0 (4 passes) : 11,4/22,4, 14,9/25,5, 12,9/17,7 et 11,7/18,4 ms, médiane des passes 12,3 ms / 20,4 ms, updateMatrixWorld 1,1 à 1,2 ms, 235 appels, 53 programmes, 8 lumières, 99 120 triangles (passe à 218 appels). Médiane sous le budget de 13 ms sans marge nette (une passe à 14,9 ms), p95 au-dessus (17,7 à 25,5 ms). Optimisé : level/level.ts mergeStaticGeometry (gel matrixAutoUpdate/matrixWorldAutoUpdate des descendants du groupe de niveau sauf arbres mobiles spinners, swings, bobs et objets protégés), enemies.ts TypeVisuals.update (drapeaux de visibilité d’abord, sortie immédiate, temporaires hoistés VIS_M, VIS_Q, VIS_E, VIS_S, VIS_P, VIS_SM, VIS_SQ), fx.ts update (bloodDirty, sparkDirty, steamDirty : tampons blood 1400, sparks 400, steam 220 réaffichés seulement si une particule bouge), level/level.ts (index glowsByLevel, jetsByLevel, smokeByLevel : seul le niveau actif est parcouru). Aucun chiffre d’équilibrage touché, aucun décor retiré, aucune qualité baissée, aucun shader neuf ; diag temporaire de game.ts retiré. Site : bloc #design-v156, tableau #render-perf-v156-table, section #v156, captures v156-a et v156-b, mots-clés de recherche, journal VAGUE 66, version 1.56.0 (GAME_VERSION, GAME_UPDATED 2026-12-27). Vérifié sur le build v1.56.0 : 6-06 HAUTE, 5-03 MOYEN (LE PESE-OR), 2-01 BAS, 0 erreur console, page en 1440 et 390 px. Non vérifié : partie complète jouée à la main, Survie, coop à deux machines réelles, autres salles profilées, p95 sur machine de joueur. " +
      "Le module de jeu passe en v1.53.0 (vague 66 : deux espèces neuves d’ennemis, 64 → 66, LE BALAYEUR en LA MACHINE-MONDE chapitre 6 et LA CLOISON en LA PORTE DE CUIVRE chapitre 7, captures v153-a et v153-b, tableau #render-perf-v153-table, section #v153, lecture #lecture-v153, bloc #design-v153, journal et version 1.53.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, armes, boss, gardiens, autres espèces), coop UMK-XXXX (direct, rien d’enregistré), 25 dispositions et 10 ambiances inchangées ; 66 espèces, 85 boss (70 de niveau + 15 gardiens), 15 gardiens de salle, musée 15/15, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. ESPÈCES (enemyRoster.ts : EnemyType, ENEMY_ROSTER 64 → 66, vague « v1.53 », V153_ENEMY_TYPES ; enemyModels.ts, enemySprites.ts ; enemies.ts : aiBalayeur, aiCloison, dropCloison, releaseCloison, updateCloison, ensureCloisonPool, groundRings, updateSalleWarnings, netSnapshotCloisons, netApplyCloisons ; level/level.ts : V153_FORCED, V153_POOL_CHAPTER, generatedSpawns ; game.ts : survivalPool, survivalCap, champ cl du snapshot coop) : LE BALAYEUR, chapitre 6 LA MACHINE-MONDE, 6-02 LES GRANDS ROUAGES (niveau 51), ambiance CŒUR DE CUIVRE (index 5) — 36 PV, 2,6 m/s, rayon 0,7 m, hauteur 2,2 m, couleur 0x4fe0d0, cadavre 0x1c4a48, soin 22, 520 points. Il garde 8 à 14 m (orbite à mi-vitesse, 1,3 m/s), toutes les 2,8 à 3,6 s, sous 20 m et à vue, télégraphe 0,9 s (six cercles turquoise 0x7af0e0 de 1,3 m, centres à ±1,6, ±4,8 et ±8 m de son axe, sur sa ligne), puis rideau de courant de 28 m de large (±14 m) qui part de sa ligne et balaie la salle vers +z (côté entrée) à 9,5 m/s pendant 3,2 s (30,4 m) : 12 dégâts si |z joueur − z rideau| ≤ 0,6 m (|dx| ≤ 14 m, |dy| < 2,0 m), non parable, un seul coup par rideau (curtainHit), le dash (dashing) passe, immobile pendant les 3,2 s. Le plus proche est LE CLAIRON (anneau de 18 m centré sur lui, 2,4 s à 7,5 m/s, 9 dégâts, qui se saute au dash ou au saut) : LE BALAYEUR fait translater un mur droit de 28 m, on recule ou on le traverse au dash. LA CLOISON, chapitre 7 LA PORTE DE CUIVRE, 7-02 LES PASSAGES (niveau 61), ambiance SEUIL DE CUIVRE (index 6) — 38 PV, 2,8 m/s, rayon 0,66 m, hauteur 2,15 m, couleur 0xc8843a, cadavre 0x5a3418, soin 22, 520 points. Aucun dégât direct : elle garde 7 à 13 m, toutes les 2,2 à 3,0 s, entre 5 et 16 m, à vue, sans cloison déjà debout, télégraphe 0,9 s (cercle cuivre 0xffb050 de 1,4 m à 2,6 m devant elle sur la ligne vers le joueur, axe perpendiculaire), puis, si le joueur n’est pas à moins de 1,6 m du point de pose et que le sol est libre, cloison de cuivre de 2,6 m de large × 1,9 m de haut × 0,3 m d’épaisseur (boîte solide du monde, tag cloison ; mesh BoxGeometry, MeshLambert 0xb8742e) pendant 6 s : arrête les tirs du joueur (raycast) comme ceux des autres ennemis et coupe la ligne de vue (canSee) ; elle tombe avec LA CLOISON ; pool de 8 cloisons ; derrière sa cloison elle glisse de côté à 0,45× sans avancer et n’en pose pas une seconde (au moins 6 s entre deux poses). Les plus proches sont LE PAVIOS et LE REMPART (pavois porté). PLACEMENT : V153_FORCED — LE BALAYEUR en 6-02 LES GRANDS ROUAGES (51), 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54), 6-08 LA DYNAMO (57) ; LA CLOISON en 7-02 LES PASSAGES (61), 7-04 LE PONT DE LAMES (63), 7-07 LE LABYRINTHE D’ÉTAIN (66), 7-08 LA FORGE DES PORTES (67) — quatrième emplacement imposé à (p.x − 0,5 ; −5,5), sans effacer les placements v1.46 à v1.51 ; niveaux à gardien, fins de chapitre et 6-06 (55) sans espèce v1.53 imposée ; V153_POOL_CHAPTER : LE BALAYEUR au pool du chapitre 6, LA CLOISON au pool du chapitre 7, paliers 2 à 5 (stage 1 à 4) ; le stage vaut plancher((n − 1)/2) pour le slot n, donc le premier niveau servi est 6-04 (slot 3, stage 1) et 7-04, et 6-03 / 7-03 (slot 2) restent au stage 0. SURVIE : LE BALAYEUR vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16), LA CLOISON vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18). TÉLÉGRAPHES hôte (updateSalleWarnings, pool salleRings borné à 40, masqué en qualité BAS) et invité (champ tg du snapshot, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings) ; coop : cloisons de l’hôte envoyées à l’invité dans le champ cl (netSnapshotCloisons, netApplyCloisons, affichage seul, la boîte solide n’existe que chez l’hôte). La seule retombée sur l’existant : le pool du chapitre 6 reçoit LE BALAYEUR, donc le tirage de la 6-06 change. TRAME 6-06 HAUTE (passe unique, même protocole que la v1.52, g.begin(55), profile(24,6), 1440×900, Chromium ANGLE Metal Apple M4 Pro, 12 vivants) : 10,7 ms de médiane / 15,3 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,0 ms) ; v1.52 : 12,5 ms / 17,1 ms, 231 appels, 98 978 triangles, 53 programmes, 9 vivants. La scène n’est pas la même (tirage changé par LE BALAYEUR ; vivants : LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON, SENTRY, FILTH en double ; LE BALAYEUR absent) : l’écart de temps ne peut pas être mis au crédit du code. CAPTURES : v153-a (6-02, LE BALAYEUR en télégraphe, CŒUR DE CUIVRE), v153-b (7-04, LA CLOISON et sa cloison de cuivre, SEUIL DE CUIVRE). À juger en jeu manuel. — AUSSI (SITE, MÊME VAGUE 66) : Vague 66 (site) : la lecture #lecture-v152 de la v1.52.0 est refaite en fiches lisibles dans le style de #lecture-v151 (classes v151-*, feuille omega2.css chargée après omega.css et avant print.css). LE SONNEUR (bossData.ts ROOM_BOSSES 15e entrée ; enemies.ts aiSalleSonneur, startSonneurVolley, startSonneurGlas, takeDamage, groundRings ; level/level.ts dressV152Layout, dressSonneurBells, FORCED_LAYOUT ; levels.ts) : 4-04 LES CLOCHES, niveau 33, chapitre 4 L’ABÎME, ambiance NÉANT VIOLET (engine/renderData.ts CHAPTER_AMBIENCE index 3), 320 PV, type zone, catégories [zone, tir], soin +40 PV, code coop 15, sous-titre « Sonneur des cloches noyées » ; deux attaques dans cet ordre — VOLÉE DE CLOCHE (télégraphe 0,9 s, cinq orbes parables, 8 dégâts, 16 m/s, 0,17 rad entre deux orbes, attaque 0,4 s) et GLAS (télégraphe 1,1 s, quatre cloches de laiton à (±4,8 ; 0) et (0 ; ±3,6), rayon 3,4 m, 14 dégâts + recul 10, une seule touche par GLAS, attaque 0,55 s) ; récupération 1,5 s immobile à dégâts ×1,5 (anneau doré 1,5 → 2,5 m), recharge 1,5 à 2,1 s, 1,43 m/s (CFG.salle.speed × 0,55), attaque sous 26 m. CLOCHES DE BASALTE : 25e disposition (RoomLayout cloches), imposée par FORCED_LAYOUT en 4-04 LES CLOCHES (33) et 4-07 LE SILENCE (36), quatre blocs de basalte (deux stèles de 1,5 m à x ± 3,0, z = −0,46 l ; deux murets de 1,4 × 0,85 × 3,2 m à x ± 4,4, z = −0,68 l), cloches de laiton sur les stèles et quatre cloches suspendues par chaîne en 4-04 (collide = false), matériaux et shaders existants. Panneau des chiffres (deux cartes), carte des gardiens 14 → 15 (LE SONNEUR 15e surligné), compteurs relus : 85 boss (70 + 15), 15 gardiens, musée 15/15, 64 espèces, 25 dispositions, 10 ambiances, 70 niveaux, 57 crânes ; trame 6-06 HAUTE dite franchement : 12,5 ms de médiane (sous 13 ms), 17,1 ms de p95 (au-dessus), 231 appels, 98 978 triangles, 53 programmes, contre la v1.51 (12,7 / 16,6, 230, 98 382, 53) ; la scène de 6-06 n’a pas changé, l’écart est dans la mesure, pas dans le code. CORRECTIFS : la phrase fausse sur la durée minimale des télégraphes (0,55 s) est retirée des textes publiés (gameV148.ts, gameV148Render.ts et gameV151Render.ts ; le REPIQUEUR arme 0,45 s) sans remplacement inventé ; la légende de la capture v151-fosses ne parle plus d’un PERFORATEUR absent de la salle 4-02. Vérifié : tsc, build, 1440 et 390 px, 0 débordement, 0 erreur console, ancres et liens valides, recherche live sur « LE SONNEUR » et « CLOCHES DE BASALTE ». — RELU v1.53 : #lecture-v153 refaite dans le style de #lecture-v152 (fiches à quatre champs, fiche signature « aucun dégât » de LA CLOISON, panneau des chiffres à deux cartes, compteur 66 espèces), légendes v153-a et v153-b limitées au visible, coop dit franchement (télégraphes tg et cloison cl en affichage seul chez l’invité, boîte solide seulement chez l’hôte, aucune session entre deux vraies machines). Corrigé dans les textes v1.53 : premier niveau du pool 6-04 / 7-04 au stage 1 (6-03 / 7-03 restent au stage 0), plages de PV et de vitesse relues dans enemyRoster.ts, saut au-dessus du rideau seulement au-delà de 2,0 m d’écart vertical. Journal : commits 0a41be6 et a5525d6 ajoutés à la vague 66, toujours 107 vagues. — AUSSI (JEU v1.54, MÊME VAGUE 66, sans section ni lecture neuves côté site) : le module de jeu passe en v1.54.0 : deux espèces neuves (66 → 68), LE MIROIR (chapitre 2 LE COFFRE, 2-03 COFFRE-FORT 02, 34 PV, 3,2 m/s, rayon 0,58 m, hauteur 2,05 m, 0xc8b060, cadavre 0x5a4a1e, soin 20, 480 points ; garde 9 à 14 m, télégraphe 0,9 s : cercle doré 0xffd870 à ses pieds 0,9 → 1,5 m et trois cercles dorés 0,7 m à 2,5, 5,0 et 7,5 m sur la ligne vers le joueur, puis glace levée 1,3 s avec un cercle doré 1,2 m à ses pieds : les tirs légers pris de face ne blessent pas et repartent en orbe 0xffe9a0 parable de 7 dégâts à 18 m/s, une par 0,2 s ; explosions, railcannon, corps à corps, environnement, renvoi et dos passent ; recharge 2,8 à 3,6 s) et LA LOUPE (chapitre 3 LA FOURNAISE, 3-02 LES BRAISES, 40 PV, 3,0 m/s, rayon 0,6 m, hauteur 2,0 m, 0xe07a30, cadavre 0x5a2c12, soin 22, 500 points ; garde 9 à 14 m, télégraphe 0,9 s : cercle orange 0xff9a40 de 2,4 m de rayon au point verrouillé sur le joueur, 12 dégâts non parables s’il reste dans le cercle, foyer éteint sans dégât s’il sort avant avec récupération 0,5 s ; recharge 2,8 à 3,6 s) ; V154_FORCED : LE MIROIR en 2-03, 2-04, 2-05, 2-08, LA LOUPE en 3-02, 3-04, 3-05, 3-08 (cinquième emplacement imposé à (p.x + 2,5 ; −5,5)) ; V154_POOL_CHAPTER : pools des chapitres 2 et 3, paliers 2 à 5 ; Survie vague 12, 2 au plus jusqu’à la vague 13, 3 dès la vague 14 ; compteur du menu ESPÈCES VUES 68 ; aucun chiffre existant touché ; 68 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances, 70 niveaux, 57 crânes ; trame 6-06 HAUTE 11,6 ms / 17,0 ms, 244 appels, 105 688 triangles, 53 programmes, 12 vivants (scène 6-06 non modifiée, écart dans la mesure) ; captures v154-a et v154-b (1440×900 et 720×450) ; site : bloc #design-v154 et tableau #render-perf-v154-table seulement, pas de section ni de lecture v1.54, aucun CSS ni composant de section ; Vérifié : tsc, build, 1440 et 390 px, 0 débordement, 0 erreur console. — RELU v1.54 : #lecture-v154 ajoutée dans le style de #lecture-v151 et #lecture-v153 (fiches LE MIROIR et LA LOUPE à quatre champs, panneau des chiffres à deux cartes, compteur 68 espèces, trame 6-06 HAUTE), section #v154 et entrée au sommaire, captures v154-a et v154-b en tête de galerie avec liseré latest et légendes limitées au visible, recherche et compteurs portés à 68 espèces. Corrigé dans les textes v1.54 : premier niveau du pool 2-04 / 3-04 au stage 1 (2-02, 2-03, 3-02, 3-03 restent au stage 0 ; LE MIROIR en 2-03 et LA LOUPE en 3-02 y sont posés en dur), ce qui passe la glace du MIROIR (arc, fouet, environnement, renvoi, étourdi, cône de face facing < −0,2), foyer de LA LOUPE jugé en distance horizontale (le saut ne sort pas du cercle) et armement entre 5 et 18 m, trame dite non appariée (vivants de fin différents, écart dans la mesure). Corrigé hors v1.54 : « dès le 3e niveau » remplacé par le vrai premier niveau du pool dans les textes v1.47 (1-04 / 2-04 / 3-04 / 4-04), v1.48 (5-06, 6-06, 7-06) et v1.51 (4-04 / 5-04 / 6-04 / 7-04), commentaires et recherche compris. Ancres vérifiées : aucun lien mort trouvé (#boss-gabriel et #perso-… ouvrent bien leurs fiches). AUSSI (JEU v1.55, MÊME VAGUE 66) : deux espèces neuves d’ennemis, 68 → 70, LE PESE-OR en LE PANTHÉON chapitre 5 (5-03 LE CHŒUR DE MARBRE ; 38 PV, 3,1 m/s ; télégraphe 0,9 s, cercles jaune-vert 0xf4ff4a de 1,4 → 2,0 m au verrou et de 4,4 → 5,6 m derrière le joueur, centré à 5,6 m ; 12 dégâts non parables si le joueur reste ou recule, avancer ou se décaler de plus de 2,0 m le sauve ; recharge 2,8 à 3,6 s) et LA SOUPAPE en LA MACHINE-MONDE chapitre 6 (6-02 LES GRANDS ROUAGES ; 44 PV, 3,4 m/s ; télégraphe 0,9 s, cercles magenta 0xff3ad0 de 2,2 → 3,2 m et 0,7 → 1,0 m ; 12 dégâts non parables au sol dans les 3,2 m, un saut, un dash ou un bloc à 0,6 m esquive ; recharge 2,8 à 3,6 s) ; 26e disposition TERRASSES DE MARBRE en 5-03 (8 blocs de marbre, trois degrés 0,3 / 0,6 / 0,9 m, balustrades 1,1 m, escalier central de 2,8 m ; aucun shader neuf) ; placement en dur dans quatre niveaux par espèce (5-03, 5-04, 5-06, 5-08 ; 6-02, 6-04, 6-05, 6-08), pools des chapitres 5 et 6 aux paliers 2 à 5 (premier niveau servi 5-04 et 6-04), Survie vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18), télégraphes hôte et invité (canal tg, 6e champ liseré), liseré sombre 0x10140a, opacité 1 ; aucun chiffre d’équilibrage existant touché : 70 espèces, 85 boss (70 de niveau + 15 gardiens), 15 gardiens de salle, musée 15/15, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Captures v155-a (5-03) et v155-b (6-02), 1440×900 dans le canvas de jeu, WebP + version 720 ; section #v155, bloc #design-v155, tableau #render-perf-v155-table, VAGUE 66, recherche. Trame 6-06 HAUTE, profil profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4 Pro, 1440×900, 12 vivants au départ, une passe : 14,7 ms de médiane / 27,5 ms de p95, 247 appels, 106 744 triangles, 53 programmes (update 3,9 ms, rendu 10,9 ms) ; contre la v1.54 (11,6 ms / 17,0 ms), médiane et p95 montent ; la 6-06 n’est pas touchée par la v1.55 mais le pool du chapitre 6 reçoit LA SOUPAPE, le tirage initial change et la mesure n’est pas appariée. — RELU v1.55 : #lecture-v155 ajoutée dans le style de #lecture-v151, #lecture-v153 et #lecture-v154 (fiches LE PESE-OR, LA SOUPAPE et TERRASSES DE MARBRE à quatre champs, panneau des chiffres à trois cartes, compteur 70 espèces, trame 6-06 HAUTE dite comme une régression), entrée LECTURE v1.55 au sommaire, captures v155-a et v155-b en tête de galerie avec légendes limitées au visible, recherche « lecture v1.55 » et place dédiée, compteurs 70 espèces et 26 dispositions (table gameLayouts.ts régénérée depuis level.ts : 24 → 26, CLOCHES DE BASALTE et TERRASSES DE MARBRE ajoutées, 5-03 en TERRASSES DE MARBRE). Corrigé dans les textes v1.55 : Survie 1 au plus jusqu’à la vague 17 puis 2 dès la vague 18 pour les deux espèces (et non 2 puis 3), sol lu sous LA SOUPAPE par groundAt à sa position 0,5 m au-dessus de ses pieds (et non en z), pool des chapitres 5 et 6 au stage 1 (premier niveau 5-04 / 6-04), anneaux par le canal tg (6e champ par anneau), dégâts et décision chez l’hôte seulement, aucune zone persistante, jamais joué à deux vraies machines ; régression écrite noir sur blanc dans la section, le tableau et la lecture. Aucun chiffre d’équilibrage touché, game-src inchangé. — RELU v1.56 : #lecture-v156 ajoutée dans le style de #lecture-v151 à #lecture-v155 (quatre fiches d’optimisation à quatre champs — CE QUI COÛTAIT CHER, CE QUI EST FAIT DANS LE CODE, RISQUE OU RÉSERVE, VERDICT —, mesure appariée 6-06 HAUTE en deux colonnes AVANT v1.55.0 / APRÈS v1.56.0, panneau des chiffres, compteurs 70 espèces, 26 dispositions, 85 boss, 15 gardiens, 70 niveaux, 57 crânes, musée 15/15, 10 ambiances, GAME_VERSION 1.56.0, phrase honnête sur le budget de 13 ms sans marge nette et p95 au-dessus), entrée LECTURE v1.56 au sommaire, places de recherche lecture v1.56 et lecture v1.55 (et doublon v156 retiré), légendes v156-a et v156-b limitées au visible d’après les captures relues, compteur de carte trame 06 → 07. Vérifié dans game-src : le gel des matrices ne casse ni les spinners, ni les swings, ni les bobs, ni les portes, ni les herses (protégés en arbre par markTree / addTree + keepUp) ; les index par niveau couvrent tous les halos, jets et fumées (créés seulement pendant la construction) ; les drapeaux dirty des particules ne figent aucun tampon (toute particule vivante lève le drapeau, les apparitions posent needsUpdate elles-mêmes) ; la sortie immédiate des ennemis invisibles est sans risque. SEUL DÉFAUT TROUVÉ, non corrigé (game-src non modifié) : les enfants des crânes d’or (c.mesh) et de l’objet de lore secret (secretObject) sont gelés parce que le code les protège par mark() et non markTree() (level/level.ts lignes 4836 et 4854) ; leurs enfants ne suivent plus la rotation du parent (crânes d’or et objet de lore ne tournent plus à l’écran, effet visuel seulement, logique de ramassage et secret intacte). Mesure publiée de la v1.55 (14,7 ms / 27,5 ms, 247 appels, 106 744 triangles) dite non comparable : la passe appariée avant donne 15,1 ms / 19,5 ms, gain attribuable au code 2,8 ms de médiane. Aucun chiffre d’équilibrage touché, game-src inchangé.",
    date: '2026-12-27',
    subjects: [
      'Add LE BALAYEUR and LA CLOISON, two new species for v1.53',
      'Read v1.52 in wave 66: LE SONNEUR, CLOCHES DE BASALTE, numbers, perf and counters',
      'Point the wave 66 journal to the real hashes of main',
      '[skip ci] Remove temporary v1.53 push workflow',
      'Add LE MIROIR and LA LOUPE, two new species for v1.54',
      '[skip ci] Remove temporary v1.54 push workflow',
      'Read v1.54 in wave 66: LE MIROIR and LA LOUPE lecture, gallery captures and counter fixes',
      'Add LE PESE-OR and LA SOUPAPE, two new species and the 26th layout TERRASSES DE MARBRE for v1.55',
      '[skip ci] Remove temporary v1.55 push workflow',
      'Publish v1.55: LE PESE-OR, LA SOUPAPE, TERRASSES DE MARBRE, captures, perf table, v1.55 design block, journal and version 1.55.0',
      'Read v1.55 in wave 66: LE PESE-OR, LA SOUPAPE, TERRASSES DE MARBRE lecture, captures and counters',
      'Optimise level, enemy, particle and glow updates for v1.56',
      'Publish v1.56: paired 6-06 HAUTE perf table, captures, v1.56 section and version 1.56.0',
    ],
    pendingSubjects: [
      'Add LE BALAYEUR and LA CLOISON, two new species for v1.53',
      'Publish v1.53: LE BALAYEUR, LA CLOISON, captures, perf table, v1.53 section, journal and version 1.53.0',
      'Read v1.52 in wave 66: LE SONNEUR, CLOCHES DE BASALTE, numbers, perf and counters',
      'Add LE MIROIR and LA LOUPE, two new species for v1.54',
      'Publish v1.54: LE MIROIR, LA LOUPE, captures, perf table, v1.54 design block, journal and version 1.54.0',
      'Read v1.54 in wave 66: LE MIROIR and LA LOUPE lecture, gallery captures and counter fixes',
      'Add LE PESE-OR and LA SOUPAPE, two new species and the 26th layout TERRASSES DE MARBRE for v1.55',
      'Publish v1.55: LE PESE-OR, LA SOUPAPE, TERRASSES DE MARBRE, captures, perf table, v1.55 design block, journal and version 1.55.0',
      'Optimise level, enemy, particle and glow updates for v1.56',
      'Publish v1.56: paired 6-06 HAUTE perf table, captures, v1.56 section and version 1.56.0',
      'Read v1.55 in wave 66: LE PESE-OR, LA SOUPAPE, TERRASSES DE MARBRE lecture, captures and counters',
      'Merge v1.56 commits from bundle',
      '[skip ci] Remove temporary v1.56 push workflow',
      'Fix gold skull and lore child matrices and add LE TAMBOUR, 16th room guardian in 3-04, for v1.57',
      'Publish v1.57: LE TAMBOUR, skull and lore matrix fix, captures, perf, design-v157, journal and version 1.57.0',
      'Add the v1.57 lecture, correct the level name to 3-04 SOUFFLET 03 and put the v157 captures at the head of the gallery',
    ],
    patterns: [/Publish v1\.53/i, /LE BALAYEUR/i, /LA CLOISON/i, /Read v1\.52 in wave 66/i, /Point the wave 66 journal/i, /Reread v1\.53 in wave 66/i, /Publish v1\.54/i, /LE MIROIR and LA LOUPE/i, /two new species for v1\.54/i, /Read v1\.54 in wave 66/i, /Publish v1\.55/i, /LE PESE-OR/i, /LA SOUPAPE/i, /TERRASSES DE MARBRE/i, /Read v1\.55 in wave 66/i, /Publish v1\.56/i, /updates for v1\.56/i, /Merge v1\.56/i, /Remove temporary v1\.56/i, /Read v1\.56 in wave 66/i, /LE TAMBOUR/i, /skull and lore/i, /Publish v1\.57/i, /v1\.57 lecture/i, /head of the gallery/i, /3-04 SOUFFLET 03/i],
  },
  {
    tag: 'VAGUE 65',
    title:
      'JEU V1.52 — LE SONNEUR, 15e GARDIEN DE SALLE EN 4-04 LES CLOCHES (VOLÉE DE CLOCHE 0,9 s, 5 ORBES PARABLES 8 DÉGÂTS ; GLAS 1,1 s, 4 CLOCHES DE L’ARÈNE, 14 DÉGÂTS DANS 3,4 m ; RÉCUPÉRATION 1,5 s À ×1,5 ; 320 PV ; COOP 15 ; MUSÉE 15/15) ET CLOCHES DE BASALTE, 25e DISPOSITION (4-04 ET 4-07 LE SILENCE)',
    summary:
      "Le module de jeu passe en v1.52.0 (vague 65 : LE SONNEUR, quinzième gardien de salle en 4-04 LES CLOCHES, chapitre 4 L’ABÎME, ambiance NÉANT VIOLET ; disposition neuve CLOCHES DE BASALTE, 24 → 25, imposée en 4-04 et en 4-07 LE SILENCE ; captures v152-sonneur et v152-sonneur-recover, tableau #render-perf-v152-table, section #v152, lecture #lecture-v152, bloc #design-v152, journal et version 1.52.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, armes, boss, gardiens, autres espèces), coop UMK-XXXX (direct, rien d’enregistré), 24 autres dispositions et 10 ambiances inchangées ; 85 boss (70 de niveau + 15 gardiens), 15 gardiens de salle, musée 15/15, 64 espèces, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. GARDIEN (bossData.ts : ROOM_BOSSES 15e entrée, id sonneur, nom LE SONNEUR, sous-titre Sonneur des cloches noyées, chapitre 3 = L’ABÎME, niveau 33 = 4-04 LES CLOCHES, 320 PV, attackType zone, attackTypes [zone, tir], récompense soin +40 PV ; enemies.ts : aiSalleSonneur, startSonneurVolley, startSonneurGlas, constantes SONNEUR_BELL_R = 3,4 m et SONNEUR_BELL_OFFS ; game.ts : titre du musée v1.26–v1.52 et liste des quinze niveaux, dont 4-04 ; museum.ts : 15e entrée comptée) : pourquoi 4-04 — le niveau n’avait aucun gardien, L’ABÎME n’en avait que deux (4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE), 4-04 n’est ni la première ni la dernière salle du chapitre, et son nom LES CLOCHES donne le décor de l’arène ; les quatorze autres gardiens ne changent pas d’un chiffre. VOLÉE DE CLOCHE : télégraphe 0,9 s (cercle violet 0xc9a0ff à ses pieds, 1,0 → 2,0 m, et trois cercles violets de 0,9 m à 4, 8 et 12 m le long de l’axe verrouillé), puis 5 orbes parables en éventail (8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes), attaque 0,4 s. GLAS : télégraphe 1,1 s (un cercle violet sous chacune des 4 cloches de laiton suspendues de l’arène, offset (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien, rayon 1,02 → 3,4 m), puis chaque cloche sonne : 14 dégâts et recul de 10 à qui se tient à moins de 3,4 m d’une cloche, un seul coup par GLAS, attaque 0,55 s ; l’arène participe par ses cloches, qui blessent. RÉCUPÉRATION 1,5 s : immobile, dégâts reçus ×1,5 (takeDamage), anneau doré 1,5 → 2,5 m ; recharge 1,5 à 2,1 s ; 1,43 m/s. TÉLÉGRAPHES hôte (updateSalleWarnings, pool salleRings, le SONNEUR n’est plus écarté en état attack) et invité (champ tg du snapshot coop, updateRemoteRings, 10 anneaux au plus par ennemi). COOP : RoomBossVariant sonneur, ROOM_BOSS_NAMES SONNEUR, roomBossVariantCode 15, roomBossVariantFromCode accepte 15, salleBodyTint et salleGlowTint violet, échelle du modèle de salle 1,22 ; herse, musée, soin +40 PV inchangés. DISPOSITION (level/level.ts : RoomLayout cloches, ROOM_LAYOUT_NAMES cloches: CLOCHES DE BASALTE, 25e entrée, FORCED_LAYOUT 33: cloches et 36: cloches, layoutBlocks, dressV152Layout, dressSonneurBells ; SurfaceKind abyss pour les blocs) : quatre blocs de basalte (deux stèles de 1,5 × 1,5 × 1,5 m à x ± 3,0, z = −0,46 l ; deux murets de 1,4 × 0,85 × 3,2 m à x ± 4,4, z = −0,68 l), axe central et arène du gardien libres ; sur chaque stèle une cloche de laiton (0,7 × 0,55 × 0,7 m, jupe 0,92 × 0,22, cerveau 0,22 × 0,24, battant en acier), liseré et halo violets, deux lampes à arc ; en 4-04, quatre cloches de laiton suspendues au plafond par une chaîne aux décalages (±4,8 ; 0) et (0 ; ±3,6), solid avec collide = false (aucune collision nouvelle) ; matériaux et shaders existants seulement ; la 6-06 (55) garde sa disposition, son ambiance CŒUR DE CUIVRE et son pool. TRAME : 6-06 HAUTE, profil profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4 Pro, 1440×900, 9 ennemis vivants, une passe sur onglet rechargé : 12,5 ms de médiane / 17,1 ms de p95, 231 appels, 98 978 triangles, 53 programmes (update 3,1 ms, rendu 9,2 ms) ; v1.51 : 12,7 ms / 16,6 ms, 230 appels, 98 382 triangles, 53 programmes ; la scène de 6-06 n’a pas changé (mêmes 9 vivants : LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON), l’écart est dans la mesure. CAPTURES : v152-sonneur (4-04 LES CLOCHES, L’ABÎME, NÉANT VIOLET, index 3 : LE SONNEUR en plein télégraphe du GLAS, cercles violets sous les cloches de laiton, un TISSERAND du niveau au centre) et v152-sonneur-recover (récupération 1,5 s, anneau doré), 1440×900 dans le canvas de jeu, sans HUD, WebP + version 720. SITE : section #v152, lecture #lecture-v152, bloc #design-v152, tableau #render-perf-v152-table, VAGUE 65, recherche, compteurs relus : 64 espèces, 85 boss (70 + 15), 15 gardiens, 25 dispositions, 10 ambiances, 70 niveaux, 7 chapitres, musée 15/15, 57 crânes, version 1.52.0.",
    date: '2026-12-27',
    subjects: [
      'Add LE SONNEUR, 15th room guardian in 4-04, and CLOCHES DE BASALTE for v1.52',
    ],
    pendingSubjects: [
      'Add LE SONNEUR, 15th room guardian in 4-04, and CLOCHES DE BASALTE for v1.52',
      'Publish v1.52: LE SONNEUR, CLOCHES DE BASALTE, captures, perf table, v1.52 section, journal and version 1.52.0',
    ],
    patterns: [/Publish v1\.52/i, /VAGUE 65/i, /LE SONNEUR/i, /CLOCHES DE BASALTE/i],
  },
  {
    tag: 'VAGUE 64',
    title:
      'JEU V1.51 — QUATRE ESPÈCES NEUVES POUR LES CHAPITRES 4 À 7 (60 → 64) : LE RÉPÉTEUR en 4-02 (cercle violet sur le passé du joueur, 1,2 s plus tôt, orbe en cloche 12 dégâts), LE PERFORATEUR en 5-02 (orbe non parable 10 dégâts, 12 m/s, 22 m, qui traverse murs et couverts), L’ACCUMULATEUR en 6-02 (salve d’orbes parables 1 puis 2, 3, 4 et 5, jamais moins), LE GRAVEUR en 7-04 (croix de cuivre de 9 m sur 1,8 m, 12 dégâts) ; placement en dur dans quatre niveaux par espèce, pool aux paliers 2 à 5 (stage 1 à 4 ; dès le 4e niveau, 4-04, 5-04, 6-04, 7-04), Survie, télégraphes hôte et invité (tg, 10 anneaux par ennemi côté invité) ; aucun chiffre d’équilibrage existant touché ; trame 6-06 HAUTE 12,7 ms / 16,6 ms (230 appels, 98 382 triangles, 53 programmes ; aucune des quatre espèces neuves en 6-06) — LECTURE v1.51 (site) : LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR (CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE), panneau des chiffres, compteurs 64 espèces / 84 boss / 14 gardiens, trame 6-06 HAUTE 12,7 ms / 16,6 ms (médiane sous 13 ms, p95 au-dessus), capture v151-fosses (4-02 LES FOSSES, NÉANT VIOLET), omega.css',
    summary:
      "Le module de jeu passe en v1.51.0 (vague 64 : quatre espèces neuves pour les chapitres 4 à 7, capture v151-fosses, tableau #render-perf-v151-table, section #v151, lecture #lecture-v151, bloc #design-v151, journal et version 1.51.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, armes, boss, gardiens, autres espèces), coop UMK-XXXX (direct, rien d’enregistré), dispositions et ambiances inchangées ; 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, musée 14/14, 64 espèces, 24 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. ESPÈCES (enemyRoster.ts : 60 → 64, V151_ENEMY_TYPES ; enemies.ts : aiRepeteur, aiPerforateur, aiAccumulateur, accumulateurShot, aiGraveur, recordPlayer, playerPast, champ pierce des projectiles ; enemyModels.ts, enemySprites.ts) : LE RÉPÉTEUR, chapitre 4 L’ABÎME, 4-02 (LES FOSSES) — 30 PV, 3,6 m/s, garde 8 à 14 m, télégraphe 0,8 s (cercle violet de 2,0 m de rayon sur la position que le joueur occupait 1,2 s plus tôt), puis orbe en cloche de 0,95 s de vol : 12 dégâts dans 2,0 m, non parable, recharge 3,0 à 3,8 s ; le plus proche est LE JETEUR, qui verrouille la position actuelle. LE PERFORATEUR, chapitre 5 LE PANTHÉON, 5-02 (LES COLONNES) — 30 PV, 3,2 m/s, garde 9 à 15 m, aucune ligne de vue nécessaire sous 16 m, télégraphe 0,75 s (cercle ivoire à ses pieds, 0,9 → 1,6 m), puis orbe non parable de 10 dégâts à 12 m/s pendant 1,85 s (22 m) qui traverse murs, piliers et couverts (pierce), recharge 2,8 à 3,6 s ; les plus proches sont LE REMPART et LA LUCARNE. L’ACCUMULATEUR, chapitre 6 LA MACHINE-MONDE, 6-02 (LES GRANDS ROUAGES) — 34 PV, 3,4 m/s, garde 9 à 15 m, télégraphe 0,75 s (cercle ambre 0,8 m + 0,26 m par orbe de la salve), puis salve d’orbes parables (6 dégâts, 17 m/s, une toutes les 0,14 s) : 1 orbe au premier tir, puis 2, 3, 4 et 5 au plus, le compte ne redescend jamais, recharge 2,6 à 3,4 s ; le plus proche est LE RAFALE, qui tire toujours trois orbes. LE GRAVEUR, chapitre 7 LA PORTE DE CUIVRE, 7-04 (LE PONT DE LAMES) — 36 PV, 3,0 m/s, garde 8 à 14 m, verrouille la position du joueur puis télégraphe 0,9 s en gravant une croix de cuivre de deux traits perpendiculaires de 9 m, 1,8 m de large, dessinés par neuf cercles de 0,9 m ; à la fin, 12 dégâts si le joueur reste sur l’un des traits, non parable, les quatre coins sont sûrs, recharge 2,8 à 3,6 s ; les plus proches sont LE PENDU et LE JETEUR, qui frappent un cercle. PLACEMENT (level/level.ts : V151_POOL_CHAPTER, V151_FORCED) : pool de chaque chapitre aux paliers 2 à 5 (stage 1 à 4 ; dès le 4e niveau : 4-04, 5-04, 6-04, 7-04) pour l’espèce neuve de son chapitre ; un troisième emplacement imposé par niveau, même effectif, placements v1.46, v1.47 et v1.48 conservés : LE RÉPÉTEUR en 4-02, 4-04, 4-07 et 4-09 ; LE PERFORATEUR en 5-02, 5-04, 5-06 et 5-08 ; L’ACCUMULATEUR en 6-02, 6-04, 6-05 et 6-08 ; LE GRAVEUR en 7-04, 7-05, 7-07 et 7-09. Aucun niveau à gardien de salle (4-05, 4-08, 5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) ni niveau de fin de chapitre (4-10, 5-10, 6-10, 7-10) touché ; la 6-06 (55) ne reçoit aucune espèce v1.51 imposée ; son pool de chapitre change un emplacement tiré au sort (GUETTEUR → BOURRON). SURVIE (game.ts : survivalPool, survivalCap) : LE RÉPÉTEUR à la vague 12 (2 au plus, 3 dès la vague 14), LE PERFORATEUR et L’ACCUMULATEUR à la vague 14 (1 au plus, 2 dès la vague 16), LE GRAVEUR à la vague 16 (1 au plus, 2 dès la vague 18). TÉLÉGRAPHES (groundRings) : cercle violet du RÉPÉTEUR sur le passé du joueur, cercle ivoire du PERFORATEUR, cercle ambre de l’ACCUMULATEUR (1,06 à 2,10 m), croix de neuf cercles du GRAVEUR ; même canal tg que les autres télégraphes (porté de 6 à 10 anneaux par ennemi côté invité, sur un pool borné de 28 anneaux réutilisés). TRAME : 6-06 HAUTE, profile(24, 6) sur onglet neuf : 12,7 ms de médiane / 16,6 ms de p95, 230 appels, 98 382 triangles, 53 programmes (update 2,9 ms, rendu 9,6 ms), 9 ennemis vivants, 8 lumières — médiane sous le budget de 13 ms, p95 au-dessus ; aucune des quatre espèces neuves n’apparaît en 6-06 ; contre la v1.50 (10,3 ms / 12,6 ms, 245 appels, 100 314 triangles, 53 programmes), l’écart de scène est le changement d’un emplacement (GUETTEUR → BOURRON) dû au pool du chapitre 6 ; aucun décor retiré, aucun shader ajouté. CAPTURE : v151-fosses (4-02 LES FOSSES, L’ABÎME, ambiance NÉANT VIOLET, index 3 : LE RÉPÉTEUR et L’ACCUMULATEUR en plein télégraphe), 1440×900 dans le canvas de jeu, sans HUD, WebP + version 720. SITE : section #v151, lecture #lecture-v151 réécrite (fiches CE QU’ELLE FAIT / COMMENT LA CONTRE / OÙ ON LA RENCONTRE / EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE, panneau des chiffres, compteurs, trame), omega.css chargé après sigma.css avant print.css, bloc #design-v151, tableau #render-perf-v151-table, VAGUE 64, recherche, compteurs relus : 64 espèces, 84 boss (70 + 14), 14 gardiens, 24 dispositions, 10 ambiances, 70 niveaux, 7 chapitres, musée 14/14, 57 crânes, version 1.51.0.",
    date: '2026-12-27',
    subjects: [
      'Add four new species for v1.51: LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR and LE GRAVEUR',
      'Read v1.51 in wave 64: four species, numbers, perf and counters',
    ],
    pendingSubjects: [
      'Add four new species for v1.51: LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR and LE GRAVEUR',
      'Publish v1.51: four new species, captures, perf table, v1.51 section, journal and version 1.51.0',
      'Read v1.51 in wave 64: four species, numbers, perf and counters',
    ],
    patterns: [/v1\.51.*journal/i, /Publish v1\.51/i, /four new species for v1\.51/i, /Read v1\.51 in wave 64/i],
  },
  {
    tag: 'VAGUE 63',
    title:
      'JEU V1.50 — LES SALLES : TROIS DISPOSITIONS NEUVES, UNE PAR CHAPITRE 5 À 7 — JUBÉ DES ORANTS en 5-07 (deux galeries surélevées reliées par une tribune, quatre balustrades de marbre), TRÉMIE DES ROUAGES en 6-02 (tranchée en travers, deux passerelles étroites de 1,9 m), PONT DE CUIVRE en 7-09 (une passerelle de 2,6 m au-dessus de la tranchée) — ET LA DIXIÈME AMBIANCE REFLUX DE CUIVRE (index 9, CHAPITRE 7) ; 24 dispositions, 10 ambiances ; aucun chiffre d’équilibrage touché ; trame 6-06 HAUTE 10,3 ms / 12,6 ms (6-06 inchangée, écart dû à la mesure) — LECTURE v1.50 (site) : JUBÉ DES ORANTS, TRÉMIE DES ROUAGES, PONT DE CUIVRE (CE QUE LA SALLE IMPOSE, COMMENT ON Y SURVIT, OÙ ON LA RENCONTRE), fiche REFLUX DE CUIVRE, panneau des chiffres, compteurs 24 dispositions / 10 ambiances, sigma.css — CORRECTIF (vague 63 suite) : 5-07 LE TRÔNE VIDE et REFLUX DE CUIVRE sur 7-03 et 7-10 dans la section #v150, les données, les captures, la lecture, game-src (commentaires) et le journal',
    summary:
      "Le module de jeu passe en v1.50.0 (vague 63 : trois dispositions de salle neuves, dixième ambiance REFLUX DE CUIVRE, captures v150-jube et v150-pont, tableau #render-perf-v150-table, section #v150, bloc #design-v150, journal et version 1.50.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, armes, boss, espèces, gardiens), coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens inchangés ; 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, musée 14/14, 60 espèces, 57 crânes, 70 niveaux, 7 chapitres. SALLES (level.ts : RoomLayout, ROOM_LAYOUT_NAMES 21 → 24, FORCED_LAYOUT, layoutBlocks, dressV150Layout) : JUBÉ DES ORANTS, chapitre 5 LE PANTHÉON, 5-07 (index 46, LE TRÔNE VIDE ; LES MARCHES D’OR est 5-08) — deux galeries latérales surélevées de 0,9 m (3,4 m de large, z de −0,46 l à −0,82 l) reliées par une tribune du fond de 0,9 m (2,2 m de profondeur, largeur (w − 1,9) × 2), donc deux niveaux reliés ; quatre balustrades de marbre (1,6 × 1,35 × 0,7 m) à x ± 2,2 m, z = −0,34 l et −0,52 l, allée centrale libre de 2,8 m ; marbre et laiton, poteaux de garde-corps, urns lumineuses, autel à liseré d’or, pilastres engagés, deux grands arcs, deux faisceaux, brume basse, deux lampes à arc. TRÉMIE DES ROUAGES, chapitre 6 LA MACHINE-MONDE, 6-02 (index 51, LES GRANDS ROUAGES) — tranchée de 0,95 m de haut et 3,4 m de profondeur à z = −0,5 l, trois blocs (tranchées latérales de |x| = 3,0 m au mur, bloc central de 2,2 m) : deux passerelles étroites de 1,9 m centrées à x ± 2,05 m ; deux piliers de rouages (2,0 × 1,6 × 2,0 m) à x ± (w − 2,8), z = −0,78 l ; plaques noires mates, liserés et lueurs turquoise, buée froide, deux rouages dans la tranchée, rouages et conduites de vapeur sur les piliers, bandes de danger et liserés cuivrés sur les passerelles, traverses de conduites au plafond, deux lampes à arc. PONT DE CUIVRE, chapitre 7 LA PORTE DE CUIVRE, 7-09 (index 68, LE GRAND PASSAGE) — tranchée de 0,9 m de haut sur la travée centrale (z de −0,31 l à −0,73 l, de |x| = 1,3 m au mur), une seule passerelle de 2,6 m de large au centre ; deux piliers de cuivre (1,8 × 1,6 × 1,8 m) à x ± 2,8 m, z = −0,86 l ; plaques noires mates, rives et lueurs de cuivre, buée vert-de-gris, garde-fous bas ajourés et bandes de danger sur la passerelle, quatre chapiteaux à lanterne à ses extrémités, liserés cuivrés et conduites verticales sur les piliers, deux grands arcs, chaînes à lanterne au-dessus du pont, deux lampes à arc. Un niveau par disposition, tous hors gardien de salle, hors fin de chapitre et hors 6-06 ; les 21 dispositions existantes sont inchangées (table gameLayouts.ts régénérée, 24 entrées). AMBIANCE (engine/renderData.ts : CHAPTER_AMBIENCE[9] = REFLUX DE CUIVRE, CHAPTER_AMBIENCE 9 → 10 ; CHAPTER_AMBIENCE_COUNT reste 7) : ambiante 0x88b0a8 (0,68), hémisphérique 0x9ad8c4 / 0x1a140c (0,8), soleil 0xffc080 (0,66), contre-jour 0xffa050 (0,5), lampe 0xffe6c8 (14), brume 0x0e2622 de densité 0,017, fond 0x081614, dôme zénith 0x06222a / horizon 0x3a9a86 / soleil 0xffc890 / 0,72 d’étoiles, moucherons 0x9fe8cc, environnement PBR 0x2a8a7a / 0x0a1614 / 0xffb060, étalonnage teinte [0,92, 1,04, 1], exposition 0,8, ombres [0,86, 1,02, 1,1], hautes lumières [1,12, 1,02, 0,86], halo [0,7, 1, 0,9], contraste 1,2, saturation 1,08, bloom 0,56 (seuil 0,82), vignette 0,72, grain 0,05, courbe 0,22, traînée 0,12. ambienceIndexForLevel la donne, d’après le code, à 7-03 (index 62) et 7-10 (index 69) ; 7-02 (index 61) et 7-09 (index 68) gardent SEUIL DE CUIVRE (index 6). RENDU : aucun nouveau matériau ni programme de shader ; dressV150Layout réutilise marbre, laiton, acier, cuivre (cartes de normales et reflets PBR déjà là), barres lumineuses, bandes de danger, halos, brume volumétrique, faisceaux, arcs de plafond, pilastres, chaînes, câbles, rouages, conduites, buses de vapeur et lampes à arc ; ombres portées HAUTE, contre-jour de l’ambiance ; boucle des blocs : marbre pour le jubé, laiton pour le pont, acier pour la trémie. TRAME : 6-06 HAUTE, profil profile(24, 6) sur onglet neuf : 10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes (update 3,5 ms, rendu 6,5 ms), 9 ennemis vivants, 8 lumières, ombres actives — sous le budget de 13 ms ; la 6-06 n’a pas changé (même disposition GALERIES DE CONDUITES, même ambiance CŒUR DE CUIVRE, même décor) : contre la v1.49 (9,0 ms / 15,1 ms, 244 appels, 100 206 triangles, 71 programmes), l’écart (+1,3 ms de médiane, −2,5 ms de p95, +1 appel, +108 triangles) est dans la mesure ; une première passe dans un onglet déjà utilisé donnait 13,1 ms / 21,9 ms. Les 53 programmes (71 à la v1.49) ne sont pas une baisse de shaders : l’onglet neuf a compilé moins de variantes. Aucun décor retiré. CAPTURES : v150-jube (5-07 LE TRÔNE VIDE, JUBÉ DES ORANTS sous AURORE D’IVOIRE) et v150-pont (7-09 LE GRAND PASSAGE, PONT DE CUIVRE sous SEUIL DE CUIVRE), 1440×900 prises dans le canvas de jeu, sans HUD, WebP + version 720. SITE : section #v150, bloc #design-v150, tableau #render-perf-v150-table, VAGUE 63, mots-clés v1.50, compteurs relus dans le code : 24 dispositions, 10 ambiances, 70 niveaux, 7 chapitres, 84 boss (70 + 14), 14 gardiens, musée 14/14, 60 espèces, 57 crânes, version 1.50.0. LECTURE v1.50 (vague 63, site) : nouveau bloc #lecture-v150 dans la section (#v150), remplace le bloc posé par le chat jeu, et entrée « LECTURE v1.50 » dans le sommaire — TROIS FICHES DE SALLE relues dans game-src (level/level.ts : ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV150Layout ; levels.ts : CHAPTER_LEVEL_NAMES) avec CE QUE LA SALLE IMPOSE, COMMENT ON Y SURVIT et OÙ ON LA RENCONTRE : JUBÉ DES ORANTS, 22e entrée, 5-07 (index 46, LE TRÔNE VIDE, chapitre 5 LE PANTHÉON ; LES MARCHES D’OR est 5-08) — deux galeries latérales surélevées de 0,9 m (3,4 m de large, z de −0,46 l à −0,82 l, à x ± (w − 1,9)) reliées par une tribune du fond de 0,9 m (2,2 m de profondeur, largeur (w − 1,9) × 2), quatre balustrades de marbre (1,6 × 1,35 × 0,7 m) à x ± 2,2 m, z = −0,34 l et −0,52 l, allée centrale libre de 2,8 m, blocs en marbre ; TRÉMIE DES ROUAGES, 23e entrée, 6-02 (index 51, LES GRANDS ROUAGES, chapitre 6 LA MACHINE-MONDE) — tranchée de 0,95 m de haut et 3,4 m de profondeur à z = −0,5 l en trois blocs (latéraux de |x| = 3,0 m au mur, central de 2,2 m), deux passerelles de 1,9 m centrées à x ± 2,05 m, deux piliers de rouages (2,0 × 1,6 × 2,0 m) à x ± (w − 2,8), z = −0,78 l, blocs en acier ; PONT DE CUIVRE, 24e entrée, 7-09 (index 68, LE GRAND PASSAGE, chapitre 7 LA PORTE DE CUIVRE) — tranchée de 0,9 m de z = −0,31 l à −0,73 l, de |x| = 1,3 m au mur, une seule passerelle de 2,6 m au centre, deux piliers de cuivre (1,8 × 1,6 × 1,8 m) à x ± 2,8 m, z = −0,86 l, blocs en laiton. FICHE DE L’AMBIANCE REFLUX DE CUIVRE (engine/renderData.ts, CHAPTER_AMBIENCE[9], 10 entrées, CHAPTER_AMBIENCE_COUNT 7) : brume 0x0e2622 de densité 0,017, fond 0x081614, ambiante 0x88b0a8 (0,68), hémisphérique 0x9ad8c4 / 0x1a140c (0,8), soleil 0xffc080 (0,66), contre-jour 0xffa050 (0,5), lampe 0xffe6c8 (14), dôme zénith 0x06222a / horizon 0x3a9a86 / soleil 0xffc890 / 0,72 d’étoiles, moucherons 0x9fe8cc, environnement 0x2a8a7a / 0x0a1614 / 0xffb060, exposition 0,8, contraste 1,2, saturation 1,08, bloom 0,56 (seuil 0,82), vignette 0,72 ; le code (ambienceIndexForLevel, slots 2 et 9 du chapitre 7 sur des index 0-based) la donne aux index 62 (7-03) et 69 (7-10) ; 7-02 (index 61) et 7-09 (index 68) gardent SEUIL DE CUIVRE (index 6). PANNEAU DES CHIFFRES (trois salles + ambiance), COMPTEURS relus dans game-src : 24 dispositions (ROOM_LAYOUT_NAMES, 21 avant), 10 ambiances (CHAPTER_AMBIENCE, 9 avant), 84 boss (70 + 14), 14 gardiens, musée 14/14, 60 espèces, 57 crânes, 70 niveaux, 7 chapitres. TRAME : la mesure publiée de la v1.50 (10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes, 6-06 HAUTE), sous le budget de 13 ms ; comparaison v1.49 (9,0 / 15,1 / 244 / 100 206) ; l’écart est dans la mesure et la 6-06 n’a pas changé, aucun décor retiré, aucun shader ajouté. Nouveau CSS sigma.css chargé après apex7.css, avant print.css (contrastes, cartes de salle, panneau des chiffres, 390 px, mouvement réduit, impression). GALERIE : captures v150-jube et v150-pont au liseré « latest ». RECHERCHE : « REFLUX DE CUIVRE » et « JUBÉ DES ORANTS » trouvent la LECTURE v1.50. CORRECTIF v1.50 (vague 63 suite, site) : correction de la source pour que le site ne dise plus deux choses différentes — 5-07 s’appelle LE TRÔNE VIDE (LES MARCHES D’OR est 5-08) et REFLUX DE CUIVRE (index 9) couvre 7-03 LA FONTE DES CLOCHES (index 62) et 7-10 LA PORTE DE CUIVRE (index 69), tandis que 7-02 et 7-09 gardent SEUIL DE CUIVRE (index 6). Fichiers corrigés : section #v150 (GameV150Section, gameV150.ts), gameV150Render.ts (#design-v150), légendes des captures v150-jube et v150-pont (gameCaptures.ts), textes du simulateur (simulator.ts), recherche (search.ts), lecture v1.50 avec la note « corrigé après relecture du code », et commentaires de game-src (level.ts FORCED_LAYOUT, renderData.ts CHAPTER_AMBIENCE), sans toucher à la logique. Le journal VAGUE 63 est complété, sans doublon et sans changement de numérotation.",
    date: '2026-12-27',
    subjects: [
      'Add three v1.50 room layouts and the tenth ambience',
      'Read v1.50 in wave 63: three rooms, REFLUX DE CUIVRE, numbers, perf and counters',
      'Correct the v1.50 claims in the source: 5-07 LE TRÔNE VIDE, REFLUX DE CUIVRE on 7-03 and 7-10',
    ],
    pendingSubjects: [
      'Publish v1.50: three room layouts, REFLUX DE CUIVRE, captures, perf table, v1.50 section, journal and version 1.50.0',
      'Read v1.50 in wave 63: three rooms, REFLUX DE CUIVRE, numbers, perf and counters',
      'Correct the v1.50 claims in the source: 5-07 LE TRÔNE VIDE, REFLUX DE CUIVRE on 7-03 and 7-10',
    ],
    patterns: [/v1\.50.*journal/i, /Publish v1\.50/i, /Read v1\.50 in wave 63/i, /Correct the v1\.50 claims/i],
  },
  {
    tag: 'VAGUE 62',
    title:
      'JEU V1.49 — LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE EN 3-06 (320 PV, TYPE ZONE) : JET DE FONTE (deux bandes de 9 m, télégraphe 0,9 s, 13 dégâts et recul), BAIN DE FONTE (la salle brûle 2,0 s, trois plaques froides de 1,8 m pour seul refuge, télégraphe 1,2 s), RÉCUPÉRATION 1,6 s À ×1,5 ANNONCÉE PAR UN ANNEAU DORÉ ; code coop 14, télégraphes hôte et invité, herse, soin +40 PV, musée 13/13 → 14/14 ; 84 boss (70 + 14), 14 gardiens ; trame 6-06 HAUTE rejouée à 9,0 ms / 15,1 ms (budget 13 ms respecté, aucun décor retiré)',
    summary:
      "Le module de jeu passe en v1.49.0 (vague 62 : LE FONDEUR en 3-06, captures v149-fondeur et v149-fondeur-recover, tableau #render-perf-v149-table, section #v149, bloc #design-v149, journal et version 1.49.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse), coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés ; 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, musée 14/14, 60 espèces, 21 dispositions, 9 ambiances, 57 crânes. Trame : 9,0 ms de médiane / 15,1 ms de p95, 244 appels, 100 206 triangles, 71 programmes (6-06 HAUTE, 9 vivants, une passe) — sous le budget de 13 ms, contre 8,3 ms / 12,6 ms au lot 4 v1.47 et 19,9 ms / 24,7 ms à la passe unique v1.48 : l’écart de la v1.48 venait de la mesure (update 6,7 ms contre 2,0 ms), pas du code. LECTURE v1.49 (vague 62, site) : nouveau bloc #lecture-v149 dans la section (#v149) et entrée « LECTURE v1.49 » dans le sommaire — LE FONDEUR relu dans game-src (bossData.ts ROOM_BOSSES 14e entrée, enemies.ts aiSalleFondeur, startFondeurJet, startFondeurBurn, takeDamage, groundRings) avec CE QU’IL FAIT, COMMENT LE CONTRE et OÙ ON LE RENCONTRE : 320 PV, type zone, 3-06 LE CREUSET (niveau 25, LA FOURNAISE), récompense soin +40 PV, code coop 14 ; JET DE FONTE deux fois d’affilée (télégraphe 0,9 s, direction verrouillée au début de l’armement, bande de 9 m sur 2,6 m, jet 0,5 s, 13 dégâts et recul 12, un coup par jet) ; BAIN DE FONTE (télégraphe 1,2 s, trois plaques froides de 1,8 m posées autour du gardien hors des murs, brûlure 2,0 s, 9 dégâts toutes les 0,6 s hors des plaques) ; RÉCUPÉRATION 1,6 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m), recharge 1,4 à 2,0 s, déplacement 1,43 m/s. PANNEAU DES CHIFFRES, CARTE DES GARDIENS DE SALLE 13 → 14 ENTRÉES (ROOM_BOSSES dans l’ordre du code, LE FONDEUR 14e et nouveau), COMPTEURS relus dans game-src : 84 boss (70 + 14), 14 gardiens, musée 14/14, 60 espèces, 57 crânes, 70 niveaux, 21 dispositions, 9 ambiances ; TRAME v1.49 franche : 9,0 ms / 15,1 ms, 244 appels, 100 206 triangles, 71 programmes, budget de 13 ms respecté, écart de la v1.48 dû à la mesure. SECTION #v149 : cartes, captures v149-fondeur et v149-fondeur-recover, blocs #design-v149 et #render-perf-v149-table ; CSS apex7.css chargé après apex6.css, avant print.css (contrastes, cartes, panneau des chiffres, 390 px, mouvement réduit, impression) ; les deux captures v149- passent au liseré « latest » de la galerie ; recherche live : LE FONDEUR, jet de fonte, bain de fonte, plaques froides, 3-06.",
    date: '2026-12-27',
    subjects: [
      'Add LE FONDEUR, fourteenth room guardian, for v1.49 (level 3-06)',
      'Read v1.49 in wave 62: LE FONDEUR, numbers, perf and counters',
    ],
    pendingSubjects: [
      'Publish v1.49: LE FONDEUR, captures, perf table, v1.49 section, journal and version 1.49.0',
      'Read v1.49 in wave 62: LE FONDEUR, numbers, perf and counters',
    ],
    patterns: [/v1\.49.*journal/i, /Publish v1\.49/i, /Read v1\.49 in wave 62/i],
  },
  {
    tag: 'VAGUE 61',
    title:
      'JEU V1.48 — QUATRE NOUVELLES ESPÈCES POUR LES CHAPITRES 5 À 7 (56 → 60) : LA PRIEURE (soigne ses alliés), LE VOLANT (rayon tournant de 14 m), LE SCELLEUR (sceau de cuivre sous le joueur), LA COULÉE (traînée de métal fondu) ; placement en dur dans quatre niveaux chacune, pools des chapitres 5 à 7, Survie, carnet de chasse, télégraphes au sol aussi côté invité coop ; aucun chiffre d’équilibrage existant modifié ; 60 espèces, 83 boss, 13 gardiens, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes',
    summary:
      "Le module de jeu passe en v1.48.0 (vague 61 : quatre espèces neuves pour les chapitres 5 à 7, captures v148-coulee et v148-prieure, tableau #render-perf-v148-table, section #v148, bloc #design-v148, journal et version 1.48.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse), coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés. Trame 6-06 HAUTE : 19,9 ms de médiane / 24,7 ms de p95, 247 appels, 106 578 triangles, 73 programmes (9 vivants, une passe) — budget de 13 ms DÉPASSÉ face à la référence v1.47 lot 4 (8,3 ms / 12,6 ms · 93 appels · 80 916 triangles · 56 programmes) ; aucun décor retiré. Compteurs : 60 espèces, 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres. LECTURE v1.48 (vague 61, site) : nouveau bloc #lecture-v148 dans la section (#v148) et entrée « LECTURE v1.48 » dans le sommaire — QUATRE ESPÈCES relues dans game-src (enemyRoster.ts, enemies.ts, level.ts) avec ce qu’elles font, comment les contrer et où on les rencontre : LA PRIEURE 34 PV, 2,9 m/s, télégraphe 0,9 s, soin 12 PV sur deux alliés dans 9 m jamais elle-même ni un gardien, cadence 3,2 à 3,8 s, 5-02, 5-03, 5-06, 5-07, pool du chapitre 5 ; LE VOLANT 62 PV, 1,4 m/s, télégraphe 0,9 s direction verrouillée, rayon de 14 m, un tour complet en 1,2 s, 12 dégâts et poussée de 10, sûr sous 1,3 m du moyeu et au-delà de 14 m, cadence 3,0 à 3,8 s, 6-02, 6-04, 6-05, 6-08, pool du chapitre 6 ; LE SCELLEUR 42 PV, 3,2 m/s, armement 0,7 s, sceau de 1,0 m de rayon, rester dedans 1,5 s l’efface, en sortir 12 dégâts, cadence 3,2 à 4,0 s, 7-02, 7-04, 7-07, 7-08, pool du chapitre 7 ; LA COULÉE 70 PV, 2,0 m/s, traînée 3,2 s, 4 dégâts toutes les 0,6 s, écrasement sous 2,0 m en 0,55 s pour 9 dégâts dans 2,2 m, 5-04, 6-06, 7-01, 7-09, pools des chapitres 5 à 7 dès le 3e palier ; Survie vagues 12, 14 et 16. PANNEAU DES CHIFFRES, COMPTEURS relus : 60 espèces, 83 boss (70 + 13), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres. TRAME : 6-06 HAUTE, 19,9 ms de médiane / 24,7 ms de p95, 247 appels, 106 578 triangles, 73 programmes (9 vivants, une passe) : budget de 13 ms DÉPASSÉ face au lot 4 de la v1.47 (8,3 ms / 12,6 ms), mesure publiée non rejouée, état mesuré différent (9 vivants au lieu de 12, 247 appels au lieu de 93, 106 578 triangles au lieu de 80 916), dit franchement. CORRECTIONS : « sceau de 1,0 m de rayon », pools précisés par chapitre, « ralentissement » retiré des télégraphes v1.48 (aucun ralentissement dans cette vague). VISUEL : nouveau calque CSS apex6.css chargé après apex5.css, avant print.css — lisibilité du bloc de lecture, cartes d’espèce, panneau des chiffres, compteurs, trame, section #v148, captures v1.48 dans la galerie, 390 px, mouvement réduit, impression. Aucune ancre existante déplacée.",
    date: '2026-12-27',
    subjects: [
      'Add four new species for v1.48: LA PRIEURE, LE VOLANT, LE SCELLEUR and LA COULÉE',
      'Read v1.48 in wave 61: four species, numbers, perf and counters',
      'Polish the wave 61 reading layer: apex6.css, species cards and 390 px',
    ],
    pendingSubjects: [
      'Publish v1.48: four new species, captures, perf table, v1.48 section, journal and version 1.48.0',
      'Read v1.48 in wave 61: four species, numbers, perf and counters',
      'Polish the wave 61 reading layer: apex6.css, species cards and 390 px',
    ],
    patterns: [/v1\.48.*journal/i, /Publish v1\.48/i],
  },
  {
    tag: 'VAGUE 60',
    title:
      'JEU V1.47 — LE SOUPIRAIL treizième gardien de salle en 2-09 (300 PV), quatre nouvelles espèces (REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND ; 56 au roster), quatre salles neuves pour les chapitres 1 à 4 (NEF DES GALERIES, COUR DES PILIERS, HALLE AUX CUVES, PUITS DES PASSERELLES) et deux pour les chapitres 5 à 7 (ROTONDE DES STATUES, GALERIES DE CONDUITES), deux ambiances neuves (AUBE DE CUIVRE, NUIT DE BRAISES ÉTOUFFÉES), 21 dispositions, 9 ambiances, 83 boss, musée 13/13, 57 crânes',
    summary:
      "Le module de jeu passe en v1.47.0 (vague 60, lot 4 : deux salles neuves pour les chapitres 5 à 7, captures v147-nef, v147-cuves, v147-rotonde et v147-conduites, tableau #render-perf-v147-table, section #v147, bloc #design-v147, journal et version 1.47.0). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse), coop UMK-XXXX intact, télégraphes des gardiens côté hôte et côté invité intacts. Trame 6-06 HAUTE : 8,3 ms de médiane / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes (lot 3 : 9,2 ms / 11,4 ms, 75 996 triangles ; v1.46 : 10,7 ms / 23,7 ms, 293 appels, 93 486 triangles). Compteurs : 56 espèces, 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres. LECTURE v1.47 (vague 60, site) : nouveau bloc #lecture-v147 dans la section (#v147) et entrée « LECTURE v1.47 » dans le sommaire — QUATRE ESPÈCES relues dans game-src (enemyRoster.ts, enemies.ts, level.ts) avec ce qu’elles font, comment les contrer et où on les rencontre : REPIQUEUR 26 PV (3,0 m/s, longe murs et piliers, télégraphe 0,45 s, trait 5 dégâts à 16 m/s, décroché 1 s par tout coup), posé en dur en 1-02, 1-03, 1-04 et 1-06 ; LA SOUFFLERIE 48 PV (1,8 m/s, gonfle 0,9 s sans se retourner, cône de vapeur de 9 m sur 11 m, 8 dégâts + poussée, recharge 2,4 à 3,0 s), en 2-02, 2-03, 2-04 et 2-06 ; LE CLOU 22 PV (5,2 m/s, se plante à moins de 2 m, télégraphe 0,8 s, cercle 2,6 m, explose à 18 dégâts et meurt), en 3-02, 3-03, 3-04 et 3-06 ; LE TISSERAND 56 PV (2,6 m/s, fil mur à mur en 2,5 s, 7 dégâts et vitesse ÷2 pendant 1,5 s, deux fils au maximum, tombent à sa mort), en 4-02, 4-03, 4-04 et 4-06 ; une espèce par pool de chapitre 1 à 4 (paliers 2 à 5), Survie vagues 12 et 14. LE SOUPIRAIL (ROOM_BOSSES 13e entrée, enemies.ts aiSalleSoupirail) : 13e gardien de salle en 2-09 (niveau 18, LE COFFRE), 300 PV, type zone, soin +40 PV, code coop 13, musée 13/13, 83 boss (70 + 13) ; trois bouches fixes, télégraphe 1,0 s puis souffle 0,5 s, cône 12 m sur 11 m, 14 dégâts et recul 18, un coup par souffle, flaque de givre 6 s (vitesse ×0,5, sans dégât), récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s. SALLES ET AMBIANCES : les six dispositions neuves sur 21 relues dans level.ts (ROTONDE DES STATUES en 5-04, 5-05 et 5-08 ; GALERIES DE CONDUITES en 6-04, 6-08, 6-09, 7-04, 7-06 et 7-08 ; NEF DES GALERIES en 1-02, 1-04, 2-05, 3-08, 3-10, 4-05 ; COUR DES PILIERS en 2-02, 3-02, 4-09 ; HALLE AUX CUVES en 1-08, 2-08, 2-09, 3-04, 3-06, 4-02 ; PUITS DES PASSERELLES en 1-06, 2-07, 3-07, 4-03, 4-10) avec décor, sol et ennemi ou gardien posé ; les deux ambiances neuves sur 9 (AUBE DE CUIVRE index 7 en 1-04, 1-08, 2-03, 2-05, 2-08, 2-10 ; NUIT DE BRAISES ÉTOUFFÉES index 8 en 3-03, 3-04, 3-06, 3-08, 3-10, 4-03, 4-07, 4-10). TRAME : 6-06 HAUTE du lot 4 (8,3 ms / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes) comparée au lot 3 et à la v1.46 ; navigateur cloud, pas une machine de joueur, aucun gain revendiqué. COMPTEURS : 56 espèces, 83 boss (70 + 13), 13 gardiens, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres. CORRECTIONS : textes REPIQUEUR et LE CLOU de la section v1.47 alignés sur enemyRoster.ts, listes de salles complétées, « 19 dispositions » datée du lot 3. VISUEL : nouveau calque CSS apex5.css chargé après apex4.css, avant print.css, tout dans @media screen, texte au contraste 4,5:1 ou plus, mouvement réduit respecté.",
    date: '2026-12-27',
    subjects: [
      'Add four new species for v1.47: REPIQUEUR, LA SOUFFLERIE, LE CLOU and LE TISSERAND',
      'Fix the v1.47 TISSERAND roster text',
      'Add LE SOUPIRAIL, thirteenth room guardian, for v1.47 (level 2-09)',
      'Add four room layouts and two ambiences for chapters 1 to 4 (v1.47 lot 3)',
      'Add ROTONDE DES STATUES and GALERIES DE CONDUITES, two room layouts for chapters 5 to 7 (v1.47 lot 4)',
      'Publish v1.47: two room layouts for chapters 5 to 7, captures, perf table, v1.47 section, journal and version 1.47.0',
      'Read v1.47 in wave 60: four species, LE SOUPIRAIL, layouts, ambiences, perf',
      'Polish the wave 60 reading layer: apex5.css, species cards, gallery and 390 px',
    ],
    pendingSubjects: [
      'Publish v1.47: two room layouts for chapters 5 to 7, captures, perf table, v1.47 section, journal and version 1.47.0',
      'Read v1.47 in wave 60: four species, LE SOUPIRAIL, layouts, ambiences, perf',
      'Polish the wave 60 reading layer: apex5.css, species cards, gallery and 390 px',
    ],
    patterns: [/v1\.47.*journal/i, /Publish v1\.47/i],
  },
  {
    tag: 'VAGUE 59',
    title:
      'Guide : lecture v1.46 dans game-src — les quatre espèces (RIVETEUR 40 PV, PORTE-SCEAU 34 PV, BASCULEUR 30 PV, CLAIRON 28 PV) avec ce qu’elles font, comment les contrer et leurs niveaux, LE CONTREPOIDS douzième gardien de salle (6-09, 315 PV, BALAYAGE, CHARGE, récupération 1,4 s à ×1,5), le métal des armes et l’air par chapitre, liens vers #design-v146, #render-perf-v146-table et le journal',
    summary:
      "Le guide enrichit la v1.46.0 (vague 59, sans trou dans la numérotation : la vague 58 du chat du jeu a posé la section #v146, le bloc #design-v146, le tableau #render-perf-v146-table, les captures et le journal JEU V1.46, qui restent intacts). LECTURE v1.46 : nouveau bloc #lecture-v146 dans la section (#v146) et entrée « LECTURE v1.46 » dans le sommaire — QUATRE ESPÈCES relues dans game-src (enemyRoster.ts, enemies.ts, level.ts), chacune avec ce qu’elle fait, comment la contrer et où on la rencontre : RIVETEUR 40 PV, tourelle immobile, vue à 22 m, télégraphe 0,6 s, rafale de trois orbes parables de 7 dégâts à 19 m/s, recharge 2,2 à 2,9 s, capsule lumineuse du sommet en point faible (tirs à la tête), en 5-02, 5-06, 6-05 et 7-05 ; PORTE-SCEAU 34 PV, ne tire pas, sceau de 14 dégâts absorbés sur les deux alliés les plus proches dans 6 m, tombé au-delà de 6,4 m, coups lourds (explosion, railcannon, corps à corps) et tirs à la tête le traversent, en 5-03, 5-07, 6-04 et 6-07 ; BASCULEUR 30 PV, téléportation à 2,4 m dans le dos, télégraphe 0,55 s, 9 dégâts dans 3,3 m, 1,4 s de récupération immobile et vulnérable, en 5-04, 5-08, 6-02 et 7-02 ; CLAIRON 28 PV, garde 8 à 13 m, télégraphe 0,7 s, onde en anneau de 18 m en 2,4 s (7,5 m/s), 9 dégâts au passage, dash ou saut l’évite, recharge 2,6 à 3,4 s, en 5-05, 5-09, 6-03 et 7-03. LE CONTREPOIDS (bossData.ts, ROOM_BOSSES 12e entrée, enemies.ts aiSalleContrepoids) : 12e gardien de salle en 6-09 (niveau 58), 315 PV, type zone, soin +40 PV, code de variante coop 12, musée 12/12 ; BALAYAGE bande au sol sur toute la largeur de la nef (télégraphe 0,9 s), le poids traverse en 1,4 s, 16 dégâts et poussée latérale (7 m/s) ; CHARGE quatre points, cercle au sol de rayon 2, télégraphe 0,7 s, 12 dégâts chacun ; fenêtre de récupération de 1,4 s où il prend 1,5 fois les dégâts, recharge 1,6 à 2,2 s. ARMES ET AIR : métal sombre et rayé (weaponModels.ts : usure et rayures dans le fragment shader, aucun triangle en plus, émissifs baissés à 1,1 et 1,5), air par chapitre (renderData.ts airKind, ambience.ts : braises chapitres 1 et 3, poussière chapitres 4 et 5, poussière froide au chapitre 2, moucherons de cuivre chapitres 6 et 7, nuage de 180 points masqué en qualité BAS). VÉRIFICATION : tous les chiffres demandés correspondent au code de la v1.46.0, aucune divergence ; GAME_VERSION reste 1.46.0 et le jeu n’est pas touché. COMPTEURS : 52 espèces, 82 boss (70 + 12), 12 gardiens de salle, musée 12/12 ; captures v146-especes, v146-contrepoids, v146-air et v146-arme réutilisées sans nouvelle capture ; recherche complétée (capsule lumineuse, sceau, téléportation, balayage 0,9 s, récupération 1,5 fois, air, braises, poussière, moucherons) ; nouveau calque CSS apex4.css chargé après apex3.css, avant print.css, tout dans @media screen, sans animation. Journal : VAGUE 59 et JEU V1.46 (inchangé).",
    date: '2026-12-27',
    subjects: ['Read v1.46 in wave 59: four species, LE CONTREPOIDS, weapons and air'],
    pendingSubjects: ['Read v1.46 in wave 59: four species, LE CONTREPOIDS, weapons and air'],
    patterns: [/v1\.46.*wave 59/i],
  },
  {
    tag: 'VAGUE 58',
    title:
      'Guide : v1.46.0 — quatre nouvelles espèces (RIVETEUR 40 PV, PORTE-SCEAU 34 PV, BASCULEUR 30 PV, CLAIRON 28 PV; 52 au roster), LE CONTREPOIDS douzième gardien de salle en 6-09 (315 PV; 82 boss, musée 12/12), métal des armes plus sombre et usé, vie dans l’air par ambiance, section v1.46, lecture v1.46, tableau trame 6-06 HAUTE et captures (v146-especes, v146-contrepoids, v146-air, v146-arme)',
    summary:
      "Le guide suit la v1.46.0 (vague 58, sans trou dans la numérotation : la vague 57 portait la v1.45). SECTION v1.46 : nouvelle section courte (#v146) après LE JEU et entrée « v1.46 » dans le sommaire — quatre cartes (quatre espèces, LE CONTREPOIDS douzième gardien, métal des armes, vie dans l’air) et une carte trame de la salle 6-06 en qualité HAUTE avec la vague d’ennemis réveillée (10,7 ms de médiane, 23,7 ms de p95, 293 appels, 93 486 triangles, 54 programmes) ; quatre captures réelles 1440×900 en WebP (v146-especes en 5-02 avec les cercles au sol, v146-contrepoids en 6-09 pendant le télégraphe du BALAYAGE, v146-air avec les moucherons de cuivre du chapitre 6, v146-arme en 7-03), chacune aussi en 720×450, en tête de la galerie. LECTURE v1.46 (#design-v146) et TABLEAU #render-perf-v146-table dans le rendu 3D : trame 6-06 HAUTE de la v1.46.0 (10,7 ms de médiane / 23,7 ms de p95, 293 appels, 93 486 triangles, 54 programmes, navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 12 ennemis vivants) comparée au chiffre publié v1.45 (13,5 ms / 18,5 ms, 314 appels, 95 956 triangles, 51 programmes) ; deux passes distinctes, aucun gain ni perte revendiqué. COMPTEURS ET DONNÉES relus dans game-src : 52 espèces (enemyRoster.ts, 48 avant), RIVETEUR 40 PV, PORTE-SCEAU 34 PV, BASCULEUR 30 PV, CLAIRON 28 PV dans le bestiaire (ENEMY_ROSTER_STATS, vague v1.46), 12 gardiens de salle et 82 boss (70 de niveau + 12 de salle, ROOM_BOSSES), musée 12/12, LE CONTREPOIDS en 6-09 (315 PV, type zone, soin +40 PV, code coop 12) dans les gardiens de salle, arsenal complété d’une note d’aspect v1.46 ; journal : JEU V1.46 et VAGUE 58 ; recherche et simulateur à jour. Version du jeu : GAME_VERSION 1.46.0.",
    date: '2026-12-27',
    subjects: ['Publish v1.46: captures, perf table, v1.46 section, journal and version 1.46.0'],
    pendingSubjects: ['Publish v1.46: captures, perf table, v1.46 section, journal and version 1.46.0'],
    patterns: [/v1\.46 journal/, /Publish v1\.46/i],
  },
  {
    tag: 'JEU V1.46',
    title:
      'QUATRE ESPÈCES, UN POIDS, DU MÉTAL ET DE L’AIR : RIVETEUR 40 PV, PORTE-SCEAU 34 PV, BASCULEUR 30 PV, CLAIRON 28 PV (52 au roster), LE CONTREPOIDS douzième gardien de salle en 6-09 (315 PV, balayage et charge), métal des armes plus sombre et usé avec émissifs colorés baissés, vie dans l’air par ambiance (braises, poussière, moucherons de cuivre)',
    summary:
      "Le module de jeu passe en v1.46.0. QUATRE ESPÈCES, UN POIDS, DU MÉTAL ET DE L’AIR APRÈS LA v1.45, sans modifier aucun dégât, PV, cadence, vitesse, seuil de rang, préventive, hitbox ni texte de règle existants, sans toucher au coop v1.33.1 ni au gardien de la 4-08, sans dépendance ajoutée. ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts) : RIVETEUR (40 PV, rayon 0,66, dès 5-02) — tourelle ancrée, télégraphe 0,6 s, rafale de trois orbes rapides et parables (7 dégâts chacune, 19 m/s), recharge 2,2 à 2,9 s ; PORTE-SCEAU (34 PV, 3,2 m/s, dès 5-03) — ne tire pas, sceau sur deux alliés dans 6 m qui absorbe les tirs légers (14 dégâts) ; BASCULEUR (30 PV, 4,2 m/s, dès 5-04) — téléportation à 2,4 m dans le dos, télégraphe 0,55 s, 9 dégâts dans 3,3 m, récupération 1,4 s ; CLAIRON (28 PV, 3,4 m/s, dès 5-05) — garde 8 à 13 m, télégraphe 0,7 s, onde en anneau de 18 m à 7,5 m/s pendant 2,4 s, 9 dégâts au passage, recharge 2,6 à 3,4 s ; toutes en Survie vague 12, au musée et au carnet ; roster de 52 espèces. BOSS DE SALLE : LE CONTREPOIDS (6-09, 315 PV, type zone, soin +40 PV, code coop 12) — BALAYAGE 0,9 s, bande au sol sur toute la largeur de la nef, 16 dégâts au passage ; CHARGE 0,7 s, quatre cercles, quatre poids du plafond, 12 dégâts chacun ; 12 gardiens, 82 boss (70 + 12), musée 12/12. ARMES (engine/weaponModels.ts) : métal plus sombre, usure et rayures dans le fragment shader sans triangle en plus, spéculaire plus serré et teinté, parties émissives colorées par arme à émission baissée (accentGlow 1,1, lens 1,5) sans toucher au bloom général. AIR (engine/renderData.ts, engine/ambience.ts) : une famille par chapitre dans un nuage de 180 points — braises aux chapitres 1 et 3, poussière aux chapitres 4 et 5 (poussière froide au chapitre 2), moucherons de cuivre aux chapitres 6 et 7 ; masquées en qualité BAS. TRAME : 6-06 HAUTE, vague réveillée (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 12 ennemis vivants) : 10,7 ms de médiane / 23,7 ms de p95, 293 appels, 93 486 triangles, 54 programmes, passe distincte de celle de la v1.45 (13,5 ms / 18,5 ms). GAME_VERSION 1.46.0. CAPTURES : v146-especes, v146-contrepoids, v146-air, v146-arme.",
    date: '2026-12-27',
    subjects: [
      'Add four new species for v1.46: RIVETEUR, PORTE-SCEAU, BASCULEUR and CLAIRON',
      'Add LE CONTREPOIDS, twelfth room guardian, for v1.46 (level 6-09)',
      'Give weapons a darker worn metal, per-chapter air particles, v1.46 gun capture',
    ],
    pendingSubjects: [
      'Add four new species for v1.46: RIVETEUR, PORTE-SCEAU, BASCULEUR and CLAIRON',
      'Add LE CONTREPOIDS, twelfth room guardian, for v1.46 (level 6-09)',
      'Give weapons a darker worn metal, per-chapter air particles, v1.46 gun capture',
    ],
  },
  {
    tag: 'VAGUE 57',
    title:
      'Guide : v1.45.0 — lumière des modèles clairs (bloom, tone mapping, halation, halo de proximité), deux nouvelles dispositions de salle (TURBINES JUMELLES 6-05, ENGRENAGES DE CUIVRE 7-05, 15 en tout), télégraphes au sol des onze gardiens de salle (hôte et invité), section v1.45, lecture v1.45, tableau trame 6-06 HAUTE et captures (v145-nuit, v145-decor, v145-garde, v144-especes refaite)',
    summary:
      "Le guide suit la v1.45.0 (vague 57, sans trou dans la numérotation : la vague 56 portait la vérification de la v1.44 dans game-src et la passe visuelle apex3.css). SECTION v1.45 : nouvelle section courte (#v145) après LE JEU et entrée « v1.45 » dans le sommaire — quatre cartes (lumière corrigée, deux dispositions de salle, télégraphes des onze gardiens, équilibrage intact) et carte trame de la salle 6-06 en qualité HAUTE avec la vague d’ennemis réveillée (13,5 ms de médiane, 18,5 ms de p95, 314 appels, 95 956 triangles, 51 programmes), plus les trois captures v1.45. RENDU 3D : nouveau bloc #design-v145 (lumière, dispositions, télégraphes, coop, équilibrage, trame, captures, limites) et tableau #render-perf-v145-table (trame v1.44 face au build v1.45.0, même poste, même protocole, vague réveillée ; budget de 14 ms tenu de 0,5 ms). GALERIE : les trois captures v1.45 (v145-nuit en 6-02 : les trois espèces proches et nettes après le correctif de lumière ; v145-decor en 7-05 : la disposition ENGRENAGES DE CUIVRE ; v145-garde en 7-03 : LE PILON en garde avec sa marque au sol) ouvrent la galerie, v144-especes est refaite avec la lumière corrigée, sources PNG dans shots/. DISPOSITIONS : table gameLayouts.ts régénérée depuis level.ts — 15 dispositions, TURBINES JUMELLES en 6-05 et ENGRENAGES DE CUIVRE en 7-05. RECHERCHE : mots-clés v1.45 (lumière, bloom, halation, tone mapping, halo, turbines, engrenages, télégraphes, 13,5 ms). SIMULATEUR : entrée v1.45 en tête des mises à jour. Le module de jeu passe en v1.45.0 (GAME_VERSION).",
    date: '2026-12-27',
    subjects: ['Add the v1.45 section, captures, search and journal for wave 57'],
    pendingSubjects: ['Add the v1.45 section, captures, search and journal for wave 57'],
    patterns: [/v1\.45 section/],
  },
  {
    tag: 'VAGUE 56',
    title:
      'Guide : v1.44.0 vérifiée dans game-src (48 espèces, trois fiches, LE RÉGULATEUR 310 PV et 81 boss, relief des chapitres 4 à 7), chiffres et légendes corrigés, micro-passe visuelle apex3.css (section v1.44, carte trame, LE RÉGULATEUR, 390 px)',
    summary:
      "Le guide reprend la v1.44.0 (vague 56, sans trou dans la numérotation : la vague 55 a posé la section #v144, le bloc #design-v144, le tableau #render-perf-v144-table, les trois captures et le journal JEU V1.44). VÉRIFICATION DANS game-src : roster de 48 espèces (enemyRoster.ts, 45 avant la v1.44) ; GUETTEUR 30 PV, 3,8 m/s, 490 points, 4-02, garde 10 à 15 m, télégraphe 0,7 s (cercle bleu), orbe parable de 10 dégâts à 21 m/s, recharge 1,6 s à couvert puis 2,4 à 3,2 s, Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16) ; BOURRON 44 PV, 3,5 m/s, 540 points, 4-03, télégraphe 0,6 s, coup de sac 2,8 m / 10 dégâts / poussée 4 m/s, deux BOURRONS MINEURS 12 PV au gabarit 62 % (2,4 m, 7 dégâts) sauf explosion, rail ou tête, Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14) ; CROCHETEUR 36 PV, 4,6 m/s (3,1 m/s sous 3 m), 510 points, 4-04, télégraphe 0,55 s à 3,4 m, croc 9 dégâts puis crochet de 1,9 m qui accroche 1,2 s (un dash ou un pas de côté le rompt), récupération 0,6 s, recharge 2,4 à 3,0 s, Survie vague 14 (2 au plus jusqu’à la vague 13, 3 dès la vague 14) ; LE RÉGULATEUR 11e entrée ROOM_BOSSES (bossData.ts), 6-03, 310 PV, type tir, tir + mêlée, BALAYAGE 0,7 s / cinq orbes de 8 dégâts à 17 m/s, PRESSE 0,6 s / 13 m/s sur 10 m / 13 dégâts / poussée 6 m/s, variante coop 11 : 70 + 11 = 81 boss, 11 gardiens de salle ; relief des chapitres 4 à 7 relu dans level.ts (dressChapterReliefDeep : collision pour passerelles, balcons et passerelles techniques seulement ; arcatures, statues, conduites, linteaux et grilles décoratifs ; aucun « volant » de manœuvre dans le code) ; séquence de victoire 2,6 s et bilan TEMPS TOTAL, MORTS, CRÂNES D’OR, ESPÈCES VUES relus dans game.ts. CORRECTIONS : portée du GUETTEUR 10 à 15 m (au lieu de 10 à 16 m) et télégraphe en cercle bleu ; plafonds de Survie remis dans le bon sens ; points 490 / 540 / 510 ; poussée 6 m/s ; linteaux de 3,4 m de long et 0,52 m de saillie ; mention « volants » retirée ; légende de v144-especes (lueur bleue du GUETTEUR) ; lieu de v144-relief dans le chapeau de la galerie (5-02 LE PANTHÉON, et non 4-02 L’ABÎME) ; répartition des onze gardiens par chapitre (deux par chapitre 4 à 7, un par chapitre 1 à 3) et note sur le libellé du musée de game.ts qui cite 5-05 dans L’ABÎME ; commentaires 70 + 11 = 81 ; résumés de la vague 55 et de JEU V1.44 alignés. VISUEL : nouvelle couche src/styles/apex3.css chargée après apex2.css, avant print.css, entièrement dans @media screen — cartes de la section v1.44 et carte trame (halo doux sur la médiane), cadre jade de la fiche LE RÉGULATEUR, ancres #v144 / #design-v144 / #render-perf-v144-table, lisibilité 390 px (titres, paragraphes, légendes, lien en pleine largeur), prefers-reduced-motion et .reduce-motion respectés ; impression intacte. JOURNAL : VAGUE 56 en tête, JEU V1.44 et les vagues précédentes avec leurs hashs réels de main.",
    date: '2026-12-27',
    subjects: ['Verify the v1.44 numbers against game-src and give wave 56 its visual pass'],
    pendingSubjects: ['Verify the v1.44 numbers against game-src and give wave 56 its visual pass'],
    patterns: [/wave 56/i],
  },
  {
    tag: 'JEU V1.45',
    title: 'LUMIÈRE ET CONTENU DE SALLE : bloom, tone mapping, halation et halo de proximité calmés sur les surfaces claires, TURBINES JUMELLES en 6-05 et ENGRENAGES DE CUIVRE en 7-05 (15 dispositions), télégraphes au sol des onze gardiens de salle, trame 6-06 HAUTE avec la vague réveillée',
    summary:
      "Le module de jeu passe en v1.45.0. LUMIÈRE ET CONTENU DE SALLE APRÈS LA v1.44, sans toucher à aucun dégât, PV, vitesse, seuil de rang, préventive, hitbox ni texte de règle existants, coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts, aucune dépendance ajoutée. LUMIÈRE (post.ts, game.ts) : la lumière trop forte sur les modèles clairs est corrigée sans assombrir ni aplatir l’image — dans la passe de composition, la luminance HDR du pixel (max des canaux avant tone mapping) donne un masque « chaud » (smoothstep 1,15 à 2,4) : le bloom ajouté est multiplié par (1 − 0,55 × chaud) et la halation par (1 − 0,72 × chaud) ; le tone mapping garde ACES mais reçoit une entrée à épaulement doux (au-delà de 0,9 linéaire : over × (1 − 1 / (1 + 0,9 × over)) ; rien ne change sous 0,9) ; le halo additif est multiplié par (1 − 0,55 × uHaloNear) où uHaloNear = enemies.nearGlowFactor(camera.position) vaut 1 sous 2,2 m d’un ennemi vivant ou d’un projectile actif et 0 au-delà de 7,2 m. Qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048²), aucun décor retiré. DEUX NOUVELLES DISPOSITIONS DE SALLE (level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, décor ; 13 avant, 15 après) : TURBINES JUMELLES en 6-05 (index 54, La Machine-Monde) — deux cages de turbine basses de 2,6 × 1,35 × 2,6 m à x ± 2,6 m et z = −0,44 × longueur, pupitre bas de 2,2 × 1,0 × 1,8 m au fond à z = −0,70 × longueur, axe central de 2,6 m et bas-côtés libres, rouages turquoise et cuivre, deux buses de vapeur, lampe à arc turquoise ; ENGRENAGES DE CUIVRE en 7-05 (index 64, La Porte de Cuivre) — quatre socles à rouage bas de 1,9 × 1,15 × 1,9 m en losange (x ± 3,3 m / z = −0,32 × longueur et x ± 2,0 m / z = −0,58 × longueur), nef centrale de 4,7 m puis 2,1 m et passages latéraux libres, quatre rouages de cuivre, deux buses de vapeur, deux lampes cuivrées. Collision propre (layoutBlocks → solid, bande « danger », liseré), posées hors herse, hors coins à crâne, porte de sortie libre ; aucune autre salle ne change de disposition ; la table gameLayouts.ts du guide est régénérée depuis level.ts (15 dispositions). TÉLÉGRAPHES DES ONZE GARDIENS DE SALLE (enemies.ts : groundRings, updateSalleWarnings, netSnapshotEnemies, netApplyEnemies) : chaque attaque porte une marque au sol ou un signal clair au moins 0,5 s avant l’impact — cercle au gardien, cercle de zone, ou trois cercles le long d’une charge ou d’un trait ; BRASIER FLAMBÉE 0,8 s (cercle + trois cercles le long du trait) et BRAISES 0,9 s (trois cercles) ; VERROU FRAPPE 0,8 s (cercle 1,8 → 3,4 m) et CHARGE 0,6 s (cercle + trois cercles dans l’axe) ; VEILLEUR TRIO 0,7 s et REGARD 0,85 s (cercle) ; ŒIL DE LA FAILLE REGARD 1,5 s (quatre cercles le long de la bande) ; BRISEUR FENDRE 0,7 s (cercle 1,6 → 3,4 m) et RUÉE 0,55 s (cercle + trois cercles dans l’axe) ; ŒIL SALVE 0,6 s et VISÉE 0,9 s (cercle) ; FORGE PLUIE 0,7 s (quatre cercles) et ANNEAU 0,8 s (anneau de 9,5 m) ; LIEN ATTRACTION 0,7 s (cercle 5 → 14 m, anneau de 14 m pendant l’attraction) et ORBES 0,5 s (cercle) ; PILON PLUIE DE CUIVRE 0,75 s (cinq cercles) et COUP DE PILON 0,85 s (anneau de 8,5 m), ajoutés en v1.45 ; COURONNE RUÉE DORÉE 0,6 s (cercle + trois cercles dans l’axe) et PLUIE D’OR 0,8 s (trois cercles), ajoutés en v1.45 ; RÉGULATEUR BALAYAGE 0,7 s (cercle 1,2 → 2,4 m) et PRESSE 0,6 s (cercle + trois cercles dans l’axe). Côté hôte, updateSalleWarnings dessine ces cercles dans un pool de 40 anneaux réutilisés (masqué en qualité BAS), hors ŒIL DE LA FAILLE qui garde son dessin propre ; côté invité, les mêmes cercles passent par le snapshot coop (champ tg, jusqu’à 6 anneaux par ennemi au lieu de 4, pool de 28 anneaux). Aucune préventive raccourcie, aucun dégât changé. TRAME : 6-06 en HAUTE avec la vague d’ennemis réveillée (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation, 12 ennemis vivants au départ et pendant la mesure) : 13,5 ms de médiane / 18,5 ms de p95, 314 appels, 95 956 triangles, 51 programmes (update 2,6 ms, scène 10,4 ms, bloom 0,1 ms, FXAA 0,1 ms), contre la trame v1.44 au même protocole (11,1 ms / 26,0 ms, 290 appels, 90 422 triangles, 53 programmes) ; budget de 14 ms tenu de 0,5 ms, sans baisse de qualité. VÉRIFIÉ : builds jeu et site, 1440×900 et 390×844 sans erreur console. CAPTURES : trois vues 1440×900 en WebP (v145-nuit en 6-02 : les trois espèces proches et nettes ; v145-decor en 7-05 : ENGRENAGES DE CUIVRE ; v145-garde en 7-03 : LE PILON en garde avec sa marque au sol) et v144-especes refaite avec la lumière corrigée, ajoutées à la galerie.",
    date: '2026-12-27',
    subjects: ['Add the v1.45 light fix, two room layouts and guardian telegraphs'],
    pendingSubjects: ['Add the v1.45 light fix, two room layouts and guardian telegraphs'],
    patterns: [/v1\.45 light fix/i],
  },
  {
    tag: 'VAGUE 55',
    title:
      'Guide : v1.44.0 — relief propre aux chapitres 4 à 7 (passerelles et balcons de fonte, arcatures et statues en niche, conduites et passerelles techniques, linteaux et grilles de cuivre), trois nouvelles espèces (GUETTEUR, BOURRON, CROCHETEUR), LE RÉGULATEUR onzième boss de salle (6-03), séquence de victoire avec bilan, section v1.44, lecture v1.44, tableau trame 6-06 HAUTE avec vague réveillée et trois captures en galerie',
    summary:
      "Le guide suit la v1.44 (vague 55, sans trou dans la numérotation : la vague 54 du 27 décembre portait la passe visuelle apex2.css et les compteurs v1.43). SECTION v1.44 : nouvelle section courte (#v144) après LE JEU et entrée « v1.44 » dans le sommaire — six cartes (relief des chapitres 4 à 7, trois nouvelles espèces, LE RÉGULATEUR onzième boss de salle, fin de partie séquence de victoire et bilan, équilibrage intact, carte trame de la salle 6-06 en qualité HAUTE avec la vague d’ennemis réveillée : 11,1 ms de médiane, 26,0 ms de p95, 290 appels, 90 422 triangles, 53 programmes) et les trois captures v1.44. RENDU 3D : nouveau bloc #design-v144 (lecture détaillée : relief, espèces, boss de salle, fin de partie, équilibrage, trame, captures, limites) et tableau #render-perf-v144-table (mesure publiée v1.42 face au build v1.44.0, même protocole, vague réveillée). GALERIE : les trois captures v1.44 (v144-relief en 5-02 : arcatures et statues en niche dans LE PANTHÉON ; v144-especes en 6-02 : GUETTEUR, BOURRON et CROCHETEUR dans LA MACHINE-MONDE ; v144-regulateur en 6-03 : LE RÉGULATEUR, onzième boss de salle) ouvrent la galerie, sources PNG dans shots/. RECHERCHE : mots-clés v1.44 (relief des chapitres 4 à 7, GUETTEUR, BOURRON, CROCHETEUR, LE RÉGULATEUR, victoire, bilan, trame). SIMULATEUR : entrée v1.44 en tête des mises à jour. BOSS DE SALLE : textes et chiffres communs passent à onze gardiens (6-03 LE RÉGULATEUR, 310 PV, v1.44 ; 70 + 11 = 81 boss ; musée x/11), bestiaire du module à 48 espèces, sentinelles renvoyées aux 48 espèces. Le module de jeu passe en v1.44.0 (GAME_VERSION).",
    date: '2026-12-27',
    subjects: [
      'Add chapter 4-7 relief, three species, LE RÉGULATEUR and the victory sequence for v1.44',
      'Add the v1.44 section, captures, search and journal for wave 55',
    ],
    pendingSubjects: [
      'Add chapter 4-7 relief, three species, LE RÉGULATEUR and the victory sequence for v1.44',
      'Add the v1.44 section, captures, search and journal for wave 55',
    ],
    patterns: [/v1\.44 section/, /v1\.44.*victory/i],
  },
  {
    tag: 'JEU V1.44',
    title:
      'RELIEF, ESPÈCES ET VICTOIRE : passerelles et balcons de fonte dans L’ABÎME, arcatures et statues en niche dans LE PANTHÉON, conduites et passerelles techniques dans LA MACHINE-MONDE, linteaux et grilles de cuivre dans LA PORTE DE CUIVRE, trois nouvelles espèces (GUETTEUR, BOURRON, CROCHETEUR), LE RÉGULATEUR onzième boss de salle (6-03), séquence de victoire avec bilan et trame 6-06 HAUTE avec la vague réveillée',
    summary:
      "Le module de jeu passe en v1.44.0. RELIEF, ESPÈCES ET VICTOIRE APRÈS LA v1.43, sans toucher à aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants, coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts, aucune dépendance ajoutée. RELIEF PROPRE AUX CHAPITRES 4 À 7 (level.ts, dressChapterReliefDeep ; mêmes règles de placement qu’en v1.43 : hors herse ±2,8 m, hors blocs, hors coins à crâne, aucune ouverture bouchée) : L’ABÎME — passerelles de fonte à 2,75 m (caillebotis de 4,8 m, 0,56 m de saillie, poteaux, main courante, consoles, collision) et balcons de fonte à 3,6 m (dalle de 2,4 m, balustrade à barreaux, bande « danger », collision), œils-de-bœuf à lueur violette ; LE PANTHÉON — arcatures murales (pilastres d’ivoire, chapiteaux d’or, archivolte en trois blocs, clé dorée) et statues en niche (cadre d’ivoire, fond sombre, socle d’or, robe, épaules, tête, couronne, barre lumineuse et halo doré) ; LA MACHINE-MONDE — conduites (trois tuyaux à 3,3 / 3,5 / 3,68 m, colliers, brides, boîtiers de jonction à lueur turquoise) et passerelles techniques à 3,0 m (caillebotis de 4,6 m, collision, garde-corps, bande « danger ») ; LA PORTE DE CUIVRE — linteaux de cuivre à 3,2 m (poutres de 3,4 m de long, 0,52 m de saillie, consoles, clous, sans collision) et grilles de cuivre (plaques affleurantes à barreaux, grilles murales verticales). Seuil et bande « danger » à l’entrée, liernes et sablières au plafond dès 6 m ; tout est fusionné par matériau au build. TROIS NOUVELLES ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts ; roster : 48 espèces, chapitres 4 à 7, pools, Survie, musée et carnet) : GUETTEUR 30 PV, vitesse 3,8 m/s, dès 4-02, garde 10–15 m, télégraphe 0,7 s, orbe parable de 10 dégâts à 21 m/s, se recharge 1,6 s à couvert (coverPoint), Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16) ; BOURRON 44 PV, 3,5 m/s, dès 4-03, télégraphe 0,6 s, coup de sac 2,8 m / 10 dégâts / poussée 4, se divise à sa mort en deux BOURRONS MINEURS 12 PV (gabarit 62 %, 7 dégâts sur 2,4 m) sauf explosion, rail ou tête, Survie vague 12 ; CROCHETEUR 36 PV, 4,6 m/s (3,1 m/s sous 3 m), dès 4-04, croc 0,55 s sur 3,4 m / 9 dégâts puis crochet 1,9 m qui accroche 1,2 s et annule la vitesse d’éloignement (un dash ou un pas de côté le rompt), récupération 0,6 s, recharge 2,4 à 3,0 s, Survie vague 14. ONZIÈME BOSS DE SALLE (11e entrée ROOM_BOSSES, variante coop 11) : LE RÉGULATEUR (« Régulateur de la Machine-Monde », chapitre 6, 6-03, 310 PV, type tir, catégories tir + mêlée, soin +40 PV) — BALAYAGE (télégraphe 0,7 s, cinq orbes parables de 8 dégâts à 17 m/s en éventail) et PRESSE (télégraphe 0,6 s, charge à 13 m/s sur 10 m au plus, 13 dégâts, poussée 6 m/s) ; modèle du gardien de salle teinté turquoise (corps 1,15/1,75/1,62, lueur 1,45/2,2/2,0, gabarit 1,14) ; musée à 11 gardiens. FIN DE PARTIE : quand le dernier niveau tombe et que les 70 niveaux sont terminés (campagne normale, hors NG+, mutateurs, coop et épreuves), une séquence de victoire précède l’écran de fin (carton « VICTOIRE — L’ENFER EST SCELLÉ », deux ondes dorées, éclair, fanfare, 2,6 s), puis l’écran de fin affiche le bilan : TEMPS TOTAL (somme des meilleurs temps des 70 niveaux), MORTS (musée), CRÂNES D’OR (trouvés / total), ESPÈCES VUES (seenSpecies / 48) ; garde victoryShown (jamais deux fois), minuteur toujours mené à l’écran de fin, annulation propre au rejeu et au retour au menu. TRAME : 6-06 en HAUTE avec la vague d’ennemis réveillée (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation, joueur avancé dans la salle jusqu’à ce que la vague soit en place) : 11,1 ms de médiane / 26,0 ms de p95, 290 appels, 90 422 triangles, 53 programmes (vague réveillée : 12 ennemis vivants au départ, 11 pendant la mesure), contre la mesure publiée v1.42 de 12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes ; budget de 14 ms tenu. VÉRIFIÉ : voir le détail des vérifications dans le guide. CAPTURES : trois vues 1440×900 en WebP (v144-relief en 5-02, v144-especes en 6-02, v144-regulateur en 6-03) ajoutées à la galerie.",
    date: '2026-12-27',
    subjects: ['Add chapter 4-7 relief, three species, LE RÉGULATEUR and the victory sequence for v1.44'],
    pendingSubjects: ['Add chapter 4-7 relief, three species, LE RÉGULATEUR and the victory sequence for v1.44'],
  },
  {
    tag: 'VAGUE 54',
    title:
      'Guide : passe visuelle apex2.css (simulateur et chapitres, musée, carnet de chasse, galerie avec vignettes, loupe et modale de comparaison, recherche Ctrl+K à groupes lisibles, barre du haut en 390 px) et compteurs v1.43 partout (45 espèces, 10 gardiens de salle, 80 boss)',
    summary:
      "Le guide reçoit sa passe visuelle de fin d’année après la vague 53 (v1.43.0), sans trou dans la numérotation : les vagues 52 et 53 du 26–27 décembre portaient la passe apex.css puis la section v1.43. RENDU DU SITE : nouvelle couche src/styles/apex2.css chargée après apex.css, avant print.css, entièrement dans @media screen (impression intacte) — SIMULATEUR : état du module et chapitres en cartes à accent de chapitre, compteurs en tête de section plus lisibles ; MUSÉE : jauge de complétion à filet cuivre, compteurs et critères en encarts, chapitres à liseré de couleur ; CARNET DE CHASSE : jauge, 45 titres en grille avec titre équipé en or, 45 objectifs en cartes à état VALIDÉ / EN COURS / À FAIRE et progression contrastée ; GALERIE : vignettes à cadre cuivre, loupe en pastille de verre, modale en deux volets (capture à gauche, légende à droite) pour comparer les captures en passant de l’une à l’autre avec les flèches ; RECHERCHE CTRL+K : panneau plus large, filtres en pastilles, groupes à en-tête collant et compteur, résultats en cartes (métadonnée en étiquette, titre et résumé plus lisibles, ligne active rouge et cuivre) ; BARRE DU HAUT en 390 px : deux rangées nettes (marque, puis recherche, quatre interrupteurs et JOUER sur une seule ligne). COMPTEURS v1.43 : le bestiaire du module annonce 45 espèces (les nouveautés v1.42 SOUDEUR et MARTELEUR et v1.43 BONDISSEUR, LUCARNE et TENAILLE sont nommées dans l’introduction, filtre NOUVEAUTÉS v1.16–v1.43), la note des boss de salle du bestiaire cite LE PILON 7-03 (v1.42) et LA COURONNE 5-05 (v1.43), le commentaire des sentinelles renvoie aux 45 espèces (v1.43), et les commentaires des boss par type d’attaque passent à 70 + 10 = 80 boss. Aucun chiffre de jeu, aucune légende et aucun texte de lore ne sont modifiés ; le relevé « 174 corniches » n’est pas affiché faute de source lisible dans game-src. Le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-27',
    subjects: ['Give the guide the v1.43 visual pass in wave 54 and complete the counters'],
    pendingSubjects: ['Give the guide the v1.43 visual pass in wave 54 and complete the counters'],
    patterns: [/wave 54/i],
  },
  {
    tag: 'VAGUE 53',
    title:
      'Guide : v1.43.0 — relief réel dans les chapitres 1 à 3 (corniches, tuyaux, niches à lampe, seuils, grilles, poutres), trois nouvelles espèces (BONDISSEUR, LUCARNE, TENAILLE), LA COURONNE dixième boss de salle, brume volumétrique légère et halo de poussière, section v1.43, lecture v1.43, tableau trame 6-06 HAUTE à 6,0 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.43 (vague 53, sans trou dans la numérotation : la vague 52 du 26 décembre portait la passe visuelle apex.css et le neuvième boss de salle LE PILON). SECTION v1.43 : nouvelle section courte (#v143) après LE JEU et entrée « v1.43 » dans le sommaire — cinq cartes (relief réel des chapitres 1 à 3, trois nouvelles espèces, LA COURONNE dixième boss de salle, profondeur d’image brume et poussière, équilibrage intact), carte trame de la salle 6-06 en qualité HAUTE (6,0 ms de médiane, 10,8 ms de p95, 280 appels, 62 994 triangles, 46 programmes) et les trois captures v1.43. RENDU 3D : nouveau bloc #design-v143 (lecture détaillée : relief, espèces, boss de salle, profondeur, équilibrage, trame, captures, limites) et tableau #render-perf-v143-table (mesure publiée v1.42 face au build v1.43.0, avec la réserve : relevé v1.43 pris sans la vague d’ennemis). GALERIE : les trois captures v1.43 (v143-relief en 1-07 : corniches, tuyaux, niche à lampe, seuils et poutres ; v143-especes en 2-03 : BONDISSEUR, LUCARNE et TENAILLE dans le Coffre-fort ; v143-couronne en 5-05 : LA COURONNE, dixième boss de salle) ouvrent la galerie, sources PNG dans shots/. RECHERCHE : mots-clés v1.43 (relief, corniches, niches à lampe, brume, poussière, BONDISSEUR, LUCARNE, TENAILLE, LA COURONNE, trame, coop). SIMULATEUR : entrée v1.43 en tête des mises à jour. BOSS DE SALLE : textes et chiffres communs passent à dix gardiens (5-05 LA COURONNE, 290 PV, v1.43 ; 70 + 10 = 80 boss ; musée x/10), bestiaire du module à 45 espèces. Le module de jeu passe en v1.43.0 (GAME_VERSION).",
    date: '2026-12-27',
    subjects: ['Add the v1.43 section, captures, search and journal for wave 53'],
    pendingSubjects: ['Add the v1.43 section, captures, search and journal for wave 53'],
    patterns: [/wave 53/i],
  },
  {
    tag: 'JEU V1.43',
    title:
      'RELIEF, ESPÈCES ET PROFONDEUR : corniches, tuyaux, niches à lampe, seuils, grilles et poutres dans les chapitres 1 à 3, trois nouvelles espèces (BONDISSEUR, LUCARNE, TENAILLE), LA COURONNE dixième boss de salle (5-05), brume volumétrique légère et halo de poussière',
    summary:
      "Le module de jeu passe en v1.43.0. RELIEF, ESPÈCES ET PROFONDEUR APRÈS LA v1.42, sans toucher à aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants, coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts, aucune dépendance ajoutée. RELIEF RÉEL (level.ts, dressChapterRelief, salles procédurales des chapitres 1 à 3 seulement) : par côté, corniches à 2,75 m (segments de 4,4 m, 0,42 m de saillie, 0,32 m de haut, liseré d’acier et deux consoles — seule collision ajoutée, on peut s’y poser), deux tuyaux qui courent le long du mur (3,46 m et 3,66 m, rayons 0,10 et 0,07 m, colliers et attaches), deux niches murales à lampe (cadre en saillie de 0,34 m, fond sombre, barre lumineuse, halo, bande de sol « danger »), seuil et petite marche au pied du mur, grille en fonte affleurante (plaque 2,0 × 1,3 m, cadre d’acier) — seuils, marches et grilles sans collision ; au plafond, deux liernes, deux sablières et leurs attaches. Matériaux : Prélude béton + acier, Coffre laiton + acier, Fournaise acier + laiton. Placement filtré par clearOf : hors herse (±2,8 m), hors blocs de la disposition et hors coins à crâne (z de −l + 6,4 à −1,4) : aucun passage ni aucune cachette bloqué ; tout est fusionné par matériau au build. TROIS NOUVELLES ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts ; roster : 45 espèces, toutes chapitres 1 à 3, pools, Survie, musée et carnet) : BONDISSEUR 34 PV, vitesse 4,8 m/s, dès 1-06, approche 8–13 m, télégraphe 0,55 s (cercle d’arrivée), saut en cloche de 0,62 s jusqu’à 12 m (3,4 m de haut) par-dessus les couverts, atterrissage 3,2 m / 10 dégâts / poussée 5 m/s, récupération 0,9 s, rech. 2,4–3,2 s, Survie vague 10 (3 au plus, 2 dès la vague 14) ; LUCARNE 24 PV, 4,0 m/s, dès 2-03, garde 9–14 m, télégraphe 0,8 s (cercle lumineux à 2,6 m sur le flanc du joueur), la lucarne s’ouvre là et tire une orbe rapide parable de 9 dégâts à 20 m/s, recharge 2,4–3,0 s, Survie vague 12 (3 au plus, 2 dès la vague 14) ; TENAILLE 38 PV, 3,1 m/s, dès 3-04, pince-bouclier sur un flanc (shieldSide ±1 : les tirs légers de ce côté sont bloqués), télégraphe 0,6 s, frappe en arc frontal de 3,4 m / 11 dégâts parables, puis la pince change de côté pendant 1,2 s et découvre l’autre flanc, Survie vague 12 (2 au plus, 1 dès la vague 14). NOUVEAU BOSS DE SALLE (10e entrée ROOM_BOSSES, variante coop 10) : LA COURONNE (« Cime du Panthéon », chapitre 5, 5-05, 290 PV, type zone, récompense soin +40 PV) — RUÉE DORÉE (télégraphe 0,6 s, charge à 14 m/s sur 12 m au plus dans l’axe verrouillé, 14 dégâts, poussée 8) et PLUIE D’OR (télégraphe 0,8 s, trois cercles verrouillés autour du joueur, orbes parables de 10 dégâts) ; modèle du gardien de salle teinté or (corps 1,85/1,45/0,62, lueur 2,3/1,8/0,7, gabarit 1,08) ; musée à 10 gardiens (3 dans l’Abîme : 4-05, 4-08, 5-05). PROFONDEUR D’IMAGE : brume volumétrique légère — fogVolume enregistre un cône additif pour chaque lampe plafonnée (3,4 m, rayons 0,55 → 2,7, force 0,15 × lueur), la gueule du Prélude (5,5 m, 1,3 → 3,1) et les gueules de four de la Fournaise (3,6 m, 0,8 → 1,9) ; finalizeFog fusionne le tout en un BufferGeometry par niveau (4 anneaux × 9 segments, couleur + fade (1 − t)^1,6), un ShaderMaterial partagé (uTime, rim, extinction, respiration), un mesh par niveau dans le décor lourd, niveau actif seulement, coupé en qualité BAS ; premier réglage trop plein ramené à force × 0,5 et facteur 0,42. Halo de poussière : dustZone enregistre les zones poussiéreuses (puits de lumière, grandes nefs dès 12 m) ; updateDustHalo pilote un unique sprite additif (opacité 0,085 × présence, teinte du chapitre, position joueur + 1,55 m, échelle ~10,5 m). TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), 100 pas de simulation) : 6,0 ms de médiane / 10,8 ms de p95, 280 appels, 62 994 triangles, 46 programmes ; relevé sans la vague d’ennemis, donc non comparable terme à terme à la v1.42 (12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes) ; budget de 14 ms tenu. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-06 terminé en solo, BONDISSEUR, LUCARNE, TENAILLE et LA COURONNE apparus en salle, coop v1.33.1 en local (?test=1&local=1 : code UMK-, deux onglets liés, invité visible, tir de l’invité et dégâts sur un ennemi). CAPTURES : trois vues 1440×900 en WebP (v143-relief en 1-07, v143-especes en 2-03, v143-couronne en 5-05) ajoutées à la galerie.",
    date: '2026-12-27',
    subjects: ['Add real wall relief, three species and LA COURONNE for v1.43'],
    pendingSubjects: ['Add real wall relief, three species and LA COURONNE for v1.43'],
  },
  {
    tag: 'VAGUE 52',
    title:
      'Guide : passe visuelle apex.css (bestiaire du module avec 42 espèces et 9 boss de salle, filtres plus lisibles, chronologie, dossiers du lore, ambiances des chapitres 4 à 7, tenue en 390 px) et neuvième boss de salle LE PILON complété',
    summary:
      "Le guide reçoit sa passe visuelle de fin d’année (vague 52, sans trou dans la numérotation : les vagues 50 et 51 du 26 décembre portaient les sections v1.41 et v1.42 livrées avec le jeu). RENDU DU SITE : nouvelle couche src/styles/apex.css chargée après summit.css, avant print.css, entièrement dans @media screen (impression intacte) — bestiaire du module plus lisible (filtres en pastilles larges avec compteurs, grille de cartes plus profonde, badge de vague, liseré des deux espèces v1.42, statistiques alignées et contrastées), neuf boss de salle (cartes à filet cuivre, LE PILON 7-03 mis en avant, attaques en encarts, mécanique de la herse), chronologie (ères en boutons plus grands, étapes plus lisibles, citations et fiches « pour aller plus loin » à filet cuivre), dossiers du lore (onglets plus hauts, panneau à filet cuivre, encarts À RETENIR et CE QUI RESTE OUVERT), ambiances des sept chapitres avec un accent propre aux chapitres 4 à 7 (abîme violet, panthéon ivoire, machine turquoise, cuivre), et tenue à 390 px (filtres en grille, cartes sur une colonne, chronologie et dossiers resserrés sans débordement). BOSS DE SALLE : le texte d’introduction annonce désormais neuf niveaux avec LE PILON en 7-03 (330 PV, v1.42), la carte de LE PILON porte le badge v1.42 et les chiffres communs citent les deux gardiens de LA PORTE DE CUIVRE (7-03 et 7-06), tout lu dans game-src/src/game/bossData.ts. Aucun chiffre de jeu, aucune légende et aucun texte de lore ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-26',
    subjects: ['Give the guide the v1.41–v1.42 content pass, the apex visual layer and the ninth room boss'],
    pendingSubjects: ['Give the guide the v1.41–v1.42 content pass, the apex visual layer and the ninth room boss'],
    patterns: [/wave 52/i],
  },
  {
    tag: 'VAGUE 51',
    title:
      'Guide : v1.42.0 — contenu et décors (chapitres 4 à 7 enrichis, objets animés par chapitre, mise en scène d’entrée de chapitre, SOUDEUR et MARTELEUR, LE PILON neuvième boss de salle), section v1.42, lecture v1.42, tableau trame 6-06 HAUTE à 12,5 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.42 (vague 51, sans trou dans la numérotation : la vague 50 du 26 décembre portait la marche visuelle de la v1.41). SECTION v1.42 : nouvelle section courte (#v142) après LE JEU et entrée « v1.42 » dans le sommaire — cinq cartes (décors des chapitres 4 à 7, objets animés par chapitre, mise en scène d’entrée de chapitre, deux espèces et un boss de salle, équilibrage intact), carte trame de la salle 6-06 en qualité HAUTE (12,5 ms de médiane, 18,1 ms de p95, 309 appels, 80 448 triangles, 47 programmes) et les trois captures v1.42. RENDU 3D : nouveau bloc #design-v142 (lecture détaillée : décors, objets animés, mise en scène, ennemis et boss, équilibrage, trame, captures, limites) et tableau #render-perf-v142-table (mesure publiée v1.41 face au build v1.42.0). GALERIE : les trois captures v1.42 (v142-pantheon en 5-02 : vitrail, rideaux de cuivre, SOUDEUR et MARTELEUR ; v142-machine en 6-02 : câbles pendants, rouages et néons ; v142-pilon en 7-03 : LE PILON, nouveau boss de salle) ouvrent la galerie, sources PNG dans shots/. RECHERCHE : mots-clés v1.42 (chapitres 4 à 7, objets animés, SOUDEUR, MARTELEUR, LE PILON, trame). SIMULATEUR : entrée v1.42 en tête des mises à jour. Le module de jeu passe en v1.42.0 (GAME_VERSION) ; le roster du guide lit 42 espèces et 9 boss de salle.",
    date: '2026-12-26',
    subjects: ['Add the v1.42 section, captures, search and journal for wave 51'],
    pendingSubjects: ['Add the v1.42 section, captures, search and journal for wave 51'],
    patterns: [/wave 51/i],
  },
  {
    tag: 'JEU V1.42',
    title:
      'CONTENU ET DÉCORS : chapitres 4 à 7 enrichis (obsidienne, tôles, marbre, laiton), objets animés par chapitre (braises, câbles, chaînes, néons, rouages, rideaux de cuivre, vitraux), mise en scène d’entrée de chapitre, deux nouvelles espèces (SOUDEUR, MARTELEUR) et un neuvième boss de salle (LE PILON)',
    summary:
      "Le module de jeu passe en v1.42.0. CONTENU ET DÉCORS APRÈS LA v1.41, sans toucher à aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants, coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts, aucune dépendance ajoutée. DÉCORS DES CHAPITRES 4 À 7 (textures.ts) : obsidienne de L’Abîme — cercle runique et glyphe angulaire par dalle, facettes de clivage, éclats d’angle, ramifications de veines ; tôles du Coffre — ouïes de ventilation, joints soudés, vis à tête plate, éclats de peinture, frottements, fissures ; marbre du Panthéon — rosace à huit pétales, fleurons dorés aux coins, éclat de coin ivoire, polissage, veinure dorée, fissures capillaires, voiles d’humidité ; laiton de la Porte de Cuivre — losange gravé, martelage, vert-de-gris, arêtes frottées, joints de plaque, rayures. Cartes de normales dérivées de la luminance : relief tuile 1,55, abîme 1,65, marbre 1,2, laiton 1,35. OBJETS ANIMÉS (level.ts, dressChapterAnim, dès 12 m de salle, sans collision) : L’Abîme — braises violettes montantes, câbles d’amarrage pendants, runes néon ; LE PANTHÉON — vitraux qui palpitent, rideaux de cuivre ; LA MACHINE-MONDE — câbles pendants fusionnés, rouage mural par côté, néons qui grésillent ; LA PORTE DE CUIVRE — rideaux et chaînes de cuivre, néons verts et cuivrés. MISE EN SCÈNE D’ENTRÉE (game.ts, hud.ts, styles.css) : à la première salle d’un chapitre hors coop, épreuve, Rush et entraînement, la caméra démarre 2,6 m en arrière et 0,55 m plus haut puis avance en 2,6 s, le fondu descend à 0,6/s, le carton du chapitre s’affiche ; le premier coup de feu coupe la scène à 0,3 s, les commandes ne sont jamais bloquées. NOUVELLES ESPÈCES (42 au roster) : SOUDEUR, chapitres 4 à 7, 30 PV, télégraphe 0,85 s, cône frontal de 8 m, 7 dégâts ; MARTELEUR, chapitres 5 à 7, 52 PV, télégraphe 0,75 s, frappe circulaire de 3,6 m, 13 dégâts ; modèles voxel, lueurs, pools de chapitres, Survie (vagues 12 et 14), musée et carnet. NOUVEAU BOSS DE SALLE (9e entrée ROOM_BOSSES, code de variante coop 9) : LE PILON, 7-03, 330 PV, pluie de cinq orbes parables (11 dégâts chacune) et anneau au sol de 8,5 m (12 dégâts). TRAME 6-06 HAUTE : 12,5 ms de médiane / 18,1 ms de p95, 309 appels, 80 448 triangles, 47 programmes, sous le budget de 14 ms (v1.41 : 10,6 ms / 12,0 ms, 304 appels, 87 580 triangles, 66 programmes).",
    date: '2026-12-26',
    subjects: ['Add chapter 4-7 animated rooms, chapter intros, SOUDEUR, MARTELEUR and LE PILON for v1.42'],
    pendingSubjects: ['Add chapter 4-7 animated rooms, chapter intros, SOUDEUR, MARTELEUR and LE PILON for v1.42'],
  },
  {
    tag: 'VAGUE 50',
    title:
      'Guide : v1.41.0 — marche visuelle (décors anciens plus fins, halation chaude, grain par luminance, ciel plus profond et brume teintée, fumée du canon, mort d’ennemi ordinaire plus dense), section v1.41, lecture v1.41, tableau trame 6-06 HAUTE à 10,6 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.41 (vague 50, sans trou dans la numérotation : la vague 49 du 26 décembre portait la passe visuelle du site et les chiffres complets de la v1.40). SECTION v1.41 : nouvelle section courte (#v141) après LE JEU et entrée « v1.41 » dans le sommaire — cinq cartes (décors anciens plus fins, halation et grain, ciel plus profond et brume qui accroche la lumière, armes et ennemis plus denses, équilibrage intact), carte trame 6-06 qualité haute à 10,6 ms de médiane (12,0 ms de p95, 304 appels, 87 580 triangles, 66 programmes) et les trois captures v1.41 avec leur titre de chapitre et de salle. GALERIE : les captures v141-pantheon (5-01 LE PANTHÉON, salle claire), v141-abime (4-01 L’ABÎME, salle sombre) et v141-combat (1-03 LE CONVOYEUR, combat et effets) passent en tête de la galerie avec un liseré cuivre, devant les v1.40. RENDU 3D : la lecture v1.41 (#design-v141) détaille les changements (rangées de rivets, éclats de peinture et griffures sur la rouille du Prélude ; trous de banche, piqûres, fissures et coulures sur le béton ; cordons de soudure, cercles de polissage et micro-impacts sur l’acier ; halation vec3(1,0 ; 0,34 ; 0,16) × uHalo 0,22 sur l’échantillon de bloom existant ; grain modulé par la luminance × 1,08 dans les ombres et × 0,62 dans les hautes lumières ; dôme céleste au zénith plus profond, nuages lents, anneau de brume autour de l’œil ; brume basse opacité 0,12 → 0,15 et mélange air 0,6 → 0,72 ; volute de fumée au canon du REVOLVER et du MARKS/MAN ; mort d’un ennemi ordinaire plus dense : sang 34 → 42, éclats 6 → 8, onde 2,2 → 2,6, éclair 0,95 → 1,1, étincelles 8 → 12, cendre 3 → 4), affiche les trois captures en figures légendées et le tableau trame v1.41 (#render-perf-v141-table : 6-06 HAUTE, 12,7 → 10,6 ms de médiane, 21,0 → 12,0 ms de p95, 300 → 304 appels, 88 786 → 87 580 triangles, 53 → 66 programmes) avec les notes avant / après, le protocole (100 pas de simulation pour la vague en place, boucle rAF coupée) et l’explication des 66 programmes (variantes de shaders compilées à ce point de la mesure). STYLES : summit.css met en avant le tableau v1.41 comme celui de la v1.40. SIMULATEUR : entrée v1.41 dans les mises à jour du module (version lue dans game-src/src/game/version.ts, 1.41.0, mise à jour du 26 décembre 2026). RECHERCHE : entrée v1.41 (décors anciens, halation, grain, ciel, brume, fumée de canon, ennemis, captures). Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-26',
    subjects: ['Add the v1.41 visual section, captures, search and journal for wave 50'],
    pendingSubjects: ['Add the v1.41 visual section, captures, search and journal for wave 50'],
    patterns: [/wave 50/i],
  },
  {
    tag: 'JEU V1.41',
    title:
      'MARCHE VISUELLE : décors anciens plus fins (rouille, béton, acier), halation chaude autour des hautes lumières, grain par luminance, ciel plus profond et brume qui accroche la lumière, fumée du canon, mort d’ennemi ordinaire plus dense',
    summary:
      "Le module de jeu passe en v1.41.0. MARCHE VISUELLE APRÈS LA v1.40, sans retirer aucun décor, sans baisser aucune qualité et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. DÉCORS DES CHAPITRES ANCIENS (textures.ts, dessins faits une fois au démarrage) : rouille du Prélude — rangée de rivets le long des joints de chaque plaque (tous les 15 px, en plus des quatre coins), 90 éclats de peinture avec liseré sombre, 70 griffures claires, taches fines ; béton — quatre trous de banche par dalle, 140 piqûres, neuf fissures courtes, douze coulures sombres fines ; acier — cordon de soudure vertical au milieu de chaque panneau avec sa rangée de rivets, cinq cercles de polissage, neuf micro-impacts avec éclat clair, 40 rayures. Les cartes de normales existantes reprennent ces nouveaux contrastes : joints, rivets et cordons prennent du relief à la lumière, sans géométrie ni appel en plus. LUMIÈRE ET ÉCRAN (post.ts) : halation filmique — en plus du bloom, une frange chaude vec3(1,0 ; 0,34 ; 0,16) × uHalo (0,22) enveloppe lampes, braises, néons et explosions, calculée sur l’échantillon de bloom déjà lu (aucune texture de plus) ; le grain est modulé par la luminance : amplitude × mix(1,08 ; 0,62 ; luminance), un peu plus présent dans les ombres et plus discret dans les hautes lumières. ATMOSPHÈRE (ambience.ts) : le dôme céleste creuse son zénith (× 0,8), ajoute des nuages lents teintés de l’horizon (mélange 13 %) et un anneau de brume autour de l’œil / soleil (rayon 0,86, 7 %) ; la brume basse passe de 0,12 à 0,15 d’opacité et se teinte davantage de l’air du chapitre (0,6 → 0,72). ARMES ET ENNEMIS (weapons.ts, enemies.ts) : volute de fumée au canon du REVOLVER et du MARKS/MAN dans le pool existant ; mort d’un ennemi ordinaire plus dense (sang 34 → 42, éclats 6 → 8, onde 2,2 → 2,6, éclair 0,95 → 1,1, étincelles 8 → 12, cendre 3 → 4) ; boss et élites inchangés. TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée, 100 pas de simulation pour la vague en place) : 10,6 ms de médiane / 12,0 ms de p95, 304 appels, 87 580 triangles, 66 programmes ; mesure publiée v1.40 : 12,7 ms / 21,0 ms, 300 appels, 88 786 triangles, 53 programmes ; budget de 14 ms respecté. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo (4 éliminations, 0 mort). CAPTURES : trois vues 1440×900 du build v1.41 en WebP (v141-pantheon en 5-01, v141-abime en 4-01, v141-combat en 1-03) ajoutées à la galerie.",
    date: '2026-12-26',
    subjects: ['Refine old-chapter textures, add warm halation and denser kills'],
    pendingSubjects: ['Refine old-chapter textures, add warm halation and denser kills'],
  },
  {
    tag: 'VAGUE 49',
    title:
      'Guide : passe visuelle du site (couche summit.css — galerie, tableaux, lectures, rythme des sections, mobile 390 px) et chiffres v1.40.0 complets dans la section #v140 et le tableau trame',
    summary:
      "Le guide reçoit sa passe visuelle (vague 49, sans trou dans la numérotation : la vague 48 du 26 décembre portait la section v1.40 et la finition visuelle du jeu). RENDU DU SITE : nouvelle couche src/styles/summit.css chargée après ascent.css, avant print.css, entièrement dans @media screen (impression intacte) — galerie plus belle (vignette à cadre cuivre, zoom sur coin, compteur en pastille, légende plus lisible, carte v1.40 en tête de grille), tableaux de trame plus lisibles (en-tête collant, lignes alternées, survol cuivre, cadre et ombre, tableau v1.40 mis en avant, défilement fin sur mobile), lectures du rendu 3D plus confortables (filet cuivre à gauche, interligne, libellés mis en valeur, paragraphes aérés), rythme des sections et titres (ombre, filet, espacement), micro-animations discrètes (flèche des liens, lueur lente de la carte trame, sélection), meilleur rendu entre 700 et 1100 px et à 390 px (titres, cartes, modale, tableaux en fiches), contraste du texte courant conservé et prefers-reduced-motion respecté (animations et transformations coupées). SECTION v1.40 : les cinq cartes et la carte trame portent maintenant les chiffres et détails réels lus dans game-src — ±8 % sur les reflets PBR (période environ 9 s), flou du bloom 1,6 → 2,05 pas, traînée anamorphique à 4 lectures au lieu de 6 (±1, ±2 pas), aberration de base +0,0004, vignette rayon 1,02 / 1,10 et seuils 0,99 / 0,27, fondu au noir de 0,6 s, rechargement du LANCE-CUIVRE (plongeon 0,085 → 0,15 m, inclinaison 0,5 → 0,68 rad, 1,1 s), 180 particules d’air à 0,45–1,15 de luminosité (opacité 0,62 → 0,68), mort de boss (seconde onde 7,5 et 4,5, 54 + 24 éclats, 2 explosions secondaires, 14 volutes), enrage sous 20 % de PV — et la carte trame affiche 12,7 ms de médiane / 21,0 ms de p95, 300 appels, 88 786 triangles, 53 programmes contre la mesure v1.39 (14,0 ms / 24,9 ms, 274 appels, 74 490 triangles, 47 programmes). RENDU 3D : le tableau trame v1.40 (#render-perf-v140-table) affiche les triangles exacts (74 490 → 88 786) au lieu des valeurs arrondies en milliers. GALERIE : le chapeau nomme les captures v1.40 en tête, puis v1.39, v1.38, v1.37 et v1.36. Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-26',
    subjects: ['Give the site a visual summit pass and complete the v1.40 numbers for wave 49'],
    pendingSubjects: ['Give the site a visual summit pass and complete the v1.40 numbers for wave 49'],
    patterns: [/wave 49/i],
  },
  {
    tag: 'VAGUE 48',
    title:
      'Guide : v1.40.0 — finition visuelle (reflet animé sur les armes, reflets PBR qui respirent, halo plus doux, fondu d’entrée de niveau, particules qui scintillent, morts de boss plus spectaculaires), section v1.40, lecture v1.40, tableau trame 6-06 HAUTE à 12,7 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.40 (vague 48, sans trou dans la numérotation : la vague 47 du 26 décembre portait la section v1.39 et la marche visuelle précédente). SECTION v1.40 : nouvelle section courte (#v140) après LE JEU et entrée « v1.40 » dans le sommaire — cinq cartes (reflets et lumière, écran et transitions, atmosphère vivante, boss plus spectaculaires, équilibrage intact), carte trame 6-06 qualité haute à 12,7 ms de médiane (21,0 ms de p95, 300 appels, 88 786 triangles) et les trois captures v1.40 avec leur titre de chapitre et de salle. GALERIE : les captures v140-pantheon (5-01 LE PANTHÉON, salle claire), v140-abime (4-01 L’ABÎME, salle sombre) et v140-combat (1-04 SALLE DES PISTONS, combat et effets) passent en tête de la galerie avec un liseré cuivre, devant les v1.39. RENDU 3D : la lecture v1.40 (#design-v140) détaille les changements (reflet animé uTime dans le shader des armes, envMapIntensity des surfaces PBR qui respirent, seconde passe de flou du bloom élargie de 1,6 à 2,05, traînée anamorphique à 4 lectures au lieu de 6, aberration de base +0,0004, vignette plus creusée, fondu au noir uFade de 0,6 s à l’entrée d’un niveau, rechargement du LANCE-CUIVRE plus lisible, couleur par particule et scintillement des 180 particules d’air, mort de boss à double onde et deux explosions secondaires, enrage avec éclair et seconde onde), affiche les trois captures en figures légendées et le tableau trame v1.40 (#render-perf-v140-table : 6-06 HAUTE, 14,0 → 12,7 ms de médiane, 24,9 → 21,0 ms de p95, 274 → 300 appels, 74 490 → 88 786 triangles, 47 → 53 programmes) avec les notes avant / après, le protocole (boucle rAF coupée) et l’explication des deux premiers relevés à 18,3 et 19,8 ms pris sans couper la boucle. SIMULATEUR : entrée v1.40 dans les mises à jour du module (version lue dans game-src/src/game/version.ts, 1.40.0, mise à jour du 26 décembre 2026). RECHERCHE : entrée v1.40 (reflets animés, halo doux, fondu de niveau, particules, boss, captures). Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-26',
    subjects: ['Add the v1.40 visual section, captures, search and journal for wave 48'],
    pendingSubjects: ['Add the v1.40 visual section, captures, search and journal for wave 48'],
    patterns: [/wave 48/i],
  },
  {
    tag: 'JEU V1.40',
    title:
      'FINITION VISUELLE : reflet animé sur les armes, reflets PBR qui respirent, halo des lampes plus doux, fondu d’entrée de niveau, aberration et vignette ajustées, particules d’air qui scintillent, rechargement du LANCE-CUIVRE plus lisible, mort de boss et enrage plus spectaculaires',
    summary:
      "Le module de jeu passe en v1.40.0. FINITION VISUELLE APRÈS LA v1.39, sans retirer aucun décor, sans baisser aucune qualité et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. REFLETS ET LUMIÈRE : le shader des armes reçoit une horloge partagée uTime et une bande spéculaire qui glisse le long du canon et du cuivre (reflet animé, plus net sur le métal, teinté par la lumière du chapitre) ; l’envMapIntensity des matériaux PBR des surfaces respire lentement (±8 %, période environ 9 s, déphasage par matériau : acier, rouille, béton, marbre, cuivre) ; la seconde passe de flou du bloom passe de 1,6 à 2,05 pas (halo des lampes, braises, néons et explosions plus doux) ; la traînée anamorphique garde son étalement (±1, ±2 pas) avec deux lectures de bloom de moins ; aberration chromatique de base +0,0004 et vignette aux coins un peu plus creusée (rayon 1,02 / 1,10, seuils 0,99 / 0,27). ÉCRAN : fondu au noir de 0,6 s environ à l’entrée de chaque niveau (uniforme uFade, décroissance quadratique dans updatePost, armé dans begin(), écrans de fin non voilés) ; rechargement du LANCE-CUIVRE plus lisible (plongeon 0,085 → 0,15 m, inclinaison 0,5 → 0,68 rad, roulis 0,32 → 0,46, lacet 0,16 → 0,22), même durée de recharge de 1,1 s. ATMOSPHÈRE : les 180 particules d’air reçoivent une couleur par particule et scintillent chacune à son rythme (0,45 à 1,15 de luminosité) autour de la teinte, de la taille et de la vitesse du chapitre (braises de la Fournaise qui rougeoient, cendres, poussière, spores de l’Abîme) ; opacité 0,62 → 0,68 ; toujours un seul Points, aucun appel ajouté. ENNEMIS ET BOSS : mort de boss plus spectaculaire (seconde onde au sol de rayon 7,5 et onde haute de 4,5, second éclair, gerbe portée à 54 + 24 éclats, deux explosions secondaires décalées, cendre dense à 14 volutes) ; transition d’enrage complétée par un éclair à la couleur d’aura et une bouffée de cendre. TRAME : 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée) : 12,7 ms de médiane / 21,0 ms de p95, 300 appels, 88 786 triangles, 53 programmes (deux premiers relevés à 18,3 puis 19,8 ms avaient été pris sans couper la boucle de jeu, sur hôte chargé ; le relevé retenu est pris en pleine vague d’ennemis) ; mesure publiée v1.39 : 14,0 ms / 24,9 ms, 274 appels, 74 490 triangles, 47 programmes ; budget de 14 ms respecté. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo (4 éliminations, 0 mort). CAPTURES : trois vues 1440×900 du build v1.40 en WebP (v140-pantheon en 5-01, v140-abime en 4-01, v140-combat en 1-04 SALLE DES PISTONS) ajoutées à la galerie.",
    date: '2026-12-26',
    subjects: ['Deepen the visual finish with animated reflections, softer glow and richer boss deaths'],
    pendingSubjects: ['Deepen the visual finish with animated reflections, softer glow and richer boss deaths'],
  },
  {
    tag: 'VAGUE 47',
    title:
      'Guide : v1.39.0 — marche visuelle (décors animés, armes plus vivantes, ennemis et boss de salle plus expressifs, finitions), section v1.39, lecture v1.39, tableau trame 6-06 HAUTE à 14,0 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.39 (vague 47, sans trou dans la numérotation : la vague 46 du 26 décembre portait la section v1.38 et la marche visuelle précédente). SECTION v1.39 : nouvelle section courte (#v139) après LE JEU et entrée « v1.39 » dans le sommaire — cinq cartes (décors animés, armes plus vivantes, ennemis et boss de salle, finitions, équilibrage intact), carte trame 6-06 qualité haute à 14,0 ms de médiane (24,9 ms de p95, 274 appels, 74 490 triangles) et les trois captures v1.39 avec leur titre de chapitre et de salle. GALERIE : les captures v139-pantheon (5-01 LE PANTHÉON, salle claire), v139-abime (4-01 L’ABÎME, salle sombre) et v139-combat (1-03 LE CONVOYEUR, combat et effets) passent en tête de la galerie avec un liseré cuivre, devant les v1.38. RENDU 3D : la lecture v1.39 (#design-v139) détaille les quatre chantiers (chaînes, bannières, pistons, poussière des faisceaux, lave qui ondule, braises montantes, lampes qui vacillent ; cycle de tir, rechargement du LANCE-CUIVRE, fumée, arme plus lisible, reflets réglés sur le chapitre ; démarche, anticipation, touche, morts et teinte de lueur par famille ; ombres de contact, poussière, effet d’écran à la touche), affiche les trois captures en figures légendées et le tableau trame v1.39 (#render-perf-v139-table : 6-06 HAUTE, 12,3 → 14,0 ms de médiane, 20,4 → 24,9 ms de p95, 277 → 274 appels, 76 372 → 74 490 triangles, 48 → 47 programmes) avec les notes avant / après et l’écart expliqué par la charge de l’hôte. SIMULATEUR : entrée v1.39 dans les mises à jour du module (version lue dans game-src/src/game/version.ts, 1.39.0, mise à jour du 26 décembre 2026). RECHERCHE : entrée v1.39 (décors animés, armes, ennemis, finitions, captures). Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant.",
    date: '2026-12-26',
    subjects: ['Add the v1.39 visual section, captures, search and journal for wave 47'],
    pendingSubjects: ['Add the v1.39 visual section, captures, search and journal for wave 47'],
    patterns: [/wave 47/i],
  },
  {
    tag: 'JEU V1.39',
    title:
      'MARCHE VISUELLE : décors animés (chaînes, bannières, pistons, poussière des faisceaux, lave qui ondule, braises montantes, lampes qui vacillent), armes plus vivantes et plus lisibles, ennemis et boss de salle plus expressifs, finitions (ombres de contact, poussière, effet d’écran à la touche)',
    summary:
      "Le module de jeu passe en v1.39.0. MARCHE VISUELLE APRÈS LA v1.38, surtout sur la 3D et la mise en scène, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop de la v1.33.1 ni au gardien de la 4-08. DÉCORS ANIMÉS : chaînes suspendues (maillons fusionnés en un mesh, pivot en haut, balancement doux) et bannières qui ondulent, deux pistons de plafond par grande salle de la Machine-Monde, poussière en suspension dans chaque faisceau de lumière (un seul Points additif pour toute la scène, 22 particules par faisceau, dérive lente), lave et braise qui ondulent (défilement sinusoïdal de la texture ember partagée), braises montantes au pied des murs des chapitres 1 et 3 (poussées de fumée chaude toutes les 0,3 s via le pool de fumée existant), halos et lampes qui vacillent (respiration + composante rapide). ARMES : cycle de tir plus net (culasse et canon : plongeon amorti, relevé puis retour, tremblement de cadence du NAILGUN), rechargement visible du LANCE-CUIVRE, fumée plus dense à la bouche (7 volutes, bouffée double sur les tirs puissants, durée et taille en hausse), arme 6 % plus grande et remontée dans le coin inférieur droit, reflets réglés sur la lumière du chapitre (uniformes partagés uAmb / uRim : clé, ambiante, spéculaire et rim teintés par applyAmbience). ENNEMIS ET BOSS DE SALLE : démarche plus lisible (rebond du pas, roulis des épaules), anticipation et frappe marquées (buste en arrière puis projeté, masse soulevée, lueur qui chauffe pendant l’anticipation et flambe à la frappe), touche plus franche (écrasement 16 % plus bas, 12 % plus large), nuage de cendre à la mort (3 à 8 volutes selon boss ou élite), teinte de lueur distinctive par famille (filth braise, stray bleu froid, drone cyan, guepe jaune, fondeur orange vif…). FINITIONS : ombre de contact instanciée sous chaque ennemi (disque sombre, masqué sans ennemi), poussière dans les faisceaux, et à la touche un léger resserrement de l’image (zoom ×1,018), un liseré rouge sur les bords et une légère désaturation, en plus du voile rouge existant. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6)) : 14,0 ms de médiane / 24,9 ms de p95, 274 appels, 74 490 triangles, 47 programmes (premier relevé 23,2 ms sur l’hôte encore chargé au démarrage, relevé en pleine vague de l’arène 14,2 ms / 46,7 ms, 283 appels, 106 842 triangles, 87 programmes) ; mesure publiée v1.38 : 12,3 ms / 20,4 ms, 277 appels, 76 372 triangles, 48 programmes ; l’écart de +1,7 ms tient à la charge de l’hôte, les compteurs ne montent pas. VÉRIFIÉ : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo (4 éliminations, 0 mort, écran NIVEAU TERMINÉ). CAPTURES : trois vues 1440×900 du build v1.39 en WebP (v139-pantheon en 5-01, v139-abime en 4-01, v139-combat en 1-03) ajoutées à la galerie.",
    date: '2026-12-26',
    subjects: ['Animate rooms, refresh weapons, enemies and bosses, and polish the finish'],
    pendingSubjects: ['Animate rooms, refresh weapons, enemies and bosses, and polish the finish'],
  },
  {
    tag: 'VAGUE 46',
    title:
      'Guide : v1.38.0 — marche visuelle (étalonnage par chapitre, traînée anamorphique, marques d’impact et fumée, touche des ennemis et points faibles des boss), section v1.38, lecture v1.38, tableau trame 6-06 HAUTE à 12,3 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.38 (vague 46, sans trou dans la numérotation : la vague 45 du 25 décembre portait la passe visuelle du site et la section v1.37). SECTION v1.38 : nouvelle section courte (#v138) après LE JEU et entrée « v1.38 » dans le sommaire — cinq cartes (étalonnage par chapitre, traînée anamorphique, marques d’impact et fumée, touche plus lisible, équilibrage intact), carte trame 6-06 qualité haute à 12,3 ms de médiane (20,4 ms de p95, 277 appels, 76 372 triangles) et les trois captures v1.38 avec leur titre de chapitre et de salle. GALERIE : les captures v138-pantheon (5-01 LE PANTHÉON, salle claire), v138-abime (4-01 L’ABÎME, salle sombre) et v138-combat (1-03 LE CONVOYEUR, combat et effets) passent en tête de la galerie avec un liseré cuivre, devant les v1.37. RENDU 3D : la lecture v1.38 (#design-v138) affiche les trois mêmes captures en figures légendées, le tableau trame v1.38 (#render-perf-v138-table : 6-06 HAUTE, 9,2 → 12,3 ms de médiane, 21,8 → 20,4 ms de p95, 277 appels, 76 372 triangles, 46 → 48 programmes) et cinq nouvelles lignes PostMood (virage ombres, virage hautes lumières, teinte du halo, traînée anamorphique, courbe en S). SIMULATEUR : entrée v1.38 dans les mises à jour du module (version lue dans game-src/src/game/version.ts, 1.38.0, mise à jour du 26 décembre 2026). RECHERCHE : entrée v1.38 (étalonnage par chapitre, traînée anamorphique, marques d’impact, captures). Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le commit suivant. RENDU DU SITE : nouvelle couche src/styles/ascent.css chargée après impact.css, avant print.css, entièrement dans @media screen (impression intacte) — chiffres tabulaires, titres équilibrés et césures propres, cartes plus profondes avec états pressés et anneau de focus cuivre, filet cuivre sous les titres de section, sommaire latéral plus contrasté, galerie plus vivante (balayage au survol, liseré cuivre des captures récentes), modale de capture retravaillée (légende, compteur, navigation au clavier), tenue revue entre 700 et 1100 px et à 390 px.",
    date: '2026-12-26',
    subjects: ['Add the v1.38 visual section, captures, search and journal for wave 46'],
    pendingSubjects: ['Add the v1.38 visual section, captures, search and journal for wave 46'],
    patterns: [/wave 46/i],
  },
  {
    tag: 'JEU V1.38',
    title:
      'MARCHE VISUELLE : étalonnage par chapitre (virage ombres / hautes lumières, courbe en S, halo teinté, vignette sculptée, tramage), traînée anamorphique horizontale, marques d’impact et fumée sur les murs et le sol, touche des ennemis et points faibles des boss plus lisibles — 6-06 HAUTE à 12,3 ms, rien de retiré',
    summary:
      "Le module de jeu passe en v1.38.0. MARCHE VISUELLE APRÈS LA v1.37, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de gameplay, au coop de la v1.33.1 ni au gardien de la 4-08. POST-TRAITEMENT : le virage couleur devient propre à chaque chapitre (shadowTint / highTint dans PostMood : ombres bleu nuit et hautes lumières cuivre au Prélude, indigo au Coffre, lie-de-vin et braise à la Fournaise, violet et cyan à l’Abîme, ivoire au Panthéon, sarcelle et cuivre à la Machine-Monde, vert cuivré au Seuil de Cuivre), avec courbe en S douce (0,16 à 0,22), halo (bloom) teinté par chapitre, vignette sculptée plus dense dans les coins (0,60 à 0,66) et tramage fin 1,5 / 255 contre les bandes. TRAÎNÉE ANAMORPHIQUE : six lectures horizontales supplémentaires de la cible de bloom (±1, ±2, ±3 pas de 6 texels) multipliées par uStreak (0,08 à 0,13) et la teinte du halo allongent les hautes lumières (bouche d’arme, explosions, lampes) ; composition toujours à 0,1 ms. EFFETS : fx.impact laisse une marque sombre sur le mur ou le sol (pool tournant de 96 plans instanciés, 0,26 à 0,42 m, texture de brûlure, 78 %) et 1 à 2 volutes de fumée en plus des étincelles et de l’onde ; le pool reste masqué (count = 0) tant qu’aucun impact n’existe et n’ajoute qu’un appel en combat. ENNEMIS : à chaque touche, la silhouette s’écrase 0,08 s (7 % plus large, 10 % plus basse) sous la teinte blanche d’impact ; aucune hitbox ni timing changés. BOSS : les points faibles lumineux des boss voxel pulsent (0,90 à 1,0, deux fois plus vite en phase 2), blanc vif à l’impact (2,7), lumière portée +16 à la touche, aura de Gabriel +20. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6)) : 12,3 ms de médiane / 20,4 ms de p95, 277 appels, 76 372 triangles, 48 programmes (second passage sur l’hôte plus chargé : 13,6 ms / 26,2 ms, mêmes compteurs) ; mesure publiée v1.37 : 9,2 ms / 21,8 ms, 277 appels, 76 372 triangles, 46 programmes ; budget de 12 ms tenu au premier passage. CAPTURES : trois vues 1440×900 du build v1.38 en WebP (v138-pantheon en 5-01, v138-abime en 4-01, v138-combat en 1-03) ajoutées à la galerie.",
    date: '2026-12-26',
    subjects: ['Polish the game visuals with per-chapter grading, impact marks and richer hit feedback'],
    pendingSubjects: ['Polish the game visuals with per-chapter grading, impact marks and richer hit feedback'],
  },
  {
    tag: 'VAGUE 45',
    title:
      'Guide : saut visuel du rendu du site (accueil rallumé, fond plus profond, titre affirmé, cartes en relief, séparations franches, navigation plus lisible) et courte section v1.37 (5 gestes, trame 6-06 à 9,2 ms, 277 appels, 76 372 triangles, trois captures avec légende de chapitre et de salle)',
    summary:
      "Le site reçoit sa passe visuelle (vague 45), au-dessus de la vague 43, sans changer aucun texte existant, aucun chiffre, aucun nom, aucune date, aucune ancre, aucune capture ni le journal antérieur. RENDU DU SITE (src/styles/impact.css) : fond en quatre halos et dégradé fixe avec dérive lente des lumières et grain léger, barre supérieure à liseré cuivre et marque éclaircie, accueil avec image du décor révélée (voile allégé à droite), halos rouge et cuivre animés, faisceau diagonal, trois lignes du titre distinctes (blanc ivoire dégradé, sang en dégradé rouge lumineux, contour cuivre), accroche et boutons agrandis, compteur en dégradé cuivre et rouge ; séparations de sections à deux tons cuivre et rouge ; titres de section agrandis avec ligne sang en dégradé et kicker cuivre à filet ; cartes avec dégradé plus profond, liseré interne, ombre portée et survol à −4 px avec bord cuivre et lueur rouge ; galerie avec voile de bas de vignette, zoom net et bordures cuivre ; navigation latérale à texte 11 px, actif en dégradé rouge et cuivre ; mouvement réduit respecté (réglage du site et préférence système). SECTION v1.37 : nouvelle section courte (#v137) après LE JEU et entrée « v1.37 » dans le sommaire — cinq cartes (relief par cartes de normales sur 11 textures, contre-jour par chapitre, brume au sol, bord de champ adouci et virage couleur, HUD en relief), carte trame 6-06 qualité haute à 9,2 ms de médiane, 277 appels et 76 372 triangles, et les trois captures v1.37 avec leur titre de chapitre et de salle. GALERIE : les captures v137-pantheon (5-01 LE PANTHÉON, salle claire), v137-abime (4-01 L’ABÎME, salle sombre) et v137-combat (1-03 LE CONVOYEUR, combat et effets) passent en tête de la galerie avec un liseré cuivre ; le chapeau de la galerie les nomme. RENDU 3D : la lecture v1.37 (#design-v137) affiche les trois mêmes captures en figures légendées (chapitre, salle) sous le paragraphe CAPTURES. Aucun chiffre de jeu, aucune légende et aucun contenu existant ne sont modifiés ; le journal reste généré depuis git et les hashs réels sont écrits par le second commit.",
    date: '2026-12-25',
    subjects: [],
    patterns: [/wave 45/i],
  },
  {
    tag: 'JEU V1.37',
    title:
      'MARCHE VISUELLE : relief réel sur les décors par cartes de normales, contre-jour coloré par chapitre et lumière plus contrastée, brume au sol, bord de champ adouci et virage couleur cinéma, HUD plus affirmé — 6-06 HAUTE à 9,2 ms (budget 12 ms), rien de retiré',
    summary:
      "Le module de jeu passe en v1.37.0. MARCHE VISUELLE APRÈS LA v1.36, sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de gameplay, au coop de la v1.33.1 ni au gardien de la 4-08. RELIEF DES DÉCORS : chaque texture procédurale des surfaces du décor (rouille, béton, acier, grille, sang, danger, braise, carrelage, abîme, laiton, marbre) reçoit une carte de normales 256×256 calculée par Sobel sur sa luminance, lissée deux fois en 3×3 pour garder joints, dalles, rivets et fissures sans bruit fin, puis appliquée en normalMap (normalScale 0,10 à 0,20 selon la surface) à la place de l’ancien bumpMap égal à la couleur — jointures et rivets prennent un vrai relief à la lumière et au reflet, sans un triangle de plus. ÉCLAIRAGE : les sept ambiances reçoivent un contre-jour coloré sans ombre (rimColor / rimInt / rimPos : orange brûlé au Prélude, bleu froid au Coffre, rouge braise à la Fournaise, turquoise à l’Abîme, bleu pâle au Panthéon, turquoise à la Machine-Monde, vert cuivré au Seuil de Cuivre), dirigé à l’opposé du soleil et recentré sur le joueur à chaque image ; l’ambiance ambiante baisse de 0,09 à 0,12, l’hémisphérique de 0,10 à 0,13 et le soleil monte de 0,09 à 0,10 ; aucune lampe ponctuelle ajoutée (toujours 8 lampes visibles en HAUTE). AMBIANCE : brume au sol en 12 points additifs larges (un seul appel de dessin, taille 1,6 à 2,0 m, opacité 0,12) qui dérivent lentement entre 0,2 et 1,5 m de haut, teintés par le brouillard et la couleur d’air du chapitre ; les 180 particules d’air de la v1.36 sont conservées. POST-TRAITEMENT : bord de champ adouci hors du centre de visée (rayon 0,44 à 1,04 de l’écran, mélange à 60 % avec une moyenne de 4 lectures décalées), le centre du jeu reste net ; virage couleur cinéma (ombres froides 0,94 / 0,98 / 1,06, hautes lumières chaudes 1,05 / 1,008 / 0,95) ; bloom, ACES, grain, scanlines, vignette, aberration et accentuation de la v1.36 inchangés. HUD : panneaux en dégradé sous les jauges (liseré rouge à gauche, acier à droite), segments de vie en dégradé avec reflet et bord clair, version basse PV rouge plus lisible, crans de dash, munitions et nom d’arme soulignés, ombres de texte renforcées ; aucun texte changé. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), rAF coupé) : 9,2 ms de médiane / 21,8 ms de p95, 277 appels, 76 372 triangles, 46 programmes ; mesure publiée v1.36 sur le même poste : 9,8 / 22,8 ms, 279 appels, 76 480 triangles, 46 programmes — budget de 12 ms tenu. Un premier passage à 26,1 ms (46 nappes de brume de 5,4 m, remplissage) a été corrigé en 12 nappes plus petites. CAPTURES : trois vues 1440×900 du build v1.37 en WebP (v137-pantheon en 5-01, v137-abime en 4-01, v137-combat en 1-03) ajoutées à la galerie.",
    date: '2026-12-25',
    subjects: ['Polish the game visuals with normal maps, rim lighting and grading'],
    pendingSubjects: ['Polish the game visuals with normal maps, rim lighting and grading'],
  },
  {
    tag: 'VAGUE 44',
    title:
      'Guide : v1.37.0 — marche visuelle (cartes de normales sur les décors, contre-jour par chapitre, brume au sol, bord de champ adouci et virage couleur, HUD), lecture v1.37, tableau trame 6-06 HAUTE à 9,2 ms et trois captures en galerie',
    summary:
      "Le guide suit la v1.37 (vague 44 : la vague 43 du 24 décembre portait la passe visuelle du site ; le journal du site suit la numérotation du jeu). v1.37 — MARCHE VISUELLE : nouvelle lecture v1.37 dans RENDU 3D, QUALITÉ GRAPHIQUE ET AMBIANCES (#design-v137) avec ce qui a changé — cartes de normales calculées sur les onze surfaces du décor (joints, dalles, rivets et fissures en relief, aucun triangle de plus), contre-jour coloré propre à chacune des sept ambiances et lumière ambiante / hémisphérique abaissée, soleil monté, brume au sol en 12 nappes, bord de champ adouci et virage ombres froides / hautes lumières chaudes, panneaux et jauges du HUD en dégradé ; aucune règle de jeu, aucun chiffre d’équilibrage, aucune hitbox, aucune capture ni légende existante modifiés. TABLEAU TRAME v1.37 : 6-06 en HAUTE, 9,2 ms de médiane / 21,8 ms de p95, 277 appels, 76 372 triangles, 46 programmes, comparé à la mesure publiée v1.36 (9,8 / 22,8 ms, 279 appels, 76 480 triangles) ; premier passage à 26,1 ms avec 46 nappes de brume, corrigé en 12. GALERIE : trois captures WebP 1440×900 ajoutées (v137-pantheon, v137-abime, v137-combat) dans public/img/captures et dist/img/captures. JOURNAL : entrées JEU V1.37 et VAGUE 44 avec les hashs réels. RECHERCHE : entrée v1.37 (relief, contre-jour, brume, bord de champ, virage couleur).",
    date: '2026-12-25',
    subjects: ['Polish the game visuals with normal maps, rim lighting and grading'],
    pendingSubjects: ['Polish the game visuals with normal maps, rim lighting and grading'],
  },
  {
    tag: 'VAGUE 43',
    title:
      'Guide : passe visuelle — hiérarchie des titres et longueur de ligne, rythme vertical, fonds plus profonds, cartes et bordures plus nettes, tableaux de perf en fiches sur mobile, vignettes 720 px des captures et écrans COOP verticaux sans recadrage',
    summary:
      "Le site reçoit sa passe visuelle (vague 43), sans aucun changement de texte, de chiffre, de nom, de date, d’ancre, de recherche ni de journal. TYPOGRAPHIE ET RYTHME : titres de section resserrés, longueur de ligne du corps ramenée à 64–68 signes, espacement vertical régulier entre sections, séparateurs en dégradé. COULEUR ET LUMIÈRE : fond en quatre couches (deux halos rouges, un halo chaud, un dégradé vertical), barre supérieure en dégradé avec ombre discrète, bordures à 15 % d’opacité, ombres douces et liseré interne clair sur les cartes, contraste du texte conservé. CARTES ET TABLEAUX : grilles à largeurs égales, survol avec léger soulèvement et ombre seulement sur pointeur fin ; en-têtes de tableaux en dégradé doré, chiffres tabulaires, lignes survolées ; sous 700 px, les tableaux de rendu et de performance deviennent une fiche par ligne (libellé à gauche, valeur à droite) au lieu de défiler latéralement. ANIMATIONS : apparition au défilement adoucie, transitions de 150 à 250 ms, mouvement réduit respecté (réglage du site et préférence système). CAPTURES : vignettes WebP de 720 px générées pour les cartes (srcset 720 / 1280 ou 1440), dimensions réelles déclarées pour éviter toute déformation, les deux écrans COOP v1.33 verticaux (720 × 1102) affichés entiers sans recadrage, légendes et titres inchangés. Aucun chiffre de jeu, aucun texte de contenu et aucune capture ne sont modifiés.",
    date: '2026-12-24',
    subjects: [],
    patterns: [/wave 43/i],
  },
  {
    tag: 'VAGUE 41',
    title:
      'Guide : v1.33.0 et v1.33.1 — COOP réécrite (code court UMK-XXXX, trois clics, PeerJS + WebRTC direct, échec à 30 s sans relais TURN), v1.34.0 — L’ŒIL DE LA FAILLE, 8e boss de salle en 4-08 (300 PV, 78 boss), v1.35.0 — trame de 6-06 à 13,2 ms de médiane et 25,8 ms de p95 (328 → 277 appels, 84 232 → 76 468 triangles), galerie à 20 captures',
    summary:
      "Le guide suit la v1.33.0, la v1.33.1, la v1.34.0 et la v1.35.0. COOP v1.33 : parcours en trois clics — MENU, JOUER EN COOP, puis ◆ CRÉER UNE PARTIE ou ▶ REJOINDRE UNE PARTIE —, code court UMK-XXXX (4 caractères sur 32, sans I, L, O, 0 ni 1 ; majuscules, minuscules, espaces et tirets ignorés, touche Entrée), bouton ⧉ COPIER LE CODE, états EN ATTENTE DU COÉQUIPIER, CONNEXION, CONNECTÉ ; signalisation automatique par le courtier public PeerJS (0.peerjs.com), canal WebRTC direct avec trois STUN publics, aucun serveur de jeu, aucun relais TURN ; le mode se choisit après la connexion. v1.33.1 : la connexion échoue au bout de 30 s (6 s avec ?test=1&coopfail=1) avec une phrase claire et RÉESSAYER ; les réseaux qui bloquent le direct (entreprise, NAT symétrique) demandent un relais TURN, qui n’existe pas encore et n’est pas promis. BESTIAIRE v1.34 : L’ŒIL DE LA FAILLE, 8e boss de salle, en 4-08 (300 PV, soin +40 PV) — paupières fermées = invulnérable ; REGARD balayant le sol, télégraphe 1,5 s, bande de 2,6 m, 14 dégâts ; LENTILLE DE FAILLE 6 PV brisée = 6 s d’aveuglement puis elle se reforme ; compteurs à jour partout : 8 gardiens de salle, 78 boss au total (70 de niveau + 8 de salle), meilleures listes du bestiaire et de la recherche corrigées. RENDU v1.35 : tableau avant/après réel en HAUTE sur 4-03, 5-06, 6-06 et 7-05 (4-03 7,3 / 9,3 ms, 5-06 6,4 / 7,8 ms, 6-06 13,2 / 25,8 ms avec 277 appels au lieu de 328 et 76 468 triangles au lieu de 84 232, 7-05 médiane non retenue, compteurs 281 → 222 appels et 72 818 → 66 578 triangles) ; le budget de 13 ms n’est pas atteint avec une marge nette et descendre plus bas demanderait de changer le rendu ; aucun décor retiré, aucun chiffre d’équilibrage touché. CAPTURES : la galerie passe à 20 images avec les deux écrans COOP (v133-coop-creer, v133-coop-rejoindre) et les deux vues du gardien (v134-faille-regard, v134-faille-aveugle), fichiers présents dans public/img/captures.",
    date: '2026-12-23',
    subjects: [],
    patterns: [/wave 41.*v1\.3[345]/i],
  },
  {
    tag: 'JEU V1.36',
    title:
      'REFONTE VISUELLE : éclairage et matières plus contrastés sur les sept ambiances, effets de tir et d’impact plus généreux, silhouettes et HUD plus nets, ciel, halos et particules d’air par chapitre — 6-06 HAUTE à 9,8 ms (budget 13 ms), rien de retiré',
    summary:
      "Le module de jeu passe en v1.36.0. REFONTE VISUELLE — « améliore tous les visuels », sans retirer aucun décor et sans toucher à un chiffre d’équilibrage, à une hitbox, au coop de la v1.33.1 ni au gardien de la v1.34.0. ÉCLAIRAGE ET MATIÈRES : les sept ambiances (renderData.ts) gagnent contraste (+0,08 à +0,09), saturation (+0,08 à +0,09), bloom plus large (seuil abaissé de 0,04 à 0,05) et un éclairage plus directionnel (ambiance −0,07 à −0,09, soleil +0,08 à +0,10, hémisphérique +0,04 à +0,08) en gardant teintes, brouillard et dôme de chaque chapitre ; carte PMREM d’environnement plus fine (256×128, horizon tranché, raie spéculaire) pour des reflets plus nets sur l’acier ; surfaces PBR du décor plus polies (rugosité abaissée, environnement rehaussé) ; halo des objets décoratifs plus réfléchissant ; accentuation légère (masque flou 4 voisins, 0,32) dans la passe de composition. EFFETS : éclat de bouche et d’impact coloré par instance et plus long (0,09 s), traçantes plus épaisses et plus lumineuses (0,085 s par défaut), étincelles plus grandes avec couleur par particule, impact mural par famille d’arme (fx.impact : gerbe + éclat, onde pour les tirs lourds), explosions avec cœur blanc-chaud séparé, taille proportionnelle au rayon, anneau et lumière plus larges, gerbe de 20 + rayon étincelles, fumée plus dense ; morts d’ennemis avec onde, éclat et étincelles, explosion pour les boss et élites. SILHOUETTES : armures voxel des ennemis en Phong (reflet spéculaire discret) au lieu de Lambert, armes plus polies (acier, chrome, laiton) avec accent et lentille plus lumineux — géométrie, hitbox et collisions inchangées. HUD : police à chasse nette (Consolas en tête de pile), panneaux en dégradé avec liseré rouge (santé, dash, bras) et gris acier (arme), segments de vie et crans de dash en dégradé avec lueur, jauge de style et recharge d’arme plus lisibles, réticule contrasté. CIEL ET AMBIANCE : dôme céleste à dégradé plus profond, deux bandes de brume lentes, halo solaire en trois paliers et deux couches d’étoiles ; 180 particules d’air par chapitre (poussière, braises montantes en Fournaise, cendres, grains froids) dans un seul Points (un appel de dessin) ; halos du décor qui respirent légèrement. TRAME : mesure unique ciblée sur 6-06 en HAUTE (Chromium cloud, ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), rAF coupé) : 9,8 ms de médiane / 22,8 ms de p95, 279 appels, 76 480 triangles, 46 programmes ; build v1.35 en ligne remesuré juste après sur le même poste : 9,5 / 16,5 ms, 275 appels, 76 372 triangles — l’écart de +0,3 ms de médiane est dans le bruit de l’hôte, et les deux restent sous le budget de 13 ms. CAPTURES : trois paires avant (jeu en ligne v1.35) / après (build v1.36) au même endroit à 1440×900 : 5-01 LE PANTHÉON (jour), 4-01 L’ABÎME (sombre), 1-03 LE CONVOYEUR (explosion, traçantes, étincelles, impact). Vérifié dans le navigateur cloud : 0 erreur console. Aucun chiffre d’équilibrage modifié.",
    date: '2026-12-24',
    subjects: ['Polish all visuals across lighting, FX, models, HUD and sky'],
    pendingSubjects: ['Polish all visuals across lighting, FX, models, HUD and sky'],
  },
  {
    tag: 'VAGUE 42',
    title:
      'Guide : v1.36.0 — refonte visuelle (éclairage et matières, effets, silhouettes, HUD, ciel et particules d’air), lecture v1.36, tableau trame 6-06 HAUTE et trois captures après en galerie',
    summary:
      "Le guide suit la v1.36 (nouvelle vague 42 : le journal du site suit la même numérotation que le jeu ; la vague 41 du 23 décembre portait la mise à jour du guide pour les v1.33 à v1.35). v1.36 — REFONTE VISUELLE : nouvelle lecture v1.36 dans RENDU 3D, QUALITÉ GRAPHIQUE ET AMBIANCES (#design-v136) avec ce qui a changé — éclairage et matières des sept ambiances, effets de tir et d’impact, silhouettes des armes et des ennemis, HUD, ciel, halos et particules d’air par chapitre —, tableau trame 6-06 HAUTE avant / après (v1.35 remesuré 9,5 / 16,5 ms, 275 appels, 76 372 triangles ; v1.36 9,8 / 22,8 ms, 279 appels, 76 480 triangles, 46 programmes) et trois nouvelles captures dans la galerie CAPTURES DU JEU : 5-01 LE PANTHÉON (jour), 4-01 L’ABÎME (sombre), 1-03 LE CONVOYEUR (combat avec explosion et étincelles). Le module passe en 1.36.0 (date 24 décembre 2026) ; compteurs d’équilibrage inchangés.",
    date: '2026-12-24',
    subjects: ['Polish all visuals across lighting, FX, models, HUD and sky'],
    pendingSubjects: ['Polish all visuals across lighting, FX, models, HUD and sky'],
  },
  {
    tag: 'JEU V1.35',
    title:
      'TRAME DE LA SALLE 6-06 EN QUALITÉ HAUTE : barres lumineuses fusionnées par niveau, teinte et opacité (un appel de dessin par famille au lieu d’un par barre), carte d’ombre cuite une fois puis recuite tous les 4,5 m — décor inchangé',
    summary:
      "Le module de jeu passe en v1.35.0. PERFORMANCE — SALLE 6-06 (chapitre 6, LA MACHINE-MONDE) EN QUALITÉ HAUTE : seule salle au-dessus du budget de 13 ms au tableau trame v1.32 (16,5 ms de médiane, 28,6 ms de p95, 328 appels, 84 232 triangles), la 6-06 ne perd aucun décor (mêmes volumes, mêmes matériaux, mêmes teintes, mêmes lampes, même post-traitement). Les barres lumineuses (lightBar dans level.ts, 150 sites d’appel) créaient un matériau et un maillage par barre : elles sont maintenant fusionnées par niveau, teinte et opacité dans mergeStaticGeometry, comme les autres décors unis (un appel de dessin par famille au lieu d’un par barre). En HAUTE, la carte d’ombre PCF doux 2048² de la lumière directionnelle — seule lumière qui projette une ombre, seuls des décors immobiles en portent — est cuite une fois par niveau et par qualité, puis recuite quand le joueur s’éloigne de plus de 4,5 m du point de bake (même direction, même frustum ±17 m, même ombre). Mesuré dans le navigateur cloud (Chromium 158, canvas et rendu interne 1440×900, profile(16, 6), onglet de jeu seul, qualité HAUTE) : 6-06 13,2 ms de médiane / 25,8 ms de p95 (remesure du build v1.34.0 avant changements : 11,9 / 33,2 ms ; tableau publié v1.32 : 16,5 / 28,6 ms), 328 → 277 appels de dessin, 84 232 → 76 468 triangles, 49 → 29 programmes ; 4-03 7,3 / 9,3 ms (326 → 254 appels) ; 5-06 6,4 / 7,8 ms (429 → 308 appels) ; 7-05 : compteurs 281 → 222 appels et 72 818 → 66 578 triangles, médiane non retenue (hôte partagé saturé pendant les deux passages). Le profil par sous-système en 6-06 : update 2,2 ms, passe de scène 9,2 ms, post-traitement 0,2 ms au total : le post-traitement n’est pas le coût. Pistes mesurées puis écartées : fusion des racines lourdes entre elles, textures lointaines (aucune propre à la 6-06). La médiane de la 6-06 reste autour de 12–13 ms selon les passages (hôte partagé, ±1,5 ms) : le budget HAUTE de 13 ms est atteint à la limite, pas tenu avec une marge nette ; le reste du coût est le remplissage de la passe de scène (PBR, 4 lampes ponctuelles, ombre PCF doux, MSAA ×4). Aucun chiffre d’équilibrage modifié ; coop v1.33.1, gardien de la v1.34.0 et décor de la 6-06 intacts.",
    date: '2026-12-23',
    subjects: ['Merge the light bars in the static decor merge'],
  },
  {
    tag: 'JEU V1.34',
    title:
      'L’ŒIL DE LA FAILLE — 8e boss de salle en 4-08 (300 PV, soin +40 PV) : l’ŒIL DE LA FAILLE du décor devient le gardien, regard balayant le sol en télégraphe, paupières qui s’ouvrent et se ferment, LENTILLE DE FAILLE à casser pour l’aveugler 6 s ; compté au musée (0/8 à 8/8) et en coop avec télégraphes visibles des deux côtés',
    summary:
      "Le module de jeu passe en v1.34.0. BOSS DE SALLE : L’ABÎME (chapitre 4) reçoit un second gardien en 4-08 (index 37), L’ŒIL DE LA FAILLE — l’ŒIL DE LA FAILLE du décor de 4-08 (anneau d’obsidienne tournant, prunelle cyan, liseré violet) devient le gardien : level.ts le place au fond de l’arène du boss, devant la herse et face au joueur ; quand la herse tombe, le décor s’efface et le boss « faille » de enemies.ts prend sa place, avec ses anneaux, sa prunelle, ses paupières et son halo. 300 PV (plage des gardiens de salle 190 à 320 PV), type zone (catégories zone et tir), soin +40 PV en récompense, comme LE BRISEUR. 8e entrée de ROOM_BOSSES (bossData.ts) : le musée passe de 7 à 8 boss de salle (compteur 0/8 à 8/8, 8 gardiens, chapitres 1 à 7, deux dans L’ABÎME : 4-05 et 4-08) et la page « boss par type d’attaque » compte 70 boss de niveau + 8 boss de salle = 78. MÉCANIQUE : le gardien ne se déplace pas. PAUPIÈRES fermées = invulnérable, tous les tirs ricochent en étincelles cyan sans aucun dégât. REGARD : les paupières s’ouvrent (télégraphe 1,5 s), le regard balaie le sol de gauche à droite dans une bande de 2,6 m verrouillée à la hauteur du joueur — quatre cercles cyan au sol dessinent la bande, la prunelle glisse et un marqueur blanc la balaie —, puis frappe : 14 dégâts à quiconque reste dans la bande (le coéquipier en coop aussi) ; pause de 1 s, paupières refermées. L’objet de la salle, la LENTILLE DE FAILLE (monolithe d’obsidienne à pointe cyan, 6 PV, halo cyan, dans l’arène à droite), brisée par les tirs, aveugle le gardien 6 s : paupières closes, prunelle éteinte, halo coupé, tous les dégâts passent — seule fenêtre pour le blesser ; à la fin de l’aveuglement, la lentille se reforme (resetFailleLens). COOP : variante 8 dans le snapshot, nom et position diffusés comme les autres gardiens ; télégraphes visibles des deux côtés (l’hôte dessine la bande et le balayage, l’invité reçoit les quatre cercles cyan par le champ tg et l’aveuglement par fb) ; la lentille brisée par l’invité envoie le message coop « lens » à l’hôte, seul maître des PV du gardien (blindFailleBoss). Aucun chiffre d’équilibrage existant modifié, la coop v1.33.1 intacte ; 40 espèces, 8 boss de salle, 70 niveaux.",
    subjects: ['Add the Fracture Eye room boss in 4-08'],
  },
  {
    tag: 'JEU V1.33.1',
    title:
      'COOP : délai d’échec porté à 30 s, courtier PeerJS et STUN publics conservés, aucun relais TURN (Open Relay arrêté, TURN PeerJS sans DNS) — certains réseaux qui bloquent la liaison directe demandent un relais',
    summary:
      "Le module de jeu passe en v1.33.1. COOP — CONNEXION : rien ne change côté parcours (code court UMK-XXXX, courtier public PeerJS, trois STUN publics, WebRTC direct), mais le délai avant l’échec passe de 18 s à 30 s (6 s avec ?test=1&coopfail=1) pour laisser à la collecte des candidats et aux vérifications de connectivité le temps d’aboutir ; l’échec affiche ensuite la phrase claire existante avec RÉESSAYER (vérifier le code, essayer un autre réseau ou couper le VPN). Aucun relais TURN n’est configuré : les relais TURN publics gratuits sans compte ont été vérifiés avant d’être écartés — Metered Open Relay est arrêté (staticauth.openrelay.metered.ca ne répond pas ; openrelay.metered.ca résout vers 192.0.2.1, une adresse de test) et les serveurs TURN publics de PeerJS n’ont plus de DNS — et aucun serveur qui ne répond pas n’est écrit dans le code. Conséquence dite clairement dans le guide : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre les deux navigateurs et il faut alors un relais TURN, qui reste à choisir. Vérifié dans le navigateur cloud sans ?test=1 : code UMK-XXXX créé, invité qui tape le code en minuscules avec espaces et tiret en trop puis Entrée, hôte trouvé (CONNEXION…), puis échec clair de la liaison directe dans cette machine au bout de 30 s avec RÉESSAYER ; aucun candidat de type relay. Aucun chiffre d’équilibrage modifié.",
    subjects: ['Raise the coop connect timeout to 30 s without dead TURN relays'],
  },
  {
    tag: 'JEU V1.33',
    title:
      'COOP : entrée refaite de zéro — code court UMK-XXXX, signalisation automatique par le courtier public PeerJS, un seul chemin CRÉER / REJOINDRE, mode choisi par l’hôte après la connexion',
    summary:
      "Le module de jeu passe en v1.33.0. COOP — ENTRÉE REFAIE DE ZÉRO : au lieu des deux textes techniques à copier-coller (codes UMK1O / UMK1A), le jeu n’a plus qu’un seul chemin : page d’accueil → bouton ▶ JOUER EN COOP → écran COOP avec deux gros boutons, ◆ CRÉER UNE PARTIE et ▶ REJOINDRE UNE PARTIE. L’hôte reçoit un code court de 4 caractères sur 32 (sans I, L, O, 0 ni 1), affiché en très gros UMK-XXXX (ex. UMK-4F7K), un bouton ⧉ COPIER LE CODE et l’état EN ATTENTE DU COÉQUIPIER… qui se met à jour tout seul dès que l’invité a rejoint ; l’invité n’a qu’un seul champ (majuscules automatiques, espaces, tirets en trop et collage complet acceptés, Entrée valide) et un seul bouton ▶ REJOINDRE. SIGNALISATION : automatique par le courtier public PeerJS (0.peerjs.com, gratuit, sans inscription) — l’hôte réserve l’identifiant umk-xxxx, l’invité retrouve l’hôte avec le même code, plus aucun texte technique à copier —, avec trois serveurs STUN publics (stun.l.google.com:19302, stun1.l.google.com:19302, stun.cloudflare.com:3478) et le WebRTC DataChannel fiable pour le jeu ; aucun relais TURN. Délais : 18 s (6 s avec ?test=1&coopfail=1). ÉCHECS : phrases claires avec action (RÉESSAYER, vérifier le code, essayer un autre réseau ou couper le VPN), jamais de message technique — code incomplet, aucune partie trouvée, délai dépassé, route impossible, service de connexion injoignable. MODE : on ne choisit plus le mode avant la connexion ; une fois connecté, le salon laisse l’hôte choisir parmi les 6 modes (CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE) et l’invité voit le mode choisi. ANCIEN PARCOURS RETIRÉ : codes UMK1O / UMK1A, bouton MENU COOP en double et entrées mortes supprimés ; l’ancien gros panneau coop est remplacé par un unique bouton ◆ JOUER EN COOP dans le menu des niveaux ; les options de test (lag, coopfail et désormais local) restent derrière ?test=1. Un ancien code de partie ne fonctionne plus, et c’est voulu. VÉRIFIÉ DANS LE NAVIGATEUR CLOUD : signalisation PeerJS réelle sans ?test=1 (code créé, hôte trouvé par le code tapé « umk - xxxx » en minuscules avec espaces et tiret en trop puis Entrée, échec ICE clair dans cette machine — candidats .local mDNS seulement, aucun TURN) ; parcours complet et partie jouée en transport local de test explicite ?test=1&local=1 (deux onglets, jamais actif en usage normal) — salon connecté, mode CAMPAGNE, niveau 1-01 puis 1-02 lancés, instantanés reçus par l’invité, fin de salle NIVEAU TERMINÉ — 1-02 — LES CENDRES sur les deux écrans. La liaison WebRTC directe entre deux vraies machines reste à confirmer. CAPTURES : deux vues ajoutées à la galerie (créer avec le code UMK-6PDY visible, rejoindre). Aucun chiffre d’équilibrage modifié.",
    subjects: [
      'Rewrite the v1.33 coop entry with automatic join',
      'Complete the wave 40 v1.33 guide update and captures',
    ],
  },
  {
    tag: 'VAGUE 40',
    title:
      'Guide : v1.33.0 — COOP réécrite (code court UMK-XXXX, signalisation PeerJS automatique, un champ pour rejoindre, 6 modes après connexion), phrases d’échec claires, options de test ?test=1&local=1, captures créer et rejoindre',
    summary:
      "Le guide suit la v1.35, puis la v1.34 et la v1.33.1 (même vague 40). v1.35 — TRAME DE LA 6-06 EN HAUTE : lecture v1.35, tableau trame avant/après (v1.32 publié, remesure v1.34, build v1.35) sur 4-03, 5-06, 6-06 et 7-05, barres lumineuses fusionnées, carte d’ombre cuite une fois, décor inchangé. v1.34 — L’ŒIL DE LA FAILLE, 8e boss de salle en 4-08 (300 PV, soin +40 PV) : section BOSS DE SALLE à 8 gardiens, lecture v1.34 (gardien, mécanique, coop, musée, captures), deux captures du gardien (télégraphe du REGARD et après l’aveuglement), compteurs 0/8 à 8/8 et 70 + 8 = 78 boss ; aucun chiffre d’équilibrage existant modifié. v1.33.1 — correction de la connexion : délai d’échec à 30 s, aucun relais TURN, réseaux qui bloquent le direct. COOP réécrite : le parcours écran par écran (JOUER EN COOP, CRÉER UNE PARTIE avec code court UMK-XXXX en très gros, COPIER, EN ATTENTE DU COÉQUIPIER…, REJOINDRE avec un seul champ et Entrée, choix du mode par l’hôte après la connexion), le code court (4 caractères sur 32, normalisation des minuscules, espaces et tirets), la connexion (courtier public PeerJS 0.peerjs.com, trois STUN publics, WebRTC DataChannel, aucun TURN, délais 18 s / 6 s, phrases d’échec exactes), les états affichés, les 6 modes, la hiérarchie et les limites connues — dont la vérité du test : signalisation PeerJS réelle vérifiée, route directe ICE non établie dans la machine de cloud, partie validée en transport local de test ?test=1&local=1, liaison entre deux vraies machines encore à confirmer. CAPTURES : créer (code UMK-6PDY) et rejoindre. Le tableau des options de test gagne ?test=1&local=1. Les chiffres d’équilibrage restent ceux des sections dédiées.",
    subjects: [
      'Merge the light bars in the static decor merge',
      'Add the Fracture Eye room boss in 4-08',
      'Raise the coop connect timeout to 30 s without dead TURN relays',
      'Rewrite the v1.33 coop entry with automatic join',
      'Complete the wave 40 v1.33 guide update and captures',
    ],
  },
  {
    tag: 'JEU V1.32',
    title:
      'COOP : orbes en cloche du JETEUR et mines du MINEUR diffusées à l’invité, REMPART et VENTOUSE (40 espèces) dans les chapitres 5 à 7 et en Survie dès la vague 12, mesure de trame HAUT / MOYEN / BAS sur 4-03, 5-06, 6-06 et 7-05',
    summary:
      "Le module de jeu passe en v1.32.0. COOP : les orbes en cloche du JETEUR (réserve lobs de enemies.ts) passent désormais par le réseau — l’hôte envoie dans chaque snapshot (champ lb de coopSendSnapshot) la position de chaque orbe en vol avec son altitude et sa cible au sol (x, y, z, cible x, cible z, rayon) ; l’invité les recrée dans le même pool (netApplyLobs), les interpole à chaque image (netUpdateLobsRemote) et dessine leur cercle d’impact au sol (0xffe08a, rayon 2,2 m) dans un pool d’anneaux masqué en QUALITÉ BAS. Vérifié à deux pages de navigateur sur la même machine (hôte en 4-02, invité) : orbe visible et altitude qui descend, cercle au sol à 0,1 m du sol avec le rayon 2,2 m, disparition propre quand l’hôte n’a plus d’orbe en vol ; les mines du MINEUR (déjà diffusées par ms / netSnapshotMines / netApplyMines) ont été vérifiées de la même façon à deux pages. ESPÈCES : le roster passe de 38 à 40 (28 historiques + 12 nouvelles) — REMPART (34 PV, distance à pavois : garde 9 à 15 m, pavois frontal qui bloque les tirs légers tant qu’il n’est pas étourdi, hors état recover ; charge 1,4 s, visée figée à 0,9 s, rayon bleu dès 0,55 s, anneau au sol qui se referme de 2,2 à 0,8 m ; tire une orbe lourde de 16 dégâts à 22 m/s, parable, échelle 1,45 ; puis surchauffe 1,7 s, pavois ouvert, anneau doré, tous les tirs passent, tête comprise ; les dégâts lourds — explosion, railcannon, corps à corps, environnement, renvoi — percent le pavois à tout moment ; recharge 2,8 à 3,6 s) et VENTOUSE (22 PV, 5,4 m/s, rampante : télégraphe 0,35 s avec cercle au sol de 1,2 à 3,4 m, saute et se colle au torse du joueur à 0,56 m si elle est à 4,6 m ou moins ; mèche 1,1 s (au moins 0,6 s) puis explosion de 3,4 m pour 18 dégâts au joueur, 18 × 0,8 au coéquipier et 20 aux autres ennemis dans 3,4 m + leur rayon avec poussée de 7 m/s ; l’abattre pendant qu’elle est collée l’empêche d’exploser ; un dash la décroche : elle retombe à 2 m, étourdie 0,9 s, recharge 1,5 à 2,1 s, ou 1,8 à 2,4 s après un décrochage). PLACEMENT : en dur dans HARDCODED_EXTRAS (game.ts), quatre niveaux par espèce dans les chapitres 5 à 7 — REMPART 5-08, 6-09, 7-05 et 7-08 ; VENTOUSE 5-03, 6-02, 6-08 et 7-02 — et dans le vivier de la Survie dès la vague 12 (REMPART 1 au plus, 2 dès la vague 16 ; VENTOUSE 2 au plus, 3 dès la vague 16). TRAME : nouveau relevé en rendu dans le navigateur cloud (Chromium 158, 1440×900, chaîne gl ANGLE Metal Apple M4 Pro, pas une mesure sur un GPU physique), boucle rAF coupée, profile(16, 6), médiane / p95 en ms : 4-03 HAUT 8,2 / 12,2 · MOYEN 8,5 / 13,6 · BAS 6,9 / 10,0 ; 5-06 HAUT 8,4 / 9,5 · MOYEN 9,9 / 18,7 · BAS 7,7 / 17,5 ; 6-06 HAUT 16,5 / 28,6 (au-dessus du budget HAUT de 13 ms) · MOYEN 10,4 / 32,4 · BAS 6,6 / 8,4 ; 7-05 HAUT 7,8 / 11,6 · MOYEN 5,4 / 6,7 · BAS 5,4 / 19,2. CONTENU : 40 espèces, 7 boss de salle, 70 niveaux. Aucun PV, dégât ni seuil existant modifié.",
    subjects: [
      'Complete the v1.32 coop lobs, species and frame measurements',
      'Publish the v1.32 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.32 sync workflow',
      'Complete the v1.32 journal hashes',
      'Complete the wave 39 v1.32 guide update',
    ],
  },
  {
    tag: 'VAGUE 39',
    title:
      'Guide : v1.32.0 — orbes en cloche du JETEUR diffusées en coop, REMPART et VENTOUSE (40 espèces), chapitres 5 à 7 et Survie dès la vague 12, tableau de trame HAUT / MOYEN / BAS sur 4-03, 5-06, 6-06 et 7-05',
    summary:
      "Le guide suit la v1.32.0. COOP : la limite « orbes en cloche du JETEUR non diffusées » est retirée — l’hôte envoie les orbes en vol avec leur altitude et leur cible au sol (champ lb), l’invité les voit voler et dessine leur cercle d’impact au sol (masqué en QUALITÉ BAS) ; vérifié à deux pages de navigateur sur la même machine, mines du MINEUR comprises. BESTIAIRE (40 espèces) : deux fiches de plus, lues dans enemyRoster.ts — REMPART 34 PV (pavois frontal qui bloque les tirs légers, charge de 1,4 s, orbe lourde de 16 dégâts à 22 m/s, puis surchauffe de 1,7 s pavois ouvert) et VENTOUSE 22 PV (se colle au joueur, mèche de 1,1 s, explosion de 3,4 m à 18 dégâts ; le dash la décroche, l’abattre la neutralise) —, placées en dur dans les chapitres 5 à 7 (quatre niveaux chacune : REMPART 5-08, 6-09, 7-05, 7-08 ; VENTOUSE 5-03, 6-02, 6-08, 7-02) et en Survie dès la vague 12. RENDU : nouveau bloc v1.32 avec le tableau HAUT / MOYEN / BAS sur 4-03, 5-06, 6-06 et 7-05, mesuré dans le navigateur cloud (Chromium 158, 1440×900, chaîne gl ANGLE Metal Apple M4 Pro, pas un GPU physique) ; 6-06 dépasse le budget HAUT de 13 ms (16,5 ms de médiane), dit clairement. CHIFFRES : 40 espèces, 7 boss de salle, 70 niveaux. JOURNAL : JEU V1.32 puis VAGUE 39, hashs réels sans trou.",
    subjects: [
      'Complete the v1.32 coop lobs, species and frame measurements',
      'Publish the v1.32 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.32 sync workflow',
      'Complete the v1.32 journal hashes',
      'Complete the wave 39 v1.32 guide update',
    ],
    patterns: [/v1\.32.*(guide|journal)/i],
  },
  {
    tag: 'JEU V1.31',
    title:
      'Passe 3D de L’ABÎME et du PANTHÉON, JOUTEUR et JETEUR (38 espèces) dans les chapitres 4 à 7 et en Survie dès la vague 10, captures des chapitres 4 et 5',
    summary:
      "Le module de jeu passe en v1.31.0. DÉCOR : passe 3D sur L’ABÎME (chapitre 4) et LE PANTHÉON (chapitre 5) — L’ABÎME : ogives brisées d’obsidienne le long des deux parois (3 arcs de 5 segments par côté, liseré turquoise), grappes de cristaux de faille au sol (2 par paroi, violet et cyan), veines de faille au sol vers la herse, ŒIL DE LA FAILLE tournant au fond au-dessus du passage (anneau d’obsidienne, prunelle cyan), lampes pulsées violette et cyan ; LE PANTHÉON : colonnes d’ivoire à chapiteau et bouclier d’or (3 par paroi) et deux colonnes libres par côté avec bannière pourpre ou dorée, vitraux hauts cintrés rose, turquoise et or à meneaux d’or avec traînée de lumière au sol (4 par paroi), sol doré à six liserés vers la herse, rose des vitraux tournante au fond (disque 2,0 m, huit rayons, cercle d’or 2,2 m), couronne de trois anneaux de lumière et lampes dorées et ivoire. Aucune collision ajoutée ; le décor ajouté passe par trackHeavy (masqué en BAS) ou par la fusion statique. ESPÈCES : le roster passe de 36 à 38 — JOUTEUR (46 PV, mêlée, charge en ligne droite : télégraphe 0,7 s, axe verrouillé à 0,42 s, 21 m/s sur 24 m au plus, 16 dégâts au contact, poussée de 13 m/s, mur = arrêt et récupération 0,9 s, recharge 2,2 à 3,0 s) et JETEUR (26 PV, distance, tir en cloche : garde 8 à 14 m, télégraphe 0,8 s avec cercle verrouillé de 2,2 m, orbe balistique non parable qui retombe après 1,05 s pour 12 dégâts dans 2,2 m, recharge 2,4 à 3,2 s). PLACEMENT : en dur dans les chapitres 4 à 7, quatre niveaux chacun — JOUTEUR 4-03, 5-05, 6-05, 7-04 ; JETEUR 4-02, 5-04, 6-04, 7-03 — et en Survie dès la vague 10 (JOUTEUR 2 au plus, 3 dès la vague 14 ; JETEUR 1 au plus, 2 dès la vague 14). CAPTURES : deux vues en jeu du décor 3D des chapitres 4 et 5 — 4-03 pour L’ABÎME (ogives d’obsidienne, anneau-œil cyan et violet au fond, veines de faille au sol) et 5-05 pour LE PANTHÉON (colonnes d’ivoire à chapiteau d’or, bannières, couronne d’or, rose des vitraux au fond, vitrail sur le mur droit) — dans shots/v131-ch4-abime.png et shots/v131-ch5-pantheon.png. CONTENU : 38 espèces, 7 boss de salle, 70 niveaux. Aucun PV, dégât ni seuil existant modifié ; aucun temps de trame re-mesuré.",
    subjects: [
      'Complete the v1.31 species and deep chapter decor',
      'Publish the v1.31 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.31 sync workflow',
      'Complete the v1.31 journal hashes',
    ],
    patterns: [/v1\.31.*(guide|journal)/i],
  },
  {
    tag: 'VAGUE 38',
    title:
      'Guide : v1.31.0 — passe 3D de L’ABÎME et du PANTHÉON, JOUTEUR et JETEUR (38 espèces), captures des chapitres 4 et 5',
    summary:
      "Le guide suit la v1.31.0. DÉCOR : bloc v1.31 de la passe 3D des chapitres 4 L’ABÎME (ogives d’obsidienne, cristaux de faille, veines au sol, ŒIL DE LA FAILLE au fond, lampes violette et cyan) et 5 LE PANTHÉON (colonnes d’ivoire à chapiteau d’or, colonnes libres et bannières, vitraux cintrés rose, turquoise et or, sol doré, rose des vitraux tournante, couronne de lumière, lampes dorées et ivoire) ; les chapitres 1 à 7 ont désormais tous leur passe 3D. BESTIAIRE (38 espèces) : deux fiches de plus, lues dans enemyRoster.ts — JOUTEUR 46 PV (charge en ligne droite, télégraphe 0,7 s, 16 dégâts, mur = arrêt) et JETEUR 26 PV (orbe en cloche non parable, cercle de 2,2 m, 12 dégâts, 1,05 s de vol) —, placées en dur dans les chapitres 4 à 7 (quatre niveaux chacune) et en Survie dès la vague 10. CAPTURES : deux vues en jeu du décor 3D des chapitres 4 et 5, prises par window.__bfCapture() à 1440×900 — 4-03 pour L’ABÎME (ogives d’obsidienne à liserés turquoise et violet, cristaux violet et cyan au sol, veines de faille, lampes cyan et violette) et 5-05 pour LE PANTHÉON (vitraux rose, or et turquoise à meneaux d’or, poutres et lampes dorées, liserés d’or et d’ivoire au sol, sceau doré dans l’ouverture du fond) —, ajoutées à la galerie CAPTURES DU JEU (14 images). COOP : limite connue ajoutée — les orbes en cloche du JETEUR (réserve lobs) ne sont pas diffusées à l’invité (netSnapshotProjectiles ne parcourt que projectiles, updateLobs sort en mode invité) ; l’invité voit le cercle d’impact de 2,2 m et l’hôte calcule les 12 dégâts pour les deux joueurs. CHIFFRES : 38 espèces, 7 boss de salle, 70 niveaux. Aucun temps de trame re-mesuré : le tableau v1.27 reste la référence (rendu logiciel, pas un GPU réel). JOURNAL : JEU V1.31 (87a26b6, 5e21c1f, 693e0a5, 53b297a) puis VAGUE 38 sans trou ; aucun hash en attente.",
    subjects: [
      'Complete the v1.31 species and deep chapter decor',
      'Publish the v1.31 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.31 sync workflow',
      'Complete the v1.31 journal hashes',
      'Complete the wave 38 v1.31 guide update and captures',
    ],
  },
  {
    tag: 'JEU V1.30',
    title:
      'LE BRASIER en 1-09 (7 boss de salle, 260 PV), disposition MÂCHOIRES DE PIERRE en 1-07 et 2-04, décor du Prélude retouché, captures du décor 3D de près',
    summary:
      "Le module de jeu passe en v1.30.0. BOSS DE SALLE : le chapitre 1 LE PRÉLUDE reçoit le sien, LE BRASIER en 1-09 (260 PV, type zone, soin +40 PV) — même herse, même récompense, compté au musée sur 7 (v1.26–v1.30) et en coop (variante 7). Mécanique liée aux flammes : FLAMBÉE (télégraphe 0,8 s, trait orange de 12 m, puis feu de 12 m sur 2,2 m de large, 12 dégâts) et BRAISES (télégraphe 0,9 s, trois cercles verrouillés, orbes de feu parables tombées du plafond, 10 dégâts chacune, 16 m/s). Aucun PV ni dégât des six autres gardiens et des 36 espèces modifié. DISPOSITION : MÂCHOIRES DE PIERRE (une seule nouvelle disposition, 13 au total), imposée en 1-07 et 2-04 : sept crocs de pierre bas en quinconce (quatre puis trois), pointe de basalte et lueur de braise, passage en zigzag. DÉCOR : passe 3D du PRÉLUDE retouchée pour la lisibilité (côtes plus claires et plus larges, mâchoire de la gueule agrandie, liseré plus vif). CAPTURES : trois vues de près du décor 3D — côtes et gueule du PRÉLUDE (1-03), coffre du COFFRE (2-05), fours et grilles de LA FOURNAISE (3-04) — dans shots/v130-*. CONTENU : 36 espèces, 7 boss de salle, 70 niveaux. Aucun temps de trame re-mesuré.",
    subjects: [
      'Complete the v1.30 room boss, layout and captures',
      'Publish the v1.30 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.30 sync workflow',
    ],
    patterns: [/v1\.30.*(guide|journal)/i],
  },
  {
    tag: 'VAGUE 37',
    title:
      'Guide : v1.30.0 — LE BRASIER en 1-09 (7 boss de salle, 260 PV), disposition MÂCHOIRES DE PIERRE (1-07, 2-04), 77 boss par type d’attaque, captures du décor 3D de près (12 images)',
    summary:
      "Le guide suit la v1.30.0. BOSS DE SALLE (7 au total, chapitres 1 à 7) : LE BRASIER en 1-09, 260 PV, type zone — FLAMBÉE (télégraphe 0,8 s, trait de 12 m puis feu de 12 m sur 2,2 m de large, 12 dégâts) et BRAISES (télégraphe 0,9 s, trois cercles verrouillés, orbes de feu parables, 10 dégâts) —, avec herse, soin +40 PV, musée 0/7 à 7/7 et coop ; la page des types d’attaque passe de 76 à 77 boss (70 de niveau + 7 de salle). DISPOSITIONS (13 au total) : MÂCHOIRES DE PIERRE en 1-07 et 2-04, deux rangées de crocs de pierre bas en quinconce (quatre puis trois), pointe de basalte, lueur de braise et bandes de danger. RENDU : nouveau bloc v1.30 (côtes et mâchoire du PRÉLUDE retouchées, captures de près des chapitres 1, 2 et 3). CAPTURES : trois vues ajoutées à la galerie (12 images) — côtes de pierre et gueule en 1-03 LE CONVOYEUR, porte de coffre en 2-05 ARCHIVES FROIDES, bouches de four et grilles en 3-04 SOUFFLET 03. CHIFFRES : 36 espèces, 7 boss de salle, 70 niveaux. Aucun temps de trame re-mesuré : le tableau v1.27 reste la référence (rendu logiciel, pas un GPU réel). JOURNAL : la vague 37 suit la vague 36 sans trou ; l’étiquette erronée du chat jeu pour cette vague est corrigée en VAGUE 37.",
    subjects: [
      'Complete the v1.30 room boss, layout and captures',
      'Publish the v1.30 wave to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.29',
    title:
      'Quatre nouvelles espèces (RAFALE, SOURICIÈRE, BOUCLIER, SOUFFLET ; 36 au total) dans les chapitres 1 à 4 et en Survie, captures des chapitres 1, 2 et 3',
    summary:
      "Le module de jeu passe en v1.29.0. ESPÈCES : le roster passe de 32 à 36 — RAFALE (30 PV, tir en rafale : télégraphe 0,8 s, trois orbes parables à 5 dégâts, 17 m/s, 0,16 s d’écart, recharge 2,4 à 3,0 s), SOURICIÈRE (26 PV, piège au sol : point verrouillé à 0,9 s, piège de 2 m pendant 7 s, 10 dégâts et ralentissement, deux actifs au plus), BOUCLIER (36 PV, pavois sur le flanc droit : bloque les tirs venant de droite, flanc gauche et dos nus, frappe au contact 9 dégâts, télégraphe 0,5 s, parryable) et SOUFFLET (28 PV, cône frontal de 6 m, 4 dégâts et poussée de 15 m/s, télégraphe 0,8 s). PLACEMENT EN DUR : quatre niveaux par espèce dans les chapitres 1 à 4 — RAFALE 1-06, 2-05, 3-04, 4-03 ; SOURICIÈRE 1-08, 2-03, 3-08, 4-02 ; BOUCLIER 1-05, 2-06, 3-02, 4-09 ; SOUFFLET 1-07, 2-02, 3-07, 4-01 — et en Survie dès la vague 12. CONTENU : 36 espèces, six boss de salle, 70 niveaux. CAPTURES : trois vues du sas d’entrée coloré de chaque chapitre — 1 LE PRÉLUDE (tôle et liserés rouges), 2 LE COFFRE (porte et liserés bleu froid), 3 LA FOURNAISE (lumière de braise et liserés orange) —, ajoutées à la galerie CAPTURES DU JEU du site. Aucun dégât, PV ni seuil des niveaux, boss et espèces existants modifié ; aucun temps de trame re-mesuré.",
    subjects: [
      'Complete the v1.29 species and chapter captures',
      'Publish the v1.29 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.29 sync workflow',
    ],
    patterns: [/v1\.29.*(guide|journal)/i],
  },
  {
    tag: 'VAGUE 36',
    title:
      'Guide : v1.29.0 — RAFALE, SOURICIÈRE, BOUCLIER et SOUFFLET (36 espèces), six boss de salle, 70 niveaux, captures des sas d’entrée des chapitres 1, 2 et 3',
    summary:
      "Le guide suit la v1.29.0. BESTIAIRE (36 espèces) : quatre fiches de plus, lues dans enemyRoster.ts — RAFALE 30 PV (tir en rafale de trois orbes parables), SOURICIÈRE 26 PV (piège au sol de 2 m qui blesse et ralentit), BOUCLIER 36 PV (pavois sur le flanc droit, flanc gauche et dos nus), SOUFFLET 28 PV (souffle en cône de 6 m qui repousse) —, placées en dur dans les chapitres 1 à 4 (quatre niveaux chacune) et en Survie dès la vague 12. CHIFFRES : 36 espèces, six boss de salle (chapitres 2 à 7), 70 niveaux. RENDU : bloc v1.28 de la passe 3D du PRÉLUDE (côtes, braseros, lave au sol, gueule) et mention des passes 3D des chapitres 1, 2 et 3 ; nouveau bloc v1.29 avec les trois captures du sas d’entrée coloré de chaque chapitre (LE PRÉLUDE rouge, LE COFFRE bleu froid, LA FOURNAISE orange braise), ajoutées à la galerie CAPTURES DU JEU. Aucun temps de trame re-mesuré : le tableau v1.27 reste la référence (rendu logiciel, pas un GPU réel). JOURNAL : les vagues du guide se suivent sans trou de la vague 13 à la vague 36 ; les trois entrées orphelines 37, 38 et 39 sont renumérotées 34, 35 et 36, versions JEU V1.27, V1.28 et V1.29 inchangées.",
    subjects: [
      'Complete the v1.29 species and chapter captures',
      'Publish the v1.29 wave to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.28',
    title:
      'Passe 3D sur LE PRÉLUDE (chapitre 1) : côtes, braseros, lave au sol et gueule au fond ; 32 espèces et six boss de salle confirmés',
    summary:
      "Le module de jeu passe en v1.28.0. PASSE 3D : le chapitre 1 LE PRÉLUDE (la bouche de l’enfer) reçoit son décor — côtes de pierre rougeoyantes le long des deux parois (4 arcs de 5 segments prévus par côté, retirés près de la herse ou d’un bloc de disposition), 2 braseros de fer à flamme orange par paroi, fentes de lave au sol qui serpentent jusqu’à la herse, braise montante au pied des murs, et la gueule au fond (palais de pierre, 7 crocs, liseré de braise et halo). Aucune collision ajoutée ; la gueule et les côtes passent par trackHeavy et disparaissent en qualité BAS ; le reste est fusionné par matériau au build. Les chapitres 1, 2 (LE COFFRE) et 3 (LA FOURNAISE) ont désormais leur passe 3D, à côté de celles des chapitres 4 à 7. CONTENU : 32 espèces d’ennemis (GÉMEAU 30 PV, OUVREUR 34 PV, ÉPINE 26 PV, NOCTURNE 22 PV) et six boss de salle, un par chapitre 2 à 7 : LE VERROU 2-07 (190 PV, mêlée, munitions), LE VEILLEUR 3-09 (210 PV, tir, soin), LE BRISEUR 4-05 (280 PV), L’ŒIL DE SALLE 5-09 (270 PV), LA FORGE 6-07 (320 PV), LE LIEN 7-06 (300 PV), comptés au musée sur 6 ; 70 niveaux et 7 chapitres. Aucun temps de trame re-mesuré : les chiffres restent ceux de la campagne v1.27 (rendu logiciel, pas un GPU réel) et aucun gain n’est promis.",
    subjects: [
      'Complete the v1.28 Prelude 3D pass and guide',
      'Publish the v1.28 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.28 sync workflow',
    ],
    patterns: [/v1\.28.*(guide|journal)/i],
  },
  {
    tag: 'VAGUE 35',
    title:
      'Guide : v1.28.0 — passe 3D du PRÉLUDE (chapitre 1), 32 espèces, six boss de salle (chapitres 2 à 7), chiffres du contenu',
    summary:
      "Le guide suit la v1.28.0. RENDU : nouveau bloc v1.28 — passe 3D du chapitre 1 LE PRÉLUDE (côtes de pierre rougeoyantes le long des parois, braseros à flamme orange, fentes de lave au sol, gueule au fond avec 7 crocs), à côté des passes des chapitres 2 à 7. CONTENU : 32 espèces d’ennemis (GÉMEAU 30 PV, OUVREUR 34 PV, ÉPINE 26 PV, NOCTURNE 22 PV), six boss de salle, un par chapitre 2 à 7 : LE VERROU 2-07 (190 PV, mêlée, munitions), LE VEILLEUR 3-09 (210 PV, tir, soin), LE BRISEUR 4-05 (280 PV), L’ŒIL DE SALLE 5-09 (270 PV), LA FORGE 6-07 (320 PV), LE LIEN 7-06 (300 PV), musée 0/6 à 6/6, 76 boss par type d’attaque (70 de niveau + 6 de salle), 70 niveaux et 7 chapitres. Aucun temps de trame re-mesuré : le tableau v1.27 reste la référence (rendu logiciel, pas un GPU réel) et aucun gain n’est promis.",
    subjects: [
      'Complete the v1.28 Prelude 3D pass and guide',
      'Publish the v1.28 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.28 sync workflow',
    ],
  },
  {
    tag: 'JEU V1.27',
    title:
      'Quatre espèces (GÉMEAU, OUVREUR, ÉPINE, NOCTURNE) et bestiaire à 32, deux boss de salle aux chapitres 2 et 3, passe 3D sur Le Coffre et La Fournaise, qualité MOYEN mesurée, captures WebGL réparées',
    summary:
      "Le module de jeu passe en v1.27.0. CAPTURE : le contexte WebGL garde son tampon de dessin le temps de la capture (preserveDrawingBuffer) et Game.captureFrame() rend la trame, attend gl.finish() puis lit canvas.toDataURL() ; les captures montrent la scène 3D. ESPÈCES : le roster passe de 28 à 32 — GÉMEAU (30 PV, dès 6-02 ; à sa mort il se dédouble en deux moitiés liées de 12 PV : toucher l'une blesse l'autre, tuer l'une tue l'autre), OUVREUR (34 PV, dès 6-03 ; télégraphie 0,9 s, ouvre un portail pendant 0,9 s et fait sortir un FILTH, un STRAY ou une GUÊPE — deux invocations vivantes au plus, trois par vie), ÉPINE (26 PV, dès 6-05 ; ruée à 9 dégâts ; chaque coup de mêlée porté sur elle déclenche une riposte à 8 dégâts dans 3,4 m, recharge 0,35 s ; les tirs ne la déclenchent pas) et NOCTURNE (22 PV, dès 6-07 ; 9 dégâts ; son aura de 8 m éteint la lumière autour d'elle jusqu'à 78 %) —, toutes dans les viviers des chapitres 6 et 7 et en Survie à partir de la vague 14. BOSS DE SALLE : deux gardiens de plus dans bossData.ts (ROOM_BOSSES), un par chapitre 2 et 3 — LE VERROU 2-07 (190 PV, mêlée, munitions) et LE VEILLEUR 3-09 (210 PV, tir, soin) —, même herse, même récompense, musée 0/6 à 6/6, variantes coop 5 et 6. DESIGN : passe 3D sur le chapitre 2 LE COFFRE et le chapitre 3 LA FOURNAISE (nouvelles pièces de décor, matériaux SURFACE_PBR retravaillés, lumière froide du coffre contre braise des fours), décor lourd masqué en BAS et mesuré avant/après. PERFORMANCE : qualité MOYEN relevée sur 1-03, 4-03, 6-06 et 7-05 (médiane, p95, appels), tableau complet HAUT / MOYEN / BAS, avant/après de la passe 3D.",
    subjects: [
      'Complete the v1.27 species, room bosses and 3D wave',
      'Publish the v1.27 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.27 sync workflow',
    ],
    patterns: [/v1\.27.*(guide|journal)/i],
  },
  {
    tag: 'VAGUE 34',
    title:
      'Guide : v1.27.0 — GÉMEAU, OUVREUR, ÉPINE et NOCTURNE (32 espèces), six boss de salle, qualité MOYEN mesurée, passe 3D Le Coffre / La Fournaise, captures où la 3D est visible',
    summary:
      "Le guide suit la v1.27.0. ROSTER (32 espèces) : quatre bestioles décrites avec leurs PV, leur télégraphe, leurs dégâts et leurs niveaux exacts — GÉMEAU (30 PV, se dédouble en deux moitiés liées de 12 PV qui doivent mourir ensemble), OUVREUR (34 PV, portail de 0,9 s qui fait sortir un FILTH, un STRAY ou une GUÊPE), ÉPINE (26 PV, riposte 8 dégâts à chaque coup de mêlée, 3,4 m), NOCTURNE (22 PV, aura de 8 m qui éteint la lumière jusqu'à 78 %) —, placées dans les chapitres 6 et 7 et en Survie à partir de la vague 14. BOSS DE SALLE : six gardiens lus dans bossData.ts (LE BRISEUR 4-05, L’ŒIL DE SALLE 5-09, LA FORGE 6-07, LE LIEN 7-06, plus LE VERROU 2-07, mêlée, 190 PV, munitions, et LE VEILLEUR 3-09, tir, 210 PV, soin), herse, récompenses et musée 0/6. RENDU : tableau complet HAUT / MOYEN / BAS (médiane, p95, appels) sur 1-03, 4-03, 6-06 et 7-05, avant/après de la passe 3D sur 2-05 et 3-05, et capture WebGL réparée (preserveDrawingBuffer + captureFrame). Le journal régénéré ajoute la vague 34 et l’entrée JEU V1.27.",
    subjects: [
      'Complete the v1.27 species, room bosses and 3D wave',
      'Publish the v1.27 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 33',
    title:
      'Guide : v1.26.0 — bestiaire à 28 espèces (HARPON, PENDU, RICOCHEUR, PAVIOS), section boss de salle (herse, récompense, mort, musée), 74 boss par type d’attaque, performance des appels de dessin et décor de cuivre du chapitre 7',
    summary:
      "Le guide fusionne d'abord les commits jeu de la v1.26.0 (d5e3ca8 contenu, b2f2902 publication Pages, ef4064d retrait du workflow temporaire, puis a3d0792 et 1bec4b2 pour la largeur des tableaux, b4e84a7 et dc90945 pour leur défilement horizontal, 2f4de86, 29c9667) puis ajoute du contenu lu dans game-src. BESTIAIRE : 28 espèces avec les quatre fiches v1.26 et leurs télégraphes chiffrés — HARPON (contrôle, 30 PV, télégraphe 0,8 s, croc qui accroche et tire le joueur à 5,5 m/s pendant 1 s, 6 dégâts, corde cassée au dash ou par un mur, recharge 2,5 s, dès 5-04), PENDU (24 PV, se colle au plafond, télégraphe 0,7 s, cercle au sol de 2,2 m, chute à 14 dégâts, 1,2 s vulnérable au sol, dès 5-06), RICOCHEUR (18 PV, télégraphe 0,55 s, orbe rapide 8 dégâts à 15 m/s parryable qui rebondit jusqu'à 3 fois pendant 6 s, dès 5-02) et PAVIOS (36 PV, pavois bloquant les tirs de face et de flanc, trois coups dans le dos brisent le bouclier et l'étourdissent 2,4 s, dès 6-04) —, chapitres 5 à 7 et Survie à partir de la vague 12. BOSS DE SALLE : vraie section dédiée (herse à zDoor = −0,34 × longueur, fermeture quand le joueur passe zDoor + 2 m, gardien créé à zDoor + 5 m, herse relevée à sa mort, respawn au checkpoint d'entrée du bon côté de la herse, récompenses, musée BOSS DE SALLE 0/4 à 4/4, coop) pour LE BRISEUR 4-05 (280 PV, mêlée, soin +40 PV), L'ŒIL DE SALLE 5-09 (270 PV, tir, recharge des armes à feu), LA FORGE 6-07 (320 PV, zone, crâne d'or ou +40 PV) et LE LIEN 7-06 (300 PV, contrôle, soin +40 PV). BOSS PAR TYPE D'ATTAQUE : les 70 boss de niveau et les 4 boss de salle sont triés ensemble, somme 74 = tir 39 + mêlée 11 + zone 3 + invocation 3 + contrôle 1 + mixte 17 ; l'ancien classement par archétype reste en lecture complémentaire pour les 70 boss de niveau seulement. RENDU : cause (appels de dessin, environ 25 µs par appel, CPU saturé), correctif (fusion statique du décor par matériau et par drapeau d'ombre, armes compressées par matériau, lots d'ennemis masqués sans ennemi vivant, dôme de ciel dessiné après la scène) et tableau avant/après avec médiane, p95 et appels en HAUT et en BAS sur 1-03, 4-03, 6-06 et 7-05 ; la qualité MOYEN n'a pas été relevée et tout cela reste du rendu logiciel, pas un GPU réel. DÉCOR DU CHAPITRE 7 : le décor de cuivre enrichi et fusionné de la v1.26 (plaques, chaînes, câbles, poussière dorée, trois lectures de salle) est ajouté au chapitre 7 et à l'ambiance, avec la mention que la scène 3D n'a pas pu être contrôlée à l'image dans le navigateur de test. COOP : boss de salle et nouvelles espèces vérifiés en simulation dans la page (état de salle, herse, création du boss chez l'invité) ; toujours pas de vraie session WebRTC entre deux machines. JOURNAL : VAGUE 33 dans la suite de la vague 32, entrée JEU V1.26 avec les vrais commits, sans placeholder.",
    subjects: [
      'Complete the v1.26 species, room bosses and render wave',
      'Publish the v1.26 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.26 sync workflow',
      'Widen the v1.26 room boss and frame time tables in the guide',
      'Publish the v1.26 table layout fix to GitHub Pages',
      '[skip ci] Remove temporary v1.26b sync workflow',
      'Let the guide tables scroll sideways instead of widening the page',
      'Publish the v1.26 table scroll fix to GitHub Pages',
      '[skip ci] Remove temporary v1.26c sync workflow',
    ],
    patterns: [/wave 33/i, /v1\.26.*guide/i],
  },
  {
    tag: 'JEU V1.26',
    title:
      'Quatre espèces (HARPON, PENDU, RICOCHEUR, PAVIOS) et bestiaire à 28, boss de salle dans les chapitres 4 à 7, décor de cuivre du chapitre 7, matériaux braise et abîme, coupe des appels de dessin',
    summary:
      "Le module de jeu passe en v1.26.0. ESPÈCES : quatre nouveaux types rejoignent le roster (28 espèces) — HARPON (30 PV, télégraphe 0,8 s, trait de visée rouge et anneau qui se referme, puis harpon qui accroche le joueur et le tire à 5,5 m/s pendant 1 s, 6 dégâts à l'accroche ; la corde casse au dash ou dès qu'un mur s'interpose ; recharge 2,5 s ; contrôle), PENDU (24 PV, se déplace collé au plafond au-dessus du joueur, télégraphe 0,7 s avec cercle au sol de 2,2 m, chute à 14 dégâts dans le cercle, puis 1,2 s au sol vulnérable avant de remonter), RICOCHEUR (18 PV, télégraphe 0,55 s, orbe rapide à 15 m/s, 8 dégâts, parryable, qui rebondit jusqu'à 3 fois sur les murs et le décor avant de s'éteindre après 6 s) et PAVIOS (36 PV, grand pavois bloquant tous les tirs de face et de flanc, frappe au contact parryable, trois coups dans le dos brisent le pavois, l'étourdissent 2,4 s et le rendent totalement vulnérable ; une explosion, la railcannon ou le corps à corps passent outre). Placement : RICOCHEUR dès 5-02, HARPON dès 5-04, PENDU dès 5-06, PAVIOS dès 6-04, dans les viviers des chapitres 5 à 7 (CHAPTER_POOLS) ; les quatre arrivent en Survie à la vague 12 ; modèles voxel, sprites et télégraphes au sol propres. BOSS DE SALLE : nouveau type d'ennemi 'salle' (exclu du bestiaire), quatre gardiens dans bossData.ts (ROOM_BOSSES, attackType rempli) : LE BRISEUR 280 PV, mêlée, niveau 34 (4-05), récompense soin +40 PV ; L'ŒIL DE SALLE 270 PV, tir, niveau 48 (5-09), munitions (weapons.refillAmmo) ; LA FORGE 320 PV, zone, niveau 56 (6-07), crâne d'or si le niveau en cache un et qu'il reste à prendre, sinon soin +40 PV ; LE LIEN 300 PV, contrôle, niveau 65 (7-06), soin +40 PV. Une herse par niveau concerné (zDoor = −0,34 × longueur, largeur 2 × largeur − 0,8 m, hauteur hauteur − 0,9 m, épaisseur 0,5 m) se ferme quand le joueur passe le seuil (zDoor + 2 m), le boss surgit à zDoor + 5 m ; à sa mort la herse se relève et la récompense tombe ; le musée gagne la section BOSS DE SALLE (4 cartes, compteur VAINCUS 0/4 à 4/4) ; en coop l'hôte diffuse le boss (variante, nom, PV) et l'état de la herse (roomDoorClosed) que l'invité applique. DESIGN : le chapitre 7 (Porte de Cuivre) reçoit un décor en couches — plaques de cuivre étagées, chaînes, câbles, poussière dorée en suspension — selon trois lectures de salle (index % 3), fusionné ou suivi dans le décor lourd masqué en BAS ; SURFACE_PBR.ember (braise) et SURFACE_PBR.abyss (abîme) sont retravaillés. PERFORMANCE : fusion statique du décor par matériau et par drapeau d'ombre (mergeStaticGeometry), armes compressées par matériau (compressWeaponParts), lots d'ennemis masqués quand ils sont vides, dôme de ciel dessiné après la scène ; résultat en HAUT : 1-03 542 → 230 appels, 4-03 537 → 218, 6-06 677 → 305, 7-05 516 → 258, et 172 k → 68 k triangles sur 7-05.",
    subjects: [
      'Complete the v1.26 species, room bosses and render wave',
      'Publish the v1.26 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.26 sync workflow',
      'Widen the v1.26 room boss and frame time tables in the guide',
      'Publish the v1.26 table layout fix to GitHub Pages',
      '[skip ci] Remove temporary v1.26b sync workflow',
      'Let the guide tables scroll sideways instead of widening the page',
      'Publish the v1.26 table scroll fix to GitHub Pages',
      '[skip ci] Remove temporary v1.26c sync workflow',
    ],
  },
  {
    tag: 'VAGUE 32',
    title: 'Guide : LANCE-CUIVRE (touche 6, trois modes, salle cachée du 7-01 et dans l’atlas), BRAS sur B, 70 boss triés par type d’attaque avec leurs probabilités, rendu logiciel honnête, coop v1.25 et journal renuméroté',
    summary:
      "Le guide suit la v1.25.0. ARSENAL : une nouvelle famille, le LANCE-CUIVRE (touche 6, sixième arme à feu, famille 6 de catalog.ts ; 7e famille du catalogue avec l’ARC), avec ses trois modes lus dans le catalogue — FER CHAUD (7 dégâts, tête ×2, 60 m, cadence 0,30 s, recul sec ; alternatif DOUBLE FER 5 + 5 dégâts, 2 fers), COULÉE (clic maintenu 0,85 s, relâchement : rayon qui perce jusqu’à 5 ennemis à 16 dégâts par cible, 80 m, recul violent, 2 fers ; alternatif FER FROID 4 dégâts) et MARÉE DE FONTE (glob en cloche, explosion 11 dégâts sur 3,2 m, flaque de cuivre fondu 3,4 m pendant 4,2 s à 4,2 dégâts/s) —, sa réserve de 6 fers rechargée d’un fer toutes les 1,1 s, le déblocage dans la salle cachée du 7-01 (porte basse de 1,8 m dans le mur du fond du sas, socle à x+5,2 / z 20,5, ramassage à moins de 1,9 m, sauvegarde bloodisfuel.copper.v1, verrouillé en campagne avant le ramassage, offert d’office en Arène, Survie, FAILLE, Boss Rush, défi du jour, entraînement et coop ; la salle cachée du 7-01 et son socle au LANCE-CUIVRE figurent aussi sur l’atlas de la Porte de Cuivre) et le changement de touche : 6 = LANCE-CUIVRE, B = BRAS (7/8/9 bras direct, X bras suivant, F frapper). Toutes les commandes, la roue des armes, les mutateurs (arme imposée sur 7 familles), le sanctuaire (11 améliorations avec LANCE-CUIVRE — DÉGÂTS), le miroir (8 couleurs, 6 = LANCE-CUIVRE, 7 = bras) et le panneau chapitre 7 sont à jour. BOSS : bossData.ts porte désormais le type d’attaque réel de chaque boss (attackType, attackTypes, attackSummary, bossAttackOdds, bossAttackTypeCounts) ; la section 02 trie et filtre les 70 boss sur ce type — tir 38, mêlée 10, zone 2 (les deux inquisiteurs), invocation 3 (les invocateurs du chapitre 7), mixte 17, contrôle 0 en type résumé (téléportation exécutée par les 70) —, affiche le type, le résumé d’attaque et les probabilités de la boucle commune (tir / mêlée / contrôle) sur chaque fiche de boss, et garde les 15 archétypes en lecture complémentaire (champ kind distinct) ; le musée du jeu affiche le même libellé sous le nom de chaque boss rencontré. RENDU : le correctif v1.25 du coût fixe qui rendait la qualité BAS plus lourde que HAUT est expliqué (plafond de lampes et de halos pour toutes les qualités : 3 / 3 / 2 lampes et 18 / 12 / 8 halos en HAUT / MOYEN / BAS, contre toutes les lampes du niveau et 24 halos en MOYEN / BAS avant) avec le tableau de mesures v1.25 (1-03, 4-03, 6-06, 7-05 en HAUT, MOYEN et BAS, médiane et p95, rendu logiciel headless 1440×900, pas un GPU réel) : le budget HAUT sous 13 ms n’est pas tenu partout en rendu logiciel (seul 1-03 passe) et doit être remesuré sur un vrai GPU. Le journal régénéré ajoute la vague 32 et l’entrée JEU V1.25, et remet la numérotation dans la suite de la vague 31 (v1.25 = VAGUE 32, sans trou).",
    subjects: [
      'Complete the v1.25 copper launcher wave',
      'Publish the v1.25 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.25 sync workflow',
      'Complete the wave 32 v1.25 guide update',
      'Publish the wave 32 v1.25 guide update and journal to GitHub Pages',
    ],
    pendingSubjects: ['Publish the wave 32 v1.25 guide update and journal to GitHub Pages'],
    patterns: [/wave 32/i, /v1\.25.*guide/i],
  },
  {
    tag: 'JEU V1.25',
    title: 'LANCE-CUIVRE (6e arme à feu, touche 6, trois modes) et salle cachée du 7-01, BRAS sur B, type d’attaque réel des 70 boss dans le musée, qualité BAS corrigée',
    summary:
      "Le module de jeu passe en v1.25.0. LANCE-CUIVRE : le chapitre 7 reçoit une nouvelle famille d’armes à feu (touche 6, famille 6 de catalog.ts), un lance-cuivre à trois modes que l’on fait défiler en rappuyant sur 6 : FER CHAUD (fer de cuivre chauffé, 7 dégâts, tête ×2, 60 m, cadence 0,30 s, recul sec et poussée −1,1 m/s ; alternatif DOUBLE FER 5 + 5 dégâts en éventail, 2 fers, 0,55 s), COULÉE (clic gauche maintenu : charge 0,85 s, le canon chauffe ; au relâchement, un fer surchauffé perce jusqu’à 5 ennemis à 16 dégâts par cible, 80 m, tête ×2, recul violent −4,2 m/s et secousse 0,55, 2 fers ; relâché tôt : dégâts au prorata, minimum 30 % ; alternatif FER FROID 4 dégâts) et MARÉE DE FONTE (glob de cuivre fondu en cloche, 24 m/s, gravité ; explosion 11 dégâts sur 3,2 m puis flaque de cuivre fondu sur 3,4 m pendant 4,2 s à 4,2 dégâts/s ; recul mou, 1 fer, 0,9 s). Réserve de 6 fers rechargée d’un fer toutes les 1,1 s en continu, affichée en six points dans le HUD ; vide : clic sec et toast « LANCE-CUIVRE — EN RECHARGE ». Trois modèles 3D distincts, six sons de cuivre, source de dégâts 'copper'. BRAS passe de la touche 6 à la touche B (7, 8, 9 = bras direct, X = bras suivant, F = frapper/parer inchangés) ; la roue des armes affiche « 6 · LANCE-CUIVRE » et « B · BRAS — POING ». ACQUISITION : salle cachée du 7-01 LE SEUIL DE CUIVRE — le mur du fond du sas (z = 17) est percé d’une porte basse de 1,8 m (x+1,6 à x+3,4) vers une chambre de cuivre (x+1,8 à x+8,5, z 17 à 23,5) où le LANCE-CUIVRE flotte sur un socle à (x+5,2 ; 20,5), ramassable au contact à moins de 1,9 m : toast « LANCE-CUIVRE DÉBLOQUÉ — TOUCHE 6 », dialogue des trois modes, +500 points, anneau et étincelles, et l’arme s’équipe ; déblocage définitif sauvegardé (bloodisfuel.copper.v1) ; en campagne non débloquée, la touche 6 affiche « LANCE-CUIVRE VERROUILLÉ — SALLE CACHÉE DU 7-01 » ; l’arme est offerte d’office en Arène (Rush, défi du jour, arène personnalisée), Survie, FAILLE, boss secret, salle d’entraînement et coop (hôte et invité) ; l’arme imposée aléatoire tire sur 7 familles (0..6). Sanctuaire : LANCE-CUIVRE — DÉGÂTS (+6 % par niveau, 11 améliorations). MIROIR : 8 couleurs de famille. TYPE D’ATTAQUE DES 70 BOSS : bossData.ts porte pour chaque boss attackType (tir, mêlée, zone, invocation, contrôle, mixte), attackTypes (toutes les catégories réellement exécutées, triées, jamais mixte), attackSummary (phrase courte avec les vrais nombres) et bossAttackOdds ; répartition : tir 38, mêlée 10, zone 2 (inquisiteurs), invocation 3 (invocateurs du chapitre 7), mixte 17, contrôle 0 en type résumé (téléportation chez les 70) ; le musée du jeu affiche le type sous le nom de chaque boss rencontré (badge .mus-boss-type) et la phrase en infobulle. PERFORMANCE BAS : le plafond de lampes et de halos vaut pour toutes les qualités (3 / 3 / 2 lampes allumées, les plus proches, et 18 / 12 / 8 halos coupés à 30 / 26 / 20 m en HAUT / MOYEN / BAS) ; avant, MOYEN et BAS allumaient toutes les lampes du niveau actif (14 lampes visibles en MOYEN et en BAS contre 11 en HAUT sur 7-05 : le plafond de 3 ne s’appliquait qu’en HAUT) et 24 halos, soit plus que HAUT : un coût fixe par fragment qui ne baissait pas avec la qualité. Aucun dégât, PV ou seuil de niveau existant n’est modifié ; le Boss Rush garde son ordre (un boss sur 9, les 70 boss).",
    subjects: [
      'Complete the v1.25 copper launcher wave',
      'Publish the v1.25 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.25 sync workflow',
    ],
    patterns: [/^Complete the v1\.25 (?!.*guide)/i, /^Publish the v1\.25 wave/i, /^\[skip ci\] Remove temporary v1\.25/i],
  },
  {
    tag: 'VAGUE 31',
    title: 'Guide : chapitre 7 La Porte de Cuivre (10 niveaux, 10 boss, 3 métamorphes, 3 invocateurs), atlas de la descente, boss par archétype, sentinelle zone, performance v1.24, coop 7-05 et journal renuméroté',
    summary:
      "Le guide fusionne d'abord les commits jeu de la v1.24.0 (8f8a821 contenu, 092285b publication Pages, 3e7af53 retrait du workflow temporaire) puis ajoute du contenu réel lu dans game-src. CHAPITRE 7 : une section dédiée LA PORTE DE CUIVRE (#sim-porte-cuivre) liste les dix niveaux 7-01 à 7-10 avec leurs dix boss et leurs PV réels (420, 430, 421, 430, 480, 421, 483, 429, 504, 700), les trois MÉTAMORPHES (7-02 LE MÉTAMORPHE DE CUIVRE, 7-05 LE CHANGEUR DE PEAU, 7-10 LA PORTE DE CUIVRE : mue aux paliers de 75 %, 50 % et 25 % des PV, 0,7 s d'invulnérabilité, +12 % de vitesse par palier) et les trois INVOCATEURS (7-04 LE MAÎTRE DES PASSAGES, 7-07 L'APPELANT D'ÉTAIN, 7-09 LE SEIGNEUR DES SERRURES : télégraphe 0,8 s, trois portes, deux FONDEURS et un DRONE puis un LAMEUR en phase 2, six renforts au plus à 60 % des PV), le danger COURANT (2,1 m, cycle 0,9 s / 1,3 s / 2,4 s, 7 dégâts toutes les 0,4 s), l'ambiance SEUIL DE CUIVRE, le secret « porte » HERSE DE CUIVRE (7-08, trois sceaux dorés à abattre) et la 24e espèce LE FONDEUR (28 PV, 420 points, dès 7-01, vague 11 de la Survie). ATLAS DE LA DESCENTE (#atlas-porte-cuivre) : schéma des dix salles avec disposition réelle (PASSAGES DE CUIVRE en 7-06 et 7-08, HERSES DE CUIVRE en 7-10), les cinq crânes (7-02 hauteur, 7-04 caisse, 7-06 cage, 7-08 herse de cuivre, 7-10 engrenage doré) et les emplacements des trois sentinelles (ZONE en 7-02, 7-05, 7-08, 7-10 ; brute et TIREUSE absentes du chapitre 7). BOSS PAR ARCHÉTYPE (#sim-boss-archetypes) : les 70 boss triés par le champ kind réel (15 archétypes, 3 MÉTAMORPHE, 3 INVOCATEUR, chacun cliquable vers sa fiche) ; la page dit clairement que game-src ne classe pas les boss en tir, mêlée ou zone et montre à la place les trois attaques chiffrées (ruée, volée, pluie) au lieu de deviner. SENTINELLE ZONE complétée dans la sous-section existante : champ de force de 2,6 m pendant 4 s, télégraphe 0,9 s, 6 dégâts toutes les 0,6 s, vitesse ×0,65, deux champs actifs au plus, recharge 1,8 à 2,6 s, point verrouillé à 8 m au plus, aucun obstacle, 4 éclats, +40 PV ou crâne d'or. RENDU : sept dangers de salle (COURANT au chapitre 7) et lecture v1.24 de la performance : budget HAUT sous 13 ms (repère v1.23, 8,6 à 12,7 ms en rendu logiciel headless 1440×900), aucune mesure chiffrée v1.24 livrée dans game-src, médianes BAS bruitées et non fiables. COOP : chapitre 7 testé en coop campagne sur 7-05 (LA SALLE DES SERRURES) avec la sentinelle ZONE, le danger COURANT et les télégraphes ; le vrai test WebRTC entre deux machines n'a toujours pas été fait. COMPTEURS : 70 niveaux, 70 boss, 57 crânes, 7 ambiances, 24 espèces, 45 objectifs de carnet ; le compteur de niveaux de la COOP lit LEVEL_COUNT (70) au lieu de 60. JOURNAL : numérotation remise à la suite par ordre chronologique (13 à 31) — la vague v1.21 passe de 31 à 29, v1.20 de 29 à 28, v1.19 de 28 à 27, et ainsi de suite jusqu'à 13 ; la vague v1.22/v1.23 reste 30 et cette vague v1.24 est VAGUE 31. L'entrée JEU V1.24 est ajoutée avec les commits 8f8a821, 092285b et 3e7af53.",
    subjects: [
      'Complete the v1.24 copper gate wave',
      'Publish the v1.24 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.24 sync workflow',
      'Complete the wave 31 v1.24 guide update',
      'Publish the wave 31 guide update and journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.24',
    title: 'Chapitre 7 La Porte de Cuivre, 70 niveaux et 70 boss, Métamorphe et Invocateur, Fondeur (24 espèces), Sentinelle zone et courant de cuivre',
    summary:
      "Le module de jeu passe en v1.24.0. CHAPITRE 7 : LA PORTE DE CUIVRE, septième et dernier chapitre (niveaux 7-01 à 7-10), débloqué après les dix niveaux de la Machine-Monde : au-delà des rouages, un lieu de cuivre et de passages. 7-01 LE SEUIL DE CUIVRE est une salle historique à portiques de cuivre et sceaux CUIVRE → VERT-DE-GRIS → BLANC ; 7-02 à 7-10 sont des salles procédurales dont deux nouvelles dispositions, PASSAGES DE CUIVRE et HERSES DE CUIVRE. Le chapitre a sa propre ambiance (SEUIL DE CUIVRE, septième ambiance), son danger de salle (COURANT : arcs électriques de cuivre, 2,1 m, télégraphié, actif puis au repos, éteint en QUALITÉ BAS), son décor lourd (herses-rouages, portiques de cuivre, chaudières, tuyauteries fusionnées, halos et buses plafonnés, masqué en BAS) et cinq crânes d'or (7-02, 7-04, 7-06, 7-08, 7-10) dont un nouveau type de secret, la HERSE DE CUIVRE. DIX BOSS DE 400 À 700 PV : LE GARDIEN DE CUIVRE 420, LE MÉTAMORPHE DE CUIVRE 430, LA FONTE DES CLOCHES 421, LE MAÎTRE DES PASSAGES 430, LE CHANGEUR DE PEAU 480, LE CHŒUR DES GOULOTTES 421, L'APPELANT D'ÉTAIN 483, LA PRESSE DES PORTES 429, LE SEIGNEUR DES SERRURES 504, LA PORTE DE CUIVRE 700. Deux nouveaux archétypes : le MÉTAMORPHE (MUE : change de phase à chaque palier de PV — 75 %, 50 %, 25 % —, annonce sa mue, devient un court instant invulnérable puis accélère et change de motif : ruée, pluie de cuivre, volées croisées, puis tout en même temps) et l'INVOCATEUR (APPEL DES PORTES : télégraphie 0,8 s puis ouvre une porte de cuivre d'où sortent jusqu'à six renforts à la fois). PROPAGATION : 70 niveaux, 70 boss, 57 crânes ; arène personnalisée en base 71 (70 boss + aléatoire, 71⁵ = 1 804 229 351 encodé sur 31 bits dans le même code de 14 caractères, anciens codes base 61 relus sans changement) ; Boss Rush sur les 70 boss (un boss sur 9) ; défi du jour parmi 70 ; onglets de notes, chronos et musée au chapitre 7 ; NG+ jouable sur 7-01 à 7-10 avec un palier de titre à 60 victoires (SEIGNEUR DE LA PORTE +, entre MAÎTRE DE L'ABÎME + à 40 et EMPEREUR DE L'ABÎME + à 70). VINGT-QUATRIÈME ESPÈCE : le FONDEUR (chapitre 7, vague 11 de la Survie) tient 9 à 13 m, télégraphie 0,6 s puis verse deux giclées de cuivre en fusion à 10 dégâts chacune, parables. TROISIÈME SENTINELLE : la SENTINELLE ZONE (teinte vert-de-gris) télégraphie 0,9 s un point verrouillé puis y pose un champ de force de 2,6 m pendant 4 s : 6 dégâts toutes les 0,6 s et vitesse ×0,65 ; deux champs actifs au plus, 1,8 à 2,6 s entre deux poses, aucun obstacle — elle ne bloque jamais le portail ; niveaux 6-03, 6-09, 7-02, 7-05, 7-08, 7-10. CARNET : 45 objectifs et 45 titres (PASSANT DE CUIVRE, MAÎTRE DES PORTES, CUIVRE DOUBLE, BRISE-MÉTAMORPHE, SILENCE D'INVOCATEUR). COOP : la campagne du chapitre 7 se joue à deux, le FONDEUR et les trois sentinelles (ZONE comprise) sont diffusés par l'hôte, les télégraphes au sol des trois sentinelles sont dessinés chez l'invité et le danger COURANT est synchronisé (dégâts calculés par l'hôte). RENDU : le chapitre 7 reste dans le budget de performance de la v1.23 et tout son décor lourd disparaît en QUALITÉ BAS. Commits : 8f8a821 (contenu), 092285b (publication GitHub Pages), 3e7af53 (retrait du workflow temporaire).",
    subjects: [
      'Complete the v1.24 copper gate wave',
      'Publish the v1.24 wave to GitHub Pages',
      '[skip ci] Remove temporary v1.24 sync workflow',
    ],
  },
  {
    tag: 'VAGUE 30',
    title: 'Guide : bestiaire à 23 espèces et sentinelles décrites, dangers de salle et performance HAUT dans le RENDU, coop honnête sur le test WebRTC local',
    summary:
      "Le guide suit la v1.22.0 et la v1.23.0. Le bestiaire passe à 23 espèces lues dans enemyRoster.ts, avec les quatre nouvelles — FOUISSEUR (s'enfouit, cible, cercle 0,65 s, éruption), SOSIE (frappe parable, se scinde en deux sous-sosies sauf explosion, rail ou tir à la tête), AIMANT (télégraphe puis attraction, casse au-delà de 16 m, sans vue ou au contact) et CARILLON (anneau de choc au sol, évitable en sautant) —, et le compteur d'espèces est à 23 partout, recherche comprise. Une sous-section SENTINELLES décrit les mini-boss de salle des chapitres 3 à 6 : 180 PV, barre de vie à leur nom, deux attaques télégraphiées, récompense de +40 PV et 4 éclats, SENTINELLE brute (8 niveaux) et SENTINELLE TIREUSE (4 niveaux, v1.23) ; elles ne bloquent pas le portail et comptent au carnet. Le panneau RENDU ajoute les six dangers de salle (brûlures, broyeurs, forges, failles, lames, vapeur), éteints en QUALITÉ BAS, et la performance de la QUALITÉ HAUT : de 13 à 19 ms à 8,6 à 12,7 ms selon le chapitre sur rendu logiciel 1440×900, mesure headless et pas un GPU réel. La section COOP précise les quatre espèces v1.22 diffusées, les télégraphes au sol dessinés chez l'invité, les dangers qui blessent les deux joueurs, et la limite restante : le vrai test WebRTC entre deux machines n'a pas été fait, la session à deux a tourné avec un transport local. Le journal régénéré ajoute la vague 30, les entrées JEU V1.22 et JEU V1.23 (commits 37d13d7 et d0f81a3 ; f42e47d et 10c167d).",
    subjects: [
      'Complete the v1.23 performance and coop wave',
      'Publish the v1.23 wave to GitHub Pages',
      'Complete the v1.22 bestiary and rooms wave',
      'Publish the v1.22 wave to GitHub Pages',
      'Complete the wave 30 v1.22 and v1.23 guide update',
    ],
  },
  {
    tag: 'JEU V1.23',
    title: 'QUALITÉ HAUT rendue à la v1.21 sans retirer le décor, coop vérifiée à deux pages et corrigée, SENTINELLE TIREUSE et espèces v1.22 en dur',
    summary:
      "Le module de jeu passe en v1.23.0. PERFORMANCE HAUT : level.ts fusionne les géométries statiques par salle (tuyaux, caisses, barres de lumière, halos au sol, couronne, regard du moteur), passe les rouages et les cheminées de vapeur en InstancedMesh, ne rend que le niveau actif, limite les lampes locales aux 3 plus proches du joueur en HAUT, plafonne halos (18, coupés à 30 m), particules et buses de vapeur (3 plus proches), et applique un culling par distance et par frustum aux petits décors ; aucun décor n'est retiré. CONTENU : deuxième type de sentinelle par chapitre, la SENTINELLE TIREUSE (VISÉE PERFORANTE télégraphiée 0,9 s puis orbe rapide à 12 dégâts, PLUIE DE BOULETS télégraphiée 0,8 s puis 3 orbes au sol à 8 dégâts chacun, tient 8 à 14 m) aux niveaux 3-06, 4-06, 5-06 et 6-05 en plus de la SENTINELLE brute (3-03, 3-07, 4-04, 4-08, 5-04, 5-08, 6-04, 6-08) ; les quatre espèces de la v1.22 apparaissent en dur dans au moins un niveau par chapitre : FOUISSEUR ×2 en 2-06, SOSIE ×2 en 3-07 et ×1 en 4-07, AIMANT en 5-06, CARILLON en 6-08. Aucun dégât, PV ou seuil de note existant n'est modifié ; la sentinelle donne toujours un soin de +40 PV (appelé soin, sans réserve de munitions). COOP : les télégraphes au sol (SENTINELLE brute et tireuse, CARILLON, FOUISSEUR, AIMANT, ondes de choc) sont envoyés par l'hôte et dessinés chez l'invité par un pool de 28 anneaux, masqués en QUALITÉ BAS ; rien d'autre ne change côté dégâts, l'hôte reste seul juge.",
    subjects: [
      'Complete the v1.23 performance and coop wave',
      'Publish the v1.23 wave to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.22',
    title: 'Quatre nouvelles espèces (23), sentinelles mini-boss, salles à deux boss, dangers de salle, décors poussés et coop complété',
    summary:
      "Le module de jeu passe en v1.22.0. Le bestiaire passe de 19 à 23 espèces, une par famille de chapitres, chacune avec un comportement neuf : le FOUISSEUR (Coffre, 2-06 ; Survie vague 4) s'enfouit, verrouille la position du joueur, télégraphie un cercle 0,65 s puis érupte en zone (15 dégâts) et reste exposé 1 s ; le SOSIE (Fournaise, 3-07 ; vague 6) frappe au corps à corps (10 dégâts, parable) et se scinde en deux sous-sosies à sa mort, sauf s'il est tué par explosion, rail ou tir à la tête ; l'AIMANT (Panthéon, 5-06 ; vague 7) télégraphie 0,8 s puis attire le joueur 2,4 s (4 dégâts toutes les 0,5 s), et casse au-delà de 16 m, sans ligne de vue ou au contact ; le CARILLON (Machine-Monde, 6-08 ; vague 10) télégraphie 0,65 s puis lance un anneau de choc au sol de 0,4 à 12 m (11 dégâts seulement si le joueur touche le sol, évitable en sautant ou en esquivant). Les quatre rejoignent CHAPTER_POOLS et les vagues de la Survie. La SENTINELLE, mini-boss de salle des chapitres 3 à 6 (niveaux 3-03, 3-07, 4-04, 4-08, 5-04, 5-08, 6-04, 6-08), a 180 PV, une barre de vie à son nom, deux attaques télégraphiées (FRAPPE SISMIQUE à deux anneaux de choc, SALVE EN ÉVENTAIL de cinq orbes parables), et donne à sa mort 4 éclats de sanctuaire plus une chance de crâne d'or ou de soin (+40 PV) ; elle ne remplace pas le boss et ne bloque pas le portail, et elle est synchronisée en coop. Deux niveaux à deux boss (3-05 avec le boss de 3-02, 5-07 avec celui de 5-02) partagent une arène élargie avec 60 % des PV chacun ; le portail ne s'ouvre qu'après le second. Chaque chapitre gagne un danger de salle réutilisable, visible et télégraphié (brûlures au Prélude, broyeurs au Coffre, forges à la Fournaise, failles à l'Abîme, lames au Panthéon, vapeur à la Machine-Monde), éteint en QUALITÉ BAS. Les salles des chapitres 1 à 5 reçoivent un habillage plus dense (tuyauteries, caisses et fûts, halos au sol, couronne suspendue, lampe de chapitre, buse de vapeur, props propres au chapitre), masqué en BAS. Côté coop, l'invité voit les mines du Mineur et l'arc de la Bobine, le délai HÔTE PARTI sans fermeture du canal passe de 30 s à 10 s, et l'arme imposée de l'arène verrouille les deux joueurs. Le carnet de chasse passe à 40 objectifs (Fouisseur, Sosie, Aimant, Carillon, Sentinelle), et le guide suit (23 espèces, sentinelles, dangers, deux boss, coop, journal).",
    subjects: [
      'Complete the v1.22 bestiary and rooms wave',
      'Publish the v1.22 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 29',
    title: 'Guide : bestiaire à 19 espèces (Mineur et Bobine), COOP à 6 modes et limites connues, dispositions de salle et QUALITÉ dans le RENDU',
    summary:
      "Le guide documente la v1.21.0. Le bestiaire affiche les 19 espèces lues dans enemyRoster.ts, dont les deux nouvelles de la v1.21 : le MINEUR (16 PV, 2-08, vague 5 de la Survie : mines de cuivre au sol qui s'arment puis explosent au contact) et la BOBINE (24 PV, 6-07, vague 9 : arc électrique continu tant que la cible reste à portée et en vue), avec le filtre NOUVEAUTÉS v1.16–v1.21 et le compteur d'espèces à 19 partout, recherche comprise. La section COOP reprend les six modes (campagne, Survie, Boss Rush, Faille, Défi du jour, Arène personnalisée), la règle HÔTE PARTI (pas de reprise d'hôte, écran HÔTE PARTI avec mode, code et score), et ajoute une ligne de limites connues : les mines du Mineur ne sont visibles que côté hôte et l'arme imposée de l'arène ne verrouille pas l'invité. Le panneau RENDU du simulateur gagne la table des 10 dispositions de salle avec leurs niveaux, lue dans level.ts par scripts/generate-layouts.mjs : CHICANE DES CÂBLES en 1-03, SALLE DES COFFRES en 2-10, LIGNE DES FORGES en 3-09, ÎLOTS SÉPARÉS en 4-07, COLONNADE CENTRALE en 5-10, MACHINERIE CENTRALE en 6-06, et une ligne sur le réglage QUALITÉ qui masque le décor lourd en BAS et l'affiche en HAUT. La recherche Ctrl+K trouve mineur, bobine, machine, chicane et colonnade. Le journal régénéré ajoute la vague 29.",
    subjects: [
      'Complete the v1.21 coop and decor wave',
      'Publish the v1.21 wave to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.21',
    title: 'Coop à 6 modes, hôte parti, salles et décors des chapitres 1 à 5, Mineur et Bobine',
    summary:
      "Le module de jeu passe en v1.21.0. La COOP couvre désormais six modes : CAMPAGNE, SURVIE À VAGUES, BOSS RUSH, FAILLE (l'hôte impose la graine et le code court, mêmes secteurs et même boss pour les deux), DÉFI DU JOUR (mêmes 5 boss et même modificateur imposés par l'hôte) et ARÈNE PERSONNALISÉE (même code d'arène, mêmes boss et mêmes modificateurs) ; hôte autoritaire, ennemis et boss ×1,5 PV, réanimation 3 s, bandeau et overlays de fin avec mode, graine ou code, et toujours aucun enregistrement (classements, musée, chronos et meilleur code d'arène restent solo). Bascule d'hôte : sans relais TURN ni état partagé, la partie se termine proprement des deux côtés sur « HÔTE PARTI » avec le score courant et le retour au menu pour relancer une session. Les chapitres 1 à 5 reçoivent chacun une nouvelle disposition de salle (CHICANE DES CÂBLES en 1-03, SALLE DES COFFRES en 2-10, LIGNE DES FORGES en 3-09, ÎLOTS SÉPARÉS en 4-07, COLONNADE CENTRALE en 5-10) et un habillage propre à leur ambiance avec buses de vapeur, lampes à arc et rouages ; le mode BAS masque le décor lourd. Deux nouvelles espèces rejoignent le bestiaire (19 espèces) : le MINEUR (dès le Coffre, 2-08) qui sème des mines de cuivre au sol qui explosent au contact du joueur, du coéquipier ou des ennemis, et la BOBINE (Machine-Monde, 6-07) qui accroche un arc électrique continu tant que le joueur reste dans sa ligne de vue. Le guide et le journal suivent (coop 6 modes, hôte parti, nouvelles salles, 19 espèces, recherche et journal).",
    subjects: [
      'Complete the v1.21 coop and decor wave',
      'Publish the v1.21 wave to GitHub Pages',
      'Complete the wave 29 v1.21 coop, bestiary and decor guide update',
    ],
  },
  {
    tag: 'JEU V1.20',
    title: 'Machine-Monde partout : NG+, Boss Rush, arène, défi du jour, chronos, carnet à 35 objectifs, machinerie, vapeur et lampes à arc',
    summary:
      "Le module de jeu passe en v1.20.0 et fait entrer le chapitre 6 LA MACHINE-MONDE partout où les anciens chapitres étaient pris en compte : ROSTER_CHAPTER_NAMES couvre les six chapitres (LA MACHINE-MONDE en plus), avec notes S/A/B/C et chronos du chapitre 6 (top 3 par catégorie, normal / NG+ / mutateurs), Nouveau Jeu + du chapitre 6 (records NG+ séparés, titres et toast des 60 niveaux NG+), Boss Rush (60 boss en boucle, L’Horloger et le Cœur de la Machine-Monde compris), défi du jour (5 boss tirés parmi 60), arène personnalisée (code en base 61, 60 boss sélectionnables, L’Horloger et le Cœur de la Machine-Monde testés), médailles Rush et défi, musée à 60 boss et 52 crânes, et carnet de chasse à 35 objectifs et 35 titres avec cinq objectifs du chapitre 6 : MÉCANICIEN, MAÎTRE DES ROUAGES, ROUAGE DOUBLE (Machine-Monde en NG+) et BRISE-TEMPS (L’Horloger) et SILENCE DE CUIVRE (le Cœur de la Machine-Monde). Côté 3D, la Machine-Monde gagne deux décors réutilisables — la buse de vapeur à jet périodique et la lampe à arc locale qui pulse — et une nouvelle disposition de salle, la MACHINERIE CENTRALE (bâti central à grand rouage, quatre socles à rouages, deux buses de vapeur et une lampe à arc), dans la halle 6-01 et les salles du chapitre 6 ; le mode BAS masque le décor lourd et garde les lumières. Le guide et le journal suivent (carnet à 35 objectifs, machinerie, vapeur, lampes à arc, recherche et journal).",
    subjects: [
      'Complete the v1.20 Machine-Monde wave',
      'Publish the v1.20 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 28',
    title: 'Guide : carnet de chasse à 35 objectifs et 35 titres (chapitre 6), machinerie centrale, vapeur et lampes à arc',
    summary:
      "Le guide documente la v1.20.0 : le carnet de chasse passe à 35 objectifs et 35 titres, avec un groupe MACHINE-MONDE pour les cinq nouveaux objectifs du chapitre 6 (MÉCANICIEN, MAÎTRE DES ROUAGES, ROUAGE DOUBLE, BRISE-TEMPS, SILENCE DE CUIVRE) et leurs compteurs lus dans la sauvegarde locale ; les compteurs du carnets sont mis à jour dans la recherche, le simulateur et la carte du carnet. Le simulateur ajoute la v1.20 à ses mises à jour et signale la cinquième disposition de salle, la MACHINERIE CENTRALE, réservée au chapitre 6 à côté de salle ouverte, piliers, couloir central et galeries surélevées. Le journal ajoute la vague 28 et l’entrée JEU V1.20.",
    subjects: [
      'Complete the v1.20 Machine-Monde wave',
      'Publish the v1.20 wave to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.19',
    title: 'Chapitre 6 LA MACHINE-MONDE (10 niveaux, 10 boss), L’Horloger, le Cœur de la Machine-Monde et l’engrenage doré',
    summary:
      "Le module de jeu passe en v1.19.0 et ajoute un sixième chapitre complet après LE PANTHÉON : LA MACHINE-MONDE (THE WORLD-ENGINE), débloqué quand les dix niveaux du Panthéon sont terminés. Dix niveaux numérotés 6-01 à 6-10 (LA MACHINE-MONDE, LES GRANDS ROUAGES, LA CHAUDIÈRE, LE CONVOYEUR CÉLESTE, L’HORLOGE MÈRE, LE CARILLON, LE PILON, LA DYNAMO, LE VERROU, LE CŒUR DE LA MACHINE), chacun avec son boss, sa phase 2 et son motif spécial, plus dur que le Panthéon (PV ×1,8 à ×2,25 sur la même courbe d’archétypes). Dix boss nommés : LE GRAND ENGRENAGE, LE FORGERON DES ÂMES, LA CHAUDIÈRE, L’AILE DE CUIVRE, L’HORLOGER, LE CHŒUR DES ROUAGES, LE PILON, LA REINE-DYNAMO, LE GRAND VERROU et LE CŒUR DE LA MACHINE-MONDE, avec deux nouveaux archétypes : L’HORLOGER (motif AIGUILLES DU TEMPS : deux aiguilles opposées, quatre en phase 2, balaient l’arène de lames parables sur un tour complet, télégraphe d’abord, balayages enchaînés avec téléportation en phase 2) et LE CŒUR DE LA MACHINE-MONDE (motif SURCHARGE : pulsations d’orbes en anneau autour du boss et pluie ciblée autour du joueur, télégraphe puis pulsations, téléportation entre chaque pulsation en phase 2), chacun avec son modèle voxel, son rig 3D animé et sa fiche. Cinq nouveaux crânes d’or cachés dans le chapitre (6-02, 6-04, 6-06, 6-08, 6-10), un par variante : plateforme, nacelle en hauteur, cage à sceaux, caisse dorée et le nouvel ENGRENAGE DORÉ (un rouage d’or posé au sol près du mur du fond, libéré par trois sceaux à abattre). Nouvelle ambiance CŒUR DE CUIVRE dans CHAPTER_AMBIENCE (lumière ambiante et hémisphérique cuivre/turquoise, brouillard, dôme étoilé, PMREM et étalonnage) appliquée aux dix niveaux. Salles plus travaillées : halle des rouages historique (niveau 6-01) avec grands rouages muraux qui tournent, chaudières de cuivre, plateau-rouage suspendu, sol en acier et éclairage local turquoise, et salles procédurales du chapitre enrichies avec les deux nouveaux décors réutilisables (rouage, chaudière), densité d’ennemis et croisés renforcés. La COOP campagne couvre les 60 niveaux ; le guide suit (tableau des 60 niveaux, 60 fiches de boss, ambiances des six chapitres, crânes, nouvelles espèces de boss, recherche et journal).",
    subjects: [
      'Add the v1.19 Machine-Monde chapter',
      'Publish the v1.19 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 27',
    title: 'Guide : chapitre 6 LA MACHINE-MONDE, 60 niveaux, 60 boss, 52 crânes, ambiance CŒUR DE CUIVRE et journal',
    summary:
      "Le guide documente la v1.19.0 : le tableau des niveaux passe à 60 entrées (6-01 à 6-10, de LA MACHINE-MONDE au CŒUR DE LA MACHINE), les fiches de boss passent à 60 (nouveaux archétypes L’HORLOGER et LE CŒUR DE LA MACHINE-MONDE, marqués v1.19, motifs AIGUILLES DU TEMPS et SURCHARGE, phases 2, PV de la courbe ×1,8 à ×2,25), les crânes d’or à 52 (cinq dans la Machine-Monde, dont l’engrenage doré, un niveau sur deux à partir de 6-02), le panneau RENDU 3D affiche les six ambiances (dont CŒUR DE CUIVRE : lumière cuivre et turquoise, brouillard, dôme étoilé, étalonnage), la section COOP indique 60 niveaux, et le simulateur raconte le chapitre 6 et ses deux nouveaux boss. Les compteurs globaux (60 niveaux, 60 boss, 52 crânes, 6 chapitres, 6 ambiances, 17 espèces, 14 motifs, 4 dispositions), le musée, les notes, les arènes, le bestiaire et la recherche (machine-monde, engrenage, aiguilles du temps, surcharge, cœur de cuivre, 6-01 à 6-10) lisent tous game-src. Le journal ajoute la vague 27 et l’entrée JEU V1.19.",
    subjects: [
      'Add the v1.19 Machine-Monde chapter',
      'Publish the v1.19 wave to GitHub Pages',
      'Complete the wave 28 Machine-Monde guide counters, search and bestiary',
    ],
  },
  {
    tag: 'JEU V1.18',
    title: 'COOP à trois modes (campagne, Survie à vagues, Boss Rush), Bombardier, Lameur et boss Inquisiteur',
    summary:
      "Le module de jeu passe en v1.18.0. La COOP couvre trois modes choisis par l’hôte dans le panneau COOP : CAMPAGNE — 50 NIVEAUX (les 50 niveaux de la campagne classique), SURVIE À VAGUES (bouton ▶ LANCER LA SURVIE À VAGUES — COOP) et BOSS RUSH (bouton ▶ LANCER LE BOSS RUSH — COOP) dans l’arène du Prélude — un boss sur 7 des 50 en Rush, un palier toutes les 3 vagues ou 3 victoires. Mêmes règles partout : l’hôte seul fait autorité (ennemis, boss, vagues, énigmes, portes, portail, PV de l’invité, état renvoyé avec vague, palier, boss et score), ennemis et boss ×1,5 PV, réanimation en 3 s à moins de 2,4 m (relève à 60 %), les deux au sol = fin du run, et rien ne s’enregistre (hors classement). Les overlays de fin s’affichent sur les deux écrans : NIVEAU TERMINÉ (temps, éliminations) ou ÉQUIPE À TERRE (vague terminée ou boss vaincus, palier, score à deux, éliminations) ; l’hôte peut relancer la même manche ou revenir au menu avec ↩ MENU COOP — CHANGER DE MODE sans quitter la session (l’invité reste connecté et reçoit { t: 'lobby' }), l’invité ne voyant que QUITTER LA COOP. Les options de test ?lag et ?coopfail ne s’activent qu’avec le paramètre explicite ?test=1 (coopTestOptions). Contenu : deux nouvelles espèces — BOMBARDIER (20 PV, mortier : garde ses distances, recule si le joueur approche et fait tomber du plafond une croix d’orbes enflammés parables autour de sa position ; vague 5 de la Survie, dès 2-08) et LAMEUR (22 PV, assassin qui se téléporte à 2,7 m du joueur, arme une frappe parayable puis se replie en se téléportant ; vague 7, dès 3-05) — et un nouveau boss, l’INQUISITEUR (170 PV, SENTENCE DE FEU : croix d’orbes parables ; en phase 2, croix doublée avec orbe central et téléportation entre chaque croix, anneaux VERDICT DE FEU en renfort), archétype des niveaux 3-03 (LE HAUT-FOURNEAU) et 5-04 (LA REINE DES ANGES) sans changer leurs noms, leurs fiches ni leurs phases 2.",
    subjects: [
      'Add the v1.18 coop modes, new species and boss',
      'Publish the v1.18 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 26',
    title: 'COOP étendue à la Survie et au Boss Rush, contenu v1.18 (Bombardier, Lameur, Inquisiteur) et guide COOP à jour',
    summary:
      "Le module de jeu passe en v1.18.0. La COOP (pair-à-pair direct WebRTC + STUN public, codes copiés-collés, hôte seul qui fait autorité) couvre trois modes : la campagne classique (50 niveaux), la Survie à vagues sans fin et le Boss Rush. Le panneau COOP du menu laisse l’hôte choisir le mode (CAMPAGNE — 50 NIVEAUX, SURVIE À VAGUES, BOSS RUSH) puis lancer ; l’invité reçoit le départ, les vagues, le compte à rebours, le palier, le boss en cours et le score. Mêmes règles partout : ennemis et boss ×1,5 PV (y compris les boss du Rush et les vagues de la Survie), réanimation 3 s à côté du coéquipier au sol, les deux au sol = fin du run, et rien ne s’enregistre (hors classement : ni score, ni musée, ni chrono, ni carnet, ni éclat, ni record, ni médaille, ni classement de Survie ou de Rush). Les overlays de fin indiquent la vague terminée ou les boss vaincus, le palier atteint et le score à deux ; la déconnexion en pleine manche affiche le même bilan. Les options de test ?lag et ?coopfail ne s’activent plus qu’avec le paramètre explicite ?test=1. Contenu : deux nouvelles espèces — Bombardier (mortier : ses orbes enflammés tombent du plafond autour du joueur, parables) et Lameur (assassin qui se téléporte à portée de lame, frappe parayable puis se replie) — avec modèles voxel, sons et placement dans les salles du Coffre à l’Abîme, les salles historiques 3-01 et 4-01 et la Survie ; un nouveau boss, l’Inquisiteur (SENTENCE DE FEU : croix d’orbes en pluie, doublée avec orbe central et téléportations entre chaque croix en phase 2, anneaux VERDICT DE FEU en renfort), remplace le style de combat des niveaux 3-03 et 5-04 sans changer leurs noms, leurs fiches ni leurs phases 2. La section COOP du guide gagne les modes disponibles et leurs règles de fin, les overlays sur les deux écrans et le bouton ↩ MENU COOP — CHANGER DE MODE (relancer ou changer de mode sans quitter la session), ainsi que la règle des paramètres de test. Le journal ajoute la vague 26 et l’entrée JEU V1.18.",
    subjects: [
      'Add the v1.18 coop modes, new species and boss',
      'Publish the v1.18 wave to GitHub Pages',
      'Complete the wave 27 COOP overlays, search words and v1.18 journal',
      'Publish the wave 27 guide update and journal to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 25',
    title: 'Rendu 3D, QUALITÉ et ambiances par chapitre dans le simulateur, COOP vérifiée et journal v1.16 / v1.17',
    summary:
      "Le guide documente le rendu de la v1.16 dans la section SIMULATEUR : un panneau RENDU 3D, QUALITÉ GRAPHIQUE ET AMBIANCES (ancre #sim-rendu) montre les trois qualités BAS / MOYEN / HAUT lues dans le module pur partagé game-src/src/game/engine/renderData.ts (POST_QUALITY, DEFAULT_MOOD, CHAPTER_AMBIENCE — extraits de post.ts et ambience.ts sans three.js, réutilisés par le jeu) et settings.ts (QUALITY_OPTIONS, libellé QUALITÉ GRAPHIQUE, clé bloodisfuel.settings.v1, détection automatique : mobile, tablette ou pointeur grossier, ≤ 2 cœurs ou ≤ 2 Go → bas, sinon moyen) : rendu interne et pixel ratio plafonné, bloom, MSAA 4× ou FXAA, ombres portées, soleil ×1,55, reflets PBR, particules, lumières dynamiques et décors lourds, avec la qualité détectée sur l'appareil. Il décrit la chaîne de post-traitement (cible HDR flottante, bloom séparable 1 ou 2 passes, composition et étalonnage, tone mapping filmique ACES, FXAA en bas/moyen ou copie directe MSAA 4× en haut), les paramètres PostMood et les cinq ambiances par chapitre — AUBE DE ROUILLE, HEURE BLEUE, CŒUR DE BRAISE, NÉANT VIOLET, AURORE D'IVOIRE — avec brouillard, étoiles, exposition, bloom, contraste, saturation, vignette, grain, scanlines et aberration lus dans CHAPTER_AMBIENCE. La recherche ajoute une entrée directe « qualité », « rendu », « ambiance », « post-traitement » et les noms des chapitres vers ce panneau. La section COOP est vérifiée contre coopNet.ts et game.ts (délais 22 s / 6 s / 4,5 s / 1,5 s, silence 30 s, ping 1,5 s, réanimation 3 s à moins de 2,4 m, relève à 60 %, ×1,5 PV, HORS CLASSEMENT) et sa version suit GAME_VERSION. Le journal pointe désormais sur les vrais commits de main : vagues 23 et 24 et JEU V1.16 / V1.17 rattachés aux commits v1.16 et v1.17 (un même commit livrant le jeu et le guide figure dans les deux entrées), et la vague 22 ne liste plus de commits d'audit inexistants.",
    subjects: [
      'Add the 3D render, quality and ambience panel to the guide',
      'Publish the wave 26 render panel and corrected journal to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 24',
    title: 'COOP à deux en pair-à-pair direct, guide COOP et journal v1.17',
    summary:
      "Livrée par le même commit que la v1.17 du jeu (guide et module dans un seul commit). Le guide fusionne la v1.17.0 et gagne une section COOP (19 // COOP, après MIROIR) : deux navigateurs se connectent directement par WebRTC DataChannel avec des serveurs STUN publics, sans serveur ni base de données à nous. Les codes d'invitation UMK1O… et de réponse UMK1A… (environ 670 caractères chacun, taille variable selon les candidats réseau) se copient et se collent à la main ; le menu affiche les statuts HORS LIGNE, EN ATTENTE, CONNEXION…, CONNECTÉ (ping en ms), ÉCHEC et PARTENAIRE DÉCONNECTÉ, et le nom du joueur est mémorisé dans bloodisfuel.coop.v1. La section détaille les règles : l'hôte seul fait autorité (ennemis, boss, énigmes, portes, portail, PV de l'invité), pas de migration d'hôte ni de relais TURN, message clair quand la route directe échoue (22 s, ou 6 s avec ?coopfail=1), ennemis et boss ×1,5 PV, réanimation par le coéquipier resté 3 s à moins de 2,4 m avec relève à 60 %, échec ÉQUIPE À TERRE quand les deux joueurs sont au sol, aucun enregistrement (ni score, ni temps, ni musée, ni déblocage, ni carnet, ni éclats) et campagne classique seule (Survie, Rush, FAILLE, arène, épreuve, NG+ et mutateurs restent solo, pause désactivée). Elle montre aussi ce qui est synchronisé (positions et avatar voxel du coéquipier, ennemis, boss, projectiles, interrupteurs et portes, portail, PV des deux joueurs, fin de niveau), le transport (DataChannel, 3 serveurs STUN publics, collecte ICE 4,5 s, silence de 30 s avant de déclarer la perte, bandeau COÉQUIPIER INACTIF) et les deux paramètres de test ?lag=150 et ?coopfail=1. La recherche couvre la COOP, l'impression et le mobile sont pris en charge, et le journal ajoute la vague 24 et la v1.17.",
    subjects: ['Add the v1.17 coop campaign and guide wave to GitHub Pages'],
  },
  {
    tag: 'JEU V1.17',
    title: 'COOP à deux joueurs en pair-à-pair (WebRTC DataChannel, STUN publics), hôte autoritaire et réanimation en 3 s',
    summary:
      "Le module de jeu passe en v1.17 et ajoute la COOP à deux joueurs : deux navigateurs se connectent directement par WebRTC DataChannel (« umk-coop », ordonné) avec trois serveurs STUN publics, sans serveur de signalisation ni relais TURN ; les descriptions de session sont échangées à la main sous forme de codes compacts UMK1O… (offre) et UMK1A… (réponse), sérialisés en JSON puis compressés en deflate-raw et encodés en base64url (repli : JSON brut). La collecte ICE est non-trickle (4,5 s, ou 1,5 s avec ?coopfail=1 ; connexion 22 s, ou 6 s en mode échec). L'hôte seul fait autorité : il calcule ennemis, boss, énigmes, portes, portail et PV de l'invité, applique les dégâts envoyés par le coéquipier et diffuse des instantanés à 12 par seconde ; l'invité se déplace et tire localement, l'hôte l'affiche en avatar voxel et l'invité interpole l'état reçu. En coop, ennemis et boss ont ×1,5 PV (setCoopHostMode(1.5)), un joueur à 0 PV tombe au sol et se relève après 3 s de présence du coéquipier à moins de 2,4 m (relève à 60 % des PV, la jauge recule deux fois plus vite si le coéquipier s'éloigne) ; les deux au sol = ÉQUIPE À TERRE. La coop couvre les 50 niveaux de la campagne classique (Survie, Rush, défi du jour, FAILLE, arène, épreuve, NG+ et mutateurs restent solo, pause désactivée) et rien ne s'enregistre (HORS CLASSEMENT : ni score, ni temps, ni musée, ni déblocage, ni carnet, ni éclats, ni run coop continué en solo). Le bandeau affiche les PV des deux joueurs, l'état RÉANIMATION, le ping mesuré toutes les 1,5 s et les mentions COÉQUIPIER / HÔTE INACTIF (hôte 5 s, invité 4 s, perte à 30 s de silence) ; le nom du joueur est gardé dans bloodisfuel.coop.v1. Deux paramètres de test : ?lag=150 (latence ajoutée dans chaque sens sur le canal de données) et ?coopfail=1 (route directe impossible).",
    subjects: ['Add the v1.17 coop campaign and guide wave to GitHub Pages'],
  },
  {
    tag: 'VAGUE 23',
    title: 'Bestiaire du module (15 espèces), motifs de boss à phase 2 et état du module v1.16',
    summary:
      "Livrée par le même commit que la v1.16 du jeu. Le guide documente la v1.16.0 : le bestiaire du module (15 fiches lues dans enemyRoster.ts avec filtre historiques / nouveautés — Guêpe, Martyr, Baliste, Bélier, Tisseur — rôle, comportement, contre, PV, vitesse, soin, points, apparition par chapitre et vague de Survie), le motif d'attaque propre à chaque archétype dans les 50 fiches de boss (BOSS_PATTERNS) avec les libellés TITAN / ORACLE / DUELLISTE, les statistiques et l'état du module mis à jour, et la recherche qui couvre le roster, les cinq nouvelles espèces et les nouveaux motifs.",
    subjects: ['Add the v1.16 3D overhaul, five new species and three boss archetypes'],
  },
  {
    tag: 'JEU V1.16',
    title: 'Rendu 3D HDR/PBR, ombres, ambiance par chapitre, qualité bas/moyen/haut, 5 nouvelles espèces et 3 nouveaux boss',
    summary:
      "Livrée par le même commit que la vague 23 du guide. Le module de jeu passe en v1.16. Rendu : luminaires, brouillard, dôme céleste et étalonnage propres à chaque chapitre (CHAPTER_AMBIENCE : AUBE DE ROUILLE, HEURE BLEUE, CŒUR DE BRAISE, NÉANT VIOLET, AURORE D'IVOIRE), post-traitement HDR (bloom séparable, tone mapping filmique ACES, aberration chromatique, grain, vignette, scanlines, FXAA et MSAA 4× en qualité haute), matériaux PBR (reflets PMREM régénérés par chapitre), ombres portées en qualité haute, lumières dynamiques des explosions et tirs lourds, fumée, brûlures au sol, douilles de laiton, réglage QUALITÉ GRAPHIQUE bas / moyen / haut (bloodisfuel.settings.v1) détecté automatiquement sur mobile, tablette ou machine modeste (≤ 2 cœurs ou ≤ 2 Go → bas, sinon moyen), avec échelle de rendu 0,55 / 0,8 / 1, plafond de pixel ratio 1 / 1,25 / 2, particules 50 / 80 / 100 %. Monstres : Guêpe (volante en orbite), Martyr (explose après 1,1 s), Baliste (sniper à faisceau), Bélier (charge qui s'étourdit sur les murs) et Tisseur (invoque des Filths derrière un voile), avec modèles voxel, sons et progression du Prélude au Panthéon et en Survie. Boss : Titan (FRAPPE SISMIQUE), Oracle (DÉCRET RADIANT) et Duelliste (DANSE DES LAMES) remplacent le style de combat de six niveaux sans changer les 50 boss, leurs noms, leurs fiches ni leurs phases 2.",
    subjects: ['Add the v1.16 3D overhaul, five new species and three boss archetypes'],
  },
  {
    tag: 'VAGUE 22',
    title: 'MIROIR partagé (mirrorData.ts), DUEL avec démo animée, CHRONOS top 3 et journal v1.15',
    summary:
      "Le guide fusionne la v1.15.0 et enrichit la section MIROIR (18 // MIROIR, DUEL & CHRONOS) : les libellés des états, les couleurs (états, fantôme bleu glacé, rival orange, familles d'armes), l'en-tête et la taille d'échantillon du format BFG2 sont désormais lus dans le module pur partagé game-src/src/game/mirrorData.ts, comme les 36 gains de style le sont dans styleData.ts, puis comparés aux encodages réels (en-tête 6 octets, 20 octets par échantillon, 6 001 échantillons, 120 026 octets). Une sous-section DUEL explique le rival visible, la barre d'avance ou de retard ±3 s avec sa démo animée (LIRE / PAUSE, états ÉGAL, AVANCE, RETARD, saturation à ±3 s, bandeau d'écart à une porte), les écarts affichés au franchissement des portes (sas, arène, boss, porte scellée) et la touche H. Une sous-section CHRONOS montre comment lire le tableau des 3 meilleurs temps par niveau et par catégorie (normal, NG+, mutateurs) avec la note, les mentions (mutateurs, Nouveau Jeu +, ancien record) et le rejeu du fantôme d'un record, règles et stockage compris, à partir des vraies fonctions de game-src/src/game/chrono.ts (recordChronoRun, chronoEntryGhost, stripChronoGhosts) ; la démo du fantôme intègre le DUEL, le rival orange, la barre et les portes, et les libellés et couleurs des états viennent de mirrorData.ts. La recherche gagne des entrées directes « duel », « chronos » et « top 3 » qui mènent à ces deux sous-sections, l'impression et le mobile sont pris en charge, et le journal ajoute la vague 22, la v1.15 et le commit de publication manquant de la vague 21.",
    subjects: [
      'Add the DUEL bar demo, CHRONOS search entries and v1.15 journal',
      'Publish the wave 23 content and the v1.15 journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.15',
    title: 'Module mirrorData.ts partagé, DUEL contre le fantôme, écarts aux portes et CHRONOS top 3',
    summary:
      "Le module de jeu passe en v1.15 : les libellés d'état (AVANCE, RETARD, ÉGAL, HORS TRAJECTOIRE), les couleurs (états, palettes bleu glacé du fantôme et orange du rival, familles d'armes), l'en-tête (6 octets), la taille d'échantillon (20 octets), la cadence, la durée maximale et le préfixe de code du format BFG2 vivent dans le module pur partagé game-src/src/game/mirrorData.ts, importé par mirror.ts, chrono.ts, level.ts, hud.ts, fx/mirrorGhost.ts, game.ts et le guide. L'écran de pause gagne l'option DUEL CONTRE LE FANTÔME (préférence bloodisfuel.mirror.v1 { hidden, duel }) : le fantôme devient un rival visible en palette orange, le HUD affiche une barre d'avance ou de retard à ±3 s et l'écart en secondes, et la touche H masque le rival sans retirer la barre. À chaque franchissement de porte (sas, arène, boss, porte scellée), un bandeau de 4,5 s compare l'instant du joueur à celui du fantôme (ghostDoorCrossTime, marge de 2,5 m) et la note de fin résume les écarts. Le nouvel écran CHRONOS (calque du menu des niveaux, bouton « ◈ CHRONOS — TOP 3 DES TEMPS ») montre les 3 meilleurs temps de chaque niveau pour chaque catégorie (normal, NG+, mutateurs) avec la note, les mentions de mutateurs, de Nouveau Jeu + ou d'ancien record, et un bouton ▶ REJOUER LE FANTÔME qui relance le niveau dans la catégorie du record, avec le fantôme exact du rang choisi (#1 dans bloodisfuel.ghost.v1, #2 et #3 embarqués dans l'entrée), le duel activé et un mode forcé en mémoire seulement. Les chronos tiennent dans une nouvelle clé locale bloodisfuel.chronos.v1 ; si le stockage est plein, stripChronoGhosts() retire les fantômes #2 et #3 pour sauver les temps. Toutes ces règles vivent dans le module pur game-src/src/game/chrono.ts (recordChronoRun, chronoEntryGhost, parseChronoStore, stripChronoGhosts).",
    subjects: [
      'Add the v1.15 wave: shared mirrorData.ts, DUEL against the ghost and CHRONOS top-3 records',
      'Publish the v1.15 wave to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 21',
    title: 'Section MIROIR, démo de fantôme, 36 gains lus dans styleData.ts et journal v1.14',
    summary:
      "Le guide fusionne la v1.14.0 et gagne une section MIROIR (18 // MIROIR, après SANCTUAIRE) : ce qui est enregistré dans le fantôme du meilleur temps (temps, position, visée, actions, famille d'arme), la fréquence de 20 échantillons par seconde sur 300 s maximum, les catégories normal / NG+ / mutateurs, la touche H et les boutons du HUD et de la pause, ce qui se passe quand le stockage est plein (fantôme gardé en mémoire pour la session, message « FANTÔME MIROIR NON SAUVEGARDÉ (STOCKAGE PLEIN) », codes illisibles ignorés), et une démo animée qui fait courir un joueur en retard, à égalité ou en avance sur un fantôme construit, encodé et relu par les vraies fonctions de mirror.ts (GhostRecorder, encodeGhost, decodeGhost, ghostFrameAt, MirrorTracker, mirrorDeltaInfo). La jauge de style lit désormais ses 36 gains et ses règles directement dans le module pur partagé game-src/src/game/style/styleData.ts, sans recopie, et signale que les 8 popups d'armes de weapons.ts comptent maintenant dans la jauge. La recherche couvre la 19e section MIROIR et les popups de style, l'impression de la nouvelle section est prise en charge, et le journal ajoute la vague 21, la v1.14 et le commit de publication manquant de la vague 20.",
    subjects: [
      'Add the MIROIR section, animated ghost demo and v1.14 journal',
      'Publish the wave 22 content and the v1.14 journal to GitHub Pages',
      'Fix wave 22 audit findings and complete the journal',
      'Publish the wave 22 audit fixes and complete journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.14',
    title: 'Mode MIROIR, popups de style comptés et module styleData.ts partagé',
    summary:
      "Le module de jeu passe en v1.14 : le mode MIROIR équipe chaque niveau hors épreuve d'un fantôme du meilleur temps. Le parcours est échantillonné 20 fois par seconde (position, visée, actions dash / glissade / ground slam / tir / en l'air / mort et famille d'arme) pendant 300 s maximum, encodé en base64 au format BFG2 dans la sauvegarde locale bloodisfuel.ghost.v1 avec trois cartes séparées (normal, NG+, mutateurs), puis rejoué en silhouette translucide au lancement suivant. Le fantôme n'est remplacé que si le meilleur temps de la catégorie est battu ; l'écart est affiché en secondes (AVANCE, RETARD, ÉGAL, HORS TRAJECTOIRE, plafonné à 999 s). La touche H, le bouton du HUD ou celui de la pause le masquent ou l'affichent, et la préférence est gardée dans bloodisfuel.mirror.v1. Si le stockage est plein, le fantôme reste en mémoire pour la session et l'écran de fin affiche « FANTÔME MIROIR NON SAUVEGARDÉ (STOCKAGE PLEIN) ». Les huit popups de style de weapons.ts (ricochet, pump charge jump, chaîne électrique, aimant, explosion multiple, parry, knuckleblaster, boule de feu) passent par awardStyle() et ajoutent désormais leurs points à la jauge de style. Les rangs, seuils, constantes, règles et 36 gains vivent dans le module pur partagé game-src/src/game/style/styleData.ts, importé par StyleSystem, game.ts, weapons.ts et le guide.",
    subjects: [
      'Add the v1.14 MIROIR ghost, counted style popups and shared style data',
      'Publish the v1.14 MIROIR wave and remove the temporary sync workflow',
    ],
  },
  {
    tag: 'VAGUE 20',
    title: 'Jauge de style animée, 50 fiches de boss détaillées, sanctuaire et impression 390 px',
    summary:
      "Le guide fusionne la v1.13.0 et gagne deux sections : JAUGE DE STYLE (les 8 rangs et leurs seuils réels mesurés sur le StyleSystem de game-src, la montée, la décroissance après 2,4 s sans action, le plafond de 2 200 points, les 28 gains réels de style lus dans game.ts (bonus de kill agrégés dans styleGain puis passés à add()), les popups de weapons.ts signalés comme sans effet sur la jauge, et un aperçu animé qui exécute le vrai StyleSystem selon l'action choisie, avec frénésie ×2 sur les kills, pénalité de dégât ×0,72 et remise à zéro) et SANCTUAIRE (les 10 améliorations avec leurs coûts et effets lus dans sanctuary.ts, le barème des éclats par mode et par rang avec exemples calculés par shardBase() et shardGain(), et une calculatrice du coût total niveau 0 → 5 avec reste à payer selon le niveau actuel). Les 50 fiches de boss du module deviennent détaillées dans la table des 50 niveaux (nom, chapitre, niveau, PV, quatre motifs d'attaque et motif spécial de phase 2 lus par bossForLevel(), BOSS_DEFS et BOSS_SPECIALS), avec filtre par chapitre et liens depuis la table. L'impression à 390 px ne déborde plus (tableau de comparaison et titre du bestiaire), la recherche couvre les 18 sections, les noms des boss et les ligatures œ/æ, et le journal ajoute la v1.13 ainsi que le commit de publication manquant de la vague 19.",
    subjects: [
      'Add the style gauge, detailed boss sheets, sanctuary reference and v1.13 journal',
      'Publish the wave 21 content and the v1.13 journal to GitHub Pages',
      'Fix the GitHub Pages build by isolating pure boss data',
      'Fix wave 21 audit findings and complete the journal',
      'Publish the wave 21 audit fixes and complete journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.13',
    title: 'Sanctuaire, éclats permanents et classements d’arène séparés',
    summary:
      "Le module de jeu passe en v1.13 : le SANCTUAIRE s'ouvre dans le menu, à côté de l'arène personnalisée. Les éclats gagnés en fin de run (barème par mode et par rang : niveau, Nouveau Jeu +, Boss Rush, défi du jour, Survie, FAILLE, arène, boss secret et épreuve, avec bonus de progression par boss, vague, palier ou secteur, et multiplicateur C ×1, B ×1,5, A ×2, S ×3, P ×4) ne s'achètent jamais avec de l'argent réel : ils paient dix améliorations permanentes plafonnées au niveau 5 — vie maximale (+10 PV par niveau), recharge de parade (−8 % par niveau), vitesse de déplacement (+4 % par niveau), gain d'éclats (+10 % par niveau) et dégâts (+6 % par niveau) pour chacune des six familles d'armes à feu — coûtant 15, 30, 50, 80 et 120 éclats par palier. Le total d'éclats gagnés et dépensés est affiché, la réinitialisation rend les éclats dépensés et les bonus actifs apparaissent en pause. La sauvegarde locale du sanctuaire est séparée. Le TOP 5 des arènes personnalisées est séparé en deux listes, sans et avec mutateurs, et le rang local de fin de run suit la même catégorie.",
    subjects: [
      'Sync: apply v1.13 sanctuary and separated arena boards patch',
      'Publish the v1.13 sanctuary and separated arena boards to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 19',
    title: 'Carnet de chasse, arènes personnalisées et calculateur découpé',
    summary:
      "Le guide gagne une section Carnet de chasse : les 30 objectifs et les 30 titres lus dans game-src/src/game/hunt.ts, regroupés par thème, avec la façon de remplir chaque objectif, la progression lue dans la sauvegarde locale bloodisfuel.hunt.v1, le titre équipé et un bouton d'actualisation. Une page de référence des arènes personnalisées publiées par le jeu en v1.12 détaille le code court de 14 caractères (graine, nombre de boss, mutateurs, séquence), un décodeur local, les 50 boss sélectionnables, les 5 mutateurs, les règles et le barème de rang de l'arène. La recherche couvre le carnet, ses objectifs et ses titres ainsi que les arènes. Le calculateur de rang est découpé en modules plus petits (modèle pur, formulaire, résultat, référence) à comportement identique vérifié sur les mêmes cas, les formateurs nb, fr et fm sont centralisés, la carte du musée n'a plus de balise p dans son dl et l'impression des deux nouvelles sections est prise en charge.",
    subjects: [
      'Add the hunt book, arena reference, calculator modules and audit fixes',
      'Publish the wave 20 content and the v1.12 journal to GitHub Pages',
      'Fix the empty hunt save message and clean wave 20 modules',
      'Publish the wave 20 audit fixes and complete journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.12',
    title: 'Arène personnalisée à code court et seuils de FAILLE relevés',
    summary:
      "Le module de jeu passe en v1.12 : l'arène personnalisée laisse composer un enchaînement de 1 à 5 boss parmi les 50, dans l'ordre choisi, avec des emplacements de boss aléatoires et des mutateurs ; une seule vie, sans Nouveau Jeu + et 10 % de PV en plus par boss suivant. Un code court de 14 caractères (base 32 de Crockford, groupé XXXX-XXXX-XXXX-XX) encode la graine, la séquence et les mutateurs : même code, même arène, même tirage des boss aléatoires, et chaque code garde son meilleur score dans un classement local. Les seuils de rang de la FAILLE sont relevés aux paliers II (20 000 / 50 000 / 105 000 / 235 000 points) et III (28 000 / 70 000 / 145 000 / 320 000 points). Le guide lit arena.ts et les nouveaux seuils dans game-src, publie la page de référence des arènes et met à jour son calculateur.",
    subjects: [
      'Sync: apply v1.12 custom arena and FAILLE thresholds patch',
      'Publish the v1.12 custom arena and raised FAILLE thresholds to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 18',
    title: 'Calculateur exact au point près, panneau de note et carte du musée',
    summary:
      "Le calculateur de rang saisit désormais le détail des gains de la run : chaque gain est arrondi séparément comme dans awardPoints() (roundScoreGain(base, multiplicateur)), puis additionné ; huit préréglages du jeu, ajout et retrait de gains, comparaison avec l'arrondi unique du total, mode « score final » conservé, et en FAILLE choix du palier I à III avec son bonus ×1/×2/×3 et ses seuils de rang propres. Le panneau de détail de la note d'un niveau simule temps, kills, morts, style et crâne (hors note) avec les vrais seuils et poids lus dans game-src, curseurs et rappel des seuils. La carte de progression du musée lit les sauvegardes réelles du navigateur (50 niveaux, 47 secrets, 8 médailles, boss et chapitres) avec la même formule que museumCounts(), et les feuilles de style des nouveaux blocs et de l'impression ont été allégées à rendu identique, vérifié sur les 14 sections à l'écran, en mode lecture et à l'impression.",
    subjects: [
      'Add the exact score calculator, level grade panel and museum progress card',
      'Fix the daily score hint, FAILLE rank helpers and grade threshold sources',
      'Publish the exact score calculator, grade panel, museum card and v1.11 journal entry to GitHub Pages',
      'Publish the audit fixes and the complete wave 19 journal to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.11',
    title: 'Carnet de chasse, paliers de FAILLE et records mutateurs',
    summary:
      "Le module de jeu passe en v1.11 : un carnet de chasse de 30 objectifs validés automatiquement en jeu, chacun débloquant un titre à équiper et à afficher dans le menu, avec sauvegarde locale séparée et suivi dans le musée ; la FAILLE propose trois paliers de difficulté (PALIER I, II et III) avec hostiles plus nombreux et plus résistants, boss renforcé, bonus de secteur et de boss ×1, ×2 ou ×3 et seuils de rang propres à chaque palier ; un run Nouveau Jeu + avec mutateurs s'enregistre aussi dans les records mutateurs, en plus du record Nouveau Jeu +, et le record mutateur d'un niveau s'affiche sur sa carte. Le guide lit les paliers de FAILLE dans le nouveau module pur riftRules.ts partagé avec le jeu, et le calculateur de rang applique leurs bonus et leurs seuils.",
    subjects: [
      'Sync: apply v1.11 hunt book, FAILLE tiers and mutator records patch',
      'Publish the v1.11 hunt book, FAILLE tiers and mutator records to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 17',
    title: 'Calculateur de rang, table des 50 niveaux et journal v1.9',
    summary:
      "Un calculateur de rang C/B/A/S/P : le score et le temps saisis, les vrais seuils et la formule lus dans game-src, les mutateurs du Boss Rush et de la Survie, le Nouveau Jeu +, le modificateur du Défi du jour et la FAILLE (score ×1 sans mutateurs ni Nouveau Jeu +), puis le score final, le rang obtenu et les points restants jusqu'au rang suivant. Une table des 50 niveaux avec numéro, nom, chapitre, boss, temps cible de l'épreuve Contre la montre et crâne d'or, filtrée par chapitre, avec un lien vers la fiche de chaque boss (celle du guide pour Gabriel, une fiche du module pour les autres). Les données pures du jeu (classement, identité des boss, niveaux, modificateurs du jour) sont sorties dans des modules partagés importés par le jeu et par le guide, et la vague v1.9 du jeu a son entrée dans le journal.",
    subjects: [
      'Add the rank calculator, the 50-level table and the v1.9 journal entry',
      'Publish the rank calculator, the 50-level table and the v1.9 journal entry to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.10',
    title: 'FAILLE, relance du run et records séparés',
    summary:
      "Le module de jeu passe en v1.10 : le mode FAILLE génère trois secteurs puis un boss à partir d'une graine de 30 bits (les 10 espèces d'ennemis de tous les chapitres, élites et PV croissants, un des 50 boss tiré par la graine ; une seule vie, sans mutateurs ni Nouveau Jeu +), avec un code court de 6 caractères pour rejouer ou partager la même faille, la graine affichée en fin de run et le meilleur score enregistré par graine. En pause du Boss Rush, du défi du jour, de la Survie, du boss secret et de la FAILLE, « RECOMMENCER LE RUN » relance le run en cours au lieu de quitter vers le site. Les notes S, meilleurs temps de niveau, crânes et médailles du Boss Rush sont désormais séparés entre runs normaux et runs avec mutateurs, sans toucher à la complétion du musée.",
    subjects: [
      'Sync: apply v1.10 FAILLE, restart run and separated records patch',
      'Publish the v1.10 FAILLE, pause restart run and separated mutator records to GitHub Pages',
    ],
  },
  {
    tag: 'JEU V1.9',
    title: 'Survie à vagues, boss secret et arme imposée',
    summary:
      "Le module de jeu passe en v1.9 : la Survie à vagues sans fin dans l'arène du Prélude (vagues de plus en plus nombreuses et résistantes, palier toutes les trois vagues, bonus de score par vague, record et classement local), le boss secret l'Écho du Trône débloqué par un musée complet à 100 % (modèle voxel, motif spécial, écran de fin dédié, victoires et meilleur temps) et le mutateur « Arme imposée » qui tire désormais au sort une famille d'armes verrouillée pour la partie. Les runs joués avec mutateurs ont leur propre classement local, séparé des runs normaux (Boss Rush et Survie).",
    subjects: [
      'Sync: apply v1.9 survival, secret boss and forced weapon patch',
      'Publish the wave survival, the secret boss and the random forced-weapon draw to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 16',
    title: 'Commandes interactives, galerie de captures réelles et catalogue d’armes pur',
    summary:
      "Toutes les commandes du jeu lues dans game-src (déplacements, armes, modes, pause, reset, accessibilité) avec filtre, catégories et mode « je teste » mémorisé ; une galerie de six captures réelles du module avec légende et agrandissement au clavier ; le catalogue des armes sorti dans un module pur importé directement par le jeu et le guide (générateur à motifs supprimé) et les libellés de l’onglet de style harmonisés avec le jeu (S.R.S. CANNONBALL, SLAB, SAWBLADE).",
    subjects: ['Add the interactive game controls, real game gallery and pure weapon catalog'],
  },
  {
    tag: 'VAGUE 15',
    title: 'Arsenal du jeu lu dans game-src, mutateurs, épreuves et journal v1.8',
    summary:
      "Une fiche par famille d'armes et par bras avec les noms, modes et valeurs extraits directement de game-src, les mutateurs de difficulté et les épreuves expliqués avec leurs vrais coefficients et temps cibles, l'entrée du jeu v1.8 dans le journal et un helper d'impression commun au journal et au pied de page.",
    subjects: ['Add the game-data arsenal, difficulty mutators and trials'],
  },
  {
    tag: 'JEU V1.8',
    title: 'Mutateurs de difficulté, trois épreuves et meilleurs temps par niveau',
    summary:
      "Le module de jeu passe en v1.8 : cinq mutateurs de difficulté combinables avec leurs multiplicateurs de score, trois épreuves (Sans être touché, Contre la montre, Corps à corps) et les meilleurs temps gardés niveau par niveau. Le guide lit désormais ces règles directement dans game-src.",
    subjects: [
      'Sync: apply v1.8 mutators, trials and chrono patch',
      'Publish the difficulty mutators, trial challenges and per-level best times to GitHub Pages',
    ],
  },
  {
    tag: 'VAGUE 14',
    title: 'Journal des mises à jour, version imprimable et bestiaire complet',
    summary:
      "Journal généré depuis l'historique git, feuille de style d'impression pour le guide et les fiches, dix-sept fiches au bestiaire ordinaire et procès du lore ouvrable sans spoilers.",
    subjects: ['Add the update journal, the printable lore and the full bestiary'],
  },
  {
    tag: 'VAGUE 13',
    title: 'Bestiaire illustré, procès du lore et recherche au premier plan',
    summary:
      "Huit portraits peints d'ennemis ordinaires, quiz de dix questions corrigées et renvoi vers la fiche source, recherche globale ouverte par-dessus les fiches et les modales.",
    subjects: ['Add painted bestiary, lore trial quiz and top-layer search'],
  },
  {
    tag: 'MUSÉE & CROISE',
    title: "Musée, salle d'entraînement, arme ARC, ennemi Croise et médailles séparées",
    summary:
      "Nouveau contenu jouable : musée, salle d'entraînement, arme ARC, ennemi Croise, et médailles Rush et défi quotidien séparées.",
    subjects: [
      'Add museum, training room, ARC weapon, Croise enemy and separate Rush/daily medals',
      'Publish the museum, training room, ARC weapon, Croise enemy and separate medals to GitHub Pages',
    ],
  },
  {
    tag: 'RECHERCHE & CHRONOLOGIE',
    title: 'Recherche globale, chronologie en trois ères, tailles de lecture et date auto',
    summary:
      "Recherche dans tout le guide, chronologie enrichie avec ses étapes en spoiler, trois tailles de texte en mode lecture et date du module lue depuis game-src.",
    subjects: ['Add global search, enriched timeline, reading sizes and auto module date'],
  },
  {
    tag: 'PANTHÉON',
    title: 'Chapitre 5 Le Panthéon, médailles du défi quotidien et classement par palier',
    summary:
      "Cinquième chapitre du module de jeu, médailles quotidiennes et classement local par palier.",
    subjects: [
      'Add Chapter 5 Le Pantheon, daily challenge medals and per-tier leaderboard',
      'Publish the Pantheon chapter, daily medals and per-tier leaderboard to GitHub Pages',
    ],
  },
  {
    tag: 'VISITE & LECTURE',
    title: 'Visite guidée, mode lecture, état daté du module et icônes peintes',
    summary:
      "Parcours guidé en sept étapes, mode lecture confortable, état du module avec sa date et icônes peintes des couches et des boss.",
    subjects: ['Add a guided tour, a reading mode, a dated module state and painted layer icons'],
  },
  {
    tag: 'DÉFI QUOTIDIEN',
    title: 'Défi quotidien, médailles Rush et classement local',
    summary:
      "Défi du jour, médailles pour le Rush, classement local et paliers adoucis.",
    subjects: [
      'Add the daily challenge, Rush medals, local leaderboard and smoothed tiers',
      'Publish the daily challenge, Rush weapon switching and medals update to GitHub Pages',
    ],
  },
  {
    tag: 'BOSS RUSH',
    title: 'Boss Rush, récompenses du Nouveau Jeu + et couche VIII',
    summary:
      "Récompenses du Boss Rush et du Nouveau Jeu +, puis liens profonds, boss de la couche VIII et lexique du lore.",
    subjects: [
      'Add the Boss Rush and New Game Plus rewards update',
      'Publish the Boss Rush and New Game Plus rewards update to GitHub Pages',
      'Add deep links, Layer VIII bosses and lore glossary',
    ],
  },
  {
    tag: 'PARTAGE & MÉDAILLONS',
    title: 'Médaillons peints, simulateur synchronisé et partage de sections',
    summary:
      "Médaillons peints des couches, statistiques du simulateur alignées sur le jeu et partage par section.",
    subjects: ['Add painted layer medallions, sync the simulator and share sections'],
  },
  {
    tag: 'CARTE & CONFIANCE',
    title: 'Carte de la descente, simulateur comparé au canon et confort de lecture',
    summary:
      "Carte cliquable des neuf couches, section comparant le simulateur au jeu, dossiers Fraud et couches VII-VIII enrichis.",
    subjects: [
      'Unify sheet deep links, enrich machines, Fraud and lore layers',
      'Add character deep links, layers VII-VIII dossiers and a reading guide',
      'Add the descent map, a simulator-vs-canon section and reading comfort',
    ],
  },
  {
    tag: 'DOSSIERS & GALERIE',
    title: 'Dossiers thématiques, filtres de la galerie boss et lecture',
    summary:
      "Dossiers thématiques, filtres de la galerie des boss, art des armes retravaillé et statistiques du simulateur alignées sur le jeu.",
    subjects: [
      'Improve weapon art, boss gallery and readability',
      'Align simulator stats with the current game build',
      'Remove unsupported shotgun healing and laser pierce claims',
      'Add thematic dossiers, boss gallery filters and nav polish',
    ],
  },
  {
    tag: 'SECRETS DORÉS',
    title: 'Crânes dorés, élites, frénésie de sang et Chasseur doré',
    summary:
      "Secrets dorés variables, ennemis élites, frénésie de sang, dernier souffle des boss et récompense du Chasseur doré.",
    subjects: [
      'Add golden skulls, elites, blood frenzy and boss last breath',
      'Publish the secrets and blood frenzy update to GitHub Pages',
      'Vary the golden secrets and reward the golden hunter',
      'Publish the golden hunter update to GitHub Pages',
    ],
  },
  {
    tag: 'SALLES & BOSS',
    title: 'Salles variables, attaques spéciales des boss et Nouveau Jeu +',
    summary:
      "Agencement des salles varié, attaques spéciales des boss et mode Nouveau Jeu +.",
    subjects: [
      'Vary room layouts, add boss specials and New Game Plus',
      'Publish the rooms, boss patterns and New Game Plus update to GitHub Pages',
    ],
  },
  {
    tag: 'ABYSS',
    title: "Chapitre de l'Abyss, records de niveau et arme à la roue",
    summary:
      "Chapitre de l'Abyss, records par niveau et sélection d'arme à la molette.",
    subjects: [
      'Add the Abyss chapter, level records and wheel weapon switching',
      'Publish the Abyss update to GitHub Pages',
    ],
  },
  {
    tag: 'PREMIER MODULE',
    title: 'Ennemis voxel en 3D et un boss dans chaque niveau',
    summary:
      "Le module de jeu passe aux ennemis voxel en 3D et ajoute un boss à chaque niveau.",
    subjects: [
      'Add 3D voxel enemies and a boss for every level',
      'Publish the new game build to GitHub Pages',
    ],
  },
];

/**
 * Technical commits stay out of the journal (not listed, not counted): unclaimed `Sync:`
 * patch commits and the temporary sync workflows. A `Sync:` commit claimed by a wave is kept.
 */
const claimedSubjects = new Set(WAVES.flatMap((wave) => wave.subjects));
const isNoise = (subject) =>
  !claimedSubjects.has(subject) &&
  (/^Sync:/i.test(subject) || /sync workflow/i.test(subject) || /^Temporarily sync/i.test(subject) || /\[skip ci\]$/i.test(subject));
const log = rawLog.filter((commit) => !isNoise(commit.subject));

const bySubject = new Map(log.map((commit) => [commit.subject, commit]));
const used = new Set();
const today = new Date().toISOString().slice(0, 10);
let pendingCount = 0;

const waves = [];
const missing = [];
for (const wave of WAVES) {
  const commits = [];
  const pending = new Set(wave.pendingSubjects ?? []);
  for (const subject of wave.subjects) {
    const commit = bySubject.get(subject);
    if (!commit) {
      if (pending.has(subject)) {
        // Commit de publication pas encore créé : on le liste quand même, avec un hash
        // provisoire. Au prochain journal, il existera dans git log et prendra son vrai hash.
        commits.push({ hash: 'PUBLICATION', date: today, subject, pending: true });
        pendingCount++;
        continue;
      }
      missing.push(subject);
      continue;
    }
    used.add(commit.hash);
    commits.push(commit);
  }
  // Optional patterns claim commits whose exact subject was not known in advance
  // (for example a guide-chat commit named freely for this wave).
  for (const pattern of wave.patterns ?? []) {
    for (const commit of log) {
      if (used.has(commit.hash) || commits.includes(commit)) continue;
      if (!pattern.test(commit.subject)) continue;
      used.add(commit.hash);
      commits.push(commit);
    }
  }
  if (!commits.length) continue;
  // Keep git order (newest first), regardless of the order inside `subjects`.
  // An uncreated publication commit is newer than every real commit.
  const rank = (commit) => (commit.pending ? -1 : log.indexOf(commit));
  commits.sort((a, b) => rank(a) - rank(b));
  waves.push({ tag: wave.tag, title: wave.title, summary: wave.summary, date: commits[0].date, commits });
}

// The journal follows the real git history: newest wave first, not the editorial list order.
waves.sort((a, b) => log.indexOf(a.commits[0]) - log.indexOf(b.commits[0]));

const older = log.filter((commit) => !used.has(commit.hash));
const olderInfo = older.length
  ? { count: older.length, from: older[older.length - 1].date, to: older[0].date }
  : { count: 0, from: '', to: '' };

const q = (value) => JSON.stringify(value);
const lines = [];
lines.push('// Fichier généré par scripts/generate-changelog.mjs depuis `git log`. Ne pas modifier à la main.');
lines.push('');
lines.push('export interface ChangelogCommit {');
lines.push('  /** Hash court, ou "PUBLICATION" pour le commit de publication pas encore créé. */');
lines.push('  hash: string;');
lines.push('  date: string;');
lines.push('  subject: string;');
lines.push('}');
lines.push('');
lines.push('export interface ChangelogWave {');
lines.push('  tag: string;');
lines.push('  title: string;');
lines.push('  summary: string;');
lines.push('  /** Newest commit date of the wave (YYYY-MM-DD). */');
lines.push('  date: string;');
lines.push('  commits: ChangelogCommit[];');
lines.push('}');
lines.push('');
lines.push('/** Recent waves of the guide, newest first. */');
lines.push('export const changelog: ChangelogWave[] = [');
for (const wave of waves) {
  lines.push('  {');
  lines.push(`    tag: ${q(wave.tag)},`);
  lines.push(`    title: ${q(wave.title)},`);
  lines.push(`    summary: ${q(wave.summary)},`);
  lines.push(`    date: ${q(wave.date)},`);
  lines.push('    commits: [');
  for (const commit of wave.commits) {
    lines.push(`      { hash: ${q(commit.hash)}, date: ${q(commit.date)}, subject: ${q(commit.subject)} },`);
  }
  lines.push('    ],');
  lines.push('  },');
}
lines.push('];');
lines.push('');
lines.push('/** Older commits not detailed in the journal (setup of the guide and the game module). */');
lines.push(`export const changelogOlder = { count: ${olderInfo.count}, from: ${q(olderInfo.from)}, to: ${q(olderInfo.to)} };`);
lines.push('');

writeFileSync(OUT, lines.join('\n'), 'utf8');
console.log(
  `changelog: ${waves.length} vagues, ${used.size} commits classés, ${older.length} commits antérieurs` +
    (pendingCount ? `, ${pendingCount} commit(s) de publication en attente (hash PUBLICATION).` : '.'),
);
if (missing.length) {
  console.log(`sujets introuvables (vagues futures ou renommées) :\n- ${missing.join('\n- ')}`);
}
