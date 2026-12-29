import { V177_CHECKS, V177_COUNTERS_READING, V177_VERDICT } from '../data/gameV177Lecture';

/**
 * Lecture de la v1.77 : pour LA NICHE, LE BASILIC, LE RELIQUAIRE et LA DIAGONALE, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v176 / #lecture-v176.
 */
export function GameV177Lecture() {
  return (
    <section id="lecture-v177" className="v151-lecture v157-lecture" aria-labelledby="lecture-v177-title">
      <h3 className="v151-lecture__title" id="lecture-v177-title">
        LECTURE v1.77 — LA NICHE (CERCLE-REFUGE 0x3ae8c0 DE 2,6 m À 4,0 m DU POINT VERROUILLÉ, 1,1 s, 12 DÉGÂTS SI TU ES HORS DU CERCLE),
        LE BASILIC (CERCLE 0x8ee04a DE 3,0 m VERROUILLÉ, 1,0 s, 11 DÉGÂTS SI TU ES DEDANS ET SI TU LE REGARDES, CÔNE DE 50°),
        LE RELIQUAIRE (26e GARDIEN, 5-04 LA NEF BLANCHE, 310 PV, LA RELIQUE PUIS LA RIPOSTE AU MÊME POINT, SOIN +40 PV, CODE COOP 26),
        LA DIAGONALE (43e DISPOSITION, 1-10 ET 4-10) — COMPTEURS 105 ESPÈCES, 43 DISPOSITIONS, 70 NIVEAUX, 26 GARDIENS, 96 BOSS,
        57 CRÂNES, MUSÉE 26/26, VERSION 1.77.0
      </h3>
      <p className="v151-lecture__lead">{V177_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHES DE LA NICHE, LE BASILIC, LE RELIQUAIRE ET LA DIAGONALE</h4>
      <div className="v151-species">
        {V177_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v177-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.77 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v177-counters="105">
        {V177_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v177-verdict="source">
        <p className="v151-perf__text">{V177_VERDICT.source}</p>
        <p className="v151-perf__frank">{V177_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v177-verdict="verdict">
        <p className="v151-perf__alert">{V177_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v177">
          SECTION v1.77 : LA NICHE, LE BASILIC, LE RELIQUAIRE, LA DIAGONALE <span aria-hidden="true">→</span>
        </a>
        <a href="#v176">
          SECTION v1.76 : LES CISEAUX, LA GIRANDOLE, LE RESSORT, LES STALLES <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v176">
          LECTURE v1.76 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-niche">
          OÙ TROUVER LA NICHE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-basilic">
          OÙ TROUVER LE BASILIC (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-reliquaire">
          FICHE BOSS DE SALLE : LE RELIQUAIRE <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v177">
          BLOC DESIGN v1.77 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
