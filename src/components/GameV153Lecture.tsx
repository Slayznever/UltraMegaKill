import {
  V153_COUNTERS_READING,
  V153_MECHANICS_READING,
  V153_PERF_READING,
  V153_SIGNATURE_READING,
  V153_SPECIES_READING,
} from '../data/gameV153Lecture';

/** VAGUE 66 — lecture v1.53 refaite dans le style de #lecture-v152 : LE BALAYEUR et LA CLOISON (CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE), la fiche signature « aucun dégât » de LA CLOISON, le panneau des chiffres (deux cartes), le compteur 66 espèces, les compteurs relus dans game-src et la trame 6-06 HAUTE. Les classes v151-* viennent de omega.css ; omega2.css passe les fiches sur une colonne et colore les cartes v1.53. */
export function GameV153Lecture() {
  return (
    <section id="lecture-v153" className="v151-lecture v153-lecture" aria-labelledby="lecture-v153-title">
      <h3 className="v151-lecture__title" id="lecture-v153-title">
        LECTURE v1.53 — LE BALAYEUR ET LA CLOISON, DEUX ESPÈCES NEUVES (64 → 66) POUR LES CHAPITRES 6
        ET 7
      </h3>
      <p className="v151-lecture__lead">
        Chaque chiffre et chaque règle ci-dessous sont relus dans game-src (version 1.53.0) :
        enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts et engine/renderData.ts.
        Aucun chiffre d’équilibrage existant n’a changé.
      </p>

      <h4 className="v151-lecture__sub">
        LE BALAYEUR ET LA CLOISON — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE
      </h4>
      <div className="v151-species">
        {V153_SPECIES_READING.map((species) => (
          <article
            className="v151-species__card"
            key={species.id}
            data-v153-species={species.id}
          >
            <header className="v151-species__head">
              <h5>{species.name}</h5>
              <span className="v151-species__hp">{species.hp}</span>
            </header>
            <p className="v151-species__chapter">{species.chapter}</p>
            <p className="v151-species__role">{species.role}</p>
            <p className="v151-species__speed">{species.speed}</p>
            <dl className="v151-species__dl">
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
              <div className="v151-species__diff">
                <dt>EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE</dt>
                <dd>{species.close}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{species.source}</p>
          </article>
        ))}

        <article
          className="v151-species__card v153-signature"
          data-v153-signature={V153_SIGNATURE_READING.id}
        >
          <header className="v151-species__head">
            <h5>{V153_SIGNATURE_READING.name}</h5>
            <span className="v151-species__hp">{V153_SIGNATURE_READING.badge}</span>
          </header>
          <p className="v151-species__chapter">{V153_SIGNATURE_READING.chapter}</p>
          <p className="v151-species__role">{V153_SIGNATURE_READING.role}</p>
          <p className="v151-species__speed">{V153_SIGNATURE_READING.meta}</p>
          <dl className="v151-species__dl">
            {V153_SIGNATURE_READING.fields.map((field) => (
              <div className={field.highlight ? 'v151-species__diff' : undefined} key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.text}</dd>
              </div>
            ))}
          </dl>
          <p className="v151-species__source">{V153_SIGNATURE_READING.source}</p>
        </article>
      </div>

      <h4 className="v151-lecture__sub">
        PANNEAU DES CHIFFRES — DEUX CARTES, RELUES DANS enemyRoster.ts, enemies.ts ET level/level.ts
      </h4>
      <div className="v151-numbers">
        {V153_MECHANICS_READING.map((entry) => (
          <article className="v151-numbers__card" key={entry.id} data-v153-mechanics={entry.id}>
            <h5>{entry.name}</h5>
            <dl className="v151-numbers__dl">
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.53 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v153-counters="66">
        {V153_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">LA TRAME MESURÉE DE LA v1.53 — 6-06 HAUTE</h4>
      <article className="v151-perf" data-v153-perf="v153">
        <p className="v151-perf__alert">
          MÉDIANE 10,7 ms : SOUS LE BUDGET DE 13 ms · p95 15,3 ms : AU-DESSUS DU BUDGET · 12 ENNEMIS
          VIVANTS (TIRAGE DIFFÉRENT DE LA v1.52)
        </p>
        <h5>{V153_PERF_READING.title}</h5>
        <p className="v151-perf__text">{V153_PERF_READING.text}</p>
        <p className="v151-perf__frank">{V153_PERF_READING.frank}</p>
        <p className="v151-species__source">{V153_PERF_READING.source}</p>
      </article>

      <p className="v151-lecture__links">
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
