import { V192_CHECKS, V192_COUNTERS_READING, V192_VERDICT } from '../data/gameV192Lecture';
import { Times } from './Times';

/**
 * Lecture de la v1.92 : pour LA GUEUSE, LE CARREAU, LE BLINDEUR, LE HUBLOT, LA BASCULE et la passe visuelle,
 * ce que fait la nouveauté, comment la contrer, où on la rencontre ; compteurs relus dans game-src, source,
 * écarts et liens croisés avec #v192 / #lecture-v191 / #gardien-hublot / #disposition-bascule.
 */
export function GameV192Lecture() {
  return (
    <section id="lecture-v192" className="v151-lecture v157-lecture v187-lecture" aria-labelledby="lecture-v192-title">
      <h3 className="v151-lecture__title" id="lecture-v192-title">
        <Times
          text={
            'LECTURE v1.92 — LA GUEUSE (ORBE LENTE ET LOURDE 0xd8c890, ÉCHELLE 2,0, NON PARABLE, 8,5 m/s, 20 DÉGÂTS APRÈS 1,4 s ET UN ANNEAU 0xd8bc78 DE 2,0 m), ' +
            'LE CARREAU (CADRE CARRÉ 0xfff4d0 DE 4,6 m DE CÔTÉ — DEMI-CÔTÉ 2,3 m —, 1,2 s, 16 DÉGÂTS DANS LE CARRÉ, 0 DEHORS), ' +
            'LE BLINDEUR (RENFORT 18 POINTS / 8,0 s À TROIS ALLIÉS AU PLUS DANS 6,5 m APRÈS 0,8 s ET UN ANNEAU 0x9ae8ff DE 3,0 m, RECHARGE 5,0 À 6,2 s ; IL NE VISE JAMAIS LE JOUEUR), ' +
            'LE HUBLOT (41e GARDIEN, 7-01 LE SEUIL DE CUIVRE, 320 PV, TYPE ZONE : FENÊTRE À CASSER 70 POINTS PUIS COQUE OUVERTE 1,8 s À ×1,5, LA PLAQUE DE CUIVRE — CARRÉ 0xffc070 DE 4,4 m DE CÔTÉ, 1,2 s, 16 DÉGÂTS — ET LE JET DE BRAISES — 0,6 s PUIS TROIS ORBES PARABLES 0xffc070, 8 DÉGÂTS, 12 m/s ; SOIN +40 PV, CODE COOP 41), ' +
            'LA BASCULE (58e DISPOSITION, 7-04 LE PONT DE LAMES ; LES CONDUITES RESTENT EN 6-03 LA CHAUDIÈRE) ET LA PASSE VISUELLE — COMPTEURS 145 ESPÈCES, 58 DISPOSITIONS, 70 NIVEAUX, 41 GARDIENS, 111 BOSS, ' +
            '57 CRÂNES, MUSÉE 41/41, VERSION 1.92.0'
          }
        />
      </h3>
      <p className="v151-lecture__lead">
        <Times text={V192_VERDICT.intro} />
      </p>

      <h4 className="v151-lecture__sub">CE QU’ELLE FAIT · COMMENT LA CONTRE · OÙ ON LA RENCONTRE — FICHES DE LA GUEUSE, DU CARREAU, DU BLINDEUR, DU HUBLOT, DE LA BASCULE ET DE LA PASSE VISUELLE</h4>
      <div className="v151-species">
        {V192_CHECKS.map((check) => (
          <article className="v151-species__card v187-check" key={check.id} data-v192-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.92 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v192-counters="145">
        {V192_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Times text={value} />
            </dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">SOURCE, ÉCARTS ET VERDICT</h4>
      <article className="v151-perf" data-v192-verdict="source">
        <p className="v151-perf__text">
          <Times text={V192_VERDICT.source} />
        </p>
        <p className="v151-perf__frank">
          <Times text={V192_VERDICT.gaps} />
        </p>
      </article>
      <article className="v151-perf" data-v192-verdict="verdict">
        <p className="v151-perf__alert">
          <Times text={V192_VERDICT.verdict} />
        </p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v192">
          SECTION v1.92 : LA GUEUSE, LE CARREAU, LE BLINDEUR, LE HUBLOT, LA BASCULE <span aria-hidden="true">→</span>
        </a>
        <a href="#lecture-v191">
          LECTURE v1.91 : LE RÂLE, L’UNIQUE, LE LAMINOIR, LA TUYÈRE, LA VOIE <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-hublot">
          FICHE DU 41e GARDIEN : LE HUBLOT <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-bascule">
          FICHE DE LA 58e DISPOSITION : LA BASCULE <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
