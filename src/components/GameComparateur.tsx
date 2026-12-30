import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  COMPARATOR_GUARDIAN_CHAPTERS,
  COMPARATOR_GUARDIANS,
  COMPARATOR_LAYOUTS,
  COMPARATOR_LAYOUT_CHAPTERS,
  COMPARATOR_SOURCE,
  COMPARATOR_SPECIES,
  COMPARATOR_SPECIES_CHAPTERS,
  COMPARATOR_STATS,
  comparatorGuardianHaystack,
  comparatorLayoutHaystack,
  type ComparatorSpeciesRow,
} from '../data/gameComparateur';
import { ATTACK_TYPE_LABELS, type GuardianRow } from '../data/gameGuardians';
import type { LayoutRow } from '../data/layoutsIndex';
import { normalizeSearch } from '../data/search';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

type Tab = 'gardiens' | 'especes' | 'dispositions';
type Mark = 'max' | 'min' | null;
type ChapterFilter = 'all' | number;

const MAX = 4;
const DEFAULT_G = ['gouffre', 'massicot'];
const DEFAULT_S = ['seve', 'etoupe'];
const DEFAULT_D = ['cirque', 'reduit'];

const GUARDIAN_IDS = new Set(COMPARATOR_GUARDIANS.map((row) => row.id));
const SPECIES_IDS = new Set(COMPARATOR_SPECIES.map((row) => row.type));
const LAYOUT_IDS = new Set(COMPARATOR_LAYOUTS.map((row) => row.id));
const GUARDIANS_BY_ID = new Map(COMPARATOR_GUARDIANS.map((row) => [row.id, row]));
const SPECIES_BY_TYPE = new Map(COMPARATOR_SPECIES.map((row) => [row.type, row]));
const LAYOUTS_BY_ID = new Map(COMPARATOR_LAYOUTS.map((row) => [row.id, row]));

const fr = (value: number, digits: number): string => value.toFixed(digits).replace('.', ',');
const fmtSpeed = (value: number): string => `${fr(value, 1)} m/s`;
const fmtRadius = (value: number): string => `${fr(value, 2)} m`;
const fmtHeight = (value: number): string => `${fr(value, 2)} m`;
const fmtWindup = (value: number): string => (Number.isInteger(value) ? value.toFixed(1) : String(value)).replace('.', ',');

interface RawRow {
  key: string;
  label: string;
  texts: string[];
  /** Valeur numérique comparée ; null quand la ligne n’est pas comparable ou la valeur absente. */
  nums: (number | null)[];
  compare: boolean;
}

interface CompareRow {
  key: string;
  label: string;
  cells: { text: string; mark: Mark }[];
}

interface BoardItem {
  id: string;
  name: string;
  note: string;
}

/** Repère ▲ (valeur la plus haute) et ▼ (la plus basse) parmi la sélection, sans jugement. */
function withMarks(rows: RawRow[], count: number): CompareRow[] {
  return rows.map((row) => {
    const marks: Mark[] = row.texts.map(() => null);
    if (row.compare && count >= 2) {
      const defined = row.nums.filter((value): value is number => value !== null);
      if (defined.length >= 2) {
        const max = Math.max(...defined);
        const min = Math.min(...defined);
        if (max !== min) {
          row.nums.forEach((value, index) => {
            if (value === null) return;
            if (value === max) marks[index] = 'max';
            else if (value === min) marks[index] = 'min';
          });
        }
      }
    }
    return {
      key: row.key,
      label: row.label,
      cells: row.texts.map((text, index) => ({ text, mark: marks[index] })),
    };
  });
}

