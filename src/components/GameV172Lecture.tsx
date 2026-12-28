import { V172_CHECKS, V172_COUNTERS_READING, V172_VERDICT } from '../data/gameV172Lecture';

/**
 * Lecture de la v1.72 dans le style de #lecture-v171 : LE VERGLAS, LA VOÛTE, LE MOULIN, L’ÉCHIQUIER, la session à
 * deux pages en liaison locale de test, le plafond tg, les écarts, le non testé et le verdict.
 */
export function GameV172Lecture() {
  return (
    <section id="lecture-v172" className="v151-lecture v157-lecture" aria-labelledby="lecture-v172-title">
      <h3 className="v151-lecture__title" id="lecture-v172-title">
        LECTURE v1.72 — LE VERGLAS (GEL DU DASH), LA VOÛTE (ONDE QUI NE BLESSE QU’EN L’AIR), LE MOULIN (21e GARDIEN,
        2-06 LE PÉAGE, AILES TOURNANTES), L’ÉCHIQUIER (38e DISPOSITION, 3-06 ET 5-05), TÉLÉGRAPHES tg (10 CERCLES AU
        PLUS, PLAFOND 18 SUFFISANT), SESSION À DEUX PAGES EN LIAISON LOCALE DE TEST, NON TESTÉ — COMPTEURS 95 ESPÈCES,
        38 DISPOSITIONS, 70 NIVEAUX, 21 GARDIENS, 91 BOSS, 57 CRÂNES, MUSÉE 21/21, VERSION 1.72.0
      </h3>
      <p className="v151-lecture__lead">{V172_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V172_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v172-check={check.id}>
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
                <dt>CE QUE L’ANNONCE DIT</dt>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.72 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v172-counters="95">
        {V172_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, PRÉCISIONS ET VERDICT</h4>
      <article className="v151-perf" data-v172-verdict="verified">
        <p className="v151-perf__text">{V172_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V172_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v172-verdict="errata">
        <p className="v151-perf__alert">{V172_VERDICT.errata}</p>
        <p className="v151-species__source">{V172_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v172">
          SECTION v1.72 : LE VERGLAS, LA VOÛTE, LE MOULIN, L’ÉCHIQUIER <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#v171">
          SECTION v1.71 : CORRECTIONS COOP (TÉLÉGRAPHES, FLAQUES, SOIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#v170">
          SECTION v1.70 : L’ÉQUERRE, LA GLU, LE CLOÎTRE <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v170-table">
          TABLEAU TRAME v1.70 (6-02 HAUTE — DERNIÈRE MESURE) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
