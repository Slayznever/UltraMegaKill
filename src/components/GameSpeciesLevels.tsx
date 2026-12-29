import { useEffect, useMemo, useState } from 'react';
import { ROSTER_CHAPTER_NAMES } from '../data/gameRoster';
import { SPECIES_LEVELS, SPECIES_LEVELS_SOURCE, SPECIES_LEVELS_STATS, type SpeciesLevelRow } from '../data/gameSpeciesLevels';
import { normalizeSearch } from '../data/search';
import { parseHashId } from '../lib/deepLink';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

const CHAPTERS = ROSTER_CHAPTER_NAMES.map((name, index) => ({ id: index + 1, name }));
const HARD_SOURCE_LABELS: Record<string, string> = {
  HANDCRAFTED_SPAWNS: 'ZONE HISTORIQUE (HANDCRAFTED_SPAWNS)',
  HARDCODED_EXTRAS: 'HARDCODED_EXTRAS',
};
const ROWS_BY_TYPE = new Map(SPECIES_LEVELS.map((row) => [row.type, row]));

const inChapter = (codes: string[], chapter: number): boolean => codes.some((code) => code.startsWith(`${chapter}-`));
const touchesChapter = (row: SpeciesLevelRow, chapter: number): boolean =>
  inChapter(row.forcedLevels, chapter) ||
  inChapter(row.hardLevels, chapter) ||
  inChapter(row.poolLevels, chapter) ||
  inChapter(row.spawnLevels, chapter);

function Levels({ codes }: { codes: string[] }) {
  return (
    <span className="gsl-card__levels">
      {codes.join(' · ')}
    </span>
  );
}

function SpeciesCard({ row }: { row: SpeciesLevelRow }) {
  const forcedWithoutSpawn = row.forcedLevels.filter((code) => !row.spawnLevels.includes(code));
  const hardLabel = row.hardSources.map((source) => HARD_SOURCE_LABELS[source] ?? source).join(' + ');
  const noKnown =
    row.forcedLevels.length === 0 &&
    row.hardLevels.length === 0 &&
    row.poolLevels.length === 0 &&
    row.spawnLevels.length === 0 &&
    row.survivalWave === 0;

  return (
    <li
      className="gsl-card"
      id={`espece-${row.type}`}
      data-type={row.type}
      data-hp={row.hp}
      data-forced={row.forcedLevels.length}
      data-pool={row.poolLevels.length}
      data-spawn={row.spawnLevels.length}
      data-survival={row.survivalWave}
      tabIndex={-1}
    >
      <header className="gsl-card__head">
        <h3>{row.name}</h3>
        <span className="gsl-card__hp">{row.hp} PV</span>
      </header>
      {noKnown ? (
        <p className="gsl-card__note">
          AUCUN PLACEMENT CONNU DANS LE CODE : ni carte forcée, ni présence en dur, ni pool de niveau, ni Survie.
        </p>
      ) : (
        <dl className="gsl-card__dl">
          <div data-gsl="forced">
            <dt>PLACEMENT FORCÉ (CARTE V14x_FORCED, level.ts)</dt>
            <dd>
              {row.forcedLevels.length > 0 ? (
                <>
                  <Levels codes={row.forcedLevels} />
                  {forcedWithoutSpawn.length > 0 ? (
                    <span className="gsl-card__note">
                      {' '}
                      — dont {forcedWithoutSpawn.join(', ')} : ce niveau ne produit aucune apparition réelle (generatedSpawns rend une liste vide pour le premier niveau des chapitres 5 à 7).
                    </span>
                  ) : null}
                </>
              ) : (
                'aucun placement forcé dans le code'
              )}
            </dd>
          </div>
          {row.hardLevels.length > 0 ? (
            <div data-gsl="hard">
              <dt>POSÉ EN DUR — {hardLabel}</dt>
              <dd>
                <Levels codes={row.hardLevels} />
              </dd>
            </div>
          ) : null}
          <div data-gsl="pool">
            <dt>APPARITIONS DE NIVEAU (POOL DU CHAPITRE ET DU PALIER)</dt>
            <dd>
              {row.poolLevels.length > 0 ? (
                <Levels codes={row.poolLevels} />
              ) : row.spawnLevels.length > 0 ? (
                'aucun pool : remplacement d’un ennemi par tirage (voir la liste réelle)'
              ) : (
                'aucun pool de niveau dans le code'
              )}
            </dd>
          </div>
          <div data-gsl="spawn">
            <dt>LISTE RÉELLE (SPAWNSFORLEVEL, LISTE TIRÉE PAR LE CODE)</dt>
            <dd>
              {row.spawnLevels.length > 0 ? (
                <Levels codes={row.spawnLevels} />
              ) : (
                'aucune apparition dans la liste réelle tirée par le code'
              )}
            </dd>
          </div>
          <div data-gsl="survival">
            <dt>SURVIE (survivalPool, game.ts)</dt>
            <dd>
              {row.survivalWave > 0
                ? `dès la vague ${row.survivalWave}`
                : 'n’apparaît pas en Survie dans survivalPool'}
            </dd>
          </div>
        </dl>
      )}
      <p className="gsl-card__links">
        <a href="#bestiaire" onClick={() => audio.click()}>
          BESTIAIRE
        </a>{' '}
        ·{' '}
        <a href="#sim-roster" onClick={() => audio.click()}>
          BESTIAIRE DU MODULE (ROSTER)
        </a>
      </p>
    </li>
  );
}

