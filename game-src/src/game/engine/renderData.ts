// Données pures du rendu (v1.16) : qualités du post-traitement, étalonnage (PostMood) et
// ambiances des six chapitres. Partagées par le jeu (engine/post.ts, engine/ambience.ts) et
// par le guide (src/data/gameRender.ts). Aucun import three ici.

export type QualityLevel = 'low' | 'medium' | 'high';

/** Étalonnage d'un chapitre (ou d'un mode) appliqué à la passe de composition (post.ts). */
export interface PostMood {
  /** Multiplicateur de couleur (linéaire) appliqué avant le tone mapping. */
  tint: [number, number, number];
  /** Exposition globale avant tone mapping. */
  exposure: number;
  /** Ajout de couleur après étalonnage (lift), dans [0..1]. */
  lift: [number, number, number];
  /** Contraste autour du gris moyen (1 = neutre). */
  contrast: number;
  /** Saturation (1 = neutre, 0 = noir et blanc). */
  saturation: number;
  /** Force du bloom (0 = aucun). */
  bloom: number;
  /** Seuil de luminance du bloom (les valeurs HDR au-delà rayonnent). */
  bloomThreshold: number;
  /** Force de la vignette (0 à 1). */
  vignette: number;
  /** Grain animé. */
  grain: number;
  /** Scanlines CRT (0 = aucune). */
  scan: number;
  /** Aberration chromatique de base (fraction de l'écran). */
  aberration: number;
  /** v1.38 : virage couleur du chapitre — multiplicateur des ombres (basses lumières). */
  shadowTint: [number, number, number];
  /** v1.38 : virage couleur du chapitre — multiplicateur des hautes lumières. */
  highTint: [number, number, number];
  /** v1.38 : teinte du halo (bloom) propre au chapitre. */
  bloomTint: [number, number, number];
  /** v1.38 : traînée horizontale anamorphique autour des hautes lumières (0 = aucune). */
  streak: number;
  /** v1.38 : courbe en S douce après le contraste (0 = aucune, 0,25 = marquée). */
  curve: number;
}

export const DEFAULT_MOOD: PostMood = {
  tint: [1, 1, 1],
  exposure: 1.0,
  lift: [0, 0, 0],
  contrast: 1.14,
  saturation: 1.12,
  bloom: 0.52,
  bloomThreshold: 0.82,
  vignette: 0.62,
  grain: 0.045,
  scan: 0.16,
  aberration: 0.0009,
  shadowTint: [0.94, 0.98, 1.06],
  highTint: [1.05, 1.008, 0.95],
  bloomTint: [1, 1, 1],
  streak: 0.08,
  curve: 0.18,
};

/** Réglages du post-traitement pour une qualité (post.ts : SCALE, RATIO_CAP, bloom, MSAA, FXAA). */
export interface PostQuality {
  /** Échelle du rendu interne par rapport au canvas (SCALE). */
  scale: number;
  /** Plafond du pixel ratio pris en compte (RATIO_CAP). */
  ratioCap: number;
  /** Bloom actif (bright pass + flou séparable) ; les cibles de bloom n'existent qu'au-dessus de « bas ». */
  bloom: boolean;
  /** Paires de flou gaussien H+V appliquées au bloom (bloomScale) : 2 en « haut », 1 en « moyen ». */
  bloomPasses: number;
  /** Échantillons MSAA de la cible HDR (0 = aucun). */
  msaa: number;
  /** FXAA à la passe de présentation (sinon copie directe). */
  fxaa: boolean;
}

export const POST_QUALITY: Record<QualityLevel, PostQuality> = {
  low: { scale: 0.55, ratioCap: 1, bloom: false, bloomPasses: 0, msaa: 0, fxaa: true },
  medium: { scale: 0.8, ratioCap: 1.25, bloom: true, bloomPasses: 1, msaa: 0, fxaa: true },
  high: { scale: 1, ratioCap: 2, bloom: true, bloomPasses: 2, msaa: 4, fxaa: false },
};

