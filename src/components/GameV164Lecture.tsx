import { V164_CHECKS, V164_COUNTERS_READING, V164_VERDICT } from '../data/gameV164Lecture';

/**
 * VAGUE 78 — lecture v1.64 dans le style de #lecture-v151 à #lecture-v163 : ce qui change
 * (L’ÉCHO, L’ÉCUEIL, L’AMPHITHÉÂTRE, la trame 6-06 HAUTE), ce qui est vérifié dans game-src,
 * ce qui ne l’est pas, les corrections aux textes du site (cercle solide : contrainte de position
 * et non boîte de collision, au plus un par écueil ; filtre NOUVEAUTÉS v1.16–v1.64 ; légendes
 * des captures v164-a et v164-b) et le verdict.
 */
export function GameV164Lecture() {
  return (
    <section id="lecture-v164" className="v151-lecture v157-lecture" aria-labelledby="lecture-v164-title">
      <h3 className="v151-lecture__title" id="lecture-v164-title">
        LECTURE v1.64 — L’ÉCHO (81e ESPÈCE, 44 PV, COPIE DES PAS) ET L’ÉCUEIL (82e ESPÈCE, 56 PV, CERCLE « SOLIDE » 3,0 s),
        L’AMPHITHÉÂTRE (31e DISPOSITION, 6 BLOCS), TRAME 6-06 HAUTE 13,3 / 18,2 ms CONTRE 11,2 / 16,7 ms — PAS UN GAIN,
        MÉDIANE AU-DESSUS DU BUDGET : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V164_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V164_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v164-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.64 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v164-counters="82">
        {V164_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v164-verdict="verified">
        <p className="v151-perf__text">{V164_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V164_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v164-verdict="errata">
        <p className="v151-perf__alert">{V164_VERDICT.errata}</p>
        <p className="v151-species__source">{V164_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v164">
          SECTION v1.64 : L’ÉCHO, L’ÉCUEIL ET L’AMPHITHÉÂTRE <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 82 ESPÈCES (L’ÉCHO ET L’ÉCUEIL EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 31 DISPOSITIONS (L’AMPHITHÉÂTRE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v164">
          BLOC DESIGN v1.64 (L’ÉCHO, L’ÉCUEIL, L’AMPHITHÉÂTRE) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v164-table">
          TABLEAU TRAME v1.64 (6-06 HAUTE, 1 PASSE, 13,3 / 18,2 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 69 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
