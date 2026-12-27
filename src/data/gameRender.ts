// Rendu 3D, qualité graphique et ambiances de la v1.16, lus dans le module de jeu :
// game-src/src/game/engine/renderData.ts (POST_QUALITY, DEFAULT_MOOD, CHAPTER_AMBIENCE),
// settings.ts (QUALITY_OPTIONS, SETTING_LABELS, STORAGE_KEY, detectDefaultQuality),
// levels.ts (LEVELS_PER_CHAPTER, CHAPTERS), game.ts (applyQuality, applyAmbience),
// engine/post.ts, fx/fx.ts et level/level.ts (effets par qualité).

import {
  CHAPTER_AMBIENCE,
  CHAPTER_AMBIENCE_COUNT,
  DEFAULT_MOOD,
  POST_QUALITY,
  ambienceForChapter,
  type ChapterAmbience,
  type PostMood,
  type PostQuality,
  type QualityLevel,
} from '../../game-src/src/game/engine/renderData';
import { CHAPTERS, LEVELS_PER_CHAPTER } from '../../game-src/src/game/levels';
import { QUALITY_OPTIONS, SETTING_LABELS, STORAGE_KEY, detectDefaultQuality } from '../../game-src/src/game/settings';
import { GAME_VERSION } from '../../game-src/src/game/version';
import { GAME_LAYOUT_COUNT, GAME_LAYOUTS, GAME_LAYOUT_NAMES } from './gameLayouts';

export { CHAPTER_AMBIENCE, DEFAULT_MOOD, POST_QUALITY, ambienceForChapter };
export { GAME_LAYOUT_COUNT, GAME_LAYOUTS, GAME_LAYOUT_NAMES };
export type { ChapterAmbience, PostMood, PostQuality, QualityLevel };

/** Nombre affiché avec jusqu'à quatre décimales, virgule française (0,0009 ; 1,55). */
export const renderNumber = (value: number): string => String(Math.round(value * 10000) / 10000).replace('.', ',');

/** Version du module dont sont lus ces réglages. */
export const RENDER_VERSION = GAME_VERSION;
/** Libellé du réglage dans les options du jeu (settings.ts). */
export const QUALITY_SETTING_LABEL = SETTING_LABELS.quality;
/** Clé locale du réglage (settings.ts : bloodisfuel.settings.v1). */
export const QUALITY_STORAGE_KEY = STORAGE_KEY;
/** Qualité choisie par défaut sur l'appareil courant (detectDefaultQuality). */
export const QUALITY_DETECTED: QualityLevel = detectDefaultQuality();
/** Niveaux par chapitre (levels.ts) : le chapitre d'un niveau est Math.floor(niveau / 10). */
export const RENDER_LEVELS_PER_CHAPTER = LEVELS_PER_CHAPTER;

/** Règle de la détection automatique (settings.ts, detectDefaultQuality). */
export const QUALITY_DETECT_RULES: string[] = [
  'Mobile, tablette ou pointeur grossier (pointer: coarse) → BAS.',
  'Deux cœurs ou moins (hardwareConcurrency) ou 2 Go de mémoire ou moins (deviceMemory) → BAS.',
  'Sinon → MOYEN ; HAUT se choisit à la main dans les options.',
];

/**
 * Effets hors post-traitement pour une qualité, lus dans le jeu :
 * game.ts applyQuality (ombres, soleil ×1,55, environmentIntensity), fx.ts setQuality (particules,
 * lumières dynamiques coupées en bas), level.ts setQuality (reflets, ombres, décors lourds).
 */
export interface QualityEffects {
  /** Ombres portées (carte d'ombres, soleil, solides et décors). */
  shadows: boolean;
  /** Multiplicateur d'intensité du soleil directionnel (1,55 en haut, 1 sinon). */
  sunMul: number;
  /** Intensité de l'environnement PBR de la scène (scene.environmentIntensity). */
  sceneEnv: number;
  /** Reflets d'environnement des matériaux Standard du niveau (envMapIntensity). */
  levelEnv: number;
  /** Débit des particules (fx.ts qScale). */
  particles: number;
  /** Lumières dynamiques des explosions et tirs lourds. */
  dynamicLights: boolean;
  /** Décors lourds (arches, colonnes, câbles, bannières, débris) affichés. */
  heavyDeco: boolean;
}

export const QUALITY_EFFECTS: Record<QualityLevel, QualityEffects> = {
  low: { shadows: false, sunMul: 1, sceneEnv: 0.72, levelEnv: 0.6, particles: 0.5, dynamicLights: false, heavyDeco: false },
  medium: { shadows: false, sunMul: 1, sceneEnv: 0.72, levelEnv: 0.6, particles: 0.8, dynamicLights: true, heavyDeco: true },
  high: { shadows: true, sunMul: 1.55, sceneEnv: 1, levelEnv: 1, particles: 1, dynamicLights: true, heavyDeco: true },
};

