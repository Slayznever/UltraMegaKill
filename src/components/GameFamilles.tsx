import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FAMILIES,
  FAMILY_CAVEAT,
  FAMILY_CHAPTERS,
  FAMILY_GROUPS,
  FAMILY_SOURCE,
  FAMILY_TOTAL,
  type FamilyGroup,
  type FamilySpeciesRow,
} from '../data/gameFamilles';
import { normalizeSearch } from '../data/search';
import { landOn, parseHashId } from '../lib/deepLink';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

type ChapterFilter = 'all' | number;
type FamilyFilter = 'all' | string;

const FAMILY_IDS = new Set(FAMILIES.map((family) => family.id));
const FAMILY_TOTAL_LABEL = FAMILY_GROUPS.map((family) => family.count).join(' + ');

function readInitialFamily(): FamilyFilter {
  if (typeof window === 'undefined') return 'all';
  const raw = new URLSearchParams(window.location.search).get('fam');
  return raw && FAMILY_IDS.has(raw) ? raw : 'all';
}

function SpeciesTable({ family, rows }: { family: FamilyGroup; rows: FamilySpeciesRow[] }) {
  return (
    <div className="fam-table-wrap">
      <table className="fam-table" data-family-table={family.id}>
        <caption className="sr-only">
          {family.name} : {rows.length} espèce{rows.length > 1 ? 's' : ''}, PV, vitesse, dégâts, temps d’armement et chapitre
          de début
        </caption>
        <thead>
          <tr>
            <th scope="col">ESPÈCE</th>
            <th scope="col">PV</th>
            <th scope="col">VITESSE</th>
            <th scope="col">DÉGÂTS</th>
            <th scope="col">ARMEMENT</th>
            <th scope="col">CHAPITRE DE DÉBUT</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.type} data-famille-espece={row.type} data-chapter={row.chapter}>
              <th scope="row" data-label="ESPÈCE">
                <a href={`#${row.anchor}`} onClick={() => audio.click()}>
                  {row.name}
                </a>
                <span className="fam-table__type">
                  {row.type} · {row.role}
                </span>
              </th>
              <td data-label="PV">
                <span className="fam-table__val">{row.hp} PV</span>
              </td>
              <td data-label="VITESSE">
                <span className="fam-table__val">{row.speedLabel}</span>
              </td>
              <td data-label="DÉGÂTS">
                <span className="fam-table__val">{row.damage}</span>
              </td>
              <td data-label="ARMEMENT">
                <span className="fam-table__val">{row.windup}</span>
              </td>
              <td data-label="CHAPITRE DE DÉBUT">
                <span className="fam-table__val">
                  CHAP. {row.chapter} · {row.chapterName}
                  <span className="fam-table__since">dès {row.since}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Page « LES FAMILLES DE MÉCANIQUE » (#familles) : les 130 espèces de ENEMY_ROSTER rangées
 * par la façon dont leur attaque se résout, d'après leur AI dans enemies.ts. Filtres par
 * famille, par chapitre de première apparition et recherche locale ; ancres #famille-<id>,
 * liens profonds ?fam=<id>#familles ; tableau empilé sous 700 px.
 */
export function GameFamilles() {
  const [family, setFamily] = useState<FamilyFilter>(readInitialFamily);
  const [chapter, setChapter] = useState<ChapterFilter>('all');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<{ id: string; tick: number } | null>(null);
  const targetRef = useRef<{ id: string; tick: number } | null>(null);

  // Lien profond #famille-<id> : efface chapitre et recherche, montre la famille et vise sa fiche.
  useEffect(() => {
    const apply = () => {
      const id = parseHashId(window.location.hash, 'famille');
      if (!id || !FAMILY_IDS.has(id)) return;
      setQuery('');
      setChapter('all');
      setFamily(id);
      setTarget((prev) => ({ id, tick: (prev?.tick ?? 0) + 1 }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    if (!target || target === targetRef.current) return;
    targetRef.current = target;
    if (window.location.hash !== `#famille-${target.id}`) return;
    const card = document.getElementById(`famille-${target.id}`);
    if (!card) return;
    return landOn(() => document.getElementById(`famille-${target.id}`));
  }, [target]);

  // Lien profond ?fam=<id>#familles : le paramètre suit le filtre de famille tant que l'ancre est #familles.
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#familles') return;
    const params = new URLSearchParams(window.location.search);
    if (family === 'all') {
      if (!params.has('fam')) return;
      params.delete('fam');
    } else {
      if (params.get('fam') === family) return;
      params.set('fam', family);
    }
    const search = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${search ? `?${search}` : ''}#familles`);
  }, [family]);

  const pickFamily = (next: FamilyFilter): void => {
    setFamily(next && FAMILY_IDS.has(next) ? next : 'all');
    audio.click();
  };

  const pickChapter = (next: ChapterFilter): void => {
    setChapter(next);
    audio.click();
  };

  const reset = (): void => {
    setFamily('all');
    setChapter('all');
    setQuery('');
    audio.click();
  };

  const needle = normalizeSearch(query.trim());

  const groups = useMemo(() => {
    return FAMILY_GROUPS.filter((group) => family === 'all' || group.id === family)
      .map((group) => {
        const species = group.species.filter((row) => {
          if (chapter !== 'all' && row.chapter !== chapter) return false;
          if (!needle) return true;
          return normalizeSearch(row.haystack).includes(needle);
        });
        return { ...group, species };
      })
      .filter((group) => group.species.length > 0);
  }, [family, chapter, needle]);

  const shownFamilies = groups.length;
  const shownSpecies = groups.reduce((sum, group) => sum + group.species.length, 0);
  const filtered = family !== 'all' || chapter !== 'all' || query.trim() !== '';

  return (
    <section id="familles" className="guide-section fam" aria-labelledby="familles-title">
      <SectionHead
        id="familles"
        kicker={`08+++++ // LES FAMILLES DE MÉCANIQUE — ${FAMILY_TOTAL} ESPÈCES, ${FAMILIES.length} FAMILLES`}
        title={
          <>
            LES FAMILLES DE MÉCANIQUE,
            <br />
            <span className="is-blood">LES {FAMILY_TOTAL} ESPÈCES RANGÉES PAR LA FAÇON DONT L’ATTAQUE SE RÉSOUT.</span>
          </>
        }
        intro={`Les ${FAMILY_TOTAL} espèces du jeu rangées en ${FAMILIES.length} familles, d’après la façon dont leur attaque se résout : contact, projectile, cercle fixe verrouillé, cercle qui suit ou s’agrandit, dégâts conditionnels, éventail ou géométrie multiple, charge, cône, saut, explosion, piège au sol, contrôle, soutien, invocation. Chaque famille a une règle d’une phrase et la liste de ses espèces avec PV, vitesse, dégâts et temps d’armement lus dans game-src.`}
        tag="FAIT"
      />

      <p className="grn-note fam__lead">
        Source : <code>{FAMILY_SOURCE}</code>. Une espèce n’appartient qu’à une seule famille : celle qui décrit sa mécanique
        principale. Chaque fiche de famille a son ancre <code>#famille-&lt;id&gt;</code> (par exemple{' '}
        <code>#famille-cercle-fixe</code>) et son lien profond <code>?fam=&lt;id&gt;#familles</code> (par exemple{' '}
        <code>?fam=conditionnel#familles</code>). Le lien de chaque espèce renvoie à sa fiche complète dans{' '}
        <a href="#trouver-especes" onClick={() => audio.click()}>
          OÙ TROUVER CHAQUE ESPÈCE
        </a>{' '}
        (<code>#espece-&lt;type&gt;</code>), et les chiffres se comparent deux à quatre dans le{' '}
        <a href="#comparateur" onClick={() => audio.click()}>
          COMPARATEUR
        </a>
        .
      </p>

      <p
        className="fam__stats"
        data-families-total={FAMILIES.length}
        data-families-species={FAMILY_TOTAL}
        data-families-sum={FAMILY_TOTAL}
      >
        {FAMILIES.length} FAMILLES · {FAMILY_TOTAL} ESPÈCES · SOMME : {FAMILY_TOTAL_LABEL} = {FAMILY_TOTAL}
      </p>

      <p className="grn-note fam__caveat" data-families-caveat="">
        {FAMILY_CAVEAT}
      </p>

      <div className="fam-tools">
        <label className="search">
          <span className="sr-only">Rechercher une espèce dans les familles</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UNE ESPÈCE (NOM, TYPE, RÔLE, NIVEAU)…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <label className="fam-select" data-fam-filter="famille">
          <span>FAMILLE</span>
          <select value={family} onChange={(event) => pickFamily(event.target.value)}>
            <option value="all">TOUTES LES FAMILLES ({FAMILIES.length})</option>
            {FAMILY_GROUPS.map((group) => (
              <option key={group.id} value={group.id}>
                {group.num} · {group.name} ({group.count})
              </option>
            ))}
          </select>
        </label>
        <label className="fam-select" data-fam-filter="chapitre">
          <span>CHAPITRE DE PREMIÈRE APPARITION</span>
          <select
            value={chapter === 'all' ? 'all' : String(chapter)}
            onChange={(event) => pickChapter(event.target.value === 'all' ? 'all' : Number(event.target.value))}
          >
            <option value="all">TOUS LES CHAPITRES</option>
            {FAMILY_CHAPTERS.map((item) => (
              <option key={item.number} value={String(item.number)}>
                CHAP. {item.number} · {item.name} ({item.count})
              </option>
            ))}
          </select>
        </label>
      </div>

      <p
        className="fam__count"
        aria-live="polite"
        data-fam-count={shownSpecies}
        data-fam-families={shownFamilies}
      >
        {shownSpecies} ESPÈCE{shownSpecies > 1 ? 'S' : ''} AFFICHÉE{shownSpecies > 1 ? 'S' : ''} SUR {FAMILY_TOTAL} ·{' '}
        {shownFamilies} FAMILLE{shownFamilies > 1 ? 'S' : ''} SUR {FAMILIES.length}
        {filtered ? (
          <>
            {' '}
            ·{' '}
            <button type="button" className="fam-reset" onClick={reset}>
              RÉINITIALISER LES FILTRES
            </button>
          </>
        ) : null}
      </p>

      {groups.length > 0 ? (
        <div className="fam__list">
          {groups.map((group) => (
            <article
              className="fam-card"
              id={`famille-${group.id}`}
              key={group.id}
              data-family={group.id}
              data-num={group.num}
              data-count={group.species.length}
              data-total={group.count}
              tabIndex={-1}
            >
              <header className="fam-card__head">
                <div className="fam-card__title">
                  <span className="fam-card__num" aria-hidden="true">
                    {group.num}
                  </span>
                  <h3>
                    <span className="sr-only">Famille {group.num} — </span>
                    {group.name}
                  </h3>
                </div>
                <div className="fam-card__meta">
                  <span className="fam-card__count">
                    {group.count} ESPÈCE{group.count > 1 ? 'S' : ''}
                  </span>
                  {group.species.length !== group.count ? (
                    <span className="fam-card__shown">{group.species.length} AFFICHÉE{group.species.length > 1 ? 'S' : ''}</span>
                  ) : null}
                  <a
                    className="fam-card__anchor"
                    href={`#famille-${group.id}`}
                    aria-label={`Lien vers la famille ${group.name}`}
                    title="Lien vers cette famille"
                    onClick={() => audio.click()}
                  >
                    #
                  </a>
                </div>
              </header>
              <p className="fam-card__rule">{group.rule}</p>
              <SpeciesTable family={group} rows={group.species} />
              <p className="fam-card__source">
                <span>LU DANS</span> {group.source}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="grn-note fam__empty">
          <p>
            AUCUNE ESPÈCE NE CORRESPOND À CES FILTRES. Efface la recherche ou choisis TOUTES LES FAMILLES et TOUS LES CHAPITRES
            pour revoir les {FAMILY_TOTAL} espèces.
          </p>
          <button type="button" className="fam-reset" onClick={reset}>
            RÉINITIALISER LES FILTRES
          </button>
        </div>
      )}
    </section>
  );
}
