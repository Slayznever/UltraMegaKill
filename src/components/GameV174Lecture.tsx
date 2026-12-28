import { V174_CHECKS, V174_COUNTERS_READING, V174_VERDICT } from '../data/gameV174Lecture';

/**
 * Lecture de la v1.74 : pour LA BRIDE, LA CHAPELLE, LE TREUIL, LE CALVAIRE et les réparations,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src,
 * source, écarts et liens croisés avec #v173 / #lecture-v173.
 */
export function GameV174Lecture() {
  return (
    <section id="lecture-v174" className="v151-lecture v157-lecture" aria-labelledby="lecture-v174-title">
      <h3 className="v151-lecture__title" id="lecture-v174-title">
        LECTURE v1.74 — LA BRIDE (CERCLE VERROUILLÉ 0,8 → 4,6 m, DASH INTERDIT PENDANT L’ARMEMENT, 10 DÉGÂTS), LA CHAPELLE
        (GRAND CERCLE 0,8 → 15,0 m ET REFUGE VERT DE 1,7 m À 6,0 m, 12 DÉGÂTS), LE TREUIL (23e GARDIEN, 1-03 LE CONVOYEUR, 290
        PV, LA CORDE PUIS LA MANILLE, SOIN +40 PV, CODE COOP 23), LE CALVAIRE (40e DISPOSITION, 4-08 ET 7-03), RÉPARATIONS —
        COMPTEURS 99 ESPÈCES, 40 DISPOSITIONS, 70 NIVEAUX, 23 GARDIENS, 93 BOSS, 57 CRÂNES, MUSÉE 23/23, VERSION 1.74.0
      </h3>
      <p className="v151-lecture__lead">{V174_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHE DE LE TREUIL, LE CALVAIRE ET LES RÉPARATIONS</h4>
      <div className="v151-species">
        {V174_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v174-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.74 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v174-counters="99">
        {V174_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v174-verdict="source">
        <p className="v151-perf__text">{V174_VERDICT.source}</p>
        <p className="v151-perf__frank">{V174_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v174-verdict="verdict">
        <p className="v151-perf__alert">{V174_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v174">
          SECTION v1.74 : LA BRIDE, LA CHAPELLE, LE TREUIL, LE CALVAIRE <span aria-hidden="true">→</span>
        </a>
        <a href="#v173">
          SECTION v1.73 : LE CRIBLE, L’ENTONNOIR, LE BATTANT, LE PEIGNE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v173">
          LECTURE v1.73 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-bride">
          OÙ TROUVER LA BRIDE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-chapelle">
          OÙ TROUVER LA CHAPELLE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-treuil">
          FICHE BOSS DE SALLE : LE TREUIL <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v174">
          BLOC DESIGN v1.74 (CHIFFRES, RÉPARATIONS, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
