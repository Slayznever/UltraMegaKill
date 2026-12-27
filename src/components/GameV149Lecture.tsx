import {
  V149_BOSS_READING,
  V149_COUNTERS_READING,
  V149_GUARDIANS_READING,
  V149_MECHANICS_READING,
  V149_PERF_READING,
} from '../data/gameV149Lecture';

/** VAGUE 62 — lecture v1.49 : LE FONDEUR, quatorzième gardien de salle (ce qu’il fait, comment le contrer, où le rencontrer), ses chiffres relus dans le code, la carte des gardiens 13 → 14, les compteurs et la trame 6-06 HAUTE. */
export function GameV149Lecture() {
  return (
    <section id="lecture-v149" className="v149-lecture" aria-labelledby="lecture-v149-title">
      <h3 className="v149-lecture__title" id="lecture-v149-title">
        LECTURE v1.49 — LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE (13 → 14) EN 3-06 LE CREUSET
      </h3>
      <p className="v149-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.49.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v149-lecture__sub">LE FONDEUR (ROOM_BOSSES, 14e ENTRÉE)</h4>
      <article className="v149-boss" data-v149-boss="fondeur">
        <header className="v149-boss__head">
          <h5>{V149_BOSS_READING.name}</h5>
          <span className="v149-boss__hp">{V149_BOSS_READING.hp}</span>
        </header>
        <p className="v149-boss__role">{V149_BOSS_READING.role}</p>
        <dl className="v149-boss__dl">
          <div>
            <dt>CE QU’IL FAIT</dt>
            <dd>{V149_BOSS_READING.does}</dd>
          </div>
          <div>
            <dt>COMMENT LE CONTRE</dt>
            <dd>{V149_BOSS_READING.counter}</dd>
          </div>
          <div>
            <dt>OÙ ON LE RENCONTRE</dt>
            <dd>{V149_BOSS_READING.where}</dd>
          </div>
        </dl>
        <p className="v149-boss__source">{V149_BOSS_READING.source}</p>
      </article>

      <h4 className="v149-lecture__sub">LES CHIFFRES, RELUS DANS LE CODE (bossData.ts ET enemies.ts)</h4>
      <div className="v149-mechanics">
        <article className="v149-mechanics__card" data-v149-mechanics={V149_MECHANICS_READING.id}>
          <h5>{V149_MECHANICS_READING.name}</h5>
          <dl className="v149-mechanics__dl">
            {V149_MECHANICS_READING.stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      <h4 className="v149-lecture__sub">GARDIENS DE SALLE — 13 → 14 ENTRÉES (ROOM_BOSSES)</h4>
      <article className="v149-guardians" data-v149-guardians="14">
        <ol className="v149-guardians__list">
          {V149_GUARDIANS_READING.map((entry) => (
            <li
              className={`v149-guardians__row${entry.isNew ? ' is-new' : ''}`}
              key={entry.code + entry.name}
              data-v149-guardian={entry.num}
            >
              <span className="v149-guardians__num" aria-hidden="true">
                {entry.num}
              </span>
              <span className="v149-guardians__name">{entry.name}</span>
              <span className="v149-guardians__meta">
                {entry.code} · {entry.hp} · {entry.kind}
              </span>
              {entry.isNew ? <span className="v149-guardians__tag">NOUVEAU — v1.49</span> : null}
            </li>
          ))}
        </ol>
        <p className="v149-boss__source">
          Source : ROOM_BOSSES (bossData.ts), dans l’ordre du code. Les treize premières entrées sont
          inchangées ; LE FONDEUR est la 14e, en 3-06. Musée : 14/14. Boss : 84 (70 de niveau + 14 gardiens).
        </p>
      </article>

      <h4 className="v149-lecture__sub">COMPTEURS DE LA v1.49 (RELUS DANS game-src)</h4>
      <dl className="v149-counters">
        {V149_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v149-lecture__sub">LA TRAME MESURÉE DE LA v1.49 — 6-06 HAUTE</h4>
      <article className="v149-perf" data-v149-perf="v149">
        <p className="v149-perf__ok">BUDGET DE 13 ms RESPECTÉ — MESURE UNIQUE</p>
        <h5>{V149_PERF_READING.title}</h5>
        <p className="v149-perf__text">{V149_PERF_READING.text}</p>
        <p className="v149-perf__frank">{V149_PERF_READING.frank}</p>
        <p className="v149-boss__source">{V149_PERF_READING.source}</p>
      </article>

      <p className="v137-more v149-lecture__links">
        <a href="#design-v149">
          LIRE LA LECTURE v1.49 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v149-table">
          TABLEAU TRAME v1.49 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 62 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