export interface ChapterAmbience {
  key: string;
  title: string;
  /** Lumière ambiante (couleur + intensité). */
  ambient: number;
  ambientInt: number;
  /** Lumière hémisphérique ciel / sol. */
  hemiSky: number;
  hemiGround: number;
  hemiInt: number;
  /** Soleil directionnel (couleur, intensité, direction relative au joueur). */
  dirColor: number;
  dirInt: number;
  dirPos: [number, number, number];
  /** Contre-jour coloré du chapitre (lumière d'appoint opposée au soleil, sans ombre). */
  rimColor: number;
  rimInt: number;
  rimPos: [number, number, number];
  /** Lampe de casque du joueur. */
  lampColor: number;
  lampInt: number;
  /** Brouillard exponentiel et couleur de fond. */
  fog: number;
  fogDensity: number;
  bg: number;
  /** Dôme céleste : zénith, horizon, nadir, œil/soleil, direction, étoiles. */
  domeTop: number;
  domeHorizon: number;
  domeBottom: number;
  domeSun: number;
  domeSunDir: [number, number, number];
  domeStars: number;
  /** Particules d'air du chapitre (poussière, braises, cendres) : couleur, taille, vitesse de montée (négatif = retombe). */
  airColor: number;
  airSize: number;
  airRise: number;
  /** v1.46 : famille unique de particules d'air du chapitre (braises montantes, poussière en suspension, moucherons de cuivre). */
  airKind: 'embers' | 'dust' | 'midges';
  /** Environnement PBR réfléchi par les métaux (PMREM). */
  envSky: number;
  envGround: number;
  envAccent: number;
  /** Étalonnage de la passe de composition. */
  mood: PostMood;
}

