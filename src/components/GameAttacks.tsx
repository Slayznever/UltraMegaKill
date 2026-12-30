import { useEffect, useMemo, useState } from 'react';
import {
  GAME_ATTACKS,
  GAME_ATTACKS_EXTREMES,
  GAME_ATTACKS_GUARDIANS,
  GAME_ATTACKS_SOURCE,
  GAME_ATTACKS_STATS,
  type GameAttackRow,
} from '../data/gameAttacks';
import { ATTACK_TYPE_LABELS } from '../data/gameGuardians';
import { normalizeSearch } from '../data/search';
import { parseHashId } from '../lib/deepLink';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

type SortKey = 'windup' | 'damage' | 'name';
type ChapterFilter = 'all' | number;
type TypeFilter = 'all' | string;

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'windup', label: 'TÉLÉGRAPHE (DÉCROISSANT)' },
  { id: 'damage', label: 'DÉGÂTS (DÉCROISSANT)' },
  { id: 'name', label: 'NOM (A → Z)' },
];

const ATTACK_IDS = new Set(GAME_ATTACKS.map((row) => row.slug));

const CHAPTERS = [...new Map(GAME_ATTACKS.map((row) => [row.chapter, row.chapterName])).entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([number, name]) => ({ number, name, count: GAME_ATTACKS.filter((row) => row.chapter === number).length }));

const TYPES = Object.keys(ATTACK_TYPE_LABELS).filter((type) => GAME_ATTACKS.some((row) => row.type === type));

const fmtWindup = (value: number): string => (Number.isInteger(value) ? value.toFixed(1) : String(value)).replace('.', ',');

const haystack = (row: GameAttackRow): string =>
  [
    row.name,
    row.text,
    row.ownerName,
    row.ownerId,
    row.levelCode,
    row.levelName,
    `chapitre ${row.chapter}`,
    row.chapterName,
    row.type,
    row.typeLabel,
    `télégraphe ${fmtWindup(row.windup)} s`,
    `${row.damage} dégâts`,
  ].join(' ');

const BY_CHAPTER = (a: GameAttackRow, b: GameAttackRow): number =>
  a.chapter - b.chapter || a.ownerOrder - b.ownerOrder || 0;

const SORTERS: Record<SortKey, (a: GameAttackRow, b: GameAttackRow) => number> = {
  windup: (a, b) => b.windup - a.windup || b.damage - a.damage || BY_CHAPTER(a, b),
  damage: (a, b) => b.damage - a.damage || b.windup - a.windup || BY_CHAPTER(a, b),
  name: (a, b) => a.name.localeCompare(b.name, 'fr') || BY_CHAPTER(a, b),
};

function ExtremeLinks({ rows }: { rows: typeof GAME_ATTACKS_EXTREMES.longest }) {
  return (
    <>
      {rows.map((row, index) => (
        <span key={row.slug}>
          {index > 0 ? ' · ' : ''}
          <a href={`#attaque-${row.slug}`} onClick={() => audio.click()}>
            {row.name} — {row.ownerName} ({row.levelCode} {row.levelName})
          </a>
        </span>
      ))}
    </>
  );
}

/**
 * Page « LES ATTAQUES » (#attaques) : les 70 attaques nommées des 41 gardiens de salle, lues
 * dans le tableau attacks de ROOM_BOSSES (bossData.ts). Tri par télégraphe, dégâts ou nom,
 * filtres par chapitre et par type, compteur, ancre #attaque-<slug> par attaque.
 * Les 70 boss de niveau n'ont pas de tableau attacks nommé de la même façon : aucune de leurs
 * attaques n'est inventée ni listée ici.
 */
