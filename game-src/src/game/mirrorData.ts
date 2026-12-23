// MIROIR — données pures partagées entre le jeu et le guide du site (v1.15.0).
// Aucune dépendance Three.js ni DOM : libellés des états (AVANCE / RETARD / ÉGAL /
// HORS TRAJECTOIRE), couleurs, en-tête et taille d'échantillon du format de fantôme,
// catégories de records, duel contre le fantôme et portes du niveau.
// mirror.ts, chrono.ts, settings.ts, level.ts, hud.ts, fx/mirrorGhost.ts et game.ts
// lisent tous ce module, et le guide importe le même fichier au lieu de recopier.

/** Catégories de records : mêmes cartes séparées que les temps (normal, NG+, mutateurs). */
export type MirrorCategory = 'normal' | 'ngplus' | 'mut';

export const MIRROR_CATEGORIES: { id: MirrorCategory; label: string }[] = [
  { id: 'normal', label: 'NORMAL' },
  { id: 'ngplus', label: 'NG+' },
  { id: 'mut', label: 'MUTATEURS' },
];

export const MIRROR_CATEGORY_LABELS: Record<MirrorCategory, string> = {
  normal: 'NORMAL',
  ngplus: 'NG+',
  mut: 'MUTATEURS',
};

export function mirrorCategoryLabel(category: MirrorCategory): string {
  return MIRROR_CATEGORY_LABELS[category];
}

/** Format binaire compact des fantômes : base64 de BFG2 (en-tête + échantillons de 20 octets). */
export const MIRROR_FORMAT = {
  magic: 'BFG2',
  version: 2,
  /** En-tête : magic (4 octets) + version (1 octet) + cadence (1 octet). */
  headerBytes: 6,
  /** Un échantillon : dt uint16 (2) + x/y/z int32 cm (12) + yaw/pitch int16 ×10000 (4) + act (1) + fam (1). */
  sampleBytes: 20,
  /** Échantillons par seconde. */
  rate: 20,
  intervalMs: 50,
  /** Durée maximale enregistrée (secondes). */
  maxSeconds: 300,
  /** Nombre maximal d'échantillons : cadence × durée + l'échantillon final. */
  maxSamples: 300 * 20 + 1,
  /** Taille maximale en octets : en-tête + échantillons. */
  maxBytes: 6 + (300 * 20 + 1) * 20,
  /** Préfixe base64 de l'en-tête « BFG2 » (version 2 incluse) : filtre rapide des codes. */
  codePrefix: 'QkZHMg',
} as const;

/** États du bandeau MIROIR / DUEL. */
export type MirrorStateId = 'ahead' | 'behind' | 'even' | 'off';

export const MIRROR_STATE_LABELS: Record<MirrorStateId, string> = {
  ahead: 'AVANCE',
  behind: 'RETARD',
  even: 'ÉGAL',
  off: 'HORS TRAJECTOIRE',
};

/** Couleurs des états (bandeau MIROIR, duel, portes) — les mêmes que les classes CSS du HUD. */
export const MIRROR_STATE_COLORS = {
  ahead: '#8effa8',
  behind: '#ffb070',
  even: '#d8f6ff',
  off: '#d9b46a',
  hidden: '#a9b4bb',
} as const;

export type MirrorColorId = keyof typeof MIRROR_STATE_COLORS;

/** Écart en dessous duquel le joueur est à égalité avec le fantôme (secondes). */
export const MIRROR_EVEN_SECONDS = 0.05;
/** Écart maximal affiché (secondes) : au-delà, le texte reste borné. */
export const MIRROR_DELTA_CAP = 999;
/** Distance horizontale (mètres) au-delà de laquelle le joueur est hors de la trajectoire du fantôme. */
export const MIRROR_OFF_PATH_METERS = 10;
/** Demi-échelle de la barre du duel : ±3 s d'avance/retard. */
export const MIRROR_DUEL_SCALE_SECONDS = 3;

