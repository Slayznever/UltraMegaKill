import { useEffect, useMemo, useState } from 'react';
import {
  LAYOUT_CHAPTERS,
  LAYOUT_ROWS,
  LAYOUT_TOTAL,
  LAYOUT_UNUSED,
  LAYOUTS_BY_ID,
  layoutHaystack,
  layoutLevelLabel,
  type LayoutRow,
} from '../data/layoutsIndex';
import { normalizeSearch } from '../data/search';
import { parseHashId } from '../lib/deepLink';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

type ChapterFilter = 'all' | number;

function LayoutCard({ row, order }: { row: LayoutRow; order: number }) {
  const count = row.levels.length;
  return (
    <li
      className="lxi-card"
      id={`disposition-${row.id}`}
      data-layout={row.id}
      data-order={order}
      data-chapter={row.chapters.map((chapter) => chapter.number).join(' ')}
      data-levels={row.levels.map((level) => level.code).join(' ')}
      data-count={count}
      tabIndex={-1}
    >
      <header className="lxi-card__head">
        <h3>
          {String(order).padStart(2, '0')} — {row.name}
        </h3>
        <span className="lxi-card__count">
          {count} NIVEAU{count > 1 ? 'X' : ''}
        </span>
      </header>
      <p className="lxi-card__id">
        ID TECHNIQUE · <code>{row.id}</code>
      </p>
      <dl className="lxi-card__dl">
        <div data-layout-row="chapter">
          <dt>CHAPITRE</dt>
          <dd>
            {row.chapters.length > 0
              ? row.chapters.map((chapter) => `CHAPITRE ${chapter.number} · ${chapter.name}`).join(' · ')
              : 'AUCUN NIVEAU NE TIRE CETTE DISPOSITION (roomLayoutFor)'}
          </dd>
        </div>
        <div data-layout-row="levels">
          <dt>NIVEAUX</dt>
          <dd>
            {count > 0 ? (
              <span className="lxi-card__levels">{row.levels.map(layoutLevelLabel).join(' · ')}</span>
            ) : (
              'AUCUN'
            )}
          </dd>
        </div>
      </dl>
      <p className="lxi-card__links">
        <a href="#sim-rendu-dispositions" onClick={() => audio.click()}>
          TABLEAU DES DISPOSITIONS — RENDU
        </a>{' '}
        ·{' '}
        <a href="#dispositions" onClick={() => audio.click()}>
          LES {LAYOUT_TOTAL} DISPOSITIONS DE SALLE
        </a>
      </p>
    </li>
  );
}

/**
 * Page « LES 62 DISPOSITIONS DE SALLE » : une fiche par disposition de gameLayouts.ts
 * (nom, identifiant technique, chapitre déduit du code de niveau, niveaux et nombre de niveaux),
 * recherche par nom et filtre par chapitre, lien profond #disposition-<id>.
 */
