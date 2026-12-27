import {
  V154_COUNTERS_READING,
  V154_MECHANICS_READING,
  V154_PERF_READING,
  V154_SPECIES_READING,
} from '../data/gameV154Lecture';

/** VAGUE 66 — lecture v1.54 dans le style de #lecture-v151 et #lecture-v153 : LE MIROIR et LA LOUPE (CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE), le panneau des chiffres (deux cartes), le compteur 68 espèces, les compteurs relus dans game-src et la trame 6-06 HAUTE. Les classes v151-* viennent de omega.css ; omega2.css passe les fiches sur une colonne et colore les cartes v1.54. */
export function GameV154Lecture() {
  return (
    <section id="lecture-v154" className="v151-lecture v154-lecture" aria-labelledby="lecture-v154-title">
      <h3 className="v151-lecture__title" id="lecture-v154-title">
        LECTURE v1.54 — LE MIROIR ET LA LOUPE, DEUX ESPÈCES NEUVES (66 → 68) POUR LES CHAPITRES 2
        ET 3
      </h3>
      <p className="v151-lecture__lead">
        Chaque chiffre et chaque règle ci-dessous sont relus dans game-src (version 1.54.0) :
        enemyRoster.ts, enemies.ts, weapons/weapons.ts, level/level.ts, levels.ts, game.ts et
        engine/renderData.ts. Aucun chiffre d’équilibrage existant n’a changé.
      </p>

      <h4 className="v151-lecture__sub">
        LE MIROIR ET LA LOUPE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE
      </h4>
      <div className="v151-species">
        {V154_SPECIES_READING.map((species) => (
          <article
            className="v151-species__card"
            key={species.id}
            data-v154-species={species.id}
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
      </div>

      <h4 className="v151-lecture__sub">
        PANNEAU DES CHIFFRES — DEUX CARTES, RELUES DANS enemyRoster.ts, enemies.ts ET level/level.ts
      </h4>
      <div className="v151-numbers">
        {V154_MECHANICS_READING.map((entry) => (
          <article className="v151-numbers__card" key={entry.id} data-v154-mechanics={entry.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.54 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v154-counters="68">
        {V154_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">LA TRAME MESURÉE DE LA v1.54 — 6-06 HAUTE</h4>
      <article className="v151-perf" data-v154-perf="v154">
        <p className="v151-perf__alert">
          MÉDIANE 11,6 ms : SOUS LE BUDGET DE 13 ms · p95 17,0 ms : AU-DESSUS DU BUDGET · 12 ENNEMIS
          VIVANTS (SCÈNE NON APPARIÉE : LES VIVANTS DE FIN DIFFÈRENT DE LA v1.53)
        </p>
        <h5>{V154_PERF_READING.title}</h5>
        <p className="v151-perf__text">{V154_PERF_READING.text}</p>
        <p className="v151-perf__frank">{V154_PERF_READING.frank}</p>
        <p className="v151-species__source">{V154_PERF_READING.source}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#design-v154">
          LIRE LA LECTURE v1.54 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v154-table">
          TABLEAU TRAME v1.54 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
