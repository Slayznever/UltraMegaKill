import { V185_CHECKS, V185_COUNTERS_READING, V185_VERDICT } from '../data/gameV185Lecture';

/**
 * Lecture de la v1.85 : pour LA RANCUNE, LA DÎME, LE CORTÈGE, LE NOYAU, LE CARREFOUR et la passe de lisibilité,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts
 * et liens croisés avec #v185 / #lecture-v184 / #design-v185.
 */
export function GameV185Lecture() {
  return (
    <section id="lecture-v185" className="v151-lecture v157-lecture v185-lecture" aria-labelledby="lecture-v185-title">
      <h3 className="v151-lecture__title" id="lecture-v185-title">
        LECTURE v1.85 — LA RANCUNE (CERCLE ROSE 0xff4a7a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU L’AS BLESSÉE PENDANT L’ARMEMENT),
        LA DÎME (CERCLE OR PÂLE 0xffe066 DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI TES PV ONT AUGMENTÉ PENDANT L’ARMEMENT),
        LE CORTÈGE (CERCLE CYAN 0x5ac8ff DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI UN AUTRE ENNEMI ORDINAIRE VIVANT EST À 8,0 m OU MOINS),
        LE NOYAU (34e GARDIEN, 6-10 LE CŒUR DE LA MACHINE, 316 PV, COQUE FERMÉE, LE COURT-CIRCUIT ET LES DEUX PÔLES, SOIN +40 PV, CODE COOP 34),
        LE CARREFOUR (51e DISPOSITION, 6-05 ET 7-07 ; LE CHAS RESTE EN 7-08) ET LA PASSE DE LISIBILITÉ (AMBIANCES 8 À 11) — COMPTEURS 124 ESPÈCES, 51 DISPOSITIONS, 70 NIVEAUX, 34 GARDIENS, 104 BOSS,
        57 CRÂNES, MUSÉE 34/34, VERSION 1.85.0
      </h3>
      <p className="v151-lecture__lead">{V185_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA RANCUNE, DE LA DÎME, DU CORTÈGE, DU NOYAU, DU CARREFOUR ET DE LA PASSE DE LISIBILITÉ</h4>
      <div className="v151-species">
        {V185_CHECKS.map((check) => (
          <article className="v151-species__card v185-check" key={check.id} data-v185-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.85 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v185-counters="124">
        {V185_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v185-verdict="source">
        <p className="v151-perf__text">{V185_VERDICT.source}</p>
        <p className="v151-perf__frank">{V185_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v185-verdict="verdict">
        <p className="v151-perf__alert">{V185_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v185">
          SECTION v1.85 : LA RANCUNE, LA DÎME, LE CORTÈGE, LE NOYAU, LE CARREFOUR <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v184">
          LECTURE v1.84 : CE QU’ELLE FAIT, COMMENT LA CONTRE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-rancune">
          OÙ TROUVER LA RANCUNE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-dime">
          OÙ TROUVER LA DÎME (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-cortege">
          OÙ TROUVER LE CORTÈGE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-noyau">
          FICHE GARDIEN DE SALLE : LE NOYAU <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-carrefour">
          FICHE DISPOSITION : LE CARREFOUR (6-05, 7-07) <span aria-hidden="true">→</span>
        </a>
        <a href="#familles">
          FAMILLES DE MÉCANIQUE (124 ESPÈCES) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v185">
          BLOC DESIGN v1.85 : LA PASSE DE LISIBILITÉ <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
