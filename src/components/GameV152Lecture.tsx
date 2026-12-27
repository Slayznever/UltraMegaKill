import {
  V152_BOSS_READING,
  V152_COUNTERS_READING,
  V152_GUARDIANS_READING,
  V152_LAYOUT_READING,
  V152_MECHANICS_READING,
  V152_PERF_READING,
} from '../data/gameV152Lecture';

/** VAGUE 65 — lecture v1.52 : LE SONNEUR, quinzième gardien de salle (4-04 LES CLOCHES), la disposition CLOCHES DE BASALTE (24 → 25), la carte des gardiens 14 → 15, les compteurs et la trame 6-06 HAUTE. Les classes v149-* sont réutilisées telles quelles (déjà stylées à 1440 et 390 px dans apex7.css). */
export function GameV152Lecture() {
  return (
    <section id="lecture-v152" className="v149-lecture" aria-labelledby="lecture-v152-title">
      <h3 className="v149-lecture__title" id="lecture-v152-title">
        LECTURE v1.52 — LE SONNEUR, QUINZIÈME GARDIEN DE SALLE (14 → 15) EN 4-04 LES CLOCHES, ET CLOCHES DE BASALTE (24 → 25)
      </h3>
      <p className="v149-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.52.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v149-lecture__sub">LE SONNEUR (ROOM_BOSSES, 15e ENTRÉE)</h4>
      <article className="v149-boss" data-v152-boss="sonneur">
        <header className="v149-boss__head">
          <h5>{V152_BOSS_READING.name}</h5>
          <span className="v149-boss__hp">{V152_BOSS_READING.hp}</span>
        </header>
        <p className="v149-boss__role">{V152_BOSS_READING.role}</p>
        <dl className="v149-boss__dl">
          <div>
            <dt>CE QU’IL FAIT</dt>
            <dd>{V152_BOSS_READING.does}</dd>
          </div>
          <div>
            <dt>COMMENT LE CONTRE</dt>
            <dd>{V152_BOSS_READING.counter}</dd>
          </div>
          <div>
            <dt>OÙ ON LE RENCONTRE</dt>
            <dd>{V152_BOSS_READING.where}</dd>
          </div>
        </dl>
        <p className="v149-boss__source">{V152_BOSS_READING.source}</p>
      </article>

      <h4 className="v149-lecture__sub">
        CLOCHES DE BASALTE — DISPOSITION 25 / 25 (level/level.ts)
      </h4>
      <article className="v150-room" data-v152-layout={V152_LAYOUT_READING.id}>
        <header className="v150-room__head">
          <span className="v150-room__rank" aria-hidden="true">
            {V152_LAYOUT_READING.rank}
          </span>
          <h5 className="v150-room__name">{V152_LAYOUT_READING.name}</h5>
          <span className="v150-room__code">{V152_LAYOUT_READING.code}</span>
        </header>
        <p className="v150-room__where">{V152_LAYOUT_READING.where}</p>
        <p className="v150-room__tag">{V152_LAYOUT_READING.tag}</p>
        <dl className="v150-room__dl">
          <div>
            <dt>BLOCS</dt>
            <dd>{V152_LAYOUT_READING.blocks}</dd>
          </div>
          <div>
            <dt>DÉCOR</dt>
            <dd>{V152_LAYOUT_READING.decor}</dd>
          </div>
        </dl>
        <p className="v150-room__source">{V152_LAYOUT_READING.source}</p>
      </article>

      <h4 className="v149-lecture__sub">LES CHIFFRES, RELUS DANS LE CODE (bossData.ts ET enemies.ts)</h4>
      <div className="v149-mechanics">
        <article className="v149-mechanics__card" data-v152-mechanics={V152_MECHANICS_READING.id}>
          <h5>{V152_MECHANICS_READING.name}</h5>
          <dl className="v149-mechanics__dl">
            {V152_MECHANICS_READING.stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      <h4 className="v149-lecture__sub">GARDIENS DE SALLE — 14 → 15 ENTRÉES (ROOM_BOSSES)</h4>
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
        <p className="v149-boss__source">
          Source : ROOM_BOSSES (bossData.ts), dans l’ordre du code. Les quatorze premières entrées sont
          inchangées ; LE SONNEUR est la 15e, en 4-04. Musée : 15/15. Boss : 85 (70 de niveau + 15 gardiens).
        </p>
      </article>

      <h4 className="v149-lecture__sub">COMPTEURS DE LA v1.52 (RELUS DANS game-src)</h4>
      <dl className="v149-counters">
        {V152_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v149-lecture__sub">LA TRAME MESURÉE DE LA v1.52 — 6-06 HAUTE</h4>
      <article className="v149-perf" data-v152-perf="v152">
        <p className="v149-perf__ok">MÉDIANE 12,5 ms : SOUS LE BUDGET DE 13 ms · p95 17,1 ms : AU-DESSUS · 9 ENNEMIS VIVANTS</p>
        <h5>{V152_PERF_READING.title}</h5>
        <p className="v149-perf__text">{V152_PERF_READING.text}</p>
        <p className="v149-perf__frank">{V152_PERF_READING.frank}</p>
        <p className="v149-boss__source">{V152_PERF_READING.source}</p>
      </article>

      <p className="v137-more v149-lecture__links">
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
