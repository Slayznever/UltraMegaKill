import { V157_CHECKS, V157_COUNTERS_READING, V157_VERDICT } from '../data/gameV157Lecture';

/**
 * VAGUE 66 — lecture v1.57 dans le style de #lecture-v151 à #lecture-v156 : ce qui change
 * (correctif markTree, LE TAMBOUR en 3-04 SOUFFLET 03), ce qui est vérifié dans game-src,
 * ce qui ne l'est pas, l'errata du nom de niveau et le verdict. La trame 6-06 HAUTE est dite
 * comme une seule passe, sans gain démontré.
 */
export function GameV157Lecture() {
  return (
    <section id="lecture-v157" className="v151-lecture v157-lecture" aria-labelledby="lecture-v157-title">
      <h3 className="v151-lecture__title" id="lecture-v157-title">
        LECTURE v1.57 — LE CORRECTIF QUI REND LEUR MOUVEMENT AUX CRÂNES D’OR ET À L’OBJET DE LORE, ET LE TAMBOUR,
        SEIZIÈME GARDIEN DE SALLE EN 3-04 SOUFFLET 03 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V157_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V157_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v157-check={check.id}>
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
                <dt>ERRATA, RÉSERVE OU NON VÉRIFIÉ</dt>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.57 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v157-counters="70">
        {V157_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, ERRATA ET VERDICT</h4>
      <article className="v151-perf" data-v157-verdict="verified">
        <p className="v151-perf__text">{V157_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V157_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v157-verdict="errata">
        <p className="v151-perf__alert">{V157_VERDICT.errata}</p>
        <p className="v151-species__source">{V157_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v157">
          SECTION v1.57 : LE TAMBOUR ATTAQUE PAR ATTAQUE <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v157">
          LIRE LA LECTURE v1.57 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v157-table">
          TABLEAU TRAME v1.57 (6-06 HAUTE, 1 PASSE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
