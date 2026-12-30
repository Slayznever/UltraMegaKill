// Blocs design v1.89 (#design-v189) et v1.90 (#design-v190) : ce que changent les v1.89.0 et v1.90.0,
// relu dans game-src (level/level.ts, game.ts, styles.css, enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// levels.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/renderData.ts, version.ts).
// Aucune mesure de trame v1.89 ni v1.90 : renvoi au dernier relevé réel, celui de la v1.80.

export const DESIGN_V189 = {
  resume:
    'Passe visuelle de la v1.89, lue dans game-src : matériaux plus réfléchissants (acier, grille, béton, marbre), silhouettes des ennemis ordinaires éclaircies dans les ambiances 8 à 11, barre de boss avec reflet et liseré ; commentaire des ambiances v1.88 renommé.',
  visuel:
    'level/level.ts (SURFACE_PBR, surfaceMat, commentaires) : acier (steel) rugosité 0,27 → 0,25 et environnement 1,25 → 1,32 ; grille (grate) rugosité 0,42 → 0,40 et environnement 0,95 → 1,02 ; béton (concrete) environnement 0,42 → 0,48 ; marbre (marble) environnement 0,95 → 1,02 — mêmes teintes, mêmes formes, aucune lumière ni appel de dessin en plus. Le laiton (brass) garde la passe v1.88 en ambiances 8 à 10 (rugosité +0,04 / +0,07 / +0,10 ; reflets × 0,94 / 0,90 / 0,86).',
  readability:
    'game.ts (setReadability) : dans les ambiances 8 à 11 (8 NUIT DE BRAISES ÉTOUFFÉES, 9 REFLUX DE CUIVRE, 10 SALLE DES VOLANTS, 11 SEUIL DE PATINE, lues dans engine/renderData.ts), les silhouettes des ennemis ordinaires passent de ×1,22 à ×1,28 ; facteur 1 partout ailleurs ; les gardiens de salle gardent leurs teintes dédiées.',
  bossBar:
    'styles.css : la barre de boss gagne un reflet haut, un liseré interne et une ombre douce (CSS seul, `.boss-track` / `.boss-fill`) — aucun changement de gameplay.',
  comment:
    'level/level.ts : le commentaire des ambiances qui citait « 8, 9, 10 : REFLUX DE CUIVRE, SALLE DES VOLANTS, SEUIL DE PATINE » nomme maintenant les indices réels de renderData.ts : 8 NUIT DE BRAISES ÉTOUFFÉES, 9 REFLUX DE CUIVRE, 10 SALLE DES VOLANTS (11 = SEUIL DE PATINE). Aucune valeur d’effet ne bouge.',
  perf:
    'AUCUNE MESURE DE TRAME v1.89 n’est publiée : le tableau #render-perf-v189-table n’existe pas et aucun chiffre de trame v1.89 n’est avancé. Le dernier relevé réel du dépôt est celui de la v1.80, sur 6-06 LE CARILLON, qualité moyenne, ANGLE Metal sur Apple M4 Pro : médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes (#render-perf-v180-table). La passe visuelle n’ajoute aucune lampe dynamique, aucun appel de dessin et ne touche pas la salle 6-06.',
  voir:
    'La lecture complète de la v1.89 (espèces, gardien, disposition, correctifs coop, vérifications) est dans la section #v189 et la lecture #lecture-v189.',
  verifs:
    'RELUS DANS game-src : level/level.ts (SURFACE_PBR, surfaceMat, commentaires des ambiances), game.ts (setReadability, facteur 1,28), styles.css (.boss-track, .boss-fill), engine/renderData.ts (ambienceIndexForLevel, ambiances 8 à 11). Aucun chiffre de gameplay de la v1.89 n’est modifié par cette passe.',
  limites:
    'La passe visuelle v1.89 est lue dans le code et visible sur les captures v189-a, v189-b et v189-c ; aucune mesure colorimétrique ni mesure de trame n’a été faite pour la v1.89.',
};

