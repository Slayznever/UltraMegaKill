import { V179_CHECKS, V179_COUNTERS_READING, V179_VERDICT } from '../data/gameV179Lecture';

/**
 * Lecture de la v1.79 : pour LE SIPHON, LE TISON, LE PÊNE et LE RÂTELIER, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v178 / #lecture-v178 / #v179.
 */
export function GameV179Lecture() {
  return (
    <section id="lecture-v179" className="v151-lecture v157-lecture" aria-labelledby="lecture-v179-title">
      <h3 className="v151-lecture__title" id="lecture-v179-title">
        LECTURE v1.79 — LE SIPHON (CERCLE CARMIN 0xe84a6a DE 2,8 m VERROUILLÉ ET ANNEAU DE 1,1 m À SES PIEDS, 0,95 s, 10 DÉGÂTS ET 12 PV VOLÉS),
        LE TISON (CERCLE ORANGE 0xffb24a OUVERT DE 2,2 m À 3,4 m, 0,95 s, PUIS COURONNE LÉTALE 2,4 s À 4,6 m/s, 12 DÉGÂTS AU PREMIER CONTACT),
        LE PÊNE (28e GARDIEN, 7-05 LA SALLE DES SERRURES, 315 PV, LE VERROU PUIS LE CONTRE-VERROU, SOIN +40 PV, CODE COOP 28),
        LE RÂTELIER (45e DISPOSITION, 3-09 ET 7-06) — COMPTEURS 109 ESPÈCES, 45 DISPOSITIONS, 70 NIVEAUX, 28 GARDIENS, 98 BOSS,
        57 CRÂNES, MUSÉE 28/28, VERSION 1.79.0
      </h3>
      <p className="v151-lecture__lead">{V179_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHES DU SIPHON, DU TISON, DU PÊNE ET DU RÂTELIER</h4>
      <div className="v151-species">
        {V179_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v179-check={check.id}>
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
                <dt>CE QU’IL FAIT</dt>
                <dd>{check.does}</dd>
              </div>
              <div>
                <dt>COMMENT LE CONTRE</dt>
                <dd>{check.counter}</dd>
              </div>
              <div>
                <dt>OÙ ON LE RENCONTRE</dt>
                <dd>{check.note}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{check.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.79 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v179-counters="109">
        {V179_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v179-verdict="source">
        <p className="v151-perf__text">{V179_VERDICT.source}</p>
        <p className="v151-perf__frank">{V179_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v179-verdict="verdict">
        <p className="v151-perf__alert">{V179_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v179">
          SECTION v1.79 : LE SIPHON, LE TISON, LE PÊNE, LE RÂTELIER <span aria-hidden="true">→</span>
        </a>
        <a href="#v178">
          SECTION v1.78 : LE RESSAC, L’ÉTREINTE, LE PISTON, LE TIRE-BOUCHON <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v178">
          LECTURE v1.78 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-siphon">
          OÙ TROUVER LE SIPHON (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-tison">
          OÙ TROUVER LE TISON (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-pene">
          FICHE GARDIEN DE SALLE : LE PÊNE <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-ratelier">
          FICHE DISPOSITION : LE RÂTELIER (3-09, 7-06) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v179">
          BLOC DESIGN v1.79 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