export function GameAttacks() {
  const [sort, setSort] = useState<SortKey>('windup');
  const [chapter, setChapter] = useState<ChapterFilter>('all');
  const [type, setType] = useState<TypeFilter>('all');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<{ id: string; tick: number } | null>(null);

  // Lien profond #attaque-<slug> : efface filtres, tri par télégraphe et vise l'attaque.
  useEffect(() => {
    const apply = () => {
      const id = parseHashId(window.location.hash, 'attaque');
      if (!id || !ATTACK_IDS.has(id)) return;
      setQuery('');
      setChapter('all');
      setType('all');
      setSort('windup');
      setTarget((prev) => ({ id, tick: (prev?.tick ?? 0) + 1 }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    if (!target || window.location.hash !== `#attaque-${target.id}`) return;
    const row = document.getElementById(`attaque-${target.id}`);
    if (!row) return;
    const timer = window.setTimeout(() => {
      row.scrollIntoView({ behavior: 'instant', block: 'center' });
      row.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [target, query, chapter, type, sort]);

  const list = useMemo(() => {
    const needle = normalizeSearch(query.trim());
    return GAME_ATTACKS.filter((row) => {
      if (chapter !== 'all' && row.chapter !== chapter) return false;
      if (type !== 'all' && row.type !== type) return false;
      if (!needle) return true;
      return normalizeSearch(haystack(row)).includes(needle);
    }).sort(SORTERS[sort]);
  }, [chapter, type, query, sort]);

  const pickSort = (next: SortKey): void => {
    setSort(next);
    audio.click();
  };

  const reset = (): void => {
    setChapter('all');
    setType('all');
    setQuery('');
    audio.click();
  };

  const filtered = chapter !== 'all' || type !== 'all' || query.trim() !== '';
  const { total, guardians, levelBosses, levelBossAttacks, maxWindup, maxDamage } = GAME_ATTACKS_STATS;
  const chaptersWith = new Set(GAME_ATTACKS.map((row) => row.levelCode)).size;

  return (
    <section id="attaques" className="guide-section atk" aria-labelledby="attaques-title">
      <SectionHead
        id="attaques"
        kicker={`08+++++ // LES ATTAQUES — ${total} ATTAQUES DE GARDIENS DE SALLE, ${guardians} GARDIENS, ${levelBosses} BOSS DE NIVEAU RECENSÉS`}
        title={
          <>
            LES ATTAQUES,
            <br />
            <span className="is-blood">TOUTES CELLES QUE LE CODE NOMME, AVEC LEUR TÉLÉGRAPHE ET LEURS DÉGÂTS.</span>
          </>
        }
        intro={`Les ${total} attaques nommées des ${guardians} gardiens de salle, lues dans le tableau attacks de chaque entrée de ROOM_BOSSES (bossData.ts) : nom, gardien, chapitre et niveau, type d’attaque dominant du gardien (ATTACK_TYPE_LABELS), télégraphe en secondes, dégâts et texte de l’attaque. Aucune attaque inventée : seuls les noms, télégraphes, dégâts et textes qui existent dans le code sont écrits. Les ${levelBosses} boss de niveau n’ont pas de tableau attacks nommé de la même façon dans bossData.ts : ${levelBossAttacks} de leurs attaques n’est listée ici, et aucune n’est recopiée.`}
        tag="FAIT"
      />

      <p className="grn-note atk__lead">
        Source : <code>{GAME_ATTACKS_SOURCE}</code>. Chaque attaque a son ancre <code>#attaque-&lt;slug&gt;</code> (par
        exemple <code>#attaque-briseur-fendre</code> ou{' '}
        <a href="#attaque-hublot-le-jet-de-braises" onClick={() => audio.click()}>
          <code>#attaque-hublot-le-jet-de-braises</code>
        </a>
        ) et ouvre la fiche de son gardien (<code>#gardien-&lt;id&gt;</code>). Les chiffres se comparent deux à quatre dans
        le{' '}
        <a href="#comparateur" onClick={() => audio.click()}>
          COMPARATEUR
        </a>
        , les fiches complètes des gardiens sont dans{' '}
        <a href="#gardiens-salle" onClick={() => audio.click()}>
          LES {guardians} GARDIENS DE SALLE
        </a>{' '}
        et les types d’attaque dans{' '}
        <a href="#sim-boss-archetypes" onClick={() => audio.click()}>
          BOSS PAR TYPE D’ATTAQUE
        </a>
        .
      </p>

      <p
        className="atk__stats"
        data-atk-total={total}
        data-atk-guardians={guardians}
        data-atk-level-bosses={levelBosses}
        data-atk-level-boss-attacks={levelBossAttacks}
        data-atk-max-windup={maxWindup}
        data-atk-max-damage={maxDamage}
      >
        {total} ATTAQUES · {guardians} GARDIENS DE SALLE COUVERTS ({guardians}/{guardians}) · {levelBosses} BOSS DE NIVEAU,{' '}
        {levelBossAttacks} ATTAQUE NOMMÉE DE LA MÊME FAÇON · {CHAPTERS.length} CHAPITRES · {chaptersWith} NIVEAUX
      </p>

      <ul className="atk-keynums" aria-label="Les chiffres clés des attaques">
        <li className="atk-keynum atk-keynum--gold" data-atk-key="total">
          <b>{total}</b>
          <span>ATTAQUES NOMMÉES</span>
        </li>
        <li className="atk-keynum atk-keynum--copper" data-atk-key="guardians">
          <b>
            {guardians}/{guardians}
          </b>
          <span>GARDIENS DE SALLE COUVERTS</span>
        </li>
        <li className="atk-keynum atk-keynum--patina" data-atk-key="level-bosses">
          <b>{levelBossAttacks}</b>
          <span>ATTAQUE DE BOSS DE NIVEAU NOMMÉE DE LA MÊME FAÇON (SUR {levelBosses} BOSS)</span>
        </li>
        <li className="atk-keynum atk-keynum--red" data-atk-key="max-windup">
          <b>{fmtWindup(maxWindup)} s</b>
          <span>TÉLÉGRAPHE LE PLUS LONG</span>
        </li>
        <li className="atk-keynum atk-keynum--ivory" data-atk-key="max-damage">
          <b>{maxDamage}</b>
          <span>DÉGÂTS LES PLUS HAUTS</span>
        </li>
      </ul>

      <div className="atk-extremes">
        <p className="atk-extreme" data-atk-extreme="windup">
          <span>TÉLÉGRAPHE LE PLUS LONG — {fmtWindup(maxWindup)} s :</span>{' '}
          <ExtremeLinks rows={GAME_ATTACKS_EXTREMES.longest} />
        </p>
        <p className="atk-extreme" data-atk-extreme="damage">
          <span>DÉGÂTS LES PLUS HAUTS — {maxDamage} :</span>{' '}
          <ExtremeLinks rows={GAME_ATTACKS_EXTREMES.hardest} />
        </p>
      </div>

      <p className="grn-note atk__caveat" data-atk-level-boss-note="true">
        <b>LES {levelBosses} BOSS DE NIVEAU :</b> leurs attaques ne sont pas dans un tableau <code>attacks</code> nommé
        comme celui des gardiens de salle (nom, télégraphe, dégâts, texte). <code>bossData.ts</code> leur donne un motif
        d’archétype (<code>BOSS_PATTERNS</code> : FRAPPE SISMIQUE, SENTENCE DE FEU, DÉCRET RADIANT, DANSE DES LAMES,
        AIGUILLES DU TEMPS, SURCHARGE, MUE, APPEL DES PORTES, ASSAUT COMPLET) et un motif de phase 2 (
        <code>BOSS_SPECIALS</code>), sans télégraphe par attaque : ils restent décrits dans
        leurs fiches{' '}
        <a href="#niveaux-table" onClick={() => audio.click()}>
          TABLE DES NIVEAUX ET DES BOSS
        </a>{' '}
        et{' '}
        <a href="#sim-boss-archetypes" onClick={() => audio.click()}>
          BOSS PAR TYPE D’ATTAQUE
        </a>
        . Le type affiché pour une attaque est le <code>attackType</code> dominant de son gardien dans{' '}
        <code>bossData.ts</code> : <code>ROOM_BOSSES.attacks</code> ne porte pas de type par attaque.
      </p>

      <div className="atk-tools">
        <label className="search">
          <span className="sr-only">Rechercher une attaque</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UNE ATTAQUE, UN GARDIEN, UN NIVEAU…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <label className="atk-select" data-atk-filter="chapitre">
          <span>CHAPITRE</span>
          <select
            value={chapter === 'all' ? 'all' : String(chapter)}
            onChange={(event) => {
              setChapter(event.target.value === 'all' ? 'all' : Number(event.target.value));
              audio.click();
            }}
          >
            <option value="all">TOUS LES CHAPITRES ({total})</option>
            {CHAPTERS.map((item) => (
              <option key={item.number} value={String(item.number)}>
                CHAP. {item.number} · {item.name} ({item.count})
              </option>
            ))}
          </select>
        </label>
        <label className="atk-select" data-atk-filter="type">
          <span>TYPE D’ATTAQUE</span>
          <select
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              audio.click();
            }}
          >
            <option value="all">TOUS LES TYPES ({total})</option>
            {TYPES.map((item) => (
              <option key={item} value={item}>
                {ATTACK_TYPE_LABELS[item as keyof typeof ATTACK_TYPE_LABELS].toUpperCase()} (
                {GAME_ATTACKS.filter((row) => row.type === item).length})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="atk-sort" role="group" aria-label="Trier les attaques">
        {SORTS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={sort === option.id}
            className={sort === option.id ? 'is-active' : ''}
            onClick={() => pickSort(option.id)}
            data-atk-sort={option.id}
          >
            TRI : {option.label}
          </button>
        ))}
      </div>

      <p className="atk__count" aria-live="polite" data-atk-count={list.length}>
        {list.length} ATTAQUE{list.length > 1 ? 'S' : ''} AFFICHÉE{list.length > 1 ? 'S' : ''} SUR {total}
        {filtered ? (
          <>
            {' '}
            ·{' '}
            <button type="button" className="atk-reset" onClick={reset}>
              RÉINITIALISER LES FILTRES
            </button>
          </>
        ) : null}
      </p>

      {list.length > 0 ? (
        <div className="atk-table-wrap">
          <table className="atk-table">
            <caption className="sr-only">
              Les {total} attaques nommées des {guardians} gardiens de salle : nom, texte, gardien, chapitre et niveau,
              type d’attaque, télégraphe en secondes et dégâts
            </caption>
            <thead>
              <tr>
                <th scope="col">ATTAQUE</th>
                <th scope="col">LANCEUR</th>
                <th scope="col">CHAPITRE · NIVEAU</th>
                <th scope="col">TYPE</th>
                <th scope="col">TÉLÉGRAPHE</th>
                <th scope="col">DÉGÂTS</th>
              </tr>
            </thead>
            <tbody>
              {list.map((row) => (
                <tr
                  key={row.slug}
                  id={row.anchor}
                  data-attack={row.slug}
                  data-owner={row.ownerId}
                  data-chapter={row.chapter}
                  data-type={row.type}
                  data-windup={row.windup}
                  data-damage={row.damage}
                  tabIndex={-1}
                >
                  <th scope="row" data-label="ATTAQUE">
                    <span className="atk-name">
                      {row.name}
                      <a
                        className="atk-anchor"
                        href={`#${row.anchor}`}
                        aria-label={`Lien vers l’attaque ${row.name} de ${row.ownerName}`}
                        title="Lien vers cette attaque"
                        onClick={() => audio.click()}
                      >
                        #
                      </a>
                    </span>
                    <span className="atk-text">{row.text}</span>
                  </th>
                  <td data-label="LANCEUR">
                    <span className="atk-cell">
                      <a className="atk-owner" href={`#gardien-${row.ownerId}`} onClick={() => audio.click()}>
                        {row.ownerName}
                      </a>
                      <span className="atk-sub">
                        N° {String(row.ownerOrder).padStart(2, '0')} · GARDIEN DE SALLE
                      </span>
                    </span>
                  </td>
                  <td data-label="CHAPITRE · NIVEAU">
                    <span className="atk-cell">
                      <span className="atk-chapter">
                        CHAP. {row.chapter} · {row.chapterName}
                      </span>
                      <span className="atk-sub">
                        {row.levelCode} {row.levelName}
                      </span>
                    </span>
                  </td>
                  <td data-label="TYPE">
                    <span className="atk-cell">
                      <span className={`atk-type atk-type--${row.type}`}>{row.typeLabel}</span>
                    </span>
                  </td>
                  <td data-label="TÉLÉGRAPHE">
                    <span className="atk-cell">
                      <span className="atk-num">{fmtWindup(row.windup)} s</span>
                    </span>
                  </td>
                  <td data-label="DÉGÂTS">
                    <span className="atk-cell">
                      <span className="atk-num atk-num--damage">{row.damage}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="grn-note">
          AUCUNE ATTAQUE NE CORRESPOND À CES FILTRES. Efface la recherche ou choisis TOUS LES CHAPITRES et TOUS LES TYPES
          pour revoir les {total} attaques.
        </p>
      )}

      <p className="grn-note atk__foot">
        Répartition par gardien : {GAME_ATTACKS_GUARDIANS.map((row) => `${row.name} ${row.count}`).join(' · ')}. Somme :{' '}
        {GAME_ATTACKS_GUARDIANS.reduce((sum, row) => sum + row.count, 0)} attaques pour {GAME_ATTACKS_GUARDIANS.length}{' '}
        gardiens. Chaque ligne renvoie à la fiche du gardien dans{' '}
        <a href="#gardiens-salle" onClick={() => audio.click()}>
          LES {guardians} GARDIENS DE SALLE
        </a>
        .
      </p>
    </section>
  );
}