export interface MirrorDeltaInfo {
  /** « AVANCE +0,8 S », « RETARD −1,2 S » ou « ÉGAL ». */
  text: string;
  cls: 'ahead' | 'behind' | 'even';
}

/** Libellé d'avance/retard en secondes (0,1 s près), à partir des libellés partagés. */
export function mirrorDeltaInfo(delta: number): MirrorDeltaInfo {
  if (!Number.isFinite(delta) || Math.abs(delta) < MIRROR_EVEN_SECONDS) {
    return { text: MIRROR_STATE_LABELS.even, cls: 'even' };
  }
  const abs = Math.min(MIRROR_DELTA_CAP, Math.abs(delta));
  const txt = abs.toFixed(1).replace('.', ',');
  return delta > 0
    ? { text: `${MIRROR_STATE_LABELS.ahead} +${txt} S`, cls: 'ahead' }
    : { text: `${MIRROR_STATE_LABELS.behind} −${txt} S`, cls: 'behind' };
}

/** Classe et couleur d'un état complet (avec masquage et hors trajectoire). */
export function mirrorStateStyle(cls: 'ahead' | 'behind' | 'even' | 'off' | 'hidden'): { cls: string; color: string } {
  return { cls, color: MIRROR_STATE_COLORS[cls] };
}

/** Textes fixes du bandeau HUD. */
export const MIRROR_HUD = {
  ghostPrefix: '◆ MIROIR — ',
  duelPrefix: '◆ DUEL — ',
  hidden: 'FANTÔME MASQUÉ',
  rivalHidden: 'RIVAL MASQUÉ',
  hideLabel: 'MASQUER LE FANTÔME (H)',
  showLabel: 'AFFICHER LE FANTÔME (H)',
  doorPrefix: '◆ ',
  duelDoorTag: 'DUEL · ',
} as const;

export interface MirrorHudLine {
  text: string;
  cls: 'ahead' | 'behind' | 'even' | 'off' | 'hidden';
  color: string;
}

/** Ligne du bandeau HUD : « ◆ MIROIR — … » ou « ◆ DUEL — … ». */
export function mirrorHudText(
  delta: number,
  opts: { hidden?: boolean; offPath?: boolean; duel?: boolean } = {},
): MirrorHudLine {
  const prefix = opts.duel ? MIRROR_HUD.duelPrefix : MIRROR_HUD.ghostPrefix;
  if (opts.hidden) {
    return {
      text: `${prefix}${opts.duel ? MIRROR_HUD.rivalHidden : MIRROR_HUD.hidden}`,
      cls: 'hidden',
      color: MIRROR_STATE_COLORS.hidden,
    };
  }
  if (opts.offPath) {
    return {
      text: `${prefix}${MIRROR_STATE_LABELS.off}`,
      cls: 'off',
      color: MIRROR_STATE_COLORS.off,
    };
  }
  const info = mirrorDeltaInfo(delta);
  return { text: `${prefix}${info.text}`, cls: info.cls, color: MIRROR_STATE_COLORS[info.cls] };
}

/** Bandeau d'écart affiché au franchissement d'une porte du niveau. */
export function mirrorDoorText(label: string, delta: number, duel = false): MirrorHudLine {
  const info = mirrorDeltaInfo(delta);
  const tag = duel ? MIRROR_HUD.duelDoorTag : '';
  return {
    text: `${MIRROR_HUD.doorPrefix}${tag}${label} — ${info.text}`,
    cls: info.cls,
    color: MIRROR_STATE_COLORS[info.cls],
  };
}

/** Palette du fantôme MIROIR (bleu glacé) et du rival du DUEL (orange chaud). */
export const MIRROR_GHOST_COLORS = {
  body: '#8fe4ff',
  head: '#d8f6ff',
  visor: '#ffffff',
  ring: '#8fe4ff',
} as const;