function guardianRows(rows: GuardianRow[]): CompareRow[] {
  const maxAttacks = Math.max(1, ...rows.map((row) => row.attacks.length));
  const raw: RawRow[] = [
    {
      key: 'chapter',
      label: 'CHAPITRE',
      texts: rows.map((row) => `CHAPITRE ${row.chapter} · ${row.chapterName}`),
      nums: rows.map(() => null),
      compare: false,
    },
    { key: 'level', label: 'NIVEAU', texts: rows.map((row) => row.levelLabel), nums: rows.map(() => null), compare: false },
    { key: 'hp', label: 'PV', texts: rows.map((row) => `${row.hp} PV`), nums: rows.map((row) => row.hp), compare: true },
    {
      key: 'attack-type',
      label: 'TYPE D’ATTAQUE',
      texts: rows.map((row) => row.attackTypeLabel),
      nums: rows.map(() => null),
      compare: false,
    },
    {
      key: 'reward',
      label: 'RÉCOMPENSE',
      texts: rows.map((row) => row.rewardText),
      nums: rows.map(() => null),
      compare: false,
    },
    {
      key: 'attack-count',
      label: 'NOMBRE D’ATTAQUES',
      texts: rows.map((row) => String(row.attacks.length)),
      nums: rows.map((row) => row.attacks.length),
      compare: true,
    },
  ];
  for (let index = 0; index < maxAttacks; index++) {
    const num = index + 1;
    raw.push({
      key: `attack-${num}-name`,
      label: `ATTAQUE ${num} — NOM`,
      texts: rows.map((row) => row.attacks[index]?.name ?? '—'),
      nums: rows.map(() => null),
      compare: false,
    });
    raw.push({
      key: `attack-${num}-windup`,
      label: `ATTAQUE ${num} — TÉLÉGRAPHE`,
      texts: rows.map((row) => (row.attacks[index] ? `${fmtWindup(row.attacks[index].windup)} s` : '—')),
      nums: rows.map((row) => (row.attacks[index] ? row.attacks[index].windup : null)),
      compare: true,
    });
    raw.push({
      key: `attack-${num}-damage`,
      label: `ATTAQUE ${num} — DÉGÂTS`,
      texts: rows.map((row) => (row.attacks[index] ? String(row.attacks[index].damage) : '—')),
      nums: rows.map((row) => (row.attacks[index] ? row.attacks[index].damage : null)),
      compare: true,
    });
  }
  return withMarks(raw, rows.length);
}

function speciesRows(rows: ComparatorSpeciesRow[]): CompareRow[] {
  const raw: RawRow[] = [
    { key: 'type', label: 'TYPE', texts: rows.map((row) => row.type), nums: rows.map(() => null), compare: false },
    { key: 'role', label: 'RÔLE', texts: rows.map((row) => row.role), nums: rows.map(() => null), compare: false },
    {
      key: 'chapter',
      label: 'CHAPITRE DE DÉBUT',
      texts: rows.map((row) => `CHAP. ${row.firstChapter} · ${row.firstName}`),
      nums: rows.map(() => null),
      compare: false,
    },
    { key: 'hp', label: 'PV', texts: rows.map((row) => `${row.hp} PV`), nums: rows.map((row) => row.hp), compare: true },
    {
      key: 'speed',
      label: 'VITESSE',
      texts: rows.map((row) => fmtSpeed(row.speed)),
      nums: rows.map((row) => row.speed),
      compare: true,
    },
    {
      key: 'radius',
      label: 'RAYON',
      texts: rows.map((row) => fmtRadius(row.radius)),
      nums: rows.map((row) => row.radius),
      compare: true,
    },
    {
      key: 'height',
      label: 'HAUTEUR',
      texts: rows.map((row) => fmtHeight(row.height)),
      nums: rows.map((row) => row.height),
      compare: true,
    },
    {
      key: 'points',
      label: 'POINTS',
      texts: rows.map((row) => `${row.points} pts`),
      nums: rows.map((row) => row.points),
      compare: true,
    },
    { key: 'heal', label: 'SOIN', texts: rows.map((row) => String(row.heal)), nums: rows.map((row) => row.heal), compare: true },
    {
      key: 'forced',
      label: 'NIVEAUX FORCÉS',
      texts: rows.map((row) => (row.forcedLevels.length > 0 ? row.forcedLevels.join(' · ') : 'AUCUN')),
      nums: rows.map((row) => row.forcedLevels.length),
      compare: true,
    },
  ];
  return withMarks(raw, rows.length);
}

function layoutRows(rows: LayoutRow[]): CompareRow[] {
  const raw: RawRow[] = [
    { key: 'id', label: 'ID TECHNIQUE', texts: rows.map((row) => row.id), nums: rows.map(() => null), compare: false },
    {
      key: 'chapter',
      label: 'CHAPITRE',
      texts: rows.map((row) =>
        row.chapters.length > 0
          ? row.chapters.map((chapter) => `CHAP. ${chapter.number} · ${chapter.name}`).join(' · ')
          : 'AUCUN NIVEAU',
      ),
      nums: rows.map(() => null),
      compare: false,
    },
    {
      key: 'level-count',
      label: 'NOMBRE DE NIVEAUX',
      texts: rows.map((row) => String(row.levels.length)),
      nums: rows.map((row) => row.levels.length),
      compare: true,
    },
    {
      key: 'levels',
      label: 'NIVEAUX',
      texts: rows.map((row) =>
        row.levels.length > 0 ? row.levels.map((level) => `${level.code} ${level.name}`).join(' · ') : 'AUCUN',
      ),
      nums: rows.map(() => null),
      compare: false,
    },
  ];
  return withMarks(raw, rows.length);
}

