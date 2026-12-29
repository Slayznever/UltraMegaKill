import { V181_CHECKS, V181_COUNTERS_READING, V181_VERDICT } from '../data/gameV181Lecture';

/**
 * Lecture de la v1.81 : pour LA SÈVE, L'ÉTOUPE, LE GOUFFRE et LE RÉDUIT, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v180 / #v179 / #v181.
 */
export function GameV181Lecture() {
  return (
    <section id="lecture-v181" className="v151-lecture v157-lecture" aria-labelledby="lecture-v181-title">
      <h3 className="v151-lecture__title" id="lecture-v181-title">
        LECTURE v1.81 — LA SÈVE (ANNEAU VERT 0x6ae05a OUVERT DE 1,0 m À 8,0 m, 0,85 s, +10 PV PAR ALLIÉ VIVANT DANS 8,0 m, ELLE NE FRAPPE PAS),
        L’ÉTOUPE (CERCLE LILAS 0xc0a0e0 DE 2,8 m VERROUILLÉ, 0,95 s, ENRAYE LES ARMES À FEU ET LE LANCE-CUIVRE 3,0 s SANS DÉGÂT),
        LE GOUFFRE (30e GARDIEN, 4-06 SANS FOND, 305 PV, LES RIVES PUIS LE FOND, SOIN +40 PV, CODE COOP 30),
        LE RÉDUIT (47e DISPOSITION, 3-07 ET 7-09) — COMPTEURS 113 ESPÈCES, 47 DISPOSITIONS, 70 NIVEAUX, 30 GARDIENS, 100 BOSS,
        57 CRÂNES, MUSÉE 30/30, VERSION 1.81.0
      </h3>
      <p className="v151-lecture__lead">{V181_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA SÈVE, DE L’ÉTOUPE, DU GOUFFRE ET DU RÉDUIT</h4>
      <div className="v151-species">
        {V181_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v181-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.81 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v181-counters="113">
        {V181_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v181-verdict="source">
        <p className="v151-perf__text">{V181_VERDICT.source}</p>
        <p className="v151-perf__frank">{V181_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v181-verdict="verdict">
        <p className="v151-perf__alert">{V181_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v181">
          SECTION v1.81 : LA SÈVE, L’ÉTOUPE, LE GOUFFRE, LE RÉDUIT <span aria-hidden="true">→</span>
        </a>
        <a href="#v179">
          SECTION v1.79 : LE SIPHON, LE TISON, LE PÊNE, LE RÂTELIER <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v179">
          LECTURE v1.79 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-seve">
          OÙ TROUVER LA SÈVE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-etoupe">
          OÙ TROUVER L’ÉTOUPE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-gouffre">
          FICHE GARDIEN DE SALLE : LE GOUFFRE <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-reduit">
          FICHE DISPOSITION : LE RÉDUIT (3-07, 7-09) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v181">
          BLOC DESIGN v1.81 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
