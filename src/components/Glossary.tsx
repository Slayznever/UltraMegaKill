import { useMemo, useRef, useState } from 'react';
import { glossary, glossaryCategories } from '../data/glossary';
import { audio } from '../lib/audio';
import { SectionHead, Tag } from './ui';

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019]/g, "'");

export function Glossary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof glossaryCategories)[number]>('Tous');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const list = useMemo(() => {
    const needle = normalize(query.trim());
    return glossary
      .filter((entry) => category === 'Tous' || entry.category === category)
      .filter((entry) => !needle || normalize(`${entry.term} ${entry.category} ${entry.definition}`).includes(needle))
      .sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }));
  }, [query, category]);

  return (
    <section id="lexique" className="guide-section" aria-labelledby="lexique-title">
      <SectionHead
        id="lexique"
        kicker="09 // LE LEXIQUE DE L'ENFER"
        title={
          <>
            LES MOTS
            <br />
            <span className="is-blood">DE LA DESCENTE.</span>
          </>
        }
        intro={`${glossary.length} termes pour lire le guide sans se perdre : histoire, machines, Enfer, Ciel et notions de coulisses. Les couches VII et VIII y ont leurs entrées, boss et personnages compris. Chaque terme indique son niveau de preuve et renvoie vers la section, la fiche personnage ou la fiche boss qui développe le sujet.`}
      />

      <div className="glossary-tools">
        <label className="search">
          <span className="sr-only">Rechercher un terme</span>
          <span aria-hidden="true">⌕</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UN TERME, UNE IDÉE…"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Effacer la recherche"
            >
              ✕
            </button>
          ) : null}
        </label>
        <div className="filters filters--small" role="group" aria-label="Filtrer par catégorie">
          {glossaryCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={category === item ? 'is-active' : ''}
              onClick={() => {
                setCategory(item);
                audio.click();
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        {list.length} TERME{list.length > 1 ? 'S' : ''} AFFICHÉ{list.length > 1 ? 'S' : ''}
      </p>

      {list.length ? (
        <div className="glossary">
          {list.map((entry) => (
            <article className="gloss-card" key={entry.id}>
              <div className="gloss-card__top">
                <span className="gloss-card__cat">{entry.category}</span>
                <Tag value={entry.tag} />
              </div>
              <h3>{entry.term}</h3>
              <p>{entry.definition}</p>
              <a className="gloss-card__link" href={entry.to} onClick={() => audio.click()}>
                {entry.toLabel ?? 'VOIR'} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty">AUCUN TERME NE CORRESPOND À CETTE RECHERCHE.</p>
      )}
    </section>
  );
}
