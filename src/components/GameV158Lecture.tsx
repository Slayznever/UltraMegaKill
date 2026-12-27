import { V158_CHECKS, V158_COUNTERS_READING, V158_VERDICT } from '../data/gameV158Lecture';

/**
 * VAGUE 66 — lecture v1.58 dans le style de #lecture-v151 à #lecture-v157 : ce qui change
 * (errata du niveau 23, markTree revérifié sur 5 crânes sans défi, L'ENRAYEUR, LE SUINTEMENT,
 * ESTRADE DES NOYÉS), ce qui est vérifié dans game-src, ce qui ne l'est pas, les corrections
 * au texte site du chat jeu et le verdict. La trame 6-06 HAUTE est dite comme une
 * non-régression sur une seule passe, pas un gain.
 */
export function GameV158Lecture() {
  return (
    <section id="lecture-v158" className="v151-lecture v157-lecture" aria-labelledby="lecture-v158-title">
      <h3 className="v151-lecture__title" id="lecture-v158-title">
        LECTURE v1.58 — DEUX ESPÈCES NEUVES (L’ENRAYEUR, LE SUINTEMENT), LA 27e DISPOSITION ESTRADE DES NOYÉS,
        L’ERRATA 3-04 SOUFFLET 03 ET LE RELEVÉ markTree SUR 5 CRÂNES — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V158_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V158_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v158-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.58 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v158-counters="72">
        {V158_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, ERRATA ET VERDICT</h4>
      <article className="v151-perf" data-v158-verdict="verified">
        <p className="v151-perf__text">{V158_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V158_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v158-verdict="errata">
        <p className="v151-perf__alert">{V158_VERDICT.errata}</p>
        <p className="v151-species__source">{V158_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v158">
          SECTION v1.58 : LES DEUX ESPÈCES ET L’ESTRADE DES NOYÉS <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v158">
          LIRE LA LECTURE v1.58 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v158-table">
          TABLEAU TRAME v1.58 (6-06 HAUTE, 1 PASSE, NON-RÉGRESSION) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