export function GameLayoutIndex() {
  const [chapter, setChapter] = useState<ChapterFilter>('all');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<{ id: string; tick: number } | null>(null);

  // Lien profond #disposition-<id> : efface la recherche et le filtre, vise la fiche.
  useEffect(() => {
    const apply = () => {
      const id = parseHashId(window.location.hash, 'disposition');
      if (!id || !LAYOUTS_BY_ID.has(id)) return;
      setQuery('');
      setChapter('all');
      setTarget((prev) => ({ id, tick: (prev?.tick ?? 0) + 1 }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    if (!target || query.trim() || chapter !== 'all') return;
    const card = document.getElementById(`disposition-${target.id}`);
    if (!card) return;
    const timer = window.setTimeout(() => {
      card.scrollIntoView({ behavior: 'instant', block: 'start' });
      card.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [target, query, chapter]);

  const list = useMemo(() => {
    const needle = normalizeSearch(query.trim());
    return LAYOUT_ROWS.filter((row) => {
      if (chapter !== 'all' && !row.chapters.some((item) => item.id === chapter)) return false;
      if (!needle) return true;
      return normalizeSearch(layoutHaystack(row)).includes(needle);
    });
  }, [query, chapter]);

  const pick = (next: ChapterFilter): void => {
    setChapter(next);
    audio.click();
  };

  return (
    <section id="dispositions" className="guide-section gsl lxi" aria-labelledby="dispositions-title">
      <SectionHead
        id="dispositions"
        kicker={`08+++ // LES ${LAYOUT_TOTAL} DISPOSITIONS DE SALLE`}
        title={
          <>
            LES {LAYOUT_TOTAL} DISPOSITIONS DE SALLE,
            <br />
            <span className="is-blood">UNE FICHE PAR DISPOSITION, SES NIVEAUX ET SON CHAPITRE.</span>
          </>
        }
        intro={`Les ${LAYOUT_TOTAL} dispositions de salle du jeu, lues dans src/data/gameLayouts.ts (régénéré depuis game-src/src/game/level/level.ts : ROOM_LAYOUT_NAMES, roomLayoutFor) et les noms des 70 niveaux de LEVEL_META. Chaque fiche donne le nom du jeu, l’identifiant technique, le chapitre déduit du premier chiffre du code de niveau, les niveaux où la disposition est imposée ou tirée, et leur nombre. Aucune description de décor n’est ajoutée.`}
        tag="FAIT"
      />

      <p className="grn-note gsl__lead">
        Une disposition est la forme de la salle d’un niveau procédural : blocs solides, couverture et passages. Le tableau
        complet est aussi dans{' '}
        <a href="#sim-rendu-dispositions" onClick={() => audio.click()}>
          DISPOSITIONS DE SALLE — RENDU
        </a>
        , le chapitre 7 dans{' '}
        <a href="#copper-levels-table" onClick={() => audio.click()}>
          LE TABLEAU DU CHAPITRE 7
        </a>{' '}
        la 62e dans{' '}
        <a href="#v196" onClick={() => audio.click()}>
          LA VAGUE v1.96
        </a>, la 61e dans{' '}
        <a href="#v195" onClick={() => audio.click()}>
          LA VAGUE v1.95
        </a>, la 60e dans{' '}
        <a href="#v194" onClick={() => audio.click()}>
          LA VAGUE v1.94
        </a>, la 59e dans{' '}
        <a href="#v193" onClick={() => audio.click()}>
          LA VAGUE v1.93
        </a>, la 58e dans{' '}
        <a href="#v192" onClick={() => audio.click()}>
          LA VAGUE v1.92
        </a>, la 57e dans{' '}
        <a href="#v191" onClick={() => audio.click()}>
          LA VAGUE v1.91
        </a>, la 56e dans{' '}
        <a href="#v190" onClick={() => audio.click()}>
          LA VAGUE v1.90
        </a>, la 54e dans{' '}
        <a href="#v188" onClick={() => audio.click()}>
          LA VAGUE v1.88
        </a>, la 55e dans{' '}
        <a href="#v189" onClick={() => audio.click()}>
          LA VAGUE v1.89
        </a>{' '}
        et la 53e dans{' '}
        <a href="#v187" onClick={() => audio.click()}>
          LA VAGUE v1.87
        </a>, la 52e dans{' '}
        <a href="#v186" onClick={() => audio.click()}>
          LA VAGUE v1.86
        </a>, la 51e dans{' '}
        <a href="#v185" onClick={() => audio.click()}>
          LA VAGUE v1.85
        </a>, la 50e dans{' '}
        <a href="#v184" onClick={() => audio.click()}>
          LA VAGUE v1.84
        </a>, la 49e dans{' '}
        <a href="#v183" onClick={() => audio.click()}>
          LA VAGUE v1.83
        </a>, la 48e dans{' '}
        <a href="#v182" onClick={() => audio.click()}>
          LA VAGUE v1.82
        </a>, la 47e dans{' '}
        <a href="#v181" onClick={() => audio.click()}>
          LA VAGUE v1.81
        </a>, la 46e dans{' '}
        <a href="#v180" onClick={() => audio.click()}>
          LA VAGUE v1.80
        </a>, la 45e dans{' '}
        <a href="#v179" onClick={() => audio.click()}>
          LA VAGUE v1.79
        </a>
        . Chaque fiche a son lien profond : <code>#disposition-&lt;id&gt;</code> (par exemple{' '}
        <code>#disposition-croisillon</code>).
      </p>

      <p className="grn-note" data-cenotaphe-note="true">
        <b>LE CÉNOTAPHE (60e disposition, chapitre 1 LE PRÉLUDE, 1-02 LES CENDRES et 1-10 LA VEILLE) :</b> cinq volumes
        solides derrière la herse, à z = cz = −0,56 l — le tombeau central 2,4 × 1,1 × 5,4 m à (x ; cz), deux stèles
        1,2 × 2,6 × 0,8 m à (x − 2,9 ; cz + 2,0) et (x + 2,9 ; cz − 2,0), deux dés de coin 1,6 × 0,6 × 1,6 m à
        (x − 2,9 ; cz − 3,4) et (x + 2,9 ; cz + 3,4). Deux jours de 1,1 m entre le tombeau et chaque stèle, couloirs de
        flanc d’au moins 1,3 m et passage central de 4,2 m derrière le tombeau ; sas et arène du gardien (z ≥ −0,34 l)
        libres. Dressage : liseré d’or 0xffe0a0 au sommet du tombeau (2,2 × 5,2 m) et des stèles, liseré de cuivre
        0xffb050 au sommet des dés, trois halos, brume basse, aucune lampe dynamique en plus (dressV194Layout). LE DÉDALE
        reste en 2-06 LE PÉAGE et LA DIAGONALE reste en 4-10 LE CŒUR DE L’ABÎME.
      </p>

      <p className="grn-note" data-chandelier-note="true">
        <b>LE CHANDELIER (61e disposition, chapitre 3 LA FOURNAISE en 3-08 SCORIES et chapitre 5 LE PANTHÉON en 5-04 LA NEF BLANCHE) :</b>{' '}
        trois volumes solides derrière la herse, à z = cz = −0,56 l — le fût central 1,2 × 2,6 × 1,2 m à (x ; cz), les
        deux coupes basses 2,0 × 0,9 × 2,0 m à (x − 3,4 ; cz + 1,8) et (x + 3,4 ; cz − 1,8). Deux jours de 1,8 m entre le
        fût et chaque coupe, couloirs de flanc de plus de 2,7 m et passage central derrière le fût ; sas et arène du
        gardien (z ≥ −0,34 l) libres. Dressage : barre lumineuse carrée d’or <code>0xffe08a</code> de 1,0 m au sommet du fût
        (y = 2,64 m), barres de cuivre <code>0xffb050</code> de 1,8 m au sommet des deux coupes (y = 0,94 m), trois halos,
        brume basse, aucune lampe dynamique en plus (dressV195Layout). LA NEF reste en 1-04 SALLE DES PISTONS, LA ROTONDE
        reste en 5-08 LES MARCHES D’OR et LA COUR reste en 4-09 LA DERNIÈRE PORTE.
      </p>

      <p className="grn-note" data-citerne-note="true">
        <b>LA CITERNE (62e disposition, chapitre 2 LE COFFRE en 2-02 SALLE DES COMPTES et chapitre 7 LA PORTE DE CUIVRE en 7-02 LES PASSAGES) :</b>{' '}
        trois volumes solides derrière la herse, à z = cz = −0,56 l — la cuve centrale 3,0 × 0,8 × 3,0 m à (x ; cz), les deux
        auges basses 1,4 × 0,6 × 3,4 m à (x − 3,4 ; cz) et (x + 3,4 ; cz). Deux passages de 1,2 m entre la cuve et chaque auge,
        couloirs de flanc d’au moins 1,6 m (salle de 10 à 12 m de large) et passage central derrière la cuve ; sas et arène du
        gardien (z ≥ −0,34 l) libres. Dressage : liseré d’eau <code>0x6ad8ff</code> de 2,6 × 2,6 m sur la cuve (y = 0,84 m) et
        liseré pâle <code>0xe8f8ff</code> de 1,8 × 1,8 m (y = 0,86 m), halo d’eau ; liserés de cuivre <code>0xffb050</code> de
        1,2 × 3,2 m sur les deux auges (y = 0,64 m), halos de cuivre ; brume basse d’eau, aucune lampe dynamique en plus
        (dressV196Layout). LE GRADIN reste en 4-02 LES FOSSES et LE CADRAN reste en 7-10 LA PORTE DE CUIVRE ; LA NEF reste en
        1-04 SALLE DES PISTONS, LE CARREFOUR en 6-05 L’HORLOGE MÈRE et LE CHANDELIER en 3-08 SCORIES et 5-04 LA NEF BLANCHE.
      </p>

      <p
        className="gsl__stats"
        data-layouts-total={LAYOUT_TOTAL}
        data-layouts-unused={LAYOUT_UNUSED}
      >
        {LAYOUT_TOTAL} DISPOSITIONS · {LAYOUT_CHAPTERS.length} CHAPITRES ·{' '}
        {LAYOUT_TOTAL - LAYOUT_UNUSED} TIRÉES PAR AU MOINS UN NIVEAU · {LAYOUT_UNUSED} SANS NIVEAU DANS roomLayoutFor
      </p>

      <div className="gsl__tools">
        <label className="search">
          <span className="sr-only">Rechercher une disposition de salle</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UNE DISPOSITION (NOM, IDENTIFIANT)…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <div className="filters filters--small gro__filters gsl__filters lxi__filters" role="group" aria-label="Filtrer par chapitre">
          <button
            type="button"
            aria-pressed={chapter === 'all'}
            className={chapter === 'all' ? 'is-active' : ''}
            onClick={() => pick('all')}
            data-layout-chapter="all"
          >
            TOUS LES CHAPITRES
          </button>
          {LAYOUT_CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={chapter === item.id}
              className={chapter === item.id ? 'is-active' : ''}
              onClick={() => pick(item.id)}
              data-layout-chapter={item.number}
            >
              CHAP. {item.number} · {item.name}
            </button>
          ))}
        </div>
      </div>

      <p className="gsl__count" aria-live="polite" data-layouts-count={list.length}>
        {list.length} DISPOSITION{list.length > 1 ? 'S' : ''} AFFICHÉE{list.length > 1 ? 'S' : ''} SUR {LAYOUT_TOTAL}
      </p>

      {list.length > 0 ? (
        <ul className="lxi__list">
          {list.map((row) => (
            <LayoutCard key={row.id} row={row} order={LAYOUT_ROWS.indexOf(row) + 1} />
          ))}
        </ul>
      ) : (
        <p className="grn-note">
          AUCUNE DISPOSITION NE CORRESPOND À CETTE RECHERCHE. Effacer la recherche ou choisir TOUS LES CHAPITRES pour revoir
          les {LAYOUT_TOTAL} dispositions.
        </p>
      )}
    </section>
  );
}
