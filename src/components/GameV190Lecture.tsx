import { V190_CHECKS, V190_COUNTERS_READING, V190_VERDICT } from '../data/gameV190Lecture';

/**
 * Lecture de la v1.90 : pour LE BÂILLANT, LA VRILLE, LE RENVOI, LE TAMPON, LE CHARIOT et la passe visuelle,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source,
 * écarts et liens croisés avec #v190 / #lecture-v189 / #gardien-tampon / #disposition-chariot.
 */
export function GameV190Lecture() {
  return (
    <section id="lecture-v190" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v190-title">
      <h3 className="v151-lecture__title" id="lecture-v190-title">
        LECTURE v1.90 — LE BÂILLANT (COQUILLE FERMÉE HORS ARMEMENT : TOUS LES COUPS RICOCHENT ; CERCLE AMBRE 0xffd27a DE 3,0 m, 0,9 s, 11 DÉGÂTS, COQUILLE OUVERTE PENDANT L’ARMEMENT),
        LA VRILLE (DISQUE VERT D’EAU 0x9be8c8 DE 5,0 m, 1,1 s, 13 DÉGÂTS SAUF À 2,0 m OU MOINS DE L’ENNEMI),
        LE RENVOI (PLAQUES À RÉFLEXION : SEUL UN PROJECTILE RENVOYÉ PAR LA PARADE LE BLESSE, 12 DÉGÂTS ; ANNEAU 0xc8e0ff DE 2,4 m SUR LUI, 0,8 s, PUIS ORBE PARABLE 10 DÉGÂTS À 12 m/s),
        LE TAMPON (39e GARDIEN, 2-04 LE GRAND LIVRE, 318 PV, TYPE ZONE : DISQUE 0xffb050 DE 2,2 m, 1,2 s, 15 DÉGÂTS PUIS ANNEAU 0xb07cff DE 2,2 À 4,6 m AU MÊME POINT, 0,55 s, 15 DÉGÂTS ; SOIN +40 PV, CODE COOP 39),
        LE CHARIOT (56e DISPOSITION, 3-03 ET 3-07 ; LES STALLES RESTE À 5-06, LE RÉDUIT N’EST PLUS TIRÉ PAR AUCUN NIVEAU — 7-09 PORTE LE TRÉPIED DEPUIS LA v1.86) ET LA PASSE VISUELLE — COMPTEURS 139 ESPÈCES, 56 DISPOSITIONS, 70 NIVEAUX, 39 GARDIENS, 109 BOSS,
        57 CRÂNES, MUSÉE 39/39, VERSION 1.90.0
      </h3>
      <p className="v151-lecture__lead">{V190_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DU BÂILLANT, DE LA VRILLE, DU RENVOI, DU TAMPON, DU CHARIOT ET DE LA PASSE VISUELLE</h4>
      <div className="v151-species">
        {V190_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v190-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.90 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v190-counters="139">
        {V190_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v190-verdict="source">
        <p className="v151-perf__text">{V190_VERDICT.source}</p>
        <p className="v151-perf__frank">{V190_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v190-verdict="verdict">
        <p className="v151-perf__alert">{V190_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v190">
          SECTION v1.90 : LE BÂILLANT, LA VRILLE, LE RENVOI, LE TAMPON, LE CHARIOT <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v189">
          LECTURE v1.89 : L’ÉTEINT, LE REVENANT, LE CALQUE, LA GÂCHETTE, LA PASSERELLE <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-tampon">
          FICHE DU 39e GARDIEN : LE TAMPON <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-chariot">
          FICHE DE LA 56e DISPOSITION : LE CHARIOT <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
