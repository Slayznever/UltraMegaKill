import { V189_CHECKS, V189_COUNTERS_READING, V189_VERDICT } from '../data/gameV189Lecture';

/**
 * Lecture de la v1.89 : pour L'ÉTEINT, LE REVENANT, LE CALQUE, LA GÂCHETTE, LA PASSERELLE et les correctifs coop
 * et la passe visuelle, ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans
 * game-src, source, écarts et liens croisés avec #v189 / #lecture-v188 / #gardien-gachette / #disposition-passerelle.
 */
export function GameV189Lecture() {
  return (
    <section id="lecture-v189" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v189-title">
      <h3 className="v151-lecture__title" id="lecture-v189-title">
        LECTURE v1.89 — L’ÉTEINT (COQUE DE LUMIÈRE : TOUS LES COUPS RICOCHENT TANT QUE LA SALLE EST ÉCLAIRÉE ; CERCLE INDIGO 0x7c6cff DE 3,0 m, 1,0 s, 12 DÉGÂTS, SALLE ÉTEINTE 5,0 s),
        LE REVENANT (CERCLE OR PÂLE 0xfff0a8 DE 3,0 m, 1,0 s, 13 DÉGÂTS ; PREMIER COUP MORTEL : 1 PV, À GENOU 2,5 s, UN COUP AU BUT L’ACHÈVE, SINON PV PLEINS UNE SEULE FOIS),
        LE CALQUE (ANNEAU 0xd0a0ff DE 2,4 m SUR LUI, 1,0 s, AUCUN DÉGÂT, PUIS ORBES PARABLES COPIES DE TA DERNIÈRE FAMILLE D’ARME : 10 / 5 × 3 / 4 × 2 / 16 / 12 / 6 × 3 / 9 / 12),
        LA GÂCHETTE (38e GARDIEN, 7-02 LES PASSAGES, 324 PV, TYPE ZONE : DISQUE 0xffc070 DE 4,6 m ET CLIQUET 0x8ce8d0 DE 1,8 m À 4,0 m DU GARDIEN, 1,2 s, CLIQUET TENU = DÉTENTE BLOQUÉE, COQUE OUVERTE 2,4 s, SINON 16 DÉGÂTS ET COQUE OUVERTE 1,5 s, SOIN +40 PV, CODE COOP 38),
        LA PASSERELLE (55e DISPOSITION, 5-10 ET 6-08 ; LE TIRE-BOUCHON RESTE À 3-10, LE CIRQUE RESTE À 4-03), LES CORRECTIFS COOP (TISSERAND, ENRAYEUR, DÉDOUBLÉ gen) ET LA PASSE VISUELLE — COMPTEURS 136 ESPÈCES, 55 DISPOSITIONS, 70 NIVEAUX, 38 GARDIENS, 108 BOSS,
        57 CRÂNES, MUSÉE 38/38, VERSION 1.89.0
      </h3>
      <p className="v151-lecture__lead">{V189_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE L’ÉTEINT, DU REVENANT, DU CALQUE, DE LA GÂCHETTE, DE LA PASSERELLE ET DES CORRECTIFS COOP</h4>
      <div className="v151-species">
        {V189_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v189-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.89 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v189-counters="136">
        {V189_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v189-verdict="source">
        <p className="v151-perf__text">{V189_VERDICT.source}</p>
        <p className="v151-perf__frank">{V189_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v189-verdict="verdict">
        <p className="v151-perf__alert">{V189_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v189">
          SECTION v1.89 : L’ÉTEINT, LE REVENANT, LE CALQUE, LA GÂCHETTE, LA PASSERELLE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v188">
          LECTURE v1.88 : LE RÉPONS, LE DÉCLIC, L’AVANCE, LE MANDAT, LE CADRAN <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-gachette">
          FICHE DU 38e GARDIEN : LA GÂCHETTE <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-passerelle">
          FICHE DE LA 55e DISPOSITION : LA PASSERELLE <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