export const CHAPTER_AMBIENCE: ChapterAmbience[] = [
  {
    key: 'prelude',
    title: 'AUBE DE ROUILLE',
    ambient: 0xa8b4c8,
    ambientInt: 0.76,
    hemiSky: 0xffd8b8,
    hemiGround: 0x4a2414,
    hemiInt: 0.83,
    dirColor: 0xffb070,
    dirInt: 0.68,
    dirPos: [-0.5, 0.8, 0.35],
    rimColor: 0xff5a2a,
    rimInt: 0.4,
    rimPos: [0.6, 0.35, -0.7],
    lampColor: 0xffd8b0,
    lampInt: 12,
    fog: 0x1c1210,
    fogDensity: 0.010,
    bg: 0x120c0b,
    domeTop: 0x1b2440,
    domeHorizon: 0xd8663a,
    domeBottom: 0x1a0d0a,
    domeSun: 0xffa050,
    domeSunDir: [-0.5, 0.14, -0.85],
    domeStars: 0.55,
    airColor: 0xffa24a,
    airSize: 0.078,
    airRise: 0.62,
    airKind: 'embers',
    envSky: 0xd86a3a,
    envGround: 0x1a0f0a,
    envAccent: 0xff7a40,
    mood: {
      tint: [1.05, 0.98, 0.92],
      exposure: 0.84,
      lift: [0.008, 0.004, 0.0],
      contrast: 1.15,
      saturation: 1.13,
      bloom: 0.52,
      bloomThreshold: 0.82,
      vignette: 0.64,
      grain: 0.04,
      scan: 0.14,
      aberration: 0.0009,
      shadowTint: [0.92, 0.96, 1.08],
      highTint: [1.09, 1.0, 0.9],
      bloomTint: [1.0, 0.82, 0.62],
      streak: 0.1,
      curve: 0.2,
    },
  },
  {
    key: 'coffre',
    title: 'HEURE BLEUE',
    ambient: 0x8fa8c8,
    ambientInt: 0.71,
    hemiSky: 0xbcd8ff,
    hemiGround: 0x2a3040,
    hemiInt: 0.8,
    dirColor: 0x9ac8ff,
    dirInt: 0.68,
    dirPos: [0.5, 0.82, 0.4],
    rimColor: 0x4ab8ff,
    rimInt: 0.4,
    rimPos: [-0.55, 0.3, -0.75],
    lampColor: 0xd8e8ff,
    lampInt: 11.5,
    fog: 0x0a121c,
    fogDensity: 0.011,
    bg: 0x070c14,
    domeTop: 0x081226,
    domeHorizon: 0x2a6a9a,
    domeBottom: 0x05080f,
    domeSun: 0x9ae0ff,
    domeSunDir: [0.45, 0.32, -0.8],
    domeStars: 0.9,
    airColor: 0xbfe0ff,
    airSize: 0.085,
    airRise: -0.12,
    airKind: 'dust',
    envSky: 0x3a7ab0,
    envGround: 0x0a1018,
    envAccent: 0xffc050,
    mood: {
      tint: [0.94, 1.0, 1.08],
      exposure: 0.86,
      lift: [0.0, 0.004, 0.012],
      contrast: 1.16,
      saturation: 1.14,
      bloom: 0.48,
      bloomThreshold: 0.84,
      vignette: 0.66,
      grain: 0.035,
      scan: 0.15,
      aberration: 0.0009,
      shadowTint: [0.88, 0.97, 1.12],
      highTint: [1.04, 1.02, 0.98],
      bloomTint: [0.72, 0.88, 1.0],
      streak: 0.12,
      curve: 0.18,
    },
  },
  {
    key: 'fournaise',
    title: 'CŒUR DE BRAISE',
    ambient: 0xc89a88,
    ambientInt: 0.73,
    hemiSky: 0xffb080,
    hemiGround: 0x601808,
    hemiInt: 0.88,
    dirColor: 0xff9040,
    dirInt: 0.83,
    dirPos: [-0.3, 0.9, 0.2],
    rimColor: 0xff3a10,
    rimInt: 0.42,
    rimPos: [0.5, 0.3, -0.8],
    lampColor: 0xffc888,
    lampInt: 12.5,
    fog: 0x2a0c06,
    fogDensity: 0.013,
    bg: 0x1a0604,
    domeTop: 0x20080a,
    domeHorizon: 0xff5a1a,
    domeBottom: 0x2a0804,
    domeSun: 0xffd060,
    domeSunDir: [0.2, 0.1, -0.9],
    domeStars: 0.25,
    airColor: 0xff9238,
    airSize: 0.086,
    airRise: 0.8,
    airKind: 'embers',
    envSky: 0xff6a2a,
    envGround: 0x2a0a04,
    envAccent: 0xffd040,
    mood: {
      tint: [1.08, 0.95, 0.86],
      exposure: 0.88,
      lift: [0.012, 0.002, 0.0],
      contrast: 1.16,
      saturation: 1.15,
      bloom: 0.58,
      bloomThreshold: 0.79,
      vignette: 0.62,
      grain: 0.045,
      scan: 0.13,
      aberration: 0.001,
      shadowTint: [0.96, 0.9, 1.02],
      highTint: [1.12, 0.96, 0.82],
      bloomTint: [1.0, 0.66, 0.38],
      streak: 0.1,
      curve: 0.22,
    },
  },
  {
    key: 'abime',
    title: 'NÉANT VIOLET',
    // v1.81 — passe visuelle de l'ambiance de L'ABÎME (chapitre 4, index 3) : plus de contraste et de lumière sans rien retirer.
    ambient: 0x9a90d0,
    ambientInt: 0.78,
    hemiSky: 0xb29aff,
    hemiGround: 0x170b30,
    hemiInt: 0.86,
    dirColor: 0xa48cff,
    dirInt: 0.86,
    dirPos: [0.3, 0.8, -0.4],
    rimColor: 0x5cf6e2,
    rimInt: 0.5,
    rimPos: [-0.6, 0.3, -0.7],
    lampColor: 0xd8ccff,
    lampInt: 17,
    fog: 0x0c0618,
    fogDensity: 0.012,
    bg: 0x080412,
    domeTop: 0x0a0620,
    domeHorizon: 0x5a2a9a,
    domeBottom: 0x06030e,
    domeSun: 0x50f0d8,
    domeSunDir: [-0.3, 0.25, -0.85],
    domeStars: 1.1,
    airColor: 0xcfc0ee,
    airSize: 0.048,
    airRise: 0.015,
    airKind: 'dust',
    envSky: 0x6a3ac0,
    envGround: 0x0a0618,
    envAccent: 0x45f0d0,
    mood: {
      tint: [0.98, 0.94, 1.1],
      exposure: 0.86,
      lift: [0.004, 0.001, 0.012],
      contrast: 1.26,
      saturation: 1.2,
      bloom: 0.6,
      bloomThreshold: 0.82,
      vignette: 0.7,
      grain: 0.04,
      scan: 0.16,
      aberration: 0.001,
      shadowTint: [0.88, 0.9, 1.14],
      highTint: [1.08, 0.98, 1.02],
      bloomTint: [0.8, 0.66, 1.0],
      streak: 0.12,
      curve: 0.2,
    },
  },
  {
    key: 'pantheon',
    title: 'AURORE D’IVOIRE',
    ambient: 0xd8c8b0,
    ambientInt: 0.77,
    hemiSky: 0xfff0d8,
    hemiGround: 0x50402a,
    hemiInt: 0.96,
    dirColor: 0xffe0b0,
    dirInt: 0.76,
    dirPos: [-0.4, 0.85, 0.3],
    rimColor: 0x6aa8ff,
    rimInt: 0.36,
    rimPos: [0.6, 0.4, -0.65],
    lampColor: 0xffe8c8,
    lampInt: 15,
    fog: 0x1a140e,
    fogDensity: 0.009,
    bg: 0x120e0a,
    domeTop: 0x1a2448,
    domeHorizon: 0xffc870,
    domeBottom: 0x1a1208,
    domeSun: 0xfff0c0,
    domeSunDir: [0.35, 0.2, -0.9],
    domeStars: 0.5,
    airColor: 0xfff0cc,
    airSize: 0.052,
    airRise: 0.02,
    airKind: 'dust',
    envSky: 0xffd080,
    envGround: 0x1a140c,
    envAccent: 0xffe6a8,
    mood: {
      tint: [1.06, 1.0, 0.92],
      exposure: 0.8,
      lift: [0.01, 0.006, 0.0],
      contrast: 1.15,
      saturation: 1.15,
      bloom: 0.52,
      bloomThreshold: 0.82,
      vignette: 0.6,
      grain: 0.035,
      scan: 0.12,
      aberration: 0.0009,
      shadowTint: [0.94, 0.98, 1.08],
      highTint: [1.08, 1.02, 0.9],
      bloomTint: [1.0, 0.9, 0.7],
      streak: 0.08,
      curve: 0.16,
    },
  },
  {
    key: 'machine',
    title: 'CŒUR DE CUIVRE',
    ambient: 0x9ac0c0,
    ambientInt: 0.76,
    hemiSky: 0xffd8a8,
    hemiGround: 0x0c3034,
    hemiInt: 0.9,
    dirColor: 0xffb070,
    dirInt: 0.78,
    dirPos: [0.35, 0.9, -0.25],
    rimColor: 0x5af0e0,
    rimInt: 0.4,
    rimPos: [0.55, 0.35, -0.8],
    lampColor: 0xd8fff4,
    lampInt: 15,
    fog: 0x0a2226,
    fogDensity: 0.011,
    bg: 0x061418,
    domeTop: 0x041a20,
    domeHorizon: 0xff9a50,
    domeBottom: 0x041216,
    domeSun: 0x5af0e0,
    domeSunDir: [-0.3, 0.28, -0.9],
    domeStars: 1.0,
    airColor: 0xe8a55a,
    airSize: 0.058,
    airRise: 0.16,
    airKind: 'midges',
    envSky: 0xff9a50,
    envGround: 0x082226,
    envAccent: 0x5af0e0,
    mood: {
      tint: [1.04, 1.0, 0.94],
      exposure: 0.86,
      lift: [0.004, 0.01, 0.01],
      contrast: 1.18,
      saturation: 1.17,
      bloom: 0.6,
      bloomThreshold: 0.81,
      vignette: 0.64,
      grain: 0.04,
      scan: 0.14,
      aberration: 0.001,
      shadowTint: [0.9, 0.98, 1.08],
      highTint: [1.1, 1.0, 0.88],
      bloomTint: [1.0, 0.78, 0.52],
      streak: 0.13,
      curve: 0.2,
    },
  },
  {
    key: 'cuivre',
    title: 'SEUIL DE CUIVRE',
    ambient: 0xb8a88c,
    ambientInt: 0.75,
    hemiSky: 0xffc080,
    hemiGround: 0x102e2a,
    hemiInt: 0.85,
    dirColor: 0xffa860,
    dirInt: 0.8,
    dirPos: [-0.35, 0.88, 0.3],
    rimColor: 0x7dffc8,
    rimInt: 0.4,
    rimPos: [-0.55, 0.35, -0.75],
    lampColor: 0xffe6c0,
    lampInt: 14,
    fog: 0x1c120c,
    fogDensity: 0.012,
    bg: 0x120b08,
    domeTop: 0x160c18,
    domeHorizon: 0xd87a3a,
    domeBottom: 0x120a08,
    domeSun: 0x7dffc8,
    domeSunDir: [0.3, 0.24, -0.9],
    domeStars: 0.45,
    airColor: 0xd8964c,
    airSize: 0.06,
    airRise: 0.18,
    airKind: 'midges',
    envSky: 0xd87a3a,
    envGround: 0x120a08,
    envAccent: 0x7dffc8,
    mood: {
      tint: [1.08, 0.99, 0.9],
      exposure: 0.87,
      lift: [0.012, 0.006, 0.0],
      contrast: 1.17,
      saturation: 1.16,
      bloom: 0.58,
      bloomThreshold: 0.81,
      vignette: 0.64,
      grain: 0.042,
      scan: 0.14,
      aberration: 0.001,
      shadowTint: [0.92, 0.98, 1.06],
      highTint: [1.1, 1.0, 0.88],
      bloomTint: [0.75, 1.0, 0.92],
      streak: 0.11,
      curve: 0.2,
    },
  },
  // v1.47 (lot 3) — deux ambiances de plus pour les chapitres 1 à 4 (index 7 et 8) : une aube de
  // cuivre froide (ciel vert-de-gris, horizon de cuivre, contre-jour cyan) et une nuit de braises
  // étouffées (nuit étoilée, fumée dense, braises lentes, exposition basse).
  {
    key: 'aube-cuivre',
    title: 'AUBE DE CUIVRE',
    ambient: 0x9cc4bc,
    ambientInt: 0.7,
    hemiSky: 0xd8a078,
    hemiGround: 0x10262a,
    hemiInt: 0.78,
    dirColor: 0xe89a64,
    dirInt: 0.62,
    dirPos: [-0.72, 0.5, 0.3],
    rimColor: 0x4fe0c8,
    rimInt: 0.52,
    rimPos: [0.66, 0.4, -0.66],
    lampColor: 0xffe2c4,
    lampInt: 12,
    fog: 0x10282a,
    fogDensity: 0.014,
    bg: 0x0a1a1c,
    domeTop: 0x0e3240,
    domeHorizon: 0xe08a5a,
    domeBottom: 0x0c1a1c,
    domeSun: 0xffc890,
    domeSunDir: [-0.62, 0.1, -0.78],
    domeStars: 0.28,
    airColor: 0xbfe8dc,
    airSize: 0.05,
    airRise: 0.14,
    airKind: 'dust',
    envSky: 0xe08a5a,
    envGround: 0x0c1c1e,
    envAccent: 0x4fe0c8,
    mood: {
      tint: [0.94, 1.03, 1.02],
      exposure: 0.86,
      lift: [0.0, 0.008, 0.01],
      contrast: 1.16,
      saturation: 1.04,
      bloom: 0.54,
      bloomThreshold: 0.82,
      vignette: 0.66,
      grain: 0.038,
      scan: 0.14,
      aberration: 0.0009,
      shadowTint: [0.86, 1.02, 1.1],
      highTint: [1.12, 1.02, 0.9],
      bloomTint: [0.7, 1.0, 0.95],
      streak: 0.1,
      curve: 0.2,
    },
  },
  {
    key: 'braises-eteintes',
    title: 'NUIT DE BRAISES ÉTOUFFÉES',
    ambient: 0x8a7c86,
    ambientInt: 0.58,
    hemiSky: 0xa86a5a,
    hemiGround: 0x140c0c,
    hemiInt: 0.62,
    dirColor: 0xb86848,
    dirInt: 0.5,
    dirPos: [0.3, 0.62, 0.72],
    rimColor: 0xff5a2a,
    rimInt: 0.36,
    rimPos: [-0.34, 0.5, -0.8],
    lampColor: 0xffcf9c,
    lampInt: 14,
    fog: 0x1c1112,
    fogDensity: 0.019,
    bg: 0x100a0c,
    domeTop: 0x0c0812,
    domeHorizon: 0x6a2a18,
    domeBottom: 0x0a0708,
    domeSun: 0xd85a30,
    domeSunDir: [0.26, 0.08, -0.94],
    domeStars: 0.85,
    airColor: 0xff7a3a,
    airSize: 0.085,
    airRise: 0.24,
    airKind: 'embers',
    envSky: 0x5a2418,
    envGround: 0x0a0808,
    envAccent: 0xff6a34,
    mood: {
      tint: [1.04, 0.94, 0.92],
      exposure: 0.74,
      lift: [0.012, 0.004, 0.006],
      contrast: 1.24,
      saturation: 0.9,
      bloom: 0.6,
      bloomThreshold: 0.86,
      vignette: 0.8,
      grain: 0.06,
      scan: 0.16,
      aberration: 0.0011,
      shadowTint: [0.9, 0.94, 1.12],
      highTint: [1.14, 0.96, 0.86],
      bloomTint: [1.0, 0.6, 0.4],
      streak: 0.08,
      curve: 0.22,
    },
  },
  // v1.50 — dixième ambiance, propre au chapitre 7 (index 9) : un reflux de cuivre vert-de-gris —
  // brume dense et froide (0x0e2622, densité 0,017), horizon de patine (0x3a9a86), soleil de cuivre
  // pâle, contre-jour cuivré chaud (0xffa050) opposé au soleil, exposition basse et vignette marquée.
  // Appliquée aux niveaux du lot du chapitre 7 (slots 2 et 9 : 7-03 et 7-10) par ambienceIndexForLevel.
  {
    key: 'reflux-cuivre',
    title: 'REFLUX DE CUIVRE',
    ambient: 0x88b0a8,
    ambientInt: 0.68,
    hemiSky: 0x9ad8c4,
    hemiGround: 0x1a140c,
    hemiInt: 0.8,
    dirColor: 0xffc080,
    dirInt: 0.66,
    dirPos: [0.45, 0.8, 0.35],
    rimColor: 0xffa050,
    rimInt: 0.5,
    rimPos: [-0.6, 0.35, -0.72],
    lampColor: 0xffe6c8,
    lampInt: 14,
    fog: 0x0e2622,
    fogDensity: 0.017,
    bg: 0x081614,
    domeTop: 0x06222a,
    domeHorizon: 0x3a9a86,
    domeBottom: 0x081412,
    domeSun: 0xffc890,
    domeSunDir: [0.4, 0.12, -0.9],
    domeStars: 0.72,
    airColor: 0x9fe8cc,
    airSize: 0.062,
    airRise: 0.2,
    airKind: 'midges',
    envSky: 0x2a8a7a,
    envGround: 0x0a1614,
    envAccent: 0xffb060,
    mood: {
      tint: [0.92, 1.04, 1.0],
      exposure: 0.8,
      lift: [0.0, 0.008, 0.006],
      contrast: 1.2,
      saturation: 1.08,
      bloom: 0.56,
      bloomThreshold: 0.82,
      vignette: 0.72,
      grain: 0.05,
      scan: 0.15,
      aberration: 0.001,
      shadowTint: [0.86, 1.02, 1.1],
      highTint: [1.12, 1.02, 0.86],
      bloomTint: [0.7, 1.0, 0.9],
      streak: 0.12,
      curve: 0.22,
    },
  },
  // v1.83 — ONZIÈME AMBIANCE, propre au chapitre 6 LA MACHINE-MONDE (index 10) : « SALLE DES VOLANTS » — une halle de
  // machines en marche : ombres froides bleu-vert, hautes lumières de cuivre chaud, contre-jour turquoise plus franc,
  // contraste et saturation poussés, bloom un peu plus large à cœur cuivré, brume plus dense et plus bleue, plus d'étoiles
  // de poussière. Appliquée à tous les niveaux du chapitre 6 sauf la 6-06 (55), qui garde l'ambiance du chapitre.
  {
    key: 'salle-des-volants',
    title: 'SALLE DES VOLANTS',
    ambient: 0x7ea2b4,
    ambientInt: 0.62,
    hemiSky: 0x7ac8d8,
    hemiGround: 0x16120c,
    hemiInt: 0.74,
    dirColor: 0xffb668,
    dirInt: 0.8,
    dirPos: [0.42, 0.78, 0.46],
    rimColor: 0x4fe0e8,
    rimInt: 0.58,
    rimPos: [-0.56, 0.4, -0.72],
    lampColor: 0xffd9a8,
    lampInt: 15.5,
    fog: 0x0e2028,
    fogDensity: 0.0155,
    bg: 0x081018,
    domeTop: 0x06141e,
    domeHorizon: 0x2c6a7a,
    domeBottom: 0x081014,
    domeSun: 0xffc080,
    domeSunDir: [0.36, 0.14, -0.92],
    domeStars: 1.05,
    airColor: 0xffd49a,
    airSize: 0.072,
    airRise: 0.16,
    airKind: 'embers',
    envSky: 0x2a6a7a,
    envGround: 0x0c1016,
    envAccent: 0xffa850,
    mood: {
      tint: [0.96, 1.02, 1.04],
      exposure: 0.82,
      lift: [0.0, 0.008, 0.012],
      contrast: 1.24,
      saturation: 1.14,
      bloom: 0.62,
      bloomThreshold: 0.8,
      vignette: 0.72,
      grain: 0.046,
      scan: 0.14,
      aberration: 0.001,
      shadowTint: [0.82, 1.0, 1.16],
      highTint: [1.16, 1.02, 0.86],
      bloomTint: [1.0, 0.84, 0.62],
      streak: 0.14,
      curve: 0.24,
    },
  },
  // v1.83 — DOUZIÈME AMBIANCE, propre au chapitre 7 LA PORTE DE CUIVRE (index 11) : « SEUIL DE PATINE » — l'antichambre
  // de cuivre : brume verte de patine plus dense, hautes lumières chaudes de cuivre bruni, contre-jour vert-de-gris,
  // saturation et contraste plus marqués, bloom à cœur vert-de-gris, horizon bas et sableux. Appliquée à tous les niveaux
  // du chapitre 7 (ceux des slots 2 et 9 gardent REFLUX DE CUIVRE, index 9).
  {
    key: 'seuil-de-patne',
    title: 'SEUIL DE PATINE',
    ambient: 0x86b2a6,
    ambientInt: 0.64,
    hemiSky: 0x92d8bc,
    hemiGround: 0x1c140c,
    hemiInt: 0.76,
    dirColor: 0xffb46a,
    dirInt: 0.84,
    dirPos: [0.4, 0.74, 0.48],
    rimColor: 0x6affc8,
    rimInt: 0.56,
    rimPos: [-0.58, 0.36, -0.74],
    lampColor: 0xffe2b8,
    lampInt: 16,
    fog: 0x10241e,
    fogDensity: 0.019,
    bg: 0x081412,
    domeTop: 0x061c1c,
    domeHorizon: 0x3e8a6a,
    domeBottom: 0x081210,
    domeSun: 0xffc890,
    domeSunDir: [0.34, 0.1, -0.94],
    domeStars: 0.6,
    airColor: 0xb8f0d4,
    airSize: 0.06,
    airRise: 0.18,
    airKind: 'midges',
    envSky: 0x2a7a62,
    envGround: 0x0a1412,
    envAccent: 0xffa85c,
    mood: {
      tint: [0.94, 1.04, 0.98],
      exposure: 0.81,
      lift: [0.0, 0.01, 0.006],
      contrast: 1.23,
      saturation: 1.12,
      bloom: 0.6,
      bloomThreshold: 0.8,
      vignette: 0.76,
      grain: 0.05,
      scan: 0.15,
      aberration: 0.001,
      shadowTint: [0.84, 1.04, 1.06],
      highTint: [1.16, 1.02, 0.84],
      bloomTint: [0.78, 1.0, 0.84],
      streak: 0.13,
      curve: 0.24,
    },
  },
];

