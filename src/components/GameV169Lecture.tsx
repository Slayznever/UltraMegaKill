import { V169_CHECKS, V169_COUNTERS_READING, V169_VERDICT } from '../data/gameV169Lecture';

/**
 * Lecture de la v1.69 dans le style de #lecture-v168 : ce qui change
 * (LA TRAPPE, LE TOURNIQUET, LA CAGE, la forme de 5-09, la trame 6-06 HAUTE),
 * ce qui est vérifié dans game-src, ce qui ne l’est pas, les précisions apportées au site
 * (test de LA TRAPPE = distance droite depuis l’ancre, sol sous le joueur, commentaire
 * de 5-09 « deux arches » contre trois dans le code, image d’avant de 5-09, légendes
 * v169-a, v169-b et v169-c réécrites d’après les images, trame non comparable) et le verdict.
 */
export function GameV169Lecture() {
  return (
    <section id="lecture-v169" className="v151-lecture v157-lecture" aria-labelledby="lecture-v169-title">
      <h3 className="v151-lecture__title" id="lecture-v169-title">
        LECTURE v1.69 — LA TRAPPE (91e ESPÈCE, 50 PV, 3,2 m/s, TÉLÉGRAPHE 1,0 s D’UN CERCLE ROSE VIF 0xff5ad0 DE 1,6 m QUI SUIT LE JOUEUR,
        ANCRE À 0,60 s, 6 DÉGÂTS SI TU ES À MOINS DE 1,6 m DE L’ANCRE À LA FIN) ET LE TOURNIQUET (92e ESPÈCE, 46 PV, 4,2 m/s, ORBITE À 6,5 m,
        BOUCLIER QUI BLOQUE LES TIRS LÉGERS TANT QU’IL TOURNE, TÉLÉGRAPHE 0,95 s D’UN CERCLE 0x58c8ff DE 1,2 → 2,0 m, 5 DÉGÂTS), LA CAGE
        (36e DISPOSITION, 5 BLOCS, 4-05 LE LABYRINTHE ET 6-03 LA CHAUDIÈRE), LA FORME DE 5-09 LE SANCTUAIRE (NIVEAU 48, RENDU SEUL) — 92 ESPÈCES,
        36 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS (70 + 19), 57 CRÂNES, MUSÉE 19/19, TRAME 6-06 HAUTE EN DEUX PASSES (9,7 / 13,4 ms ET
        8,8 / 10,6 ms, RIEN DE CONCLUANT) : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V169_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V169_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v169-check={check.id}>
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
                <dt>CE QUE LE CHAT JEU ANNONCE</dt>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.69 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v169-counters="92">
        {V169_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v169-verdict="verified">
        <p className="v151-perf__text">{V169_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V169_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v169-verdict="errata">
        <p className="v151-perf__alert">{V169_VERDICT.errata}</p>
        <p className="v151-species__source">{V169_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v169">
          SECTION v1.69 : LA TRAPPE, LE TOURNIQUET, LA CAGE ET LA FORME DE 5-09 <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 92 ESPÈCES (LA TRAPPE ET LE TOURNIQUET EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 36 DISPOSITIONS (LA CAGE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-boss-room">
          GARDIENS DE SALLE : LES 19 GARDIENS ET 89 BOSS <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v169">
          BLOC DESIGN v1.69 (LA TRAPPE, LE TOURNIQUET, LA CAGE, 5-09 AVANT/APRÈS) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v169-table">
          TABLEAU TRAME v1.69 (6-06 HAUTE, 2 PASSES, RIEN DE CONCLUANT) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
