import { V180_CHECKS, V180_COUNTERS_READING, V180_VERDICT } from '../data/gameV180Lecture';

/**
 * Lecture de la v1.80 : pour LE FILET, LE VAN, LE MASSICOT et LE CROISILLON, ce que fait la nouveauté,
 * comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts et liens croisés
 * avec #v180 / #lecture-v180.
 */
export function GameV180Lecture() {
  return (
    <section id="lecture-v180" className="v151-lecture v157-lecture" aria-labelledby="lecture-v180-title">
      <h3 className="v151-lecture__title" id="lecture-v180-title">
        LECTURE v1.80 — LE FILET (CERCLE TRAQUEUR INDIGO 0x8a7aff DE RAYON FIXE 2,6 m QUI GLISSE VERS TOI À 2,6 m/s PENDANT 1,1 s, 11 DÉGÂTS),
        LE VAN (TÉLÉGRAPHE 1,0 s D’UN CERCLE FUCHSIA 0xff6ad8 DE 0,9 m, PUIS ANNEAU DE 0,9 À 5,6 m EN 0,9 s, 12 DÉGÂTS AU PASSAGE),
        LE MASSICOT (29e GARDIEN, 3-05 LA COULÉE, LA FOURNAISE, 310 PV, TYPE ZONE, LE COULOIR PUIS LE POINÇON, SOIN +40 PV, CODE COOP 29),
        LE CROISILLON (46e DISPOSITION, 5-09 ET 7-10) — COMPTEURS 111 ESPÈCES, 46 DISPOSITIONS, 70 NIVEAUX, 29 GARDIENS, 99 BOSS,
        57 CRÂNES, MUSÉE 29/29, VERSION 1.80.0
      </h3>
      <p className="v151-lecture__lead">{V180_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’IL FAIT · COMMENT LE CONTRE · OÙ ON LE RENCONTRE — FICHES DU FILET, DU VAN, DU MASSICOT ET DU CROISILLON</h4>
      <div className="v151-species">
        {V180_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v180-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.80 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v180-counters="111">
        {V180_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v180-verdict="source">
        <p className="v151-perf__text">{V180_VERDICT.source}</p>
        <p className="v151-perf__frank">{V180_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v180-verdict="verdict">
        <p className="v151-perf__alert">{V180_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v180">
          SECTION v1.80 : LE FILET, LE VAN, LE MASSICOT, LE CROISILLON <span aria-hidden="true">→</span>
        </a>
        <a href="#v179">
          SECTION v1.79 : LE SIPHON, LE TISON, LE PÊNE, LE RÂTELIER <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-filet">
          OÙ TROUVER LE FILET (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-van">
          OÙ TROUVER LE VAN (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-massicot">
          FICHE GARDIEN DE SALLE : LE MASSICOT <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-croisillon">
          FICHE DISPOSITION : LE CROISILLON (5-09, 7-10) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v180">
          BLOC DESIGN v1.80 (CHIFFRES, TRAME, NON TESTÉ) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
