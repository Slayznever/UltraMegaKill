// VAGUE 62 — lecture v1.49, gardien LE FONDEUR, et tableau trame 6-06 HAUTE (mesure unique du build v1.49.0,
// même protocole que la vague 60 (lot 4) ; la passe v1.48 est rappelée pour mémoire).

export interface PerfV149Row {
  code: string;
  mark?: string;
  /** Build v1.47.0 lot 4 (vague 60) : référence publiée, profile(24, 6), 1440×900, 12 vivants. */
  v147: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.48.0 (vague 61) : passe unique, 9 vivants (chiffre hors budget, écarté depuis). */
  v148: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.49.0 (vague 62) : mesure propre rejouée, profile(24, 6), 1440×900, 9 vivants. */
  v149: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V149 = {
  version: 'v1.49',
  measured: true,
  budget: 13,
  overBudget: false,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même famille de poste que les lignes v1.47 et v1.48.',
  protocol:
    'Build de production v1.49.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 9 ennemis vivants, une seule passe.',
  before:
    'v1.47.0 lot 4 (vague 60, référence publiée) : 8,3 ms de médiane / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes, 12 ennemis vivants. v1.48.0 (vague 61, passe unique) : 19,9 ms / 24,7 ms, 247 appels, 106 578 triangles, 73 programmes.',
  after:
    'v1.49.0 (vague 62, ce chiffre) : 9,0 ms de médiane / 15,1 ms de p95, 244 appels, 100 206 triangles, 71 programmes (update 2,0 ms, rendu 7,0 ms), 9 ennemis vivants.',
  note:
    'SOUS LE BUDGET DE 13 ms, ET L’ÉCART DE LA v1.48 VENAIT DE LA MESURE : rejouée avec le même protocole et sans retirer de décor, la 6-06 HAUTE donne 9,0 ms de médiane (15,1 ms de p95), contre 8,3 ms / 12,6 ms au lot 4 v1.47 et 19,9 ms / 24,7 ms à la passe unique v1.48. La passe v1.48 avait été prise après une longue session du même onglet (update 6,7 ms contre 2,0 ms ici, rendu 13,3 ms contre 7,0 ms) : c’est la mesure qui dérivait, pas le code. Les compteurs, eux, ont bien monté depuis la v1.47 : 244 appels contre 93 et 100 206 triangles contre 80 916, à cause des espèces et du décor ajoutés en v1.48 et v1.49 ; ils restent dans le budget.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur. La salle 3-06 où vit LE FONDEUR n’a pas été mesurée.',
  levels: [
    {
      code: '6-06',
      mark: 'LA SALLE DES ROUAGES',
      v147: { median: 8.3, p95: 12.6, calls: 93, tris: 80916, programs: 56 },
      v148: { median: 19.9, p95: 24.7, calls: 247, tris: 106578, programs: 73 },
      v149: { median: 9.0, p95: 15.1, calls: 244, tris: 100206, programs: 71 },
    },
  ] as PerfV149Row[],
};

export const DESIGN_V149 = {
  resume:
    'v1.49.0 sur main, un seul chantier : LE FONDEUR, quatorzième gardien de salle, en 3-06 (LE CREUSET, chapitre 3 LA FOURNAISE). Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence et vitesse des 60 espèces, des 70 boss de niveau et des 13 autres gardiens restent ceux de la v1.48.0. Coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés. 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, musée 14/14, 60 espèces, 21 dispositions, 9 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Le jeu passe en 1.49.0.',
  gardien:
    'bossData.ts : RoomBossId et ROOM_BOSSES reçoivent une 14e entrée, id « fondeur », nom « LE FONDEUR », sous-titre « Fondeur de la Fournaise », chapitre 3 (LA FOURNAISE), niveau 25 = 3-06, 320 PV, attackType « zone », attackTypes [« zone »], récompense « soin » (« Soin +40 PV »). Pourquoi 3-06 : le niveau n’avait aucun gardien, LA FOURNAISE n’en avait qu’un (3-09, LE VEILLEUR), et 3-06 n’est ni un niveau de fin de chapitre ni un niveau à gardien : c’est la salle du Creuset (LE CREUSET), d’où le fondeur qui y coule la fonte. Les treize autres gardiens (LE BRASIER 1-09, LE VERROU 2-07, LE VEILLEUR 3-09, LE BRISEUR 4-05, L’ŒIL DE LA FAILLE 4-08, LA COURONNE 5-05, L’ŒIL DE SALLE 5-09, LE RÉGULATEUR 6-03, LA FORGE 6-07, LE LIEN 7-06, LE PILON 7-03, LE CONTREPOIDS 6-09, LE SOUPIRAIL 2-09) ne sont pas touchés.',
  mecanique:
    'enemies.ts (aiSalleFondeur, startFondeurJet, startFondeurBurn, champs plates et burnCd) : un cycle de trois attaques. JET DE FONTE (deux fois d’affilée) : armement 0,9 s, direction verrouillée vers le joueur dans volley [dx, dz] ; le jet sort 0,5 s sur une bande de 9 m de long et 2,6 m de large (demi-largeur 1,3 m) : 13 dégâts et recul de 12, un seul coup par jet (dashCombo). BAIN DE FONTE : armement 1,2 s, les trois plaques froides (1,8 m de rayon, posées autour du gardien à (−5 ; −1,5), (+5 ; −1,5) et (0 ; −6) et dégagées des murs par world.pointSolid) s’allument ; le sol brûle 2,0 s : hors des plaques, 9 dégâts toutes les 0,6 s (burnCd) et une petite secousse. Puis RÉCUPÉRATION 1,6 s : il ne bouge plus, tous les dégâts reçus sont multipliés par 1,5 (takeDamage), un anneau doré grandit à ses pieds ; il recharge ensuite 1,4 à 2,0 s en flottant autour du joueur. L’arène participe : les trois plaques froides sont la seule zone sûre du bain de fonte.',
  telegraphes:
    'enemies.ts (groundRings, branche « fondeur ») : JET — quatre cercles orange de 1,3 m le long de la bande de 9 m qui grandissent pendant l’armement (0,9 s) puis restent pleins pendant le jet (0,5 s) ; BAIN — les trois plaques froides en bleu clair (0x9ae0ff, 1,8 m) et trois grands cercles orange (5 → 8 m au centre, 4,5 → 6,5 m sur les côtés) pendant l’armement (1,2 s), puis le grand cercle orange de 9 m et son anneau doré qui se consume pendant les 2,0 s de brûlure ; RÉCUPÉRATION — anneau doré (0xffe08a) de 1,5 → 2,5 m pendant les 1,6 s. Ces anneaux sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings, masqué en qualité BAS) et pour l’invité (champ tg du snapshot coop, updateRemoteRings) : l’hôte comme l’invité voient les télégraphes.',
  coop:
    'enemies.ts : RoomBossVariant gagne « fondeur », ROOM_BOSS_NAMES « FONDEUR », roomBossVariantCode renvoie 14 (… soupirail ? 13 : 14) et roomBossVariantFromCode accepte code 14 ; TypeVisuals gagne salleBodyTint et salleGlowTint pour « fondeur » ; l’échelle du modèle de salle est 1,26 ; la boucle updateRemoteRings et le pool salleRings n’excluent plus « fondeur ». La herse, le musée, le soin +40 PV et les compteurs passent par ROOM_BOSSES : rien de spécifique à ajouter. Le gardien se bat comme les autres : le joueur peut le blesser à tout moment, et la fenêtre de récupération (1,6 s, ×1,5, anneau doré) est la meilleure.',
  equilibrage:
    'AUCUN CHIFFRE EXISTANT TOUCHÉ : PV, dégâts, seuils, cadence, vitesse et portée des 60 espèces, des 70 boss de niveau et des 13 autres gardiens restent ceux de la v1.48.0. Seuls chiffres neufs : LE FONDEUR (320 PV, type zone, jet 13 dégâts, bain 9 dégâts toutes les 0,6 s, récupération 1,6 s à ×1,5). game.ts : le titre du musée annonce désormais « BOSS DE SALLE (v1.26–v1.49) » et la liste des quatorze niveaux.',
  version:
    'version.ts : GAME_VERSION passe de 1.48.0 à 1.49.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v149, le bloc #design-v149, le tableau #render-perf-v149-table, les captures v149-fondeur et v149-fondeur-recover, la ligne v1.49 dans le carnet de bord, la VAGUE 62 du journal, les mots-clés v1.49 et les compteurs relus dans le code : 84 boss (70 + 14), 14 gardiens, musée 14/14.',
  perf:
    '6-06 HAUTE, profil profile(24, 6) : 9,0 ms de médiane, 15,1 ms de p95, 244 appels, 100 206 triangles, 71 programmes (update 2,0 ms, rendu 7,0 ms), 9 ennemis vivants. Référence v1.47 lot 4 : 8,3 ms / 12,6 ms, 93 appels, 80 916 triangles, 56 programmes. Sous le budget de 13 ms ; l’écart de 19,9 ms de la v1.48 venait de la mesure, pas du code, et aucun décor n’a été retiré.',
  captures:
    'v149-fondeur : 3-06 (LE CREUSET), LA FOURNAISE, en pleine attaque BAIN DE FONTE (gerbes de feu et grand cercle orange au sol). v149-fondeur-recover : le même combat pendant la récupération de 1,6 s. Captures 1440×900 prises dans le canvas de jeu (g.captureFrame()), sans HUD, converties en WebP (+ version 720).',
  limites:
    'La fenêtre de récupération, le multiplicateur ×1,5 et les dégâts ont été vérifiés en pas-à-pas dans le moteur (états windup → attack → recover, anneaux visibles côté hôte et présents dans tg), pas en partie manuelle complète du niveau 3-06 ni dans une vraie session coop à deux machines. La trame de 3-06 n’a pas été mesurée.',
};
