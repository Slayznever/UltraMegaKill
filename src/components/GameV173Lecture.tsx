import { V173_CHECKS, V173_COUNTERS_READING, V173_VERDICT } from '../data/gameV173Lecture';

/**
 * Lecture de la v1.73 : pour LE CRIBLE, L’ENTONNOIR, LE BATTANT, LE PEIGNE et la coop,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src,
 * source, écarts et liens croisés avec #v172 / #lecture-v172.
 */
export function GameV173Lecture() {
  return (
    <section id="lecture-v173" className="v151-lecture v157-lecture" aria-labelledby="lecture-v173-title">
      <h3 className="v151-lecture__title" id="lecture-v173-title">
        LECTURE v1.73 — LE CRIBLE (HUIT CERCLES, UNE CASE CREUSE, 9 DÉGÂTS), L’ENTONNOIR (FRONT DE 9,0 À 2,4 m, SÛR À
        MOINS DE 1,8 m, 12 DÉGÂTS), LE BATTANT (22e GARDIEN, 7-04 LE PONT DE LAMES, 295 PV, DEUX TEMPS, SOIN +40 PV, CODE
        COOP 22), LE PEIGNE (39e DISPOSITION, 2-10 ET 6-10), COOP (tg, VARIANTE 22) — COMPTEURS 97 ESPÈCES, 39 DISPOSITIONS,
        70 NIVEAUX, 22 GARDIENS, 92 BOSS, 57 CRÂNES, MUSÉE 22/22, VERSION 1.73.0
      </h3>
      <p className="v151-lecture__lead">{V173_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHE DE LE BATTANT ET POINT COOP</h4>
      <div className="v151-species">
        {V173_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v173-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.73 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v173-counters="97">
        {V173_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v173-verdict="source">
        <p className="v151-perf__text">{V173_VERDICT.source}</p>
        <p className="v151-perf__frank">{V173_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v173-verdict="verdict">
        <p className="v151-perf__alert">{V173_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v173">
          SECTION v1.73 : LE CRIBLE, L’ENTONNOIR, LE BATTANT, LE PEIGNE <span aria-hidden="true">→</span>
        </a>
        <a href="#v172">
          SECTION v1.72 : LE VERGLAS, LA VOÛTE, LE MOULIN, L’ÉCHIQUIER <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v172">
          LECTURE v1.72 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-crible">
          OÙ TROUVER LE CRIBLE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-entonnoir">
          OÙ TROUVER L’ENTONNOIR (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-battant">
          FICHE BOSS DE SALLE : LE BATTANT <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-battant">
          PAGE DES GARDIENS DE SALLE : FICHE DE LE BATTANT <span aria-hidden="true">→</span>
        </a>
        <a href="#gardiens-salle">
          LES 22 GARDIENS DE SALLE — TRI, RECHERCHE ET FICHES <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v173-table">
          TABLEAU TRAME v1.73 (6-06 HAUTE, 2 PASSES) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
