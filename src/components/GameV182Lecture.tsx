import { V182_CHECKS, V182_COUNTERS_READING, V182_VERDICT } from '../data/gameV182Lecture';

/**
 * Lecture de la v1.82 : pour LA SECOUSSE, LE MUET, LE BALANCIER et LE CIRQUE, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v182 / #v181 / #lecture-v181.
 */
export function GameV182Lecture() {
  return (
    <section id="lecture-v182" className="v151-lecture v157-lecture" aria-labelledby="lecture-v182-title">
      <h3 className="v151-lecture__title" id="lecture-v182-title">
        LECTURE v1.82 — LA SECOUSSE (CERCLE PAILLE 0xd8c05a DE 3,0 m VERROUILLÉ, 0,9 s, 13 DÉGÂTS AU SOL SEULEMENT, L’AIR À PLUS DE 0,6 m EST SÛR),
        LE MUET (CERCLE BLEU GLACIER 0x8ad0e0 DE 2,9 m VERROUILLÉ, 0,95 s, 14 DÉGÂTS SEULEMENT SI TU AS TIRÉ DEPUIS L’ARMEMENT),
        LE BALANCIER (31e GARDIEN, 6-04 LE CONVOYEUR CÉLESTE, 308 PV, LE CONTRE-POIDS PUIS LE BALAYAGE, SOIN +40 PV, CODE COOP 31),
        LE CIRQUE (48e DISPOSITION, 4-03 ET 6-08) — COMPTEURS 115 ESPÈCES, 48 DISPOSITIONS, 70 NIVEAUX, 31 GARDIENS, 101 BOSS,
        57 CRÂNES, MUSÉE 31/31, VERSION 1.82.0
      </h3>
      <p className="v151-lecture__lead">{V182_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA SECOUSSE, DU MUET, DU BALANCIER ET DU CIRQUE</h4>
      <div className="v151-species">
        {V182_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v182-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.82 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v182-counters="115">
        {V182_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v182-verdict="source">
        <p className="v151-perf__text">{V182_VERDICT.source}</p>
        <p className="v151-perf__frank">{V182_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v182-verdict="verdict">
        <p className="v151-perf__alert">{V182_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v182">
          SECTION v1.82 : LA SECOUSSE, LE MUET, LE BALANCIER, LE CIRQUE <span aria-hidden="true">→</span>
        </a>
        <a href="#v181">
          SECTION v1.81 : LA SÈVE, L’ÉTOUPE, LE GOUFFRE, LE RÉDUIT <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v181">
          LECTURE v1.81 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-secousse">
          OÙ TROUVER LA SECOUSSE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-muet">
          OÙ TROUVER LE MUET (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-balancier">
          FICHE GARDIEN DE SALLE : LE BALANCIER <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-cirque">
          FICHE DISPOSITION : LE CIRQUE (4-03, 6-08) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v182">
          BLOC DESIGN v1.82 (CHIFFRES, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
