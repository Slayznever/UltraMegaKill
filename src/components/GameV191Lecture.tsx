import { V191_CHECKS, V191_COUNTERS_READING, V191_FAMILY_NOTES, V191_VERDICT } from '../data/gameV191Lecture';

/**
 * Lecture de la v1.91 : pour LE RÂLE, L’UNIQUE, LE LAMINOIR, LA TUYÈRE, LA VOIE et la passe visuelle,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source,
 * écarts et liens croisés avec #v191 / #lecture-v190 / #gardien-tuyere / #disposition-voie.
 */
export function GameV191Lecture() {
  return (
    <section id="lecture-v191" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v191-title">
      <h3 className="v151-lecture__title" id="lecture-v191-title">
        LECTURE v1.91 — LE RÂLE (RAFALE DE TROIS DISQUES 0x9a8cff DE 3,0 m RE-VERROUILLÉS, 0,6 s ET 10 DÉGÂTS CHACUN),
        L’UNIQUE (ISOLEMENT : DISQUE 0xffb8d8 DE 3,0 m, 1,0 s, 13 DÉGÂTS SEULEMENT S’IL EST SEUL — AUCUN AUTRE ENNEMI ORDINAIRE À 6,0 m OU MOINS DE LUI),
        LE LAMINOIR (CÔNE DIRECTIONNEL VERROUILLÉ 0x8cf0c0 DE 7,0 m ET 60°, 1,0 s, 13 DÉGÂTS),
        LA TUYÈRE (40e GARDIEN, 3-10 CŒUR DU FOUR, 320 PV, TYPE ZONE : CÔNE 0xff9a40 DE 6,5 m ET 60°, 1,2 s, 15 DÉGÂTS PUIS TROIS ORBES PARABLES 0xffb050, 0,55 s, 8 DÉGÂTS CHACUNE, 14 m/s ; SOIN +40 PV, CODE COOP 40),
        LA VOIE (57e DISPOSITION, 3-02 LES BRAISES ; L’AMPHITHÉÂTRE RESTE À 2-05 ARCHIVES FROIDES) ET LA PASSE VISUELLE — COMPTEURS 142 ESPÈCES, 57 DISPOSITIONS, 70 NIVEAUX, 40 GARDIENS, 110 BOSS,
        57 CRÂNES, MUSÉE 40/40, VERSION 1.91.0
      </h3>
      <p className="v151-lecture__lead">{V191_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DU RÂLE, DE L’UNIQUE, DU LAMINOIR, DE LA TUYÈRE, DE LA VOIE ET DE LA PASSE VISUELLE</h4>
      <div className="v151-species">
        {V191_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v191-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.91 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v191-counters="142">
        {V191_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <p className="v151-perf__frank v191-familles" data-v191-familles="142">
        {V191_FAMILY_NOTES}
      </p>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v191-verdict="source">
        <p className="v151-perf__text">{V191_VERDICT.source}</p>
        <p className="v151-perf__frank">{V191_VERDICT.gaps}</p>
      </article>
      <article className="v151-perf" data-v191-verdict="verdict">
        <p className="v151-perf__alert">{V191_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v191">
          SECTION v1.91 : LE RÂLE, L’UNIQUE, LE LAMINOIR, LA TUYÈRE, LA VOIE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v190">
          LECTURE v1.90 : LE BÂILLANT, LA VRILLE, LE RENVOI, LE TAMPON, LE CHARIOT <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-tuyere">
          FICHE DU 40e GARDIEN : LA TUYÈRE <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-voie">
          FICHE DE LA 57e DISPOSITION : LA VOIE <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-rale">
          FICHE DU RÂLE : #espece-rale <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-unique">
          FICHE DE L’UNIQUE : #espece-unique <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-laminoir">
          FICHE DU LAMINOIR : #espece-laminoir <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
