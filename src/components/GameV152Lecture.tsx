import {
  V152_BOSS_READING,
  V152_COUNTERS_READING,
  V152_GUARDIANS_READING,
  V152_LAYOUT_READING,
  V152_MECHANICS_READING,
  V152_PERF_READING,
} from '../data/gameV152Lecture';

/** VAGUE 66 — lecture v1.52 refaite en fiches lisibles, dans le style de #lecture-v151 : LE SONNEUR (CE QU'IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE, CE QUI LE DIFFÈRE DES 14 AUTRES GARDIENS), CLOCHES DE BASALTE, panneau des chiffres, carte des gardiens 14 → 15, compteurs, trame 6-06 HAUTE. Les classes v151-* viennent de omega.css ; omega2.css ne fait que passer la grille des fiches à une colonne. */
export function GameV152Lecture() {
  return (
    <section id="lecture-v152" className="v151-lecture v152-lecture" aria-labelledby="lecture-v152-title">
      <h3 className="v151-lecture__title" id="lecture-v152-title">
        LECTURE v1.52 — LE SONNEUR, QUINZIÈME GARDIEN DE SALLE (14 → 15) EN 4-04 LES CLOCHES, ET
        CLOCHES DE BASALTE (24 → 25)
      </h3>
      <p className="v151-lecture__lead">
        Chaque chiffre et chaque règle ci-dessous sont relus dans game-src (version 1.52.0) :
        bossData.ts, enemies.ts, level/level.ts, levels.ts et engine/renderData.ts. Aucun chiffre
        d’équilibrage existant n’a changé.
      </p>

      <h4 className="v151-lecture__sub">
        LE SONNEUR ET CLOCHES DE BASALTE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE
      </h4>
      <div className="v151-species">
        <article
          className="v151-species__card"
          key={V152_BOSS_READING.id}
          data-v152-boss={V152_BOSS_READING.id}
        >
          <header className="v151-species__head">
            <h5>{V152_BOSS_READING.name}</h5>
            <span className="v151-species__hp">{V152_BOSS_READING.badge}</span>
          </header>
          <p className="v151-species__chapter">{V152_BOSS_READING.chapter}</p>
          <p className="v151-species__role">{V152_BOSS_READING.role}</p>
          <p className="v151-species__speed">{V152_BOSS_READING.meta}</p>
          <dl className="v151-species__dl">
            {V152_BOSS_READING.fields.map((field) => (
              <div className={field.highlight ? 'v151-species__diff' : undefined} key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.text}</dd>
              </div>
            ))}
          </dl>
          <p className="v151-species__source">{V152_BOSS_READING.source}</p>
        </article>

        <article
          className="v151-species__card v152-layout"
          key={V152_LAYOUT_READING.id}
          data-v152-layout={V152_LAYOUT_READING.id}
        >
          <header className="v151-species__head">
            <h5>{V152_LAYOUT_READING.name}</h5>
            <span className="v151-species__hp">{V152_LAYOUT_READING.badge}</span>
          </header>
          <p className="v151-species__chapter">{V152_LAYOUT_READING.chapter}</p>
          <p className="v151-species__role">{V152_LAYOUT_READING.role}</p>
          <p className="v151-species__speed">{V152_LAYOUT_READING.meta}</p>
          <dl className="v151-species__dl">
            {V152_LAYOUT_READING.fields.map((field) => (
              <div key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.text}</dd>
              </div>
            ))}
          </dl>
          <p className="v151-species__source">{V152_LAYOUT_READING.source}</p>
        </article>
      </div>

      <h4 className="v151-lecture__sub">
        PANNEAU DES CHIFFRES — RELUS DANS bossData.ts, enemies.ts ET level/level.ts
      </h4>
      <div className="v151-numbers">
        {V152_MECHANICS_READING.map((entry) => (
          <article className="v151-numbers__card" key={entry.id} data-v152-mechanics={entry.id}>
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

      <h4 className="v151-lecture__sub">GARDIENS DE SALLE — 14 → 15 ENTRÉES (ROOM_BOSSES)</h4>
      <article className="v149-guardians" data-v152-guardians="15">
        <ol className="v149-guardians__list">
          {V152_GUARDIANS_READING.map((entry) => (
            <li
              className={`v149-guardians__row${entry.isNew ? ' is-new' : ''}`}
              key={entry.code + entry.name}
              data-v152-guardian={entry.num}
            >
              <span className="v149-guardians__num" aria-hidden="true">
                {entry.num}
              </span>
              <span className="v149-guardians__name">{entry.name}</span>
              <span className="v149-guardians__meta">
                {entry.code} · {entry.hp} · {entry.kind}
              </span>
              {entry.isNew ? <span className="v149-guardians__tag">NOUVEAU — v1.52</span> : null}
            </li>
          ))}
        </ol>
        <p className="v151-species__source">
          Source : ROOM_BOSSES (bossData.ts), dans l’ordre du code. Les quatorze premières entrées sont
          inchangées ; LE SONNEUR est la 15e, en 4-04. Musée : 15/15. Boss : 85 (70 de niveau + 15 gardiens).
        </p>
      </article>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.52 (RELUS DANS game-src)</h4>
      <dl className="v151-counters">
        {V152_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">LA TRAME MESURÉE DE LA v1.52 — 6-06 HAUTE</h4>
      <article className="v151-perf" data-v152-perf="v152">
        <p className="v151-perf__alert">
          MÉDIANE 12,5 ms : SOUS LE BUDGET DE 13 ms · p95 17,1 ms : AU-DESSUS DU BUDGET · 9 ENNEMIS
          VIVANTS
        </p>
        <h5>{V152_PERF_READING.title}</h5>
        <p className="v151-perf__text">{V152_PERF_READING.text}</p>
        <p className="v151-perf__frank">{V152_PERF_READING.frank}</p>
        <p className="v151-species__source">{V152_PERF_READING.source}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#design-v152">
          LIRE LA LECTURE v1.52 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v152-table">
          TABLEAU TRAME v1.52 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 65 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