export const DESIGN_V190 = {
  resume:
    'Lot de contenu et passe visuelle légère de la v1.90 : trois espèces (LE BÂILLANT, LA VRILLE, LE RENVOI ; 136 → 139), un 39e gardien (LE TAMPON en 2-04 LE GRAND LIVRE), une 56e disposition (LE CHARIOT en 3-03 et 3-07) et trois reflets d’environnement légèrement relevés (rouille, balisage, braise).',
  visuel:
    'level/level.ts (SURFACE_PBR, commentaire v1.90) : rouille (rust) environnement 0,85 → 0,92 ; balisage (hazard) 0,70 → 0,78 ; braise (ember) 0,85 → 0,90. Rugosité (0,64 / 0,52 / 0,52), métallicité (0,45 / 0,28 / 0,38), relief (0,16 / 0,14 / 0,20) et teintes inchangés. Aucune lumière ajoutée, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay modifié ; la passe v1.89 (acier, grille, béton, marbre, silhouettes ×1,28, barre de boss) reste en place.',
  contenu:
    'LE BÂILLANT (type baillant, 137e espèce, 44 PV, 2,6 m/s, 0xffd27a, 18 blocs voxel ; forcé 2-02, 2-03, 2-05, 2-10 à p.x − 0,6 ; −8,5), LA VRILLE (type vrille, 138e espèce, 50 PV, 2,7 m/s, 0x9be8c8, 18 blocs voxel ; forcé 3-02, 3-03, 3-07, 3-09 à p.x + 0,4 ; −8,5), LE RENVOI (type renvoi, 139e espèce, 42 PV, 2,7 m/s, 0xc8e0ff, 18 blocs voxel ; forcé 6-03, 6-05, 6-07, 6-09 à p.x − 3,8 ; −8,5), LE TAMPON (id tampon, 39e gardien, 2-04 LE GRAND LIVRE, niveau 13, 318 PV, type zone, code coop 39, TAMPON_BOSS 24 blocs), LE CHARIOT (56e disposition, FORCED_LAYOUT 22 et 26, 7 blocs solides, dressV190Layout).',
  perf:
    'AUCUNE MESURE DE TRAME v1.90 n’est publiée : le tableau #render-perf-v190-table n’existe pas et aucun chiffre de trame v1.90 n’est avancé. Dernier relevé réel du dépôt : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table). La 6-06 LE CARILLON garde son décor et son tirage.',
  voir:
    'La lecture complète de la v1.90 (trois espèces, gardien, disposition, passe visuelle) est dans la section #v190 et la lecture #lecture-v190 ; la passe v1.89 est dans #design-v189 ci-dessus et #v189.',
  verifs:
    'RELUS DANS game-src : enemyRoster.ts (baillant, vrille, renvoi, vague v1.90), enemies/enemies.ts (aiBaillant, aiVrille, aiRenvoi, aiSalleTampon, constantes BAILLANT_ / VRILLE_ / RENVOI_ / TAMPON_, takeDamage, roomBossVariantCode 39), bossData.ts (tampon, 39e de ROOM_BOSSES, 318 PV, type zone), level/level.ts (chariot, ROOM_LAYOUT_COUNT = 56, FORCED_LAYOUT 22 et 26, layoutBlocks, dressV190Layout, V190_FORCED_BAILLANT / VRILLE / RENVOI, SURFACE_PBR), levels.ts, engine/enemyModels.ts (BAILLANT, VRILLE, RENVOI, TAMPON_BOSS), engine/enemySprites.ts, game.ts (survivalPool, survivalCap, titre du musée), version.ts (1.90.0). Traversée de LE CHARIOT vérifiée par script (grille de 0,1 m, rayon 0,45 m) : aucun bloc ne s’interpénètre, tous les points clés sont atteignables.',
  limites:
    'La coop à deux machines, la performance de trame en qualité moyenne et haute, la Survie aux vagues 12 à 16 et une partie complète au clavier réel n’ont pas été rejouées pour la v1.90. La passe visuelle v1.90 est lue dans level.ts ; aucune mesure colorimétrique n’a été faite.',
};
