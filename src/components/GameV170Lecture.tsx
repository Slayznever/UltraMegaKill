import { V170_CHECKS, V170_COUNTERS_READING, V170_VERDICT } from '../data/gameV170Lecture';

/**
 * Lecture de la v1.70 dans le style de #lecture-v169 : ce qui change
 * (L’ÉQUERRE 20e gardien, LA GLU 93e espèce, LE CLOÎTRE 37e disposition, l’audit des apparitions forcées v1.66–v1.70,
 * la trame 6-02 HAUTE), ce qui est vérifié dans game-src, ce qui ne l’est pas, les précisions apportées au site
 * (musée 20/20 et non 19/19, 36 emplacements forcés et non 40, six emplacements sur décor destructible laissés tels
 * quels, commentaire de 5-09 « trois arches », légendes v170-a, v170-b et v170-c écrites d’après les images, trame
 * mesurée sur une autre salle que la v1.69 avec le combat du gardien déclenché) et le verdict.
 */
export function GameV170Lecture() {
  return (
    <section id="lecture-v170" className="v151-lecture v157-lecture" aria-labelledby="lecture-v170-title">
      <h3 className="v151-lecture__title" id="lecture-v170-title">
        LECTURE v1.70 — L’ÉQUERRE (20e GARDIEN DE SALLE, 6-02 LES GRANDS ROUAGES, 305 PV, TYPE ZONE, AXE 1,0 s PUIS DIAGONALE 0,9 s,
        DEUX BANDES PERPENDICULAIRES DE 2,2 m DE LARGE SUR 26 m AU PLUS CENTRÉES SUR TA POSITION VERROUILLÉE, 13 DÉGÂTS, RÉCUPÉRATION
        1,4 s À DÉGÂTS ×1,5, RECHARGE 1,4 À 1,9 s, SOIN +40 PV, 1 500 POINTS, CODE COOP 20) ET LA GLU (93e ESPÈCE, 44 PV, 3,4 m/s, CERCLE
        0xe2f05a DE 0,8 → 1,9 m PENDANT 0,85 s, FLAQUE DE 1,9 m PENDANT 3,5 s SANS DÉGÂT QUI DIVISE TA VITESSE PAR DEUX, 2-06, 3-05, 6-08,
        7-05), LE CLOÎTRE (37e DISPOSITION, 9 BLOCS, 1-09 ASCENSEUR ZÉRO ET 6-09 LE VERROU), L’AUDIT DES APPARITIONS FORCÉES v1.66–v1.70
        (LE DEVIN DE 3-08 SCORIES DÉPLACÉ) — 93 ESPÈCES, 37 DISPOSITIONS, 70 NIVEAUX, 20 GARDIENS, 90 BOSS (70 + 20), 57 CRÂNES,
        MUSÉE 20/20, TRAME 6-02 HAUTE : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V170_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V170_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v170-check={check.id}>
            <header className="v151-species__head">
              <h5>
                {check.num} — {check.name}
              </h5>
              <span className="v151-species__hp">{check.hp}</span>
            </header>
            <p className="v151-species__chapter">{check.chapter}</p>
            <p className="v151-species__role">{check.role}</p>
            <p className="v151-species__speed">{check.speed}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QUE L’ANNONCE DIT</dt>
                <dd>{check.does}</dd>
              </div>
              <div>
                <dt>CE QUE DIT LE CODE, RELU</dt>
                <dd>{check.counter}</dd>
              </div>
              <div>
                <dt>PRÉCISION, RÉSERVE OU NON VÉRIFIÉ</dt>
                <dd>{check.where}</dd>
              </div>
              <div className="v151-species__diff">
                <dt>VERDICT</dt>
                <dd>{check.close}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{check.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.70 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v170-counters="93">
        {V170_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v170-verdict="verified">
        <p className="v151-perf__text">{V170_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V170_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v170-verdict="errata">
        <p className="v151-perf__alert">{V170_VERDICT.errata}</p>
        <p className="v151-species__source">{V170_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v170">
          SECTION v1.70 : L’ÉQUERRE, LA GLU, LE CLOÎTRE ET L’AUDIT DES APPARITIONS FORCÉES <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 93 ESPÈCES (LA GLU EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 37 DISPOSITIONS (LE CLOÎTRE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-boss-room">
          GARDIENS DE SALLE : LES 20 GARDIENS ET 90 BOSS <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v170">
          BLOC DESIGN v1.70 (L’ÉQUERRE, LA GLU, LE CLOÎTRE, L’AUDIT) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v170-table">
          TABLEAU TRAME v1.70 (6-02 HAUTE, 2 PASSES) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
