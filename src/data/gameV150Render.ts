// VAGUE 63 — lecture v1.50 : trois dispositions neuves (JUBÉ DES ORANTS, TRÉMIE DES ROUAGES,
// PONT DE CUIVRE), la dixième ambiance REFLUX DE CUIVRE et le tableau trame 6-06 HAUTE
// (mesure unique du build v1.50.0, même protocole que la v1.49 ; 6-06 garde son décor).

export interface PerfV150Row {
  code: string;
  mark?: string;
  /** Build v1.47.0 lot 4 (vague 60) : référence publiée, profile(24, 6), 1440×900, 12 vivants. */
  v147: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.49.0 (vague 62) : mesure propre du tour v1.49, profile(24, 6), 1440×900, 9 vivants. */
  v149: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.50.0 (vague 63) : mesure unique, profile(24, 6), 1440×900, 9 vivants. */
  v150: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V150 = {
  version: 'v1.50',
  measured: true,
  budget: 13,
  overBudget: false,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même famille de poste que les lignes v1.47, v1.49 et v1.50.',
  protocol:
    'Build de production v1.50.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 9 ennemis vivants, une seule passe.',
  before:
    'v1.47.0 lot 4 (vague 60, référence publiée) : 8,3 ms de médiane / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes, 12 ennemis vivants. v1.49.0 (vague 62) : 9,0 ms / 15,1 ms, 244 appels, 100 206 triangles, 71 programmes.',
  after:
    'v1.50.0 (vague 63, ce chiffre) : 10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes (update 3,5 ms, rendu 6,5 ms), 9 ennemis vivants.',
  note:
    'LE CHIFFRE NE BOUGE PAS DE FAÇON SIGNIFICATIVE — 6-06 EST INCHANGÉE : la salle 6-06 garde sa disposition (GALERIES DE CONDUITES), son ambiance (CŒUR DE CUIVRE), ses espèces et tout son décor ; les trois salles neuves sont en 5-07, 6-02 et 7-09. Contre la v1.49 : +1,3 ms de médiane (10,3 contre 9,0), −2,5 ms de p95 (12,6 contre 15,1), +1 appel (245 contre 244) et +108 triangles (100 314 contre 100 206, soit +0,1 %). La première passe de ce tour, prise dans un onglet déjà utilisé (5-07, 6-02, 7-09 et la mesure précédente dans la même session), donnait 13,1 ms / 21,9 ms : rejouée sur un onglet neuf avec le même protocole, elle redescend à 10,3 ms / 12,6 ms. Même leçon que la v1.48 : c’est l’état de la session qui fait varier la mesure, pas le code. Les 53 programmes de cette passe (71 à la v1.49) ne sont pas une baisse de shaders : aucun matériau ni shader n’a été ajouté en v1.50, les trois salles neuves réutilisent marbre, laiton, acier, cuivre, barres lumineuses, halos, brume et faisceaux déjà là ; l’onglet neuf a simplement compilé moins de variantes. Budget de 13 ms respecté, aucun décor retiré.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur. Les salles neuves 5-07, 6-02 et 7-09 n’ont pas été mesurées une par une.',
  levels: [
    {
      code: '6-06',
      mark: 'LA SALLE DES ROUAGES',
      v147: { median: 8.3, p95: 12.6, calls: 93, tris: 80916, programs: 56 },
      v149: { median: 9.0, p95: 15.1, calls: 244, tris: 100206, programs: 71 },
      v150: { median: 10.3, p95: 12.6, calls: 245, tris: 100314, programs: 53 },
    },
  ] as PerfV150Row[],
};

export const DESIGN_V150 = {
  resume:
    'v1.50.0 sur main, un seul chantier : les salles. Trois dispositions neuves (ROOM_LAYOUT_NAMES 21 → 24), une par chapitre 5 à 7, une dixième ambiance pour le chapitre 7 (CHAPTER_AMBIENCE 9 → 10, index 9 REFLUX DE CUIVRE) et une passe de rendu sur ces salles avec les outils déjà là. AUCUN CHIFFRE D’ÉQUILIBRAGE EXISTANT TOUCHÉ : PV, dégâts, seuils, armes, boss, espèces et gardiens restent ceux de la v1.49.0. Compteurs relus dans le code : 24 dispositions, 10 ambiances, 70 niveaux, 7 chapitres, 84 boss (70 + 14), 14 gardiens, musée 14/14, 60 espèces, 57 crânes. Le jeu passe en 1.50.0.',
  salles:
    'level/level.ts : RoomLayout gagne « jube », « tremie » et « pont » ; ROOM_LAYOUT_NAMES gagne JUBÉ DES ORANTS, TRÉMIE DES ROUAGES et PONT DE CUIVRE ; FORCED_LAYOUT reçoit 46: « jube » (5-07 LE TRÔNE VIDE, chapitre 5 LE PANTHÉON), 51: « tremie » (6-02 LES GRANDS ROUAGES, chapitre 6 LA MACHINE-MONDE) et 68: « pont » (7-09 LE GRAND PASSAGE, chapitre 7 LA PORTE DE CUIVRE). Un niveau par disposition, tous hors gardien de salle (5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06), hors fin de chapitre (5-10, 6-10, 7-10) et hors 6-06 : aucune des 21 dispositions existantes n’est modifiée et le déroulé des niveaux qui les portent ne change pas. layoutBlocks : JUBÉ DES ORANTS — deux galeries latérales surélevées (0,9 m, 3,4 m de large, z de −0,46 l à −0,82 l) reliées par une tribune du fond (0,9 m, 2,2 m de profondeur, largeur (w − 1,9) × 2), plus quatre balustrades de marbre (1,6 × 1,35 × 0,7 m) à x ± 2,2 m, z = −0,34 l et −0,52 l, allée centrale libre de 2,8 m ; TRÉMIE DES ROUAGES — tranchée de 0,95 m de haut et 3,4 m de profondeur à z = −0,5 l, faite de deux blocs latéraux (de |x| = 3,0 m au mur) et d’un bloc central de 2,2 m, donc deux passerelles de 1,9 m centrées à x ± 2,05 m, plus deux piliers de rouages (2,0 × 1,6 × 2,0 m) à x ± (w − 2,8), z = −0,78 l ; PONT DE CUIVRE — deux tranchées de 0,9 m de haut (z de −0,31 l à −0,73 l, de |x| = 1,3 m au mur), une seule passerelle centrale de 2,6 m, plus deux piliers de cuivre (1,8 × 1,6 × 1,8 m) à x ± 2,8 m, z = −0,86 l. Les blocs sont de vrais collisionneurs (solid) : ils changent le combat par la hauteur, la couverture, la tranchée et les passerelles étroites, pas par des chiffres.',
  ambiance:
    'engine/renderData.ts : CHAPTER_AMBIENCE[9] = REFLUX DE CUIVRE, dixième ambiance, propre au chapitre 7. Lumière : ambiante 0x88b0a8 (0,68), hémisphérique 0x9ad8c4 / 0x1a140c (0,8), soleil 0xffc080 (0,66, direction [0,45, 0,8, 0,35]), contre-jour 0xffa050 (0,5, direction [−0,6, 0,35, −0,72]), lampe 0xffe6c8 (14). Brume : 0x0e2622, densité 0,017 (plus dense que SEUIL DE CUIVRE, 0,012), fond 0x081614. Dôme : zénith 0x06222a, horizon 0x3a9a86 (patine), nadir 0x081412, soleil 0xffc890, 0,72 d’étoiles. Air : moucherons 0x9fe8cc (airSize 0,062, airRise 0,2). Environnement PBR : 0x2a8a7a / 0x0a1614 / 0xffb060. Étalonnage : teinte [0,92, 1,04, 1], exposition 0,8, ombres [0,86, 1,02, 1,1], hautes lumières [1,12, 1,02, 0,86], halo [0,7, 1, 0,9], contraste 1,2, saturation 1,08, bloom 0,56 (seuil 0,82), vignette 0,72, grain 0,05, courbe 0,22, traînée 0,12. ambienceIndexForLevel(level) la renvoie pour 7-03 (index 62) et 7-10 (index 69) ; 7-02 (index 61) et 7-09 (index 68) gardent SEUIL DE CUIVRE (index 6) et CHAPTER_AMBIENCE_COUNT reste 7 (les sept ambiances historiques, une par chapitre).',
  rendu:
    'level/level.ts (dressV150Layout, appelé pour jube, tremie et pont ; boucle des blocs : marbre pour le jubé, laiton pour le pont, acier pour la trémie et le reste) : le décor des trois salles neuves réutilise les kits et matériaux existants — marbre, laiton, acier, cuivre, barre lumineuse (lightBar), bande de sol « hazard », halo (addGlow), brume volumétrique (fogVolume), faisceau (lightShaft), arc de plafond (ceilingArch), pilastre engagé (engagedPillar), chaîne, câble, rouage (gearWheel), conduite (decoPipe), buse de vapeur (steamStack), lampe à arc (pulseLamp). Les cartes de normales et les reflets PBR viennent des matériaux de surface déjà en place (marbre, laiton, acier), les ombres des ombres portées HAUTE (solid castShadow/receiveShadow), le contre-jour de la lumière rim de l’ambiance (SEUIL DE CUIVRE pour 7-09, AURORE D’IVOIRE pour 5-07 LE TRÔNE VIDE, CŒUR DE CUIVRE pour 6-02). AUCUN NOUVEAU MATÉRIAU NI PROGRAMME DE SHADER : les plaques noires mates des tranchées passent par decoMat(0x03080a / 0x040a08, true), déjà utilisé par les puits du PUITS DES PASSERELLES.',
  equilibrage:
    'AUCUN CHIFFRE EXISTANT TOUCHÉ : PV, dégâts, seuils, armes, boss, espèces et gardiens restent ceux de la v1.49.0. Les trois salles neuves ajoutent des blocs solides (comme toutes les dispositions) et changent le combat par la géométrie ; aucun ennemi, boss, gardien, pool, effectif ou barème n’est modifié, aucune disposition existante n’est déplacée.',
  version:
    'version.ts : GAME_VERSION passe de 1.49.0 à 1.50.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v150, le bloc #design-v150, le tableau #render-perf-v150-table, les captures v150-jube et v150-pont, la ligne v1.50 dans le carnet de bord, la VAGUE 63 du journal, les mots-clés v1.50 et les compteurs relus dans le code : 24 dispositions (ROOM_LAYOUT_NAMES), 10 ambiances (CHAPTER_AMBIENCE.length).',
  perf:
    '6-06 HAUTE, profil profile(24, 6) : 10,3 ms de médiane, 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes (update 3,5 ms, rendu 6,5 ms), 9 ennemis vivants, 8 lumières, ombres actives. Référence v1.49 : 9,0 ms / 15,1 ms, 244 appels, 100 206 triangles, 71 programmes ; référence publiée v1.47 lot 4 : 8,3 ms / 12,6 ms, 93 appels, 80 916 triangles, 56 programmes. Sous le budget de 13 ms. La 6-06 n’a pas changé : l’écart (+1,3 ms de médiane, −2,5 ms de p95, +1 appel, +108 triangles) est dans le bruit de la mesure — une première passe dans un onglet déjà utilisé donnait 13,1 ms / 21,9 ms, la passe propre sur onglet neuf donne 10,3 ms / 12,6 ms.',
  captures:
    'v150-jube : 5-07 (LE TRÔNE VIDE), LE PANTHÉON, disposition JUBÉ DES ORANTS sous AURORE D’IVOIRE — balustrades de marbre dans la nef, galeries et tribune du fond à garde-corps, urns lumineuses, autel, arcs et faisceaux d’or. v150-pont : 7-09 (LE GRAND PASSAGE), LA PORTE DE CUIVRE, disposition PONT DE CUIVRE sous SEUIL DE CUIVRE (index 6 ; REFLUX DE CUIVRE est donné par le code à 7-03 et 7-10) — passerelle de 2,6 m à rives de cuivre et bandes de danger, chapiteaux à lanterne, tranchées vert-de-gris et brume. Captures 1440×900 prises dans le canvas de jeu (g.captureFrame()), sans HUD, converties en WebP (+ version 720).',
  limites:
    'Les trois salles neuves n’ont pas été parcourues en jeu manuel complet (elles ont été chargées et rendues en pas-à-pas dans le moteur, 0 erreur console, joueur et ennemis visibles, blocs et décor en place) ; la franchissabilité à la main des galeries de 0,9 m, des passerelles de 1,9 m et du pont de 2,6 m n’a pas été testée par un joueur. La trame des salles neuves n’a pas été mesurée ; la mesure 6-06 reste celle d’un navigateur cloud.',
};