/**
 * Section « OÙ TROUVER CHAQUE ESPÈCE » : les 124 espèces du jeu (enemyRoster.ts), leurs points de vie
 * et, pour chacune, les niveaux lus dans game-src (placement forcé, présence en dur, pool de niveau,
 * liste réelle tirée par spawnsForLevel) et la vague de Survie (survivalPool). Filtres par chapitre
 * et par espèce ; liens profonds #espece-<type>.
 */
export function GameSpeciesLevels() {
  const [chapter, setChapter] = useState<'all' | number>('all');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<{ type: string; tick: number } | null>(null);

  // Deep links: #espece-<type> clears the filters, reveals the card and lands on it.
  useEffect(() => {
    const apply = () => {
      const type = parseHashId(window.location.hash, 'espece');
      if (!type || !ROWS_BY_TYPE.has(type)) return;
      setQuery('');
      setChapter('all');
      setTarget((prev) => ({ type, tick: (prev?.tick ?? 0) + 1 }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    if (!target || query.trim() || chapter !== 'all') return;
    const card = document.getElementById(`espece-${target.type}`);
    if (!card) return;
    const timer = window.setTimeout(() => {
      card.scrollIntoView({ behavior: 'instant', block: 'center' });
      card.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [target, query, chapter]);

  const chapterCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const chapterInfo of CHAPTERS) {
      counts[chapterInfo.id] = SPECIES_LEVELS.filter((row) => touchesChapter(row, chapterInfo.id)).length;
    }
    return counts;
  }, []);

  const list = useMemo(() => {
    const needle = normalizeSearch(query.trim());
    return SPECIES_LEVELS
      .filter((row) => chapter === 'all' || touchesChapter(row, chapter))
      .filter((row) => !needle || normalizeSearch(`${row.name} ${row.type}`).includes(needle));
  }, [chapter, query]);

  const pick = (next: 'all' | number): void => {
    setChapter(next);
    audio.click();
  };

  return (
    <section id="trouver-especes" className="guide-section gsl" aria-labelledby="trouver-especes-title">
      <SectionHead
        id="trouver-especes"
        kicker="08+ // OÙ TROUVER CHAQUE ESPÈCE"
        title={
          <>
            CHAQUE ESPÈCE,
            <br />
            <span className="is-blood">SES NIVEAUX ET SA VAGUE DE SURVIE.</span>
          </>
        }
        intro={`Où trouver chacune des ${SPECIES_LEVELS_STATS.total} espèces du jeu, lue dans game-src (${SPECIES_LEVELS_SOURCE}) : points de vie, placement forcé, présence en dur, apparitions de niveau et première vague de la Survie. Rien n’est deviné : quand une espèce n’a pas de placement dans le code, la fiche l’écrit.`}
        tag="FAIT"
      />

      <p className="grn-note gsl__lead">
        LECTURE DES COLONNES. <b>Placement forcé</b> : niveaux où une carte V14x_FORCED de level.ts impose l’espèce à un emplacement fixe.
        <b> Posé en dur</b> : listes fixes de game.ts (HANDCRAFTED_SPAWNS pour les zones historiques 1-01 à 4-01, HARDCODED_EXTRAS pour les présences ajoutées hors pool).
        <b> Apparitions de niveau (pool)</b> : niveaux dont le pool de chapitre et de palier (CHAPTER_POOLS, après les ajouts des vagues) contient l’espèce ; un premier niveau de chapitre (1-01, 2-01, …, 7-01) n’a pas de pool.
        <b> Liste réelle</b> : niveaux dont la liste tirée par spawnsForLevel (generatedSpawns + listes fixes) contient l’espèce au moins une fois ; cette liste est déterministe par niveau.
        <b> Survie</b> : première vague où survivalPool (game.ts) inclut l’espèce. Écart relevé dans game-src : le champ survivalWave d’enemyRoster.ts diffère de survivalPool pour 11 espèces historiques (filth, stray, schism, streetcleaner, malicious, cerberus, soldier, drone, guepe, ballista, tisseur) ; c’est survivalPool qui est lu ici. Voir aussi le{' '}
        <a href="#bestiaire" onClick={() => audio.click()}>
          BESTIAIRE
        </a>{' '}
        et le{' '}
        <a href="#sim-roster" onClick={() => audio.click()}>
          BESTIAIRE DU MODULE (ROSTER)
        </a>
        .
      </p>

      <p className="gsl__stats" data-gsl-total={SPECIES_LEVELS_STATS.total}>
        {SPECIES_LEVELS_STATS.total} ESPÈCES · {SPECIES_LEVELS_STATS.withForced} AVEC PLACEMENT FORCÉ · {SPECIES_LEVELS_STATS.withHard} POSÉES EN DUR ·{' '}
        {SPECIES_LEVELS_STATS.withPool} AVEC POOL DE NIVEAU · {SPECIES_LEVELS_STATS.withSpawn} DANS LA LISTE RÉELLE · {SPECIES_LEVELS_STATS.withSurvival} EN SURVIE · AUCUN PLACEMENT CONNU : {SPECIES_LEVELS_STATS.noKnownPlacement}
      </p>

      <div className="gsl__tools">
        <label className="search">
          <span className="sr-only">Rechercher une espèce</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UNE ESPÈCE (NOM OU TYPE)…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <div className="filters filters--small gro__filters gsl__filters" role="group" aria-label="Filtrer par chapitre">
          <button type="button" aria-pressed={chapter === 'all'} className={chapter === 'all' ? 'is-active' : ''} onClick={() => pick('all')}>
            TOUS LES CHAPITRES <span>{SPECIES_LEVELS_STATS.total}</span>
          </button>
          {CHAPTERS.map((chapterInfo) => (
            <button
              key={chapterInfo.id}
              type="button"
              aria-pressed={chapter === chapterInfo.id}
              className={chapter === chapterInfo.id ? 'is-active' : ''}
              onClick={() => pick(chapterInfo.id)}
              data-chapter={chapterInfo.id}
            >
              {chapterInfo.name} <span>{chapterCounts[chapterInfo.id] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="gsl__count" aria-live="polite">
        {list.length} ESPÈCE{list.length > 1 ? 'S' : ''} AFFICHÉE{list.length > 1 ? 'S' : ''} SUR {SPECIES_LEVELS_STATS.total}
      </p>

      {list.length > 0 ? (
        <ul className="gsl__list">
          {list.map((row) => (
            <SpeciesCard key={row.type} row={row} />
          ))}
        </ul>
      ) : (
        <p className="grn-note">
          AUCUNE ESPÈCE NE CORRESPOND À CE FILTRE. Effacer la recherche ou choisir TOUS LES CHAPITRES.
        </p>
      )}
    </section>
  );
}
