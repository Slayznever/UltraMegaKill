import { V188_CHECKS, V188_COUNTERS_READING, V188_VERDICT } from '../data/gameV188Lecture';

/**
 * Lecture de la v1.88 : pour LE RÉPONS, LE DÉCLIC, L'AVANCE, LE MANDAT, LE CADRAN et la passe visuelle,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source, écarts
 * et liens croisés avec #v188 / #lecture-v187 / #design-v188 / #gardien-mandat / #disposition-cadran.
 */
export function GameV188Lecture() {
  return (
    <section id="lecture-v188" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v188-title">
      <h3 className="v151-lecture__title" id="lecture-v188-title">
        LECTURE v1.88 — LE RÉPONS (CERCLE OR BLANC 0xfff0c8 DE 3,0 m VERROUILLÉ, 0,95 s PUIS 0,55 s AU MÊME POINT, 13 + 13 DÉGÂTS),
        LE DÉCLIC (CERCLE VERT D’EAU 0xa8ffd8 DE 3,0 m PARABLE DÈS 0,6 s, 1,0 s, 14 DÉGÂTS ; PARADE AU CORPS À CORPS À MOINS DE 3,6 m : ÉTOURDIE 2,4 s, 8 PV),
        L’AVANCE (CERCLE CUIVRE ROUGE 0xff8a4a DE 3,0 m, 0,95 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QU’IL N’A PERDU AUCUN PV PENDANT L’ARMEMENT),
        LE MANDAT (37e GARDIEN, 7-10 LA PORTE DE CUIVRE, 312 PV, TYPE INVOCATION : TROIS CERCLES 0xffb050 DE 1,8 m, CHAQUE CERCLE VIDE INVOQUE UN L’AVANCE, DEUX SERVITEURS VIVANTS AU PLUS, UN CERCLE TENU EST BRISÉ, SOIN +40 PV, CODE COOP 37),
        LE CADRAN (54e DISPOSITION, 7-02 ET 7-10 ; LE TRÉPIED RESTE À 7-09, LA CLEF RESTE À 7-07) ET LA PASSE VISUELLE DU LAITON PATINÉ — COMPTEURS 133 ESPÈCES, 54 DISPOSITIONS, 70 NIVEAUX, 37 GARDIENS, 107 BOSS,
        57 CRÂNES, MUSÉE 37/37, VERSION 1.88.0
      </h3>
      <p className="v151-lecture__lead">{V188_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DU RÉPONS, DU DÉCLIC, DE L’AVANCE, DU MANDAT, DU CADRAN ET DE LA PASSE VISUELLE</h4>
      <div className="v151-species">
        {V188_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v188-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.88 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v188-counters="133">
        {V188_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v188-verdict="source">
        <p className="v151-perf__text">{V188_VERDICT.source}</p>
        <p className="v151-perf__frank">{V188_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v188-verdict="verdict">
        <p className="v151-perf__alert">{V188_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v188">
          SECTION v1.88 : LE RÉPONS, LE DÉCLIC, L’AVANCE, LE MANDAT, LE CADRAN <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v187">
          LECTURE v1.87 : LE FARAUD, LA BIELLE, LE COULIS, LE PIGNON, LA CLEF <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v188">
          BLOC DESIGN v1.88 : LE LAITON PATINÉ <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-mandat">
          FICHE DU 37e GARDIEN : LE MANDAT <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-cadran">
          FICHE DE LA 54e DISPOSITION : LE CADRAN <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
