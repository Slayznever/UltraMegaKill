import { V161_CHECKS, V161_COUNTERS_READING, V161_VERDICT } from '../data/gameV161Lecture';

/**
 * VAGUE 75 — lecture v1.61 dans le style de #lecture-v151 à #lecture-v160 : ce qui change
 * (LE RODEUR, LE PHARE, REMPARTS CROISÉS), ce qui est vérifié dans game-src, ce qui ne l'est
 * pas, les corrections aux légendes des captures v161-a et v161-b et le verdict. La trame
 * 6-06 HAUTE est dite comme PLUS HAUTE que la v1.60, pas comme un gain.
 */
export function GameV161Lecture() {
  return (
    <section id="lecture-v161" className="v151-lecture v157-lecture" aria-labelledby="lecture-v161-title">
      <h3 className="v151-lecture__title" id="lecture-v161-title">
        LECTURE v1.61 — DEUX ESPÈCES NEUVES (LE RODEUR, LE PHARE), LA 29e DISPOSITION REMPARTS CROISÉS,
        LA TRAME 6-06 HAUTE PLUS HAUTE QUE LA v1.60 (PAS UN GAIN, BUDGET 13 ms) — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V161_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V161_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v161-check={check.id}>
            <header className="v151-species__head">
              <h5>
                {check.num} — {check.name}
              </h5>
              <span className="v151-species__hp">{check.hp}</span>
            </header>
            <p className="v151-species__chapter">{check.chapter}</p>
            <p className="v151-species__role">{check.role}</p>
            <p className="v151-species__speed">{check.speed}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QUE LE CHAT JEU ANNONCE</dt>
                <dd>{check.does}</dd>
              </div>
              <div>
                <dt>CE QUE DIT LE CODE, RELU</dt>
                <dd>{check.counter}</dd>
              </div>
              <div>
                <dt>PRÉCISION, RÉSERVE OU NON VÉRIFIÉ</dt>
                <dd>{check.where}</dd>
              </div>
              <div className="v151-species__diff">
                <dt>VERDICT</dt>
                <dd>{check.close}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{check.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.61 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v161-counters="78">
        {V161_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v161-verdict="verified">
        <p className="v151-perf__text">{V161_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V161_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v161-verdict="errata">
        <p className="v151-perf__alert">{V161_VERDICT.errata}</p>
        <p className="v151-species__source">{V161_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v161">
          SECTION v1.61 : LES DEUX ESPÈCES ET REMPARTS CROISÉS <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 78 ESPÈCES (LE RODEUR, LE PHARE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 29 DISPOSITIONS (REMPARTS CROISÉS) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v161-table">
          TABLEAU TRAME v1.61 (6-06 HAUTE, 1 PASSE, PLUS HAUTE QUE LA v1.60) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
