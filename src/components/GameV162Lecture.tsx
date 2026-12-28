import { V162_CHECKS, V162_COUNTERS_READING, V162_VERDICT } from '../data/gameV162Lecture';

/**
 * VAGUE 76 — lecture v1.62 dans le style de #lecture-v151 à #lecture-v161 : ce qui change
 * (LE FOURCHEUR, FOURCHE et POINTE, DALLES À POINTES), ce qui est vérifié dans game-src,
 * ce qui ne l'est pas, les corrections aux légendes des captures v162-a et v162-b et le verdict.
 * La trame 6-06 HAUTE est dite comme une non-régression du contenu (salle non touchée), pas comme
 * un gain, et le budget de 13 ms n'est pas tenu sur cette passe.
 */
export function GameV162Lecture() {
  return (
    <section id="lecture-v162" className="v151-lecture v157-lecture" aria-labelledby="lecture-v162-title">
      <h3 className="v151-lecture__title" id="lecture-v162-title">
        LECTURE v1.62 — LE FOURCHEUR (18e GARDIEN, 1-06 LES FOURCHES), LES DALLES À POINTES (8e TYPE DE DANGER, 3 NIVEAUX),
        LA TRAME 6-06 HAUTE SANS GAIN ET AU-DESSUS DU BUDGET DE 13 ms — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V162_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V162_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v162-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.62 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v162-counters="18">
        {V162_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v162-verdict="verified">
        <p className="v151-perf__text">{V162_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V162_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v162-verdict="errata">
        <p className="v151-perf__alert">{V162_VERDICT.errata}</p>
        <p className="v151-species__source">{V162_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v162">
          SECTION v1.62 : LE FOURCHEUR ET LES DALLES À POINTES <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 78 ESPÈCES (INCHANGÉ) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 29 DISPOSITIONS (INCHANGÉES) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v162">
          BLOC DESIGN v1.62 (LE FOURCHEUR, DALLES À POINTES) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v162-table">
          TABLEAU TRAME v1.62 (6-06 HAUTE, 1 PASSE, BUDGET DE 13 ms NON TENU) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 67 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
