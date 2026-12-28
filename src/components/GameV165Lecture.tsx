import { V165_CHECKS, V165_COUNTERS_READING, V165_VERDICT } from '../data/gameV165Lecture';

/**
 * VAGUE 79 — lecture v1.65 dans le style de #lecture-v151 à #lecture-v164 : ce qui change
 * (LE PISTEUR, L’ÉVENTAIL, LE BASTION, la trame 6-06 HAUTE), ce qui est vérifié dans game-src,
 * ce qui ne l’est pas, les précisions apportées au site (centre du cercle non verrouillé,
 * télégraphe de L’ÉVENTAIL 1,5 → 2,0 m, coquille du texte de comportement de LE PISTEUR dans
 * enemyRoster.ts, légendes des captures v165-a et v165-b) et le verdict.
 */
export function GameV165Lecture() {
  return (
    <section id="lecture-v165" className="v151-lecture v157-lecture" aria-labelledby="lecture-v165-title">
      <h3 className="v151-lecture__title" id="lecture-v165-title">
        LECTURE v1.65 — LE PISTEUR (83e ESPÈCE, 46 PV, CERCLE 3,2 → 2,4 m QUI POURSUIT) ET L’ÉVENTAIL (84e ESPÈCE, 52 PV,
        CINQ CERCLES EN ÉVENTAIL), LE BASTION (32e DISPOSITION, 7 BLOCS), TRAME 6-06 HAUTE 12,8 / 19,0 ms CONTRE 13,3 / 18,2 ms
        — PAS UN GAIN, MÉDIANE DE JUSTESSE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V165_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V165_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v165-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.65 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v165-counters="84">
        {V165_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v165-verdict="verified">
        <p className="v151-perf__text">{V165_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V165_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v165-verdict="errata">
        <p className="v151-perf__alert">{V165_VERDICT.errata}</p>
        <p className="v151-species__source">{V165_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v165">
          SECTION v1.65 : LE PISTEUR, L’ÉVENTAIL ET LE BASTION <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 84 ESPÈCES (LE PISTEUR ET L’ÉVENTAIL EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 32 DISPOSITIONS (LE BASTION EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v165">
          BLOC DESIGN v1.65 (LE PISTEUR, L’ÉVENTAIL, LE BASTION) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v165-table">
          TABLEAU TRAME v1.65 (6-06 HAUTE, 1 PASSE, 12,8 / 19,0 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 70 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
