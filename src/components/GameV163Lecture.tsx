import { V163_CHECKS, V163_COUNTERS_READING, V163_VERDICT } from '../data/gameV163Lecture';

/**
 * VAGUE 77 — lecture v1.63 dans le style de #lecture-v151 à #lecture-v162 : ce qui change
 * (LE PIVOT, L’ENTRAVE, BELVÉDÈRE SUR PILOTIS, la trame 6-06 HAUTE), ce qui est vérifié dans game-src,
 * ce qui ne l’est pas, les corrections aux textes du site (|Δy| 2,6 m, onzième emplacement, légendes
 * des captures v163-a et v163-b) et le verdict.
 */
export function GameV163Lecture() {
  return (
    <section id="lecture-v163" className="v151-lecture v157-lecture" aria-labelledby="lecture-v163-title">
      <h3 className="v151-lecture__title" id="lecture-v163-title">
        LECTURE v1.63 — LE PIVOT (79e ESPÈCE, 46 PV, ÉCHANGE DE PLACE) ET L’ENTRAVE (80e ESPÈCE, 50 PV, CHAÎNE DE 2,0 s),
        BELVÉDÈRE SUR PILOTIS (30e DISPOSITION, 7 BLOCS), TRAME 6-06 HAUTE 11,2 / 16,7 ms SANS GAIN — CE QUI CHANGE,
        CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V163_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V163_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v163-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.63 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v163-counters="80">
        {V163_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v163-verdict="verified">
        <p className="v151-perf__text">{V163_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V163_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v163-verdict="errata">
        <p className="v151-perf__alert">{V163_VERDICT.errata}</p>
        <p className="v151-species__source">{V163_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v163">
          SECTION v1.63 : LE PIVOT, L’ENTRAVE ET LE BELVÉDÈRE <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 80 ESPÈCES (LE PIVOT ET L’ENTRAVE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 30 DISPOSITIONS (BELVÉDÈRE SUR PILOTIS EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v163">
          BLOC DESIGN v1.63 (LE PIVOT, L’ENTRAVE, BELVÉDÈRE SUR PILOTIS) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v163-table">
          TABLEAU TRAME v1.63 (6-06 HAUTE, 1 PASSE, 11,2 / 16,7 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 68 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
