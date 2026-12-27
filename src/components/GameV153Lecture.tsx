import {
  V153_COUNTERS_READING,
  V153_MECHANICS_READING,
  V153_PERF_READING,
  V153_SPECIES_READING,
} from '../data/gameV153Lecture';

/** VAGUE 66 — lecture v1.53 : LE BALAYEUR (6-02, LA MACHINE-MONDE) et LA CLOISON (7-02, LA PORTE DE CUIVRE), ce qu’elles font, comment les contrer, où les rencontrer, en quoi elles diffèrent de l’espèce la plus proche, leur panneau de chiffres, les compteurs relus dans game-src et la trame 6-06 HAUTE. Les classes v149-* sont réutilisées telles quelles (déjà stylées à 1440 et 390 px dans apex7.css). */
export function GameV153Lecture() {
  return (
    <section id="lecture-v153" className="v149-lecture" aria-labelledby="lecture-v153-title">
      <h3 className="v149-lecture__title" id="lecture-v153-title">
        LECTURE v1.53 — LE BALAYEUR ET LA CLOISON, DEUX ESPÈCES NEUVES (64 → 66) POUR LES CHAPITRES 6 ET 7
      </h3>
      <p className="v149-lecture__lead">
        Chaque chiffre et chaque règle ci-dessous sont relus dans game-src (version 1.53.0) : enemyRoster.ts,
        enemies.ts, level/level.ts, game.ts et renderData.ts. Aucun chiffre d’équilibrage existant n’a changé.
      </p>

      <h4 className="v149-lecture__sub">
        LES DEUX ESPÈCES — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE
      </h4>
      {V153_SPECIES_READING.map((species) => (
        <article className="v149-boss" key={species.id} data-v153-species={species.id}>
          <header className="v149-boss__head">
            <h5>{species.name}</h5>
            <span className="v149-boss__hp">{species.hp}</span>
          </header>
          <p className="v149-boss__role">
            {species.role} · {species.chapter} · {species.speed}
          </p>
          <dl className="v149-boss__dl">
            <div>
              <dt>CE QU’ELLE FAIT</dt>
              <dd>{species.does}</dd>
            </div>
            <div>
              <dt>COMMENT LA CONTRE</dt>
              <dd>{species.counter}</dd>
            </div>
            <div>
              <dt>OÙ ON LA RENCONTRE</dt>
              <dd>{species.where}</dd>
            </div>
            <div>
              <dt>EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE</dt>
              <dd>{species.close}</dd>
            </div>
          </dl>
          <p className="v149-boss__source">{species.source}</p>
        </article>
      ))}

      <h4 className="v149-lecture__sub">
        LES CHIFFRES, RELUS DANS enemyRoster.ts, enemies.ts, level.ts ET game.ts
      </h4>
      <div className="v149-mechanics">
        {V153_MECHANICS_READING.map((entry) => (
          <article className="v149-mechanics__card" key={entry.id} data-v153-mechanics={entry.id}>
            <h5>{entry.name}</h5>
            <dl className="v149-mechanics__dl">
              {entry.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <h4 className="v149-lecture__sub">COMPTEURS DE LA v1.53 (RELUS DANS game-src)</h4>
      <dl className="v149-counters">
        {V153_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v149-lecture__sub">LA TRAME MESURÉE DE LA v1.53 — 6-06 HAUTE</h4>
      <article className="v149-perf" data-v153-perf="v153">
        <p className="v149-perf__ok">
          MÉDIANE 10,7 ms : SOUS LE BUDGET DE 13 ms · p95 15,3 ms : AU-DESSUS · 12 ENNEMIS VIVANTS (TIRAGE
          DIFFÉRENT DE LA v1.52)
        </p>
        <h5>{V153_PERF_READING.title}</h5>
        <p className="v149-perf__text">{V153_PERF_READING.text}</p>
        <p className="v149-perf__frank">{V153_PERF_READING.frank}</p>
        <p className="v149-boss__source">{V153_PERF_READING.source}</p>
      </article>

      <p className="v137-more v149-lecture__links">
        <a href="#design-v153">
          LIRE LA LECTURE v1.53 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v153-table">
          TABLEAU TRAME v1.53 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
