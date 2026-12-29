import { V178_CHECKS, V178_COUNTERS_READING, V178_VERDICT } from '../data/gameV178Lecture';

/**
 * Lecture de la v1.78 : pour LE RESSAC, L'ÉTREINTE, LE PISTON et LE TIRE-BOUCHON, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v177 / #lecture-v177.
 */
export function GameV178Lecture() {
  return (
    <section id="lecture-v178" className="v151-lecture v157-lecture" aria-labelledby="lecture-v178-title">
      <h3 className="v151-lecture__title" id="lecture-v178-title">
        LECTURE v1.78 — LE RESSAC (DEMI-CERCLE ARRIÈRE 0x5ac8ff DE 4,0 m, 1,0 s, 12 DÉGÂTS DANS LA MOITIÉ ARRIÈRE, 8 DISQUES DE 1,9 m),
        L’ÉTREINTE (CERCLE 0xd86aff REFERMÉ DE 6,0 m À 2,0 m, 1,2 s, 12 DÉGÂTS SI TU ES HORS DU CERCLE FINAL),
        LE PISTON (27e GARDIEN, 1-04 SALLE DES PISTONS, 305 PV, LA PRESSE PUIS LE REFOULEMENT, SOIN +40 PV, CODE COOP 27),
        LE TIRE-BOUCHON (44e DISPOSITION, 3-10 ET 5-10) — COMPTEURS 107 ESPÈCES, 44 DISPOSITIONS, 70 NIVEAUX, 27 GARDIENS, 97 BOSS,
        57 CRÂNES, MUSÉE 27/27, VERSION 1.78.0
      </h3>
      <p className="v151-lecture__lead">{V178_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHES DU RESSAC, DE L’ÉTREINTE, DU PISTON ET DU TIRE-BOUCHON</h4>
      <div className="v151-species">
        {V178_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v178-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.78 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v178-counters="107">
        {V178_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v178-verdict="source">
        <p className="v151-perf__text">{V178_VERDICT.source}</p>
        <p className="v151-perf__frank">{V178_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v178-verdict="verdict">
        <p className="v151-perf__alert">{V178_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v178">
          SECTION v1.78 : LE RESSAC, L’ÉTREINTE, LE PISTON, LE TIRE-BOUCHON <span aria-hidden="true">→</span>
        </a>
        <a href="#v177">
          SECTION v1.77 : LA NICHE, LE BASILIC, LE RELIQUAIRE, LA DIAGONALE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v177">
          LECTURE v1.77 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-ressac">
          OÙ TROUVER LE RESSAC (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-etreinte">
          OÙ TROUVER L’ÉTREINTE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-piston">
          FICHE BOSS DE SALLE : LE PISTON <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v178">
          BLOC DESIGN v1.78 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
