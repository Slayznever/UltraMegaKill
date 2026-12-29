import { V175_CHECKS, V175_COUNTERS_READING, V175_VERDICT } from '../data/gameV175Lecture';

/**
 * Lecture de la v1.75 : pour L’ÉTAU, L’ARGUS, LE LINGOT, LES ORGUES et la correction de commentaire de
 * LE CALVAIRE, ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans
 * game-src, source, écarts et liens croisés avec #v174 / #lecture-v174.
 */
export function GameV175Lecture() {
  return (
    <section id="lecture-v175" className="v151-lecture v157-lecture" aria-labelledby="lecture-v175-title">
      <h3 className="v151-lecture__title" id="lecture-v175-title">
        LECTURE v1.75 — L’ÉTAU (DEUX CERCLES FIXES 0xffc85a DE 2,8 m À 2,2 m SUR TES FLANCS, 1,0 s, 11 DÉGÂTS), L’ARGUS
        (CERCLE FIXE 0x58c8e8 DE 4,6 m VERROUILLÉ, 1,1 s, 10 DÉGÂTS SEULEMENT À VUE INTACTE), LE LINGOT (24e GARDIEN, 3-08
        SCORIES, 300 PV, LA COULÉE, SOIN +40 PV, CODE COOP 24), LES ORGUES (41e DISPOSITION, 2-09 ET 6-07), CORRECTION DE
        COMMENTAIRE DE LE CALVAIRE — COMPTEURS 101 ESPÈCES, 41 DISPOSITIONS, 70 NIVEAUX, 24 GARDIENS, 94 BOSS, 57 CRÂNES, MUSÉE
        24/24, VERSION 1.75.0
      </h3>
      <p className="v151-lecture__lead">{V175_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHE DE LE LINGOT, LES ORGUES ET LA CORRECTION DE COMMENTAIRE</h4>
      <div className="v151-species">
        {V175_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v175-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.75 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v175-counters="101">
        {V175_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v175-verdict="source">
        <p className="v151-perf__text">{V175_VERDICT.source}</p>
        <p className="v151-perf__frank">{V175_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v175-verdict="verdict">
        <p className="v151-perf__alert">{V175_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v175">
          SECTION v1.75 : L’ÉTAU, L’ARGUS, LE LINGOT, LES ORGUES <span aria-hidden="true">→</span>
        </a>
        <a href="#v174">
          SECTION v1.74 : LA BRIDE, LA CHAPELLE, LE TREUIL, LE CALVAIRE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v174">
          LECTURE v1.74 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-etau">
          OÙ TROUVER L’ÉTAU (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-argus">
          OÙ TROUVER L’ARGUS (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-room-boss-lingot">
          FICHE BOSS DE SALLE : LE LINGOT <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v175">
          BLOC DESIGN v1.75 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