function validList(raw: string, ids: Set<string>): string[] {
  const out: string[] = [];
  for (const part of raw.split(',')) {
    const id = part.trim();
    if (id && ids.has(id) && !out.includes(id)) out.push(id);
    if (out.length >= MAX) break;
  }
  return out;
}

function readInitial(): { tab: Tab; guardians: string[]; species: string[]; layouts: string[] } {
  const fallback = {
    tab: 'gardiens' as Tab,
    guardians: DEFAULT_G.filter((id) => GUARDIAN_IDS.has(id)),
    species: DEFAULT_S.filter((id) => SPECIES_IDS.has(id)),
    layouts: DEFAULT_D.filter((id) => LAYOUT_IDS.has(id)),
  };
  if (typeof window === 'undefined') return fallback;
  const raw = new URLSearchParams(window.location.search).get('cmp');
  if (raw === null) return fallback;
  const cut = raw.indexOf(':');
  const tabRaw = cut >= 0 ? raw.slice(0, cut) : raw;
  const listRaw = cut >= 0 ? raw.slice(cut + 1) : '';
  const tab: Tab = tabRaw === 'especes' ? 'especes' : tabRaw === 'dispositions' ? 'dispositions' : 'gardiens';
  return {
    tab,
    guardians: tab === 'gardiens' ? validList(listRaw, GUARDIAN_IDS) : fallback.guardians,
    species: tab === 'especes' ? validList(listRaw, SPECIES_IDS) : fallback.species,
    layouts: tab === 'dispositions' ? validList(listRaw, LAYOUT_IDS) : fallback.layouts,
  };
}

