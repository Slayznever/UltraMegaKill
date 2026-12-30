// Bloc design v1.91 (#design-v191) : ce que change la v1.91.0, relu dans game-src
// (level/level.ts, enemyRoster.ts, enemies/enemies.ts, bossData.ts, levels.ts,
// engine/enemyModels.ts, engine/enemySprites.ts, game.ts, version.ts).
// Aucune mesure de trame v1.91 : renvoi au dernier relevé réel, celui de la v1.80.

export const DESIGN_V191 = {
  resume:
    'Lot de contenu et passe visuelle légère de la v1.91 : trois espèces (LE RÂLE, L’UNIQUE, LE LAMINOIR ; 139 → 142, une par chapitre 4, 5 et 6), un 40e gardien (LA TUYÈRE en 3-10 CŒUR DU FOUR), une 57e disposition (LA VOIE en 3-02 LES BRAISES) et deux reflets d’environnement légèrement relevés (acier, carrelage d’acier), plus la lampe de cuivre de LA VOIE.',
  visuel:
    'level/level.ts (SURFACE_PBR, commentaire v1.91) : acier (steel) environnement 1,32 → 1,36 ; carrelage d’acier (tile) environnement 1,25 → 1,30. Rugosité (0,25 / 0,25), métallicité (0,86 / 0,66), relief (0,14 / 0,16) et teintes inchangés. Dans LA VOIE seulement (3-02 LES BRAISES), dressV191Layout pose les liserés de cuivre 0xffb050 et d’acier 0xa8e8e0, des halos, une brume basse et une lampe pulsée de cuivre — kits existants, comme les autres dispositions. Aucune lumière ajoutée ailleurs, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay modifié ; la passe v1.90 (rouille, balisage, braise) et la passe v1.89 restent en place.',
  contenu:
    'LE RÂLE (type rale, 140e espèce, 46 PV, 2,8 m/s, 0x9a8cff, 18 blocs voxel ; forcé 4-02, 4-03, 4-09, 4-10 à p.x + 3,8 ; −8,5), L’UNIQUE (type unique, 141e espèce, 48 PV, 2,6 m/s, 0xffb8d8, 18 blocs voxel ; forcé 5-02, 5-03, 5-07, 5-10 à p.x + 0,7 ; −8,5), LE LAMINOIR (type laminoir, 142e espèce, 52 PV, 2,9 m/s, 0x8cf0c0, 18 blocs voxel ; forcé 6-02, 6-03, 6-07, 6-09 à p.x − 2,2 ; −8,5), LA TUYÈRE (id tuyere, 40e gardien, 3-10 CŒUR DU FOUR, niveau 29, 320 PV, type zone, code coop 40, TUYERE_BOSS 24 blocs), LA VOIE (57e disposition, FORCED_LAYOUT 21, 7 blocs solides, dressV191Layout).',
  perf:
    'AUCUNE MESURE DE TRAME v1.91 n’est publiée : le tableau #render-perf-v191-table n’existe pas et aucun chiffre de trame v1.91 n’est avancé. Dernier relevé réel du dépôt : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table). La 6-06 LE CARILLON garde son décor et son tirage.',
  voir:
    'La lecture complète de la v1.91 (trois espèces, gardien, disposition, passe visuelle) est dans la section #v191 et la lecture #lecture-v191 ; la passe v1.90 est dans #design-v190 ci-dessous et #v190.',
  verifs:
    'RELUS DANS game-src : enemyRoster.ts (rale, unique, laminoir, vague v1.91), enemies/enemies.ts (aiRale, aiUnique, aiLaminoir, aiSalleTuyere, constantes RALE_ / UNIQUE_ / LAMINOIR_ / TUYERE_, roomBossVariantCode 40), bossData.ts (tuyere, 40e de ROOM_BOSSES, 320 PV, type zone), level/level.ts (voie, ROOM_LAYOUT_COUNT = 57, FORCED_LAYOUT 21, layoutBlocks, dressV191Layout, V191_FORCED_RALE / UNIQUE / LAMINOIR, SURFACE_PBR), levels.ts, engine/enemyModels.ts (RALE, UNIQUE, LAMINOIR, TUYERE_BOSS), engine/enemySprites.ts, game.ts (survivalPool, survivalCap, titre du musée), version.ts (1.91.0). Traversée de LA VOIE vérifiée par script (grille de 0,1 m, rayon 0,45 m) : aucun bloc ne s’interpénètre, tous les points clés sont atteignables.',
  limites:
    'La coop à deux machines, la performance de trame en qualité moyenne et haute, la Survie aux vagues 12 à 16 et une partie complète au clavier réel n’ont pas été rejouées pour la v1.91. La passe visuelle v1.91 est lue dans level.ts ; aucune mesure colorimétrique n’a été faite.',
};
