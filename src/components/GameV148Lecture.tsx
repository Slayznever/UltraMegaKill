import {
  V148_COUNTERS_READING,
  V148_MECHANICS_READING,
  V148_PERF_READING,
  V148_SPECIES_READING,
} from '../data/gameV148Lecture';

/** VAGUE 61 — lecture v1.48 : les quatre nouvelles espèces (ce qu’elles font, comment les contrer, où les rencontrer), leurs chiffres relus dans le code, les compteurs et la trame 6-06 HAUTE. */
export function GameV148Lecture() {
  return (
    <section id="lecture-v148" className="v148-lecture" aria-labelledby="lecture-v148-title">
      <h3 className="v148-lecture__title" id="lecture-v148-title">
        LECTURE v1.48 — QUATRE NOUVELLES ESPÈCES (56 → 60) POUR LES CHAPITRES 5 À 7
      </h3>
      <p className="v148-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.48.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v148-lecture__sub">LES QUATRE ESPÈCES DES CHAPITRES 5 À 7 (60 AU ROSTER)</h4>
      <div className="v148-species">
        {V148_SPECIES_READING.map((species) => (
          <article className="v148-species__card" key={species.id} data-v148-species={species.id}>
            <header className="v148-species__head">
              <h5>{species.name}</h5>
              <span className="v148-species__hp">{species.hp}</span>
            </header>
            <p className="v148-species__role">{species.role}</p>
            <dl className="v148-species__dl">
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
            </dl>
            <p className="v148-species__source">{species.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v148-lecture__sub">LES CHIFFRES, RELUS DANS LE CODE (enemies.ts ET enemyRoster.ts)</h4>
      <div className="v148-mechanics">
        {V148_MECHANICS_READING.map((entry) => (
          <article className="v148-mechanics__card" key={entry.id} data-v148-mechanics={entry.id}>
            <h5>{entry.name}</h5>
            <dl className="v148-mechanics__dl">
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

      <h4 className="v148-lecture__sub">COMPTEURS DE LA v1.48 (RELUS DANS game-src)</h4>
      <dl className="v148-counters">
        {V148_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v148-lecture__sub">LA TRAME MESURÉE DE LA v1.48 — 6-06 HAUTE</h4>
      <article className="v148-perf" data-v148-perf="v148">
        <p className="v148-perf__alert">BUDGET DE 13 ms DÉPASSÉ — MESURE NON REJOUÉE</p>
        <h5>{V148_PERF_READING.title}</h5>
        <p className="v148-perf__text">{V148_PERF_READING.text}</p>
        <p className="v148-perf__frank">{V148_PERF_READING.frank}</p>
        <p className="v148-species__source">{V148_PERF_READING.source}</p>
      </article>

      <p className="v137-more v148-lecture__links">
        <a href="#design-v148">
          LIRE LA LECTURE v1.48 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v148-table">
          TABLEAU TRAME v1.48 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 61 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
