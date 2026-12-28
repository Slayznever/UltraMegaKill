import { V172_CHECKS, V172_COUNTERS_READING, V172_VERDICT } from '../data/gameV172Lecture';

/**
 * Lecture de la v1.72 : pour LE VERGLAS, LA VOÛTE, LE MOULIN, L’ÉCHIQUIER et la coop,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src,
 * source, écarts et liens croisés avec #v171 / #lecture-v171.
 */
export function GameV172Lecture() {
  return (
    <section id="lecture-v172" className="v151-lecture v157-lecture" aria-labelledby="lecture-v172-title">
      <h3 className="v151-lecture__title" id="lecture-v172-title">
        LECTURE v1.72 — LE VERGLAS (GEL DU DASH 3,0 s, SANS DÉGÂT), LA VOÛTE (11 DÉGÂTS SEULEMENT EN L’AIR), LE MOULIN
        (21e GARDIEN, 2-06 LE PÉAGE, 300 PV, LES AILES, SOIN +40 PV, CODE COOP 21), L’ÉCHIQUIER (38e DISPOSITION, 3-06 ET
        5-05), COOP (gi ET tg, PLAFOND 18) — COMPTEURS 95 ESPÈCES, 38 DISPOSITIONS, 70 NIVEAUX, 21 GARDIENS, 91 BOSS,
        57 CRÂNES, MUSÉE 21/21, VERSION 1.72.0
      </h3>
      <p className="v151-lecture__lead">{V172_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHE DE LE MOULIN ET POINT COOP</h4>
      <div className="v151-species">
        {V172_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v172-check={check.id}>
            <header className="v151-species__head">
              <h5>
                {check.num} — {check.name}
              </h5>
              <span className="v151-species__hp">{check.badge}</span>
            </header>
            <p className="v151-species__chapter">{check.where}</p>
            <p className="v151-species__role">{check.role}</p>
            <p className="v151-species__speed">{check.stats}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QU’ELLE FAIT</dt>
                <dd>{check.does}</dd>
              </div>
              <div>
                <dt>COMMENT LA CONTRE</dt>
                <dd>{check.counter}</dd>
              </div>
              <div>
                <dt>OÙ ON LA RENCONTRE</dt>
                <dd>{check.note}</dd>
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

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v172-verdict="source">
        <p className="v151-perf__text">{V172_VERDICT.source}</p>
        <p className="v151-perf__frank">{V172_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v172-verdict="verdict">
        <p className="v151-perf__alert">{V172_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v172">
          SECTION v1.72 : LE VERGLAS, LA VOÛTE, LE MOULIN, L’ÉCHIQUIER <span aria-hidden="true">→</span>
        </a>
        <a href="#v171">
          SECTION v1.71 : CORRECTIONS COOP (TÉLÉGRAPHES, FLAQUES, SOIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v171">
          LECTURE v1.71 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-verglas">
          OÙ TROUVER LE VERGLAS (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-voute">
          OÙ TROUVER LA VOÛTE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-moulin">
          FICHE BOSS DE SALLE : LE MOULIN <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v170-table">
          TABLEAU TRAME v1.70 (6-02 HAUTE — DERNIÈRE MESURE) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