export interface RenderQuality extends PostQuality {
  id: QualityLevel;
  /** Libellé affiché dans les options du jeu (BAS, MOYEN, HAUT). */
  label: string;
  effects: QualityEffects;
}

/** Les trois qualités, dans l'ordre des options du jeu (QUALITY_OPTIONS) avec leur post-traitement. */
export const RENDER_QUALITIES: RenderQuality[] = QUALITY_OPTIONS.map((option) => ({
  id: option.value,
  label: option.label,
  ...POST_QUALITY[option.value],
  effects: QUALITY_EFFECTS[option.value],
}));

/** Chaîne de post-traitement de post.ts, dans l'ordre des passes de render(). */
export const RENDER_PIPELINE: { id: string; title: string; text: string }[] = [
  {
    id: 'hdr',
    title: 'SCÈNE HDR',
    text: "La scène est rendue en linéaire dans une cible flottante (demi-flottant si le navigateur expose EXT_color_buffer_float ou EXT_color_buffer_half_float, sinon 8 bits), avec MSAA 4× en qualité HAUT.",
  },
  {
    id: 'bloom',
    title: 'BLOOM',
    text: "Bright pass au seuil de luminance du chapitre (bloomThreshold), puis flou gaussien séparable horizontal + vertical à mi-résolution : 1 paire en MOYEN, 2 paires en HAUT ; désactivé en BAS.",
  },
  {
    id: 'composite',
    title: 'COMPOSITION + ÉTALONNAGE',
    text: "Aberration chromatique radiale (renforcée par les dégâts), bloom ajouté avant le tone mapping, exposition et teinte du chapitre, tone mapping filmique ACES, gamma 1/2,2, contraste, saturation et lift, grain animé, scanlines CRT, vignette (et vignette rouge à bas PV), flash de dégâts et distorsion de chaleur (uHeat).",
  },
  {
    id: 'present',
    title: 'PRÉSENTATION',
    text: "FXAA en BAS et MOYEN ; en HAUT, copie directe : la cible HDR est déjà anticrénelée par le MSAA 4×.",
  },
];

/** Paramètres de l'étalonnage (PostMood) avec leur rôle et leur valeur par défaut (DEFAULT_MOOD). */
export const RENDER_MOOD_ROWS: { id: keyof PostMood; label: string; role: string; def: string }[] = [
  { id: 'exposure', label: 'EXPOSITION', role: 'Exposition globale avant le tone mapping.', def: renderNumber(DEFAULT_MOOD.exposure) },
  {
    id: 'tint',
    label: 'TEINTE',
    role: 'Multiplicateur de couleur linéaire appliqué avant le tone mapping.',
    def: DEFAULT_MOOD.tint.map(renderNumber).join(' / '),
  },
  {
    id: 'lift',
    label: 'LIFT',
    role: 'Ajout de couleur après étalonnage (lift), dans [0..1].',
    def: DEFAULT_MOOD.lift.map(renderNumber).join(' / '),
  },
  { id: 'contrast', label: 'CONTRASTE', role: 'Contraste autour du gris moyen (1 = neutre).', def: renderNumber(DEFAULT_MOOD.contrast) },
  { id: 'saturation', label: 'SATURATION', role: 'Saturation (1 = neutre, 0 = noir et blanc).', def: renderNumber(DEFAULT_MOOD.saturation) },
  { id: 'bloom', label: 'BLOOM', role: 'Force du halo ajouté avant le tone mapping (0 = aucun).', def: renderNumber(DEFAULT_MOOD.bloom) },
  { id: 'bloomThreshold', label: 'SEUIL DU BLOOM', role: 'Luminance au-delà de laquelle la scène rayonne.', def: renderNumber(DEFAULT_MOOD.bloomThreshold) },
  { id: 'vignette', label: 'VIGNETTE', role: 'Assombrissement des bords (0 à 1).', def: renderNumber(DEFAULT_MOOD.vignette) },
  { id: 'grain', label: 'GRAIN', role: 'Grain animé.', def: renderNumber(DEFAULT_MOOD.grain) },
  { id: 'scan', label: 'SCANLINES', role: 'Lignes CRT (0 = aucune).', def: renderNumber(DEFAULT_MOOD.scan) },
  { id: 'aberration', label: 'ABERRATION', role: "Aberration chromatique de base (fraction de l'écran).", def: renderNumber(DEFAULT_MOOD.aberration) },
  {
    id: 'shadowTint',
    label: 'VIRAGE OMBRES (v1.38)',
    role: 'Multiplicateur couleur des basses lumières, propre au chapitre.',
    def: DEFAULT_MOOD.shadowTint.map(renderNumber).join(' / '),
  },
  {
    id: 'highTint',
    label: 'VIRAGE HAUTES LUMIÈRES (v1.38)',
    role: 'Multiplicateur couleur des hautes lumières, propre au chapitre.',
    def: DEFAULT_MOOD.highTint.map(renderNumber).join(' / '),
  },
  {
    id: 'bloomTint',
    label: 'TEINTE DU HALO (v1.38)',
    role: 'Couleur du bloom et de la traînée anamorphique, propre au chapitre.',
    def: DEFAULT_MOOD.bloomTint.map(renderNumber).join(' / '),
  },
  { id: 'streak', label: 'TRAÎNÉE ANAMORPHIQUE (v1.38)', role: 'Traînée horizontale autour des hautes lumières (0 = aucune).', def: renderNumber(DEFAULT_MOOD.streak) },
  { id: 'curve', label: 'COURBE EN S (v1.38)', role: 'Courbe en S douce après le contraste (0 = aucune).', def: renderNumber(DEFAULT_MOOD.curve) },
];

