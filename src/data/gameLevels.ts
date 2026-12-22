// Table des 70 niveaux du module de jeu : chapitres, noms, boss, temps cible de l'épreuve
// Contre la montre et crâne d'or. Tout est lu dans game-src (levels.ts, bossRoster.ts,
// challenges.ts) ; aucun nom ni seuil n'est recopié à la main ici.

import { bossIdentityForLevel, type BossKind } from '../../game-src/src/game/bossRoster';
import { trialTargetTime } from '../../game-src/src/game/challenges';
import { CHAPTERS, LEVELS_PER_CHAPTER, LEVEL_META, levelHasSecret, secretVariantFor } from '../../game-src/src/game/levels';
import { bosses } from './bosses';

export const BOSS_ARCHETYPE_LABELS: Record<BossKind, string> = {
  boss: 'ANGE',
  warden: 'GARDIEN',
  hive: 'MÈRE DES LARVES',
  choir: 'CHŒUR',
  miser: 'AVARE',
  crucible: 'CREUSET',
  wyrm: 'WYRM',
  secret: 'BOSS SECRET',
  titan: 'TITAN',
  oracle: 'ORACLE',
  duelliste: 'DUELLISTE',
  inquisiteur: 'INQUISITEUR',
  horloge: 'HORLOGER',
  machine: 'CŒUR DE LA MACHINE',
  metamorphe: 'MÉTAMORPHE',
  invocateur: 'INVOCATEUR',
};

export interface GameLevelSecret {
  has: boolean;
  /** Variante réelle du secret (ou titre du secret historique). */
  label: string;
}

export interface GameLevelRow {
  index: number;
  code: string;
  name: string;
  subtitle: string;
  chapterId: number;
  chapterName: string;
  chapterSubtitle: string;
  chapterColor: string;
  bossName: string;
  bossSubtitle: string;
  bossKind: BossKind;
  bossArchetype: string;
  bossSlug: string;
  /** Ancre vers la fiche du boss : fiche du guide si elle existe, sinon fiche du boss du module. */
  bossHref: string;
  /** Temps cible de l'épreuve Contre la montre, en secondes (trialTargetTime). */
  speedTarget: number;
  secret: GameLevelSecret;
}

export interface GameBossSheet {
  slug: string;
  name: string;
  subtitle: string;
  kind: BossKind;
  archetype: string;
  levels: { code: string; name: string; index: number }[];
  chapters: string[];
  /** Fiche de boss du guide ULTRAKILL quand le nom correspond exactement (Gabriel, 5-10). */
  guideBossId?: string;
}

const hex = (color: number): string => `#${color.toString(16).padStart(6, '0')}`;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const SECRET_LABELS: Record<string, string> = {
  plateforme: 'Plateforme',
  hauteur: 'Nacelle en hauteur',
  cage: 'Cage scellée (3 sceaux dorés)',
  caisse: 'Caisse dorée (3 tirs de revolver)',
  engrenage: 'Engrenage doré (3 sceaux dorés)',
  porte: 'Herse de cuivre (3 sceaux dorés)',
};

// Le registre du Prélude et la nef du Panthéon sont les deux secrets historiques ;
// les 45 zones procédurales des chapitres 1 à 5 cachent un crâne d'or dans une des quatre variantes ;
// la Machine-Monde en cache cinq, dont un nouvel engrenage doré. La Porte de Cuivre en cache cinq
// aussi, dont un nouveau type de secret : la herse de cuivre.
function secretFor(index: number): GameLevelSecret {
  if (!levelHasSecret(index)) return { has: false, label: '—' };
  if (index === 0) return { has: true, label: 'Registre secret (couloir du Prélude)' };
  if (index === 40) return { has: true, label: 'Nef du Panthéon (plateforme latérale)' };
  return { has: true, label: SECRET_LABELS[secretVariantFor(index)] ?? 'Crâne d’or' };
}

const guideBossByName = new Map(bosses.map((boss) => [boss.name.toUpperCase(), boss.id]));
const slugByName = new Map<string, string>();
const nameBySlug = new Map<string, string>();

function bossSlugFor(name: string): string {
  const existing = slugByName.get(name);
  if (existing) return existing;
  const base = slugify(name) || 'boss';
  let slug = base;
  let suffix = 2;
  while (nameBySlug.has(slug) && nameBySlug.get(slug) !== name) {
    slug = `${base}-${suffix}`;
    suffix++;
  }
  slugByName.set(name, slug);
  nameBySlug.set(slug, name);
  return slug;
}

interface BuilderRow extends GameLevelRow {
  guideBossId?: string;
}

export const gameLevels: GameLevelRow[] = LEVEL_META.map((meta) => {
  const identity = bossIdentityForLevel(meta.index);
  const chapter = CHAPTERS[meta.chapter]!;
  const guideBossId = guideBossByName.get(identity.name.toUpperCase());
  const bossSlug = bossSlugFor(identity.name);
  const row: BuilderRow = {
    index: meta.index,
    code: meta.code,
    name: meta.name,
    subtitle: meta.subtitle,
    chapterId: chapter.id,
    chapterName: chapter.name,
    chapterSubtitle: chapter.subtitle,
    chapterColor: hex(chapter.color),
    bossName: identity.name,
    bossSubtitle: identity.subtitle,
    bossKind: identity.kind,
    bossArchetype: BOSS_ARCHETYPE_LABELS[identity.kind],
    bossSlug,
    bossHref: guideBossId ? `#boss-${guideBossId}` : `#sim-boss-${bossSlug}`,
    speedTarget: trialTargetTime(meta.index),
    secret: secretFor(meta.index),
    guideBossId,
  };
  return row;
});

const bossMap = new Map<string, GameBossSheet>();
for (const row of gameLevels as BuilderRow[]) {
  let sheet = bossMap.get(row.bossSlug);
  if (!sheet) {
    sheet = {
      slug: row.bossSlug,
      name: row.bossName,
      subtitle: row.bossSubtitle,
      kind: row.bossKind,
      archetype: row.bossArchetype,
      levels: [],
      chapters: [],
      guideBossId: row.guideBossId,
    };
    bossMap.set(row.bossSlug, sheet);
  }
  sheet.levels.push({ code: row.code, name: row.name, index: row.index });
  if (!sheet.chapters.includes(row.chapterName)) sheet.chapters.push(row.chapterName);
}

/** Les 70 fiches de boss du module (une par nom propre), dans l'ordre de la descente. */
export const gameBosses: GameBossSheet[] = Array.from(bossMap.values());

export const gameLevelStats = {
  total: gameLevels.length,
  chapters: CHAPTERS.length,
  bosses: gameBosses.length,
  goldenSkulls: gameLevels.filter((row) => row.secret.has).length,
  /** Crânes d'or cachés (hors registre secret du Prélude 1-01 et nef du Panthéon 5-01). */
  goldenSkullItems: gameLevels.filter((row) => row.secret.has && row.index % LEVELS_PER_CHAPTER !== 0).length,
  withoutSkull: gameLevels.filter((row) => !row.secret.has).map((row) => row.code),
  firstTarget: gameLevels[0]?.speedTarget ?? 0,
  lastTarget: gameLevels[gameLevels.length - 1]?.speedTarget ?? 0,
};
