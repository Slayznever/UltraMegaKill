import { V183_CHECKS, V183_COUNTERS_READING, V183_VERDICT } from '../data/gameV183Lecture';

/**
 * Lecture de la v1.83 : pour LA LICE, LE BOULET, LE MENEUR, LE VANTAIL et LE CHAS, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v183 / #v182 / #lecture-v182.
 */
export function GameV183Lecture() {
  return (
    <section id="lecture-v183" className="v151-lecture v157-lecture" aria-labelledby="lecture-v183-title">
      <h3 className="v151-lecture__title" id="lecture-v183-title">
        LECTURE v1.83 — LA LICE (CERCLE VERT LIME 0xd8ff5a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QUE TU T’ES RAPPROCHÉ D’ELLE D’AU MOINS 0,5 m),
        LE BOULET (BOULET DE CUIVRE 0xf0a03a À 0,35 m DU SOL ET 9 m/s, 15 DÉGÂTS PARABLES, UN SAUT DE PLUS DE 0,65 m LE LAISSE PASSER DESSOUS),
        LE MENEUR (AUCUNE ATTAQUE, AURA BLEU-ROI 0x6a8aff DE 9,0 m QUI ACCÉLÈRE LA RECHARGE DES AUTRES ENNEMIS ORDINAIRES ×1,6),
        LE VANTAIL (32e GARDIEN, 7-08 LA FORGE DES PORTES, 312 PV, LA FERMETURE : DEUX DISQUES DE CUIVRE 0xffa860 DE 2,4 m QUI GLISSENT DE ±5,0 m À ±1,4 m, SOIN +40 PV, CODE COOP 32),
        LE CHAS (49e DISPOSITION, 7-07 ET 7-08) — COMPTEURS 118 ESPÈCES, 49 DISPOSITIONS, 70 NIVEAUX, 32 GARDIENS, 102 BOSS,
        57 CRÂNES, MUSÉE 32/32, VERSION 1.83.0
      </h3>
      <p className="v151-lecture__lead">{V183_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA LICE, DU BOULET, DU MENEUR, DU VANTAIL ET DU CHAS</h4>
      <div className="v151-species">
        {V183_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v183-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.83 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v183-counters="118">
        {V183_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v183-verdict="source">
        <p className="v151-perf__text">{V183_VERDICT.source}</p>
        <p className="v151-perf__frank">{V183_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v183-verdict="verdict">
        <p className="v151-perf__alert">{V183_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v183">
          SECTION v1.83 : LA LICE, LE BOULET, LE MENEUR, LE VANTAIL, LE CHAS <span aria-hidden="true">→</span>
        </a>
        <a href="#v182">
          SECTION v1.82 : LA SECOUSSE, LE MUET, LE BALANCIER, LE CIRQUE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v182">
          LECTURE v1.82 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-lice">
          OÙ TROUVER LA LICE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-boulet">
          OÙ TROUVER LE BOULET (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-meneur">
          OÙ TROUVER LE MENEUR (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-vantail">
          FICHE GARDIEN DE SALLE : LE VANTAIL <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-chas">
          FICHE DISPOSITION : LE CHAS (7-07, 7-08) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v183">
          BLOC DESIGN v1.83 (CHIFFRES, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
