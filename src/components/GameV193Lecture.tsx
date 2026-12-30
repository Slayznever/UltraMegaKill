import { V193_CHECKS, V193_COUNTERS_READING, V193_VERDICT } from '../data/gameV193Lecture';
import { Times } from './Times';

/**
 * Lecture de la v1.93 : pour LA NASSE, L'AMORCE, LE CONTRETEMPS, L'ALTERNATEUR, LA MEURTIÈRE et la passe 3D du chapitre 6,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source,
 * écarts et liens croisés avec #v193 / #lecture-v192 / #gardien-alternateur / #disposition-meurtriere.
 */
export function GameV193Lecture() {
  return (
    <section id="lecture-v193" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v193-title">
      <h3 className="v151-lecture__title" id="lecture-v193-title">
        <Times
          text={
            'LECTURE v1.93 — LA NASSE (ANNEAU 0xc8a8ff DE 6,0 m RAMENÉ À 0,8 m EN 2,4 s, 18 DÉGÂTS DANS LES 6,0 m), ' +
            'L’AMORCE (CHARGE DE 1,6 s, PUIS UN TRAIT 0xffe070 PARABLE À 16 m/s, 15 DÉGÂTS), ' +
            'LE CONTRETEMPS (FEINTE 0,45 s SANS DÉGÂT PUIS VRAIE FRAPPE 0,55 s, 18 DÉGÂTS DANS 2,8 m), ' +
            'L’ALTERNATEUR (42e GARDIEN, 6-08 LA DYNAMO, 330 PV, LA DÉCHARGE ET L’ARC, RÉCUPÉRATION 1,5 s À ×1,5), ' +
            'LA MEURTIÈRE (59e DISPOSITION, 7-06 LES GOULOTTES) ET LA PASSE 3D DU CHAPITRE 6 — ' +
            'COMPTEURS 148 ESPÈCES, 59 DISPOSITIONS, 70 NIVEAUX, 42 GARDIENS, 112 BOSS, 57 CRÂNES, MUSÉE 42/42, VERSION 1.93.0'
          }
        />
      </h3>
      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA NASSE, DE L’AMORCE, DU CONTRETEMPS, DE L’ALTERNATEUR, DE LA MEURTIÈRE ET DE LA PASSE 3D</h4>
      <div className="v151-species">
        {V193_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v193-check={check.id}>
            <header className="v151-species__head">
              <h5>
                {check.num} — {check.name}
              </h5>
              <span className="v151-species__hp">{check.badge}</span>
            </header>
            <p className="v151-species__chapter">{check.where}</p>
            <p className="v151-species__role">{check.role}</p>
            <p className="v151-species__speed">
              <Times text={check.stats} />
            </p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QU’ELLE FAIT</dt>
                <dd>
                  <Times text={check.does} />
                </dd>
              </div>
              <div>
                <dt>COMMENT LA CONTRE</dt>
                <dd>
                  <Times text={check.counter} />
                </dd>
              </div>
              <div>
                <dt>OÙ ON LA RENCONTRE</dt>
                <dd>
                  <Times text={check.note} />
                </dd>
              </div>
            </dl>
            <p className="v151-species__source">
              <Times text={check.source} />
            </p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.93 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v193-counters="148">
        {V193_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Times text={value} />
            </dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v193-verdict="source">
        <p className="v151-perf__text">
          <Times text={V193_VERDICT.intro} />
        </p>
        <p className="v151-perf__text">
          <Times text={V193_VERDICT.source} />
        </p>
        <p className="v151-perf__frank">
          <Times text={V193_VERDICT.gaps} />
        </p>
      </article>
      <article className="v151-perf" data-v193-verdict="verdict">
        <p className="v151-perf__alert">
          <Times text={V193_VERDICT.verdict} />
        </p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v193">
          SECTION v1.93 : LA NASSE, L’AMORCE, LE CONTRETEMPS, L’ALTERNATEUR, LA MEURTIÈRE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v192">
          LECTURE v1.92 : LA GUEUSE, LE CARREAU, LE BLINDEUR, LE HUBLOT, LA BASCULE <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-alternateur">
          FICHE DU 42e GARDIEN : L’ALTERNATEUR <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-meurtriere">
          FICHE DE LA 59e DISPOSITION : LA MEURTIÈRE <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