// Nombre d'ambiances historiques, une par chapitre jouable (le chapitre 7 réutilise « cuivre »).
export const CHAPTER_AMBIENCE_COUNT = 7;

export function ambienceForChapter(ch: number): ChapterAmbience {
  const idx = Math.max(0, Math.min(CHAPTER_AMBIENCE_COUNT - 1, Math.floor(ch)));
  return CHAPTER_AMBIENCE[idx]!;
}

// v1.47 (lot 3) — index d'ambiance d'un niveau : une partie des niveaux des chapitres 1 à 4 prend
// AUBE DE CUIVRE (7) ou NUIT DE BRAISES ÉTOUFFÉES (8) ; les autres gardent l'ambiance du chapitre.
// Les salles historiques (slot 0) gardent toujours l'ambiance de leur chapitre.
export function ambienceIndexForLevel(level: number): number {
  const lv = Math.max(0, Math.floor(level));
  const ch = Math.floor(lv / 10);
  const slot = lv % 10;
  if (slot !== 0) {
    if (ch === 0 && (slot === 3 || slot === 7)) return 7;
    if (ch === 1 && (slot === 2 || slot === 4 || slot === 7 || slot === 9)) return 7;
    if (ch === 2 && (slot === 2 || slot === 3 || slot === 5 || slot === 7 || slot === 9)) return 8;
    if (ch === 3 && (slot === 2 || slot === 6 || slot === 9)) return 8;
    // v1.50 : REFLUX DE CUIVRE (index 9), dixième ambiance, pour les niveaux du lot du chapitre 7.
    if (ch === 6 && (slot === 2 || slot === 9)) return 9;
  }
  // v1.83 : ambiances propres aux chapitres 6 LA MACHINE-MONDE (10, SALLE DES VOLANTS) et 7 LA PORTE DE CUIVRE (11, SEUIL DE PATINE).
  if (ch === 5 && lv !== 55) return 10;
  if (ch === 6) return 11;
  return Math.max(0, Math.min(CHAPTER_AMBIENCE_COUNT - 1, ch));
}
