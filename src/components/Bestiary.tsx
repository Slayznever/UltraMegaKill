import { useMemo, useState } from 'react';
import { enemies, enemyTypes } from '../data/enemies';
import { audio } from '../lib/audio';
import { EnemySprite } from './Icons';
import { SectionHead } from './ui';

function Danger({ value }: { value: number }) {
  return (
    <span className="danger" aria-label={`Danger ${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= value ? 'is-on' : ''} />
      ))}
    </span>
  );
}

export function Bestiary() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<(typeof enemyTypes)[number]>('Tous');
  const [sort, setSort] = useState<'danger' | 'name' | 'type'>('danger');

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return enemies
      .filter((enemy) => type === 'Tous' || enemy.type === type)
      .filter(
        (enemy) =>
          !needle ||
          [enemy.name, enemy.type, enemy.attack, enemy.avoid, enemy.kill, enemy.parry, enemy.note]
            .join(' ')
            .toLowerCase()
            .includes(needle)
      )
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name, 'fr');
        if (sort === 'type') return a.type.localeCompare(b.type, 'fr') || b.danger - a.danger;
        return b.danger - a.danger || a.name.localeCompare(b.name, 'fr');
      });
  }, [query, type, sort]);

  return (
    <section id="bestiaire" className="guide-section" aria-labelledby="bestiaire-title">
      <SectionHead
        id="bestiaire"
        kicker="07 // LE BESTIAIRE"
        title={
          <>
            CE QUI VIT
            <br />
            <span className="is-blood">DANS LE NOIR.</span>
          </>
        }
        intro="Vingt-quatre créatures, quatre familles. Chaque fiche donne la menace, la façon d'éviter l'attaque et le moyen de tuer vite. Les PV sont des valeurs internes approximatives, pas les points de vie d'un RPG."
        tag="FAIT"
      />

      <div className="bestiary-tools">
        <label className="search">
          <span className="sr-only">Rechercher un ennemi</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="RECHERCHER UN ENNEMI, UNE ATTAQUE…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <div className="filters filters--small" role="group" aria-label="Filtrer par type d'ennemi">
          {enemyTypes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={type === item}
              className={type === item ? 'is-active' : ''}
              onClick={() => {
                setType(item);
                audio.click();
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="sort-select">
          <span>TRIER PAR</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="danger">Danger</option>
            <option value="name">Nom</option>
            <option value="type">Type</option>
          </select>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        {list.length} ENNEMI{list.length > 1 ? 'S' : ''} AFFICHÉ{list.length > 1 ? 'S' : ''}
      </p>

      {list.length ? (
        <div className="bestiary">
          {list.map((enemy) => (
            <article className="beast" key={enemy.id}>
              <div className="beast__head">
                <EnemySprite id={enemy.id} className="beast__sprite" />
                <div>
                  <span className="beast__type">{enemy.type}</span>
                  <h3>{enemy.name}</h3>
                </div>
                <Danger value={enemy.danger} />
              </div>
              <dl className="beast__stats">
                <div>
                  <dt>PV</dt>
                  <dd>{enemy.hp}</dd>
                </div>
                <div>
                  <dt>ATTAQUE</dt>
                  <dd>{enemy.attack}</dd>
                </div>
                <div>
                  <dt>ÉVITER</dt>
                  <dd>{enemy.avoid}</dd>
                </div>
                <div>
                  <dt>TUER VITE</dt>
                  <dd>{enemy.kill}</dd>
                </div>
              </dl>
              <div className="beast__foot">
                <span className={`parry parry--${enemy.parry.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`}>
                  PARADE : {enemy.parry.toUpperCase()}
                </span>
                <p>{enemy.note}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty">AUCUN ENNEMI. MÊME L'ENFER A UNE LIMITE.</p>
      )}
    </section>
  );
}