export const MIRROR_RIVAL_COLORS = {
  body: '#ff7a52',
  head: '#ffd2b8',
  visor: '#fff0dc',
  ring: '#ff9a4a',
} as const;

export type MirrorGhostPalette = typeof MIRROR_GHOST_COLORS | typeof MIRROR_RIVAL_COLORS;

/** Couleurs de l'arme tenue par le fantôme, par famille (0..6) ; l'indice 7 = bras. */
export const MIRROR_FAMILY_COLORS: string[] = [
  '#ff6a5a',
  '#ffb050',
  '#ffe070',
  '#7ad8ff',
  '#ff8a3a',
  '#b08cff',
  '#e0904a',
  '#ffc8b0',
];

/** Paramètres du DUEL contre le fantôme (option de la pause). */
export const MIRROR_DUEL = {
  title: 'DUEL',
  rival: 'RIVAL',
  /** Échelle de la barre : ±3 s autour de l'égalité. */
  scaleSeconds: MIRROR_DUEL_SCALE_SECONDS,
  barLeft: 'RETARD',
  barCenter: 'RIVAL',
  barRight: 'AVANCE',
  /** Libellé du bouton de pause : « DUEL CONTRE LE FANTÔME · NORMAL — ACTIVÉ ». */
  optionBase: 'DUEL CONTRE LE FANTÔME',
  optionOn: 'ACTIVÉ',
  optionOff: 'DÉSACTIVÉ',
  toastOn: 'DUEL CONTRE LE FANTÔME — ACTIVÉ · LE FANTÔME DEVIENT TON RIVAL',
  toastOff: 'DUEL CONTRE LE FANTÔME — DÉSACTIVÉ',
  /** Durée d'affichage du bandeau d'écart à une porte (secondes). */
  doorDuration: 4.5,
  /** Tolérance latérale autour de l'embrasure pour valider un franchissement (mètres). */
  doorMargin: 2.5,
} as const;

/** Libellé du bouton DUEL de la pause, avec la catégorie de fantôme concernée. */
export function mirrorDuelOptionLabel(duel: boolean, category: MirrorCategory): string {
  return `${MIRROR_DUEL.optionBase} · ${MIRROR_CATEGORY_LABELS[category]} — ${duel ? MIRROR_DUEL.optionOn : MIRROR_DUEL.optionOff}`;
}

/** Titre de la barre du duel (infobulle / aria-label). */
export function mirrorDuelBarLabel(delta: number, hidden = false, offPath = false): string {
  return mirrorHudText(delta, { duel: true, hidden, offPath }).text;
}

/** Noms des portes franchies dans un niveau, dans l'ordre de la progression. */
export const MIRROR_DOOR_LABELS = {
  sas: 'PORTE DU SAS',
  arene: 'PORTE DE L’ARÈNE',
  boss: 'PORTE DU BOSS',
  scellee: 'PORTE SCELLÉE',
} as const;

export type MirrorDoorId = keyof typeof MIRROR_DOOR_LABELS;

/** Emplacement d'une porte : plan (x, z) et demi-largeur de l'embrasure. */
export interface MirrorDoorDef {
  id: MirrorDoorId;
  label: string;
  x: number;
  z: number;
  halfWidth: number;
}

/** Messages du MIROIR (toasts et note de fin), partagés avec le guide. */
export const MIRROR_MESSAGES = {
  ghostSaved: 'FANTÔME MIROIR ENREGISTRÉ',
  ghostUpdated: 'FANTÔME MIROIR MIS À JOUR',
  ghostNotSaved: 'FANTÔME MIROIR NON SAUVEGARDÉ (STOCKAGE PLEIN)',
  hidden: 'FANTÔME MIROIR MASQUÉ',
  shown: 'FANTÔME MIROIR AFFICHÉ',
  doorNotePrefix: 'ÉCARTS AUX PORTES',
  chronoReplay: 'REJOUER LE FANTÔME',
  chronoNoGhost: 'FANTÔME INDISPONIBLE',
} as const;