const hex = (value: number): string => `#${value.toString(16).padStart(6, '0')}`;
const pad2 = (value: number): string => String(value).padStart(2, '0');

export interface RenderChapter {
  key: string;
  /** Numéro du chapitre (01 à 07). */
  num: string;
  /** Titre de l'ambiance (CHAPTER_AMBIENCE). */
  title: string;
  /** Nom du chapitre (levels.ts CHAPTERS). */
  chapterName: string;
  /** Codes des niveaux du chapitre (1-01 → 1-10). */
  codes: string;
  fogDensity: number;
  domeStars: number;
  exposure: number;
  contrast: number;
  saturation: number;
  bloom: number;
  bloomThreshold: number;
  vignette: number;
  grain: number;
  scan: number;
  aberration: number;
  swatch: { fog: string; zenith: string; horizon: string; sun: string };
}

const buildRenderChapter = (amb: ChapterAmbience, index: number): RenderChapter => {
  const chap = index + 1;
  return {
    key: amb.key,
    num: pad2(chap),
    title: amb.title,
    chapterName: CHAPTERS[index]?.name ?? '',
    codes: `${chap}-${pad2(1)} → ${chap}-${pad2(LEVELS_PER_CHAPTER)}`,
    fogDensity: amb.fogDensity,
    domeStars: amb.domeStars,
    exposure: amb.mood.exposure,
    contrast: amb.mood.contrast,
    saturation: amb.mood.saturation,
    bloom: amb.mood.bloom,
    bloomThreshold: amb.mood.bloomThreshold,
    vignette: amb.mood.vignette,
    grain: amb.mood.grain,
    scan: amb.mood.scan,
    aberration: amb.mood.aberration,
    swatch: {
      fog: hex(amb.fog),
      zenith: hex(amb.domeTop),
      horizon: hex(amb.domeHorizon),
      sun: hex(amb.domeSun),
    },
  };
};

/** Les sept ambiances de chapitre (CHAPTER_AMBIENCE, dont SEUIL DE CUIVRE au chapitre 7) avec le nom de leur chapitre et leur palette. */
export const RENDER_CHAPTERS: RenderChapter[] = CHAPTER_AMBIENCE.slice(0, CHAPTER_AMBIENCE_COUNT).map(buildRenderChapter);

/** Codes des niveaux qui prennent chaque ambiance neuve v1.47 (miroir de ambienceIndexForLevel dans renderData.ts). */
export const RENDER_EXTRA_LEVELS = ['1-04 · 1-08 · 2-03 · 2-05 · 2-08 · 2-10', '3-03 · 3-04 · 3-06 · 3-08 · 3-10 · 4-03 · 4-07 · 4-10'];

/** v1.47 (lot 3) — les deux ambiances neuves des chapitres 1 à 4 (index 7 et 8 de CHAPTER_AMBIENCE). */
export const RENDER_EXTRA_AMBIENCES: RenderChapter[] = CHAPTER_AMBIENCE.slice(CHAPTER_AMBIENCE_COUNT).map((amb, i) => ({
  ...buildRenderChapter(amb, 0),
  num: '1–4',
  chapterName: i === 0 ? 'CHAPITRES 1 À 2 · AUBE DE CUIVRE' : 'CHAPITRES 3 À 4 · BRAISES ÉTOUFFÉES',
  codes: RENDER_EXTRA_LEVELS[i] ?? '',
}));
