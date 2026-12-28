import { V171_CHECKS, V171_COUNTERS_READING, V171_VERDICT } from '../data/gameV171Lecture';

/**
 * Lecture de la v1.71 dans le style de #lecture-v170 : les trois corrections coop (tg de L’ÉQUERRE 10 → 18,
 * flaques de LA GLU / piles dans le snapshot champ pu, soin +40 PV reversé à l’invité), la session réelle à deux
 * pages (liaison locale de test, ticker de test), les écarts signalés non corrigés, le non testé et le verdict.
 */
export function GameV171Lecture() {
  return (
    <section id="lecture-v171" className="v151-lecture v157-lecture" aria-labelledby="lecture-v171-title">
      <h3 className="v151-lecture__title" id="lecture-v171-title">
        LECTURE v1.71 — CORRECTIONS COOP (TÉLÉGRAPHES tg DE L’ÉQUERRE 10 → 18 CERCLES, FLAQUES DE LA GLU ET DES PILES
        DANS LE SNAPSHOT CHAMP pu POUR LE RALENTISSEMENT ×0,5 CHEZ L’INVITÉ, SOIN +40 PV DU GARDIEN DE SALLE REVERSÉ À
        L’INVITÉ), SESSION RÉELLE À DEUX PAGES EN 6-02 LES GRANDS ROUAGES PUIS 1-01, ÉCARTS SIGNALÉS NON CORRIGÉS, NON TESTÉ
        — COMPTEURS INCHANGÉS (93 ESPÈCES, 37 DISPOSITIONS, 70 NIVEAUX, 20 GARDIENS, 90 BOSS, 57 CRÂNES, MUSÉE 20/20),
        AUCUNE MESURE DE TRAME NOUVELLE, VERSION 1.71.0
      </h3>
      <p className="v151-lecture__lead">{V171_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V171_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v171-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.71 (RELUS DANS game-src, INCHANGÉS)</h4>
      <dl className="v151-counters" data-v171-counters="93">
        {V171_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v171-verdict="verified">
        <p className="v151-perf__text">{V171_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V171_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v171-verdict="errata">
        <p className="v151-perf__alert">{V171_VERDICT.errata}</p>
        <p className="v151-species__source">{V171_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v171">
          SECTION v1.71 : LES TROIS CORRECTIONS COOP ET LA SESSION À DEUX PAGES <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v171">
          BLOC DESIGN v1.71 (TÉLÉGRAPHES, FLAQUES, SOIN, SESSION) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#v170">
          SECTION v1.70 : L’ÉQUERRE, LA GLU, LE CLOÎTRE <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v170-table">
          TABLEAU TRAME v1.70 (6-02 HAUTE, 2 PASSES — DERNIÈRE MESURE) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
