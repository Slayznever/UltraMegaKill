import { V184_CHECKS, V184_COUNTERS_READING, V184_VERDICT } from '../data/gameV184Lecture';

/**
 * Lecture de la v1.84 : pour LE PLANTON, LE CHAROGNARD, LA FEINTE, LE LUSTRE et LE GRADIN, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v184 / #v183 / #lecture-v183.
 */
export function GameV184Lecture() {
  return (
    <section id="lecture-v184" className="v151-lecture v157-lecture" aria-labelledby="lecture-v184-title">
      <h3 className="v151-lecture__title" id="lecture-v184-title">
        LECTURE v1.84 — LE PLANTON (CERCLE VERT D’EAU 0x8ce8d0 DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET DÉPLACÉ DE PLUS DE 1,2 m),
        LE CHAROGNARD (CERCLE ROUGE BRAISE 0xff8a6a DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI TU ES DEDANS ET SOUS LA MOITIÉ DE TES PV),
        LA FEINTE (CERCLE VIOLET 0xd07aff DE 3,2 m EN DEUX TEMPS : 0,9 s DE FEINTE SANS DÉGÂT PUIS 0,55 s DE SECOND TEMPS QUI FRAPPE 15 DÉGÂTS),
        LE LUSTRE (33e GARDIEN, 5-06 LA COURONNE, 300 PV, LE CERCLE D’OR : ANNEAU ROUGE 0xff5a4a DE 11,0 m ET REFUGE VERT 0x8affb0 DE 1,7 m QUI GLISSE, SOIN +40 PV, CODE COOP 33),
        LE GRADIN (50e DISPOSITION, 2-02 ET 4-02) — COMPTEURS 121 ESPÈCES, 50 DISPOSITIONS, 70 NIVEAUX, 33 GARDIENS, 103 BOSS,
        57 CRÂNES, MUSÉE 33/33, VERSION 1.84.0
      </h3>
      <p className="v151-lecture__lead">{V184_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DU PLANTON, DU CHAROGNARD, DE LA FEINTE, DU LUSTRE ET DU GRADIN</h4>
      <div className="v151-species">
        {V184_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v184-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.84 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v184-counters="121">
        {V184_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v184-verdict="source">
        <p className="v151-perf__text">{V184_VERDICT.source}</p>
        <p className="v151-perf__frank">{V184_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v184-verdict="verdict">
        <p className="v151-perf__alert">{V184_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v184">
          SECTION v1.84 : LE PLANTON, LE CHAROGNARD, LA FEINTE, LE LUSTRE, LE GRADIN <span aria-hidden="true">→</span>
        </a>
        <a href="#v183">
          SECTION v1.83 : LA LICE, LE BOULET, LE MENEUR, LE VANTAIL, LE CHAS <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v183">
          LECTURE v1.83 : CE QUI CHANGE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-planton">
          OÙ TROUVER LE PLANTON (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-charognard">
          OÙ TROUVER LE CHAROGNARD (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-feinte">
          OÙ TROUVER LA FEINTE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-lustre">
          FICHE GARDIEN DE SALLE : LE LUSTRE <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-gradin">
          FICHE DISPOSITION : LE GRADIN (2-02, 4-02) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v184">
          BLOC DESIGN v1.84 (CHIFFRES, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
