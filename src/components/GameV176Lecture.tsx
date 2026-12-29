import { V176_CHECKS, V176_COUNTERS_READING, V176_VERDICT } from '../data/gameV176Lecture';

/**
 * Lecture de la v1.76 : pour LES CISEAUX, LA GIRANDOLE, LE RESSORT et LES STALLES, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; vérification du commentaire de LE CALVAIRE ; compteurs relus dans
 * game-src, source, écarts et liens croisés avec #v175 / #lecture-v175.
 */
export function GameV176Lecture() {
  return (
    <section id="lecture-v176" className="v151-lecture v157-lecture" aria-labelledby="lecture-v176-title">
      <h3 className="v151-lecture__title" id="lecture-v176-title">
        LECTURE v1.76 — LES CISEAUX (DEUX CERCLES CROISÉS 0x9a6ae0 DE 3,0 m, LE SECOND À 1,6 m DERRIÈRE LE POINT VERROUILLÉ, 1,1 s, 11 DÉGÂTS
        SEULEMENT DANS LES DEUX), LA GIRANDOLE (TROIS DISQUES 0xff9a3c DE 1,5 m À 3,0 m DU POINT VERROUILLÉ, 60°/s, 1,1 s, 12 DÉGÂTS),
        LE RESSORT (25e GARDIEN, 2-08 LA CHAMBRE FORTE, 260 PV, LA POUTRE, SOIN +40 PV, CODE COOP 25), LES STALLES (42e DISPOSITION, 3-03 ET
        5-06), VÉRIFICATION DU COMMENTAIRE DE LE CALVAIRE — COMPTEURS 103 ESPÈCES, 42 DISPOSITIONS, 70 NIVEAUX, 25 GARDIENS, 95 BOSS, 57 CRÂNES,
        MUSÉE 25/25, VERSION 1.76.0
      </h3>
      <p className="v151-lecture__lead">{V176_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHES DE LES CISEAUX, LA GIRANDOLE, LE RESSORT ET LES STALLES</h4>
      <div className="v151-species">
        {V176_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v176-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.76 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v176-counters="103">
        {V176_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v176-verdict="source">
        <p className="v151-perf__text">{V176_VERDICT.source}</p>
        <p className="v151-perf__frank">{V176_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v176-verdict="verdict">
        <p className="v151-perf__alert">{V176_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v176">
          SECTION v1.76 : LES CISEAUX, LA GIRANDOLE, LE RESSORT, LES STALLES <span aria-hidden="true">→</span>
        </a>
        <a href="#v175">
          SECTION v1.75 : L’ÉTAU, L’ARGUS, LE LINGOT, LES ORGUES <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v175">
          LECTURE v1.75 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-ciseaux">
          OÙ TROUVER LES CISEAUX (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-girandole">
          OÙ TROUVER LA GIRANDOLE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-ressort">
          FICHE BOSS DE SALLE : LE RESSORT <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v176">
          BLOC DESIGN v1.76 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
