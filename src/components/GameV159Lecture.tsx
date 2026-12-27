import { V159_CHECKS, V159_COUNTERS_READING, V159_VERDICT } from '../data/gameV159Lecture';

/**
 * VAGUE 73 — lecture v1.59 dans le style de #lecture-v151 à #lecture-v158 : ce qui change
 * (LE BOUTOIR, LA RONDE, COULOIR DES MARTYRS), ce qui est vérifié dans game-src, ce qui ne l'est
 * pas, les corrections au texte site du chat jeu (légendes des captures, muret, dispositions
 * antérieures de 5-02 et 5-06) et le verdict. La trame 6-06 HAUTE est dite comme une
 * non-régression sous le budget de 13 ms, pas un gain.
 */
export function GameV159Lecture() {
  return (
    <section id="lecture-v159" className="v151-lecture v157-lecture" aria-labelledby="lecture-v159-title">
      <h3 className="v151-lecture__title" id="lecture-v159-title">
        LECTURE v1.59 — DEUX ESPÈCES NEUVES (LE BOUTOIR, LA RONDE), LA 28e DISPOSITION COULOIR DES MARTYRS,
        LA TRAME 6-06 HAUTE (NON-RÉGRESSION, BUDGET 13 ms) — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V159_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V159_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v159-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.59 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v159-counters="74">
        {V159_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v159-verdict="verified">
        <p className="v151-perf__text">{V159_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V159_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v159-verdict="errata">
        <p className="v151-perf__alert">{V159_VERDICT.errata}</p>
        <p className="v151-species__source">{V159_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v159">
          SECTION v1.59 : LES DEUX ESPÈCES ET COULOIR DES MARTYRS <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v159">
          LIRE LA LECTURE v1.59 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v159-table">
          TABLEAU TRAME v1.59 (6-06 HAUTE, 1 PASSE, NON-RÉGRESSION) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
