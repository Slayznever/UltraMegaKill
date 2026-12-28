import { V166_CHECKS, V166_COUNTERS_READING, V166_VERDICT } from '../data/gameV166Lecture';

/**
 * VAGUE 80 — lecture v1.66 dans le style de #lecture-v151 à #lecture-v165 : ce qui change
 * (L’AURÉOLE, LE DEVIN, LE DÉDALE, la trame 6-06 HAUTE), ce qui est vérifié dans game-src,
 * ce qui ne l’est pas, les précisions apportées au site (portée d’armement 5–14 m et télégraphe
 * progressif de L’AURÉOLE, correctif de sol sur le sol de référence, tableaux forcés dans
 * level/level.ts, placements précédents à |dx| ≤ 8,4, légendes des captures v166-a et v166-b) et le verdict.
 */
export function GameV166Lecture() {
  return (
    <section id="lecture-v166" className="v151-lecture v157-lecture" aria-labelledby="lecture-v166-title">
      <h3 className="v151-lecture__title" id="lecture-v166-title">
        LECTURE v1.66 — L’AURÉOLE (85e ESPÈCE, 48 PV, COURONNE CREUSE 1,2 → 1,8 m ET 2,8 → 4,2 m VERROUILLÉE SUR LE JOUEUR, 6 DÉGÂTS
        DANS L’ANNEAU SEULEMENT) ET LE DEVIN (86e ESPÈCE, 44 PV, CERCLE 1,4 → 2,2 m AU POINT PRÉVU, PLAFOND 9,0 m, 7 DÉGÂTS), LE
        DÉDALE (33e DISPOSITION, TROIS MURS DE 2,2 m), TRAME 6-06 HAUTE 10,2 / 13,6 ms — NON-RÉGRESSION SOUS UN BUDGET DE 13 ms, PAS
        UN GAIN, UNE SEULE SALLE, UNE PASSE, EN RENDU LOGICIEL : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V166_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V166_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v166-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.66 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v166-counters="86">
        {V166_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v166-verdict="verified">
        <p className="v151-perf__text">{V166_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V166_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v166-verdict="errata">
        <p className="v151-perf__alert">{V166_VERDICT.errata}</p>
        <p className="v151-species__source">{V166_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v166">
          SECTION v1.66 : L’AURÉOLE, LE DEVIN ET LE DÉDALE <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 86 ESPÈCES (L’AURÉOLE ET LE DEVIN EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 33 DISPOSITIONS (LE DÉDALE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v166">
          BLOC DESIGN v1.66 (L’AURÉOLE, LE DEVIN, LE DÉDALE) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v166-table">
          TABLEAU TRAME v1.66 (6-06 HAUTE, 1 PASSE, 10,2 / 13,6 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 71 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
