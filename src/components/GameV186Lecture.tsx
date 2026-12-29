import { V186_CHECKS, V186_COUNTERS_READING, V186_VERDICT } from '../data/gameV186Lecture';

/**
 * Lecture de la v1.86 : pour LA POIGNE, LE PALET, LA NOURRICE, LE LOQUET, LE TRÉPIED et la passe visuelle,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts
 * et liens croisés avec #v186 / #lecture-v185 / #design-v186.
 */
export function GameV186Lecture() {
  return (
    <section id="lecture-v186" className="v151-lecture v157-lecture v186-lecture" aria-labelledby="lecture-v186-title">
      <h3 className="v151-lecture__title" id="lecture-v186-title">
        LECTURE v1.86 — LA POIGNE (CERCLE ROUGE 0xff2e2e DE 2,8 m CENTRÉ SUR ELLE, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DANS LE CERCLE ET DANS SON ARC FRONTAL DE 130°),
        LE PALET (CERCLE VERT 0x8aff3a DE 2,8 m SUR TA POSITION, 1,05 s, UN PALET À 5,0 m/s, 14 DÉGÂTS PARABLES SEULEMENT SI TU ES ENCORE DANS LE CERCLE),
        LA NOURRICE (SOIN +20 PV À L’ALLIÉ BLESSÉ LE PLUS PROCHE À 10,0 m, CERCLE ROSE 0xff8fd0 DE 3,0 m SUR CET ALLIÉ, 1,0 s, 14 DÉGÂTS SEULEMENT SI TU ES DEDANS),
        LE LOQUET (35e GARDIEN, 7-09 LE GRAND PASSAGE, 322 PV, COQUE FERMÉE, LE TOUR DE CLEF : QUATRE DISQUES DE CUIVRE DE 2,0 m EN ORBITE À 5,0 m, 15 DÉGÂTS, CENTRE ET EXTÉRIEUR SÛRS, SOIN +40 PV, CODE COOP 35),
        LE TRÉPIED (52e DISPOSITION, 7-02 ET 7-09 ; L’ENCLUME RESTE À 2-07, LE RÉDUIT RESTE À 3-07) ET LA PASSE VISUELLE (CARTE D’OMBRE 3072 EN AMBIANCES 8 À 11, LAMPE DU COULOIR CENTRAL) — COMPTEURS 127 ESPÈCES, 52 DISPOSITIONS, 70 NIVEAUX, 35 GARDIENS, 105 BOSS,
        57 CRÂNES, MUSÉE 35/35, VERSION 1.86.0
      </h3>
      <p className="v151-lecture__lead">{V186_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA POIGNE, DU PALET, DE LA NOURRICE, DU LOQUET, DU TRÉPIED ET DE LA PASSE VISUELLE</h4>
      <div className="v151-species">
        {V186_CHECKS.map((check) => (
          <article className="v151-species__card v186-check" key={check.id} data-v186-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.86 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v186-counters="127">
        {V186_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v186-verdict="source">
        <p className="v151-perf__text">{V186_VERDICT.source}</p>
        <p className="v151-perf__frank">{V186_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v186-verdict="verdict">
        <p className="v151-perf__alert">{V186_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v186">
          SECTION v1.86 : LA POIGNE, LE PALET, LA NOURRICE, LE LOQUET, LE TRÉPIED <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v185">
          LECTURE v1.85 : CE QU’ELLE FAIT, COMMENT LA CONTRE, ÉCARTS ET VERDICT <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-poigne">
          OÙ TROUVER LA POIGNE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-palet">
          OÙ TROUVER LE PALET (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-nourrice">
          OÙ TROUVER LA NOURRICE (NIVEAUX, SURVIE) <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-loquet">
          FICHE GARDIEN DE SALLE : LE LOQUET <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-trepied">
          FICHE DISPOSITION : LE TRÉPIED (7-02, 7-09) <span aria-hidden="true">→</span>
        </a>
        <a href="#familles">
          FAMILLES DE MÉCANIQUE (127 ESPÈCES) <span aria-hidden="true">→</span>
        </a>
        <a href="#coop">
          COOP : RÈGLES, LIMITES ET CE QUI EST VÉRIFIÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v186">
          BLOC DESIGN v1.86 : LA PASSE VISUELLE <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