function MarkSpan({ mark }: { mark: Mark }) {
  if (!mark) return null;
  return (
    <>
      <span className="cmp-mark" data-mark={mark} aria-hidden="true">
        {mark === 'max' ? '▲' : '▼'}
      </span>
      <span className="sr-only">{mark === 'max' ? ' (valeur la plus haute)' : ' (valeur la plus basse)'}</span>
    </>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
  testId,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  options: { value: string; label: string }[];
  testId: string;
}) {
  return (
    <label className="cmp-select" data-cmp-filter={testId}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function CompareBoard({
  items,
  rows,
  label,
}: {
  items: BoardItem[];
  rows: CompareRow[];
  label: string;
}) {
  return (
    <>
      <div
        className="cmp-board cmp-board--desktop"
        role="table"
        aria-label={label}
        data-cmp-columns={items.length}
        style={{ '--cmp-cols': items.length } as CSSProperties}
      >
        <div className="cmp-board__row cmp-board__row--head" role="row">
          <div className="cmp-board__label" role="columnheader">
            CRITÈRE
          </div>
          {items.map((item) => (
            <div className="cmp-board__col" role="columnheader" key={item.id}>
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </div>
          ))}
        </div>
        {rows.map((row) => (
          <div className="cmp-board__row" role="row" key={row.key} data-cmp-row={row.key}>
            <div className="cmp-board__label" role="rowheader">
              {row.label}
            </div>
            {row.cells.map((cell, index) => (
              <div
                className="cmp-board__cell"
                role="cell"
                key={items[index]?.id ?? index}
                data-mark={cell.mark ?? undefined}
              >
                <span className="cmp-board__value">{cell.text}</span>
                <MarkSpan mark={cell.mark} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="cmp-board--mobile">
        {items.map((item, index) => (
          <article className="cmp-mcard" key={item.id}>
            <header className="cmp-mcard__head">
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </header>
            <dl className="cmp-mcard__dl">
              {rows.map((row) => (
                <div key={row.key} data-mark={row.cells[index]?.mark ?? undefined}>
                  <dt>{row.label}</dt>
                  <dd>
                    <span>{row.cells[index]?.text ?? '—'}</span>
                    <MarkSpan mark={row.cells[index]?.mark ?? null} />
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}

/**
 * Comparateur (#comparateur) : 41 gardiens de salle, 145 espèces ou 58 dispositions de salle,
 * 2 à 4 fiches côte à côte. Chiffres lus dans game-src via src/data/gameGuardians.ts,
 * gameRoster.ts, gameSpeciesLevels.ts et gameLayouts.ts ; aucun jugement, seulement un
 * repère ▲ (plus haute) / ▼ (plus basse) parmi la sélection.
 */
export function GameComparateur() {
  const initial = useMemo(readInitial, []);
  const [tab, setTab] = useState<Tab>(initial.tab);
  const [selG, setSelG] = useState<string[]>(initial.guardians);
  const [selS, setSelS] = useState<string[]>(initial.species);
  const [selD, setSelD] = useState<string[]>(initial.layouts);

  const [gQuery, setGQuery] = useState('');
  const [gChapter, setGChapter] = useState<ChapterFilter>('all');
  const [gType, setGType] = useState('all');
  const [sQuery, setSQuery] = useState('');
  const [sChapter, setSChapter] = useState<ChapterFilter>('all');
  const [sType, setSType] = useState('all');
  const [dQuery, setDQuery] = useState('');
  const [dChapter, setDChapter] = useState<ChapterFilter>('all');

  const selected = tab === 'gardiens' ? selG : tab === 'especes' ? selS : selD;

  // Lien profond : ?cmp=gardiens:gouffre,massicot#comparateur (mis à jour tant que l’ancre est #comparateur).
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#comparateur') return;
    const params = new URLSearchParams(window.location.search);
    const value = `${tab}:${selected.join(',')}`;
    if (params.get('cmp') === value) return;
    params.set('cmp', value);
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}#comparateur`);
  }, [tab, selected]);

  const pickTab = (next: Tab): void => {
    setTab(next);
    audio.click();
  };

  const toggle = (id: string): void => {
    if (tab === 'gardiens') {
      setSelG((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < MAX ? [...prev, id] : prev));
    } else if (tab === 'especes') {
      setSelS((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < MAX ? [...prev, id] : prev));
    } else {
      setSelD((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : prev.length < MAX ? [...prev, id] : prev));
    }
    audio.click();
  };

  const clearSelection = (): void => {
    if (tab === 'gardiens') setSelG([]);
    else if (tab === 'especes') setSelS([]);
    else setSelD([]);
    audio.click();
  };

  const guardianList = useMemo(() => {
    const needle = normalizeSearch(gQuery.trim());
    return COMPARATOR_GUARDIANS.filter((row) => {
      if (gChapter !== 'all' && row.chapter !== gChapter) return false;
      if (gType !== 'all' && row.attackType !== gType) return false;
      if (!needle) return true;
      return normalizeSearch(comparatorGuardianHaystack(row)).includes(needle);
    });
  }, [gQuery, gChapter, gType]);

  const speciesList = useMemo(() => {
    const needle = normalizeSearch(sQuery.trim());
    return COMPARATOR_SPECIES.filter((row) => {
      if (sChapter !== 'all' && !row.chapters.includes(sChapter)) return false;
      if (sType !== 'all' && row.combat !== sType) return false;
      if (!needle) return true;
      return normalizeSearch(row.haystack).includes(needle);
    });
  }, [sQuery, sChapter, sType]);

  const layoutList = useMemo(() => {
    const needle = normalizeSearch(dQuery.trim());
    return COMPARATOR_LAYOUTS.filter((row) => {
      if (dChapter !== 'all' && !row.chapters.some((chapter) => chapter.id === dChapter)) return false;
      if (!needle) return true;
      return normalizeSearch(comparatorLayoutHaystack(row)).includes(needle);
    });
  }, [dQuery, dChapter]);

  const selectedGuardians = selG.map((id) => GUARDIANS_BY_ID.get(id)).filter((row): row is GuardianRow => Boolean(row));
  const selectedSpecies = selS.map((type) => SPECIES_BY_TYPE.get(type)).filter((row): row is ComparatorSpeciesRow => Boolean(row));
  const selectedLayouts = selD.map((id) => LAYOUTS_BY_ID.get(id)).filter((row): row is LayoutRow => Boolean(row));

  const boardItems: BoardItem[] =
    tab === 'gardiens'
      ? selectedGuardians.map((row) => ({
          id: row.id,
          name: `N° ${String(row.order).padStart(2, '0')} — ${row.name}`,
          note: row.subtitle,
        }))
      : tab === 'especes'
        ? selectedSpecies.map((row) => ({ id: row.type, name: row.name, note: row.role }))
        : selectedLayouts.map((row) => ({
            id: row.id,
            name: row.name,
            note: `${row.levels.length} NIVEAU${row.levels.length > 1 ? 'X' : ''} · ${row.id}`,
          }));

  const rows =
    tab === 'gardiens'
      ? guardianRows(selectedGuardians)
      : tab === 'especes'
        ? speciesRows(selectedSpecies)
        : layoutRows(selectedLayouts);

  const total =
    tab === 'gardiens'
      ? COMPARATOR_STATS.guardians
      : tab === 'especes'
        ? COMPARATOR_STATS.species
        : COMPARATOR_STATS.layouts;
  const shown = tab === 'gardiens' ? guardianList.length : tab === 'especes' ? speciesList.length : layoutList.length;
  const noun = tab === 'gardiens' ? 'GARDIEN' : tab === 'especes' ? 'ESPÈCE' : 'DISPOSITION';
  const nounPlural = tab === 'gardiens' ? 'GARDIENS' : tab === 'especes' ? 'ESPÈCES' : 'DISPOSITIONS';

  const shareParams = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
  shareParams.set('cmp', `${tab}:${selected.join(',')}`);
  const shareHref = `?${shareParams.toString()}#comparateur`;

  return (
    <section id="comparateur" className="guide-section cmp" aria-labelledby="comparateur-title">
      <SectionHead
        id="comparateur"
        kicker={`08++++ // COMPARATEUR — ${COMPARATOR_STATS.guardians} GARDIENS DE SALLE, ${COMPARATOR_STATS.species} ESPÈCES, ${COMPARATOR_STATS.layouts} DISPOSITIONS`}
        title={
          <>
            COMPARATEUR,
            <br />
            <span className="is-blood">DEUX À QUATRE FICHES CÔTE À CÔTE, LES CHIFFRES SEULEMENT.</span>
          </>
        }
        intro={`Choisis 2 à 4 gardiens de salle, 2 à 4 espèces ou 2 à 4 dispositions de salle et lis leurs chiffres en colonnes. Les gardiens viennent de ROOM_BOSSES et LEVEL_META (bossData.ts, levels.ts) : chapitre affiché, niveau, PV, type d’attaque, récompense, attaques avec télégraphe et dégâts. Les espèces viennent de ENEMY_ROSTER (enemyRoster.ts) et des niveaux forcés de SPECIES_LEVELS : PV, vitesse, rayon, hauteur, points, soin. Les dispositions viennent de GAME_LAYOUTS (gameLayouts.ts, ${COMPARATOR_STATS.layouts} entrées lues dans roomLayoutFor) et de LEVEL_META : identifiant technique, chapitre, nombre de niveaux, niveaux où la disposition sort. Les attaques d’un gardien sont listées dans l’ordre de ROOM_BOSSES (bossData.ts). Un repère ▲ marque la valeur la plus haute et ▼ la plus basse parmi la sélection : aucun avis, aucun « meilleur ».`}
        tag="FAIT"
      />

      <p className="grn-note cmp__lead">
        Source : <code>{COMPARATOR_SOURCE}</code>. Liens profonds :{' '}
        <code>?cmp=gardiens:gouffre,massicot#comparateur</code>, <code>?cmp=especes:seve,etoupe#comparateur</code> ou{' '}
        <code>?cmp=dispositions:cirque,reduit#comparateur</code>, et une ancre par fiche (
        <code>#comparateur-gardien-&lt;id&gt;</code>, <code>#comparateur-espece-&lt;type&gt;</code>,{' '}
        <code>#comparateur-disposition-&lt;id&gt;</code>). Les fiches complètes sont dans{' '}
        <a href="#gardiens-salle" onClick={() => audio.click()}>
          LES {COMPARATOR_STATS.guardians} GARDIENS DE SALLE
        </a>
        ,{' '}
        <a href="#trouver-especes" onClick={() => audio.click()}>
          OÙ TROUVER CHAQUE ESPÈCE
        </a>{' '}
        et{' '}
        <a href="#dispositions" onClick={() => audio.click()}>
          LES {COMPARATOR_STATS.layouts} DISPOSITIONS DE SALLE
        </a>{' '}
        et les attaques nommées des gardiens dans{' '}
        <a href="#attaques" onClick={() => audio.click()}>
          LES ATTAQUES
        </a>
        .
      </p>

      <div className="cmp-tabs" role="group" aria-label="Choisir le type de fiches à comparer">
        <button
          type="button"
          className={`cmp-tab${tab === 'gardiens' ? ' is-active' : ''}`}
          aria-pressed={tab === 'gardiens'}
          onClick={() => pickTab('gardiens')}
          data-cmp-tab="gardiens"
        >
          GARDIENS DE SALLE <span>{COMPARATOR_STATS.guardians}</span>
        </button>
        <button
          type="button"
          className={`cmp-tab${tab === 'especes' ? ' is-active' : ''}`}
          aria-pressed={tab === 'especes'}
          onClick={() => pickTab('especes')}
          data-cmp-tab="especes"
        >
          ESPÈCES <span>{COMPARATOR_STATS.species}</span>
        </button>
        <button
          type="button"
          className={`cmp-tab${tab === 'dispositions' ? ' is-active' : ''}`}
          aria-pressed={tab === 'dispositions'}
          onClick={() => pickTab('dispositions')}
          data-cmp-tab="dispositions"
        >
          DISPOSITIONS <span>{COMPARATOR_STATS.layouts}</span>
        </button>
      </div>

      {tab === 'gardiens' ? (
        <>
          <div className="cmp-tools">
            <label className="search">
              <span className="sr-only">Rechercher un gardien de salle</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={gQuery}
                onChange={(event) => setGQuery(event.target.value)}
                placeholder="RECHERCHER UN GARDIEN (NOM, NIVEAU, ATTAQUE)…"
                autoComplete="off"
              />
              {gQuery ? (
                <button type="button" onClick={() => setGQuery('')} aria-label="Effacer la recherche">
                  ✕
                </button>
              ) : null}
            </label>
            <SelectFilter
              label="CHAPITRE"
              value={gChapter === 'all' ? 'all' : String(gChapter)}
              onChange={(next) => setGChapter(next === 'all' ? 'all' : Number(next))}
              testId="chapter"
              options={[
                { value: 'all', label: 'TOUS LES CHAPITRES' },
                ...COMPARATOR_GUARDIAN_CHAPTERS.map((chapter) => ({
                  value: String(chapter.number),
                  label: `CHAP. ${chapter.number} · ${chapter.name}`,
                })),
              ]}
            />
            <SelectFilter
              label="TYPE D’ATTAQUE"
              value={gType}
              onChange={setGType}
              testId="type"
              options={[
                { value: 'all', label: 'TOUS LES TYPES' },
                ...Object.entries(ATTACK_TYPE_LABELS).map(([value, label]) => ({ value, label: label.toUpperCase() })),
              ]}
            />
          </div>

          <p className="cmp__count" aria-live="polite" data-cmp-count={guardianList.length}>
            {shown} GARDIEN{shown > 1 ? 'S' : ''} AFFICHÉ{shown > 1 ? 'S' : ''} SUR {COMPARATOR_STATS.guardians} ·{' '}
            {selG.length}/{MAX} SÉLECTIONNÉ{selG.length > 1 ? 'S' : ''}
          </p>

          {guardianList.length > 0 ? (
            <ul className="cmp-list">
              {guardianList.map((row) => {
                const isSelected = selG.includes(row.id);
                const full = !isSelected && selG.length >= MAX;
                return (
                  <li className="cmp-item" id={`comparateur-gardien-${row.id}`} key={row.id} data-cmp-item={row.id}>
                    <div className="cmp-item__main">
                      <h4>
                        {String(row.order).padStart(2, '0')} — {row.name}
                      </h4>
                      <p className="cmp-item__meta">
                        CHAP. {row.chapter} · {row.chapterName} · {row.levelLabel}
                      </p>
                      <p className="cmp-item__stats">
                        {row.hp} PV · {row.attackTypeLabel} · {row.attacks.length} ATTAQUE{row.attacks.length > 1 ? 'S' : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      className={`cmp-toggle${isSelected ? ' is-selected' : ''}`}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected ? `Retirer ${row.name} de la comparaison` : `Ajouter ${row.name} à la comparaison`
                      }
                      title={full ? 'Maximum 4 fiches sélectionnées' : undefined}
                      disabled={full}
                      onClick={() => toggle(row.id)}
                      data-cmp-toggle={row.id}
                    >
                      {isSelected ? '✓' : '+'}
                    </button>
                    <a
                      className="cmp-item__anchor"
                      href={`#comparateur-gardien-${row.id}`}
                      aria-label={`Lien vers la fiche ${row.name} dans le comparateur`}
                      title="Lien vers cette fiche"
                    >
                      #
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="grn-note">
              AUCUN GARDIEN NE CORRESPOND À CES FILTRES. Efface la recherche ou choisis TOUS LES CHAPITRES et TOUS LES TYPES pour
              revoir les {COMPARATOR_STATS.guardians} gardiens de salle.
            </p>
          )}
        </>
      ) : tab === 'especes' ? (
        <>
          <div className="cmp-tools">
            <label className="search">
              <span className="sr-only">Rechercher une espèce</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={sQuery}
                onChange={(event) => setSQuery(event.target.value)}
                placeholder="RECHERCHER UNE ESPÈCE (NOM, TYPE, RÔLE)…"
                autoComplete="off"
              />
              {sQuery ? (
                <button type="button" onClick={() => setSQuery('')} aria-label="Effacer la recherche">
                  ✕
                </button>
              ) : null}
            </label>
            <SelectFilter
              label="CHAPITRE"
              value={sChapter === 'all' ? 'all' : String(sChapter)}
              onChange={(next) => setSChapter(next === 'all' ? 'all' : Number(next))}
              testId="chapter"
              options={[
                { value: 'all', label: 'TOUS LES CHAPITRES' },
                ...COMPARATOR_SPECIES_CHAPTERS.map((chapter) => ({
                  value: String(chapter.number),
                  label: `CHAP. ${chapter.number} · ${chapter.name}`,
                })),
              ]}
            />
            <SelectFilter
              label="TYPE"
              value={sType}
              onChange={setSType}
              testId="type"
              options={[
                { value: 'all', label: 'TOUS LES TYPES' },
                { value: 'contact', label: 'CONTACT (ranged = 0)' },
                { value: 'distance', label: 'À DISTANCE (ranged > 0)' },
              ]}
            />
          </div>

          <p className="cmp__count" aria-live="polite" data-cmp-count={speciesList.length}>
            {shown} ESPÈCE{shown > 1 ? 'S' : ''} AFFICHÉE{shown > 1 ? 'S' : ''} SUR {COMPARATOR_STATS.species} · {selS.length}/{MAX}{' '}
            SÉLECTIONNÉE{selS.length > 1 ? 'S' : ''}
          </p>

          {speciesList.length > 0 ? (
            <ul className="cmp-list">
              {speciesList.map((row) => {
                const isSelected = selS.includes(row.type);
                const full = !isSelected && selS.length >= MAX;
                return (
                  <li className="cmp-item" id={`comparateur-espece-${row.type}`} key={row.type} data-cmp-item={row.type}>
                    <div className="cmp-item__main">
                      <h4>{row.name}</h4>
                      <p className="cmp-item__meta">
                        {row.type} · {row.role}
                      </p>
                      <p className="cmp-item__stats">
                        {row.hp} PV · {fmtSpeed(row.speed)} · {row.points} pts ·{' '}
                        {row.forcedLevels.length > 0 ? `FORCÉ ${row.forcedLevels.join(' · ')}` : 'AUCUN NIVEAU FORCÉ'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className={`cmp-toggle${isSelected ? ' is-selected' : ''}`}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected ? `Retirer ${row.name} de la comparaison` : `Ajouter ${row.name} à la comparaison`
                      }
                      title={full ? 'Maximum 4 fiches sélectionnées' : undefined}
                      disabled={full}
                      onClick={() => toggle(row.type)}
                      data-cmp-toggle={row.type}
                    >
                      {isSelected ? '✓' : '+'}
                    </button>
                    <a
                      className="cmp-item__anchor"
                      href={`#comparateur-espece-${row.type}`}
                      aria-label={`Lien vers la fiche ${row.name} dans le comparateur`}
                      title="Lien vers cette fiche"
                    >
                      #
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="grn-note">
              AUCUNE ESPÈCE NE CORRESPOND À CES FILTRES. Efface la recherche ou choisis TOUS LES CHAPITRES et TOUS LES TYPES pour
              revoir les {COMPARATOR_STATS.species} espèces.
            </p>
          )}
        </>
      ) : (
        <>
          <div className="cmp-tools">
            <label className="search">
              <span className="sr-only">Rechercher une disposition de salle</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={dQuery}
                onChange={(event) => setDQuery(event.target.value)}
                placeholder="RECHERCHER UNE DISPOSITION (NOM, ID, NIVEAU)…"
                autoComplete="off"
              />
              {dQuery ? (
                <button type="button" onClick={() => setDQuery('')} aria-label="Effacer la recherche">
                  ✕
                </button>
              ) : null}
            </label>
            <SelectFilter
              label="CHAPITRE"
              value={dChapter === 'all' ? 'all' : String(dChapter)}
              onChange={(next) => setDChapter(next === 'all' ? 'all' : Number(next))}
              testId="chapter"
              options={[
                { value: 'all', label: 'TOUS LES CHAPITRES' },
                ...COMPARATOR_LAYOUT_CHAPTERS.map((chapter) => ({
                  value: String(chapter.number),
                  label: `CHAP. ${chapter.number} · ${chapter.name}`,
                })),
              ]}
            />
          </div>

          <p className="cmp__count" aria-live="polite" data-cmp-count={layoutList.length}>
            {shown} DISPOSITION{shown > 1 ? 'S' : ''} AFFICHÉE{shown > 1 ? 'S' : ''} SUR {COMPARATOR_STATS.layouts} ·{' '}
            {selD.length}/{MAX} SÉLECTIONNÉE{selD.length > 1 ? 'S' : ''}
          </p>

          {layoutList.length > 0 ? (
            <ul className="cmp-list">
              {layoutList.map((row) => {
                const isSelected = selD.includes(row.id);
                const full = !isSelected && selD.length >= MAX;
                return (
                  <li className="cmp-item" id={`comparateur-disposition-${row.id}`} key={row.id} data-cmp-item={row.id}>
                    <div className="cmp-item__main">
                      <h4>{row.name}</h4>
                      <p className="cmp-item__meta">
                        {row.id} ·{' '}
                        {row.chapters.length > 0
                          ? row.chapters.map((chapter) => `CHAP. ${chapter.number} · ${chapter.name}`).join(' · ')
                          : 'AUCUN NIVEAU'}
                      </p>
                      <p className="cmp-item__stats">
                        {row.levels.length} NIVEAU{row.levels.length > 1 ? 'X' : ''} ·{' '}
                        {row.levels.length > 0 ? row.levels.map((level) => level.code).join(' · ') : 'AUCUN'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className={`cmp-toggle${isSelected ? ' is-selected' : ''}`}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Retirer ${row.name} de la comparaison`
                          : `Ajouter ${row.name} à la comparaison`
                      }
                      title={full ? 'Maximum 4 fiches sélectionnées' : undefined}
                      disabled={full}
                      onClick={() => toggle(row.id)}
                      data-cmp-toggle={row.id}
                    >
                      {isSelected ? '✓' : '+'}
                    </button>
                    <a
                      className="cmp-item__anchor"
                      href={`#comparateur-disposition-${row.id}`}
                      aria-label={`Lien vers la fiche ${row.name} dans le comparateur`}
                      title="Lien vers cette fiche"
                    >
                      #
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="grn-note">
              AUCUNE DISPOSITION NE CORRESPOND À CES FILTRES. Efface la recherche ou choisis TOUS LES CHAPITRES pour revoir les{' '}
              {COMPARATOR_STATS.layouts} dispositions de salle.
            </p>
          )}
        </>
      )}

      <div className="cmp-result" aria-live="polite" data-cmp-selected={selected.length}>
        <div className="cmp-result__head">
          <div>
            <h3 className="cmp-result__title">
              COMPARAISON — {selected.length} {selected.length > 1 ? nounPlural : noun}
            </h3>
            <p className="cmp-result__legend">
              <span className="cmp-mark" data-mark="max" aria-hidden="true">
                ▲
              </span>{' '}
              VALEUR LA PLUS HAUTE ·{' '}
              <span className="cmp-mark" data-mark="min" aria-hidden="true">
                ▼
              </span>{' '}
              VALEUR LA PLUS BASSE — PARMI LA SÉLECTION SEULEMENT
            </p>
          </div>
          <div className="cmp-result__actions">
            {selected.length > 0 ? (
              <button type="button" className="cmp-clear" onClick={clearSelection}>
                TOUT DÉSÉLECTIONNER
              </button>
            ) : null}
            <a className="cmp-share" href={shareHref} data-cmp-share="">
              LIEN DE CETTE COMPARAISON
            </a>
          </div>
        </div>

        {selected.length === 0 ? (
          <p className="grn-note cmp-empty" data-cmp-empty="">
            AUCUNE FICHE SÉLECTIONNÉE. CHOISIS 2 À 4 {nounPlural} AVEC LE BOUTON + POUR LES COMPARER ; 4 AU MAXIMUM.
          </p>
        ) : (
          <>
            {selected.length === 1 ? (
              <p className="grn-note cmp-empty" data-cmp-empty="">
                UNE SEULE FICHE SÉLECTIONNÉE. CHOISIS-EN AU MOINS UNE DEUXIÈME (2 À 4) POUR COMPARER LES VALEURS ; LES REPÈRES ▲
                ET ▼ N’APPARAISSENT QU’À PARTIR DE DEUX.
              </p>
            ) : null}
            <CompareBoard
              items={boardItems}
              rows={rows}
              label={`Comparaison de ${selected.length} ${selected.length > 1 ? nounPlural.toLowerCase() : noun.toLowerCase()}`}
            />
          </>
        )}
      </div>
    </section>
  );
}
