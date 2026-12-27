import {
  V151_COUNTERS_READING,
  V151_MECHANICS_READING,
  V151_PERF_READING,
  V151_SPECIES_READING,
} from '../data/gameV151Lecture';

/** VAGUE 64 — lecture v1.51 : les quatre nouvelles espèces (ce qu’elles font, comment les contrer, où les rencontrer, leur espèce la plus proche), leurs chiffres relus dans le code, les compteurs et la trame 6-06 HAUTE. */
export function GameV151Lecture() {
  return (
    <section id="lecture-v151" className="v148-lecture" aria-labelledby="lecture-v151-title">
      <h3 className="v148-lecture__title" id="lecture-v151-title">
        LECTURE v1.51 — QUATRE NOUVELLES ESPÈCES (60 → 64) POUR LES CHAPITRES 4 À 7
      </h3>
      <p className="v148-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.51.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v148-lecture__sub">LES QUATRE ESPÈCES DES CHAPITRES 4 À 7 (64 AU ROSTER)</h4>
      <div className="v148-species">
        {V151_SPECIES_READING.map((species) => (
          <article className="v148-species__card" key={species.id} data-v151-species={species.id}>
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
              <div>
                <dt>SON ESPÈCE LA PLUS PROCHE</dt>
                <dd>{species.close}</dd>
              </div>
            </dl>
            <p className="v148-species__source">{species.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v148-lecture__sub">LES CHIFFRES, RELUS DANS LE CODE (enemies.ts ET enemyRoster.ts)</h4>
      <div className="v148-mechanics">
        {V151_MECHANICS_READING.map((entry) => (
          <article className="v148-mechanics__card" key={entry.id} data-v151-mechanics={entry.id}>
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

      <h4 className="v148-lecture__sub">COMPTEURS DE LA v1.51 (RELUS DANS game-src)</h4>
      <dl className="v148-counters">
        {V151_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v148-lecture__sub">LA TRAME MESURÉE DE LA v1.51 — 6-06 HAUTE</h4>
      <article className="v148-perf" data-v151-perf="v151">
        <p className="v148-perf__alert">12,7 ms DE MÉDIANE — SOUS LE BUDGET DE 13 ms · p95 16,6 ms · 9 ENNEMIS VIVANTS</p>
        <h5>{V151_PERF_READING.title}</h5>
        <p className="v148-perf__text">{V151_PERF_READING.text}</p>
        <p className="v148-perf__frank">{V151_PERF_READING.frank}</p>
        <p className="v148-species__source">{V151_PERF_READING.source}</p>
      </article>

      <p className="v137-more v148-lecture__links">
        <a href="#design-v151">
          LIRE LA LECTURE v1.51 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v151-table">
          TABLEAU TRAME v1.51 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 64 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
