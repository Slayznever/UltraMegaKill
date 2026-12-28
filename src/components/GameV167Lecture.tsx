import { V167_CHECKS, V167_COUNTERS_READING, V167_VERDICT } from '../data/gameV167Lecture';

/**
 * VAGUE 81 — lecture v1.67 dans le style de #lecture-v151 à #lecture-v166 : ce qui change
 * (LE PROJECTEUR, LE VITRAIL, L’ARÊTE, LE CARROUSEL, la trame 6-06 HAUTE), ce qui est vérifié
 * dans game-src, ce qui ne l’est pas, les précisions apportées au site (hauteur du PROJECTEUR
 * relative au sol et trait à mi-hauteur, rôle exact du VITRAIL et excédent d’un tir léger,
 * total 89 = 70 + 19 calculé par le guide, ellipse du CARROUSEL mesurée par salleEllipse,
 * GAME_LAYOUT_COUNT du guide, légendes v167-a, v167-b et v167-c réécrites d’après les images)
 * et le verdict.
 */
export function GameV167Lecture() {
  return (
    <section id="lecture-v167" className="v151-lecture v157-lecture" aria-labelledby="lecture-v167-title">
      <h3 className="v151-lecture__title" id="lecture-v167-title">
        LECTURE v1.67 — LE PROJECTEUR (87e ESPÈCE, 52 PV, FAISCEAU ORANGE 0xff8a4a DE 11 m DE CHAQUE CÔTÉ VERROUILLÉ SUR L’AXE,
        TÉLÉGRAPHE 1,0 s DE SIX CERCLES 0xff8a4a, PUIS BALAYAGE DE 100° EN 1,3 s, 6 DÉGÂTS AU PASSAGE) ET LE VITRAIL (88e ESPÈCE, 46 PV,
        TÉLÉGRAPHE 0,9 s D’UN CERCLE 0xc8a0ff DE 1,2 → 2,8 m, PUIS BULLE DE 2,8 m : 30 POINTS DE TIRS LÉGERS ABSORBÉS, 14,0 s, BRISÉE PAR
        LE COUP LOURD), L’ARÊTE (34e DISPOSITION, 5 BLOCS) ET LE CARROUSEL (19e GARDIEN, 300 PV, RONDE ET COUPE) — 88 ESPÈCES, 34 DISPOSITIONS,
        19 GARDIENS, 89 BOSS (70 + 19), MUSÉE 19/19, TRAME 6-06 HAUTE 6,0 / 8,7 ms (NON-RÉGRESSION, PAS UN GAIN) : CE QUI CHANGE,
        CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V167_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V167_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v167-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.67 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v167-counters="88">
        {V167_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v167-verdict="verified">
        <p className="v151-perf__text">{V167_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V167_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v167-verdict="errata">
        <p className="v151-perf__alert">{V167_VERDICT.errata}</p>
        <p className="v151-species__source">{V167_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v167">
          SECTION v1.67 : LE PROJECTEUR, LE VITRAIL, L’ARÊTE ET LE CARROUSEL <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 88 ESPÈCES (LE PROJECTEUR ET LE VITRAIL EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 34 DISPOSITIONS (L’ARÊTE EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-boss-room">
          GARDIENS DE SALLE : LES 19 GARDIENS ET 89 BOSS (LE CARROUSEL EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v167">
          BLOC DESIGN v1.67 (LE PROJECTEUR, LE VITRAIL, L’ARÊTE, LE CARROUSEL) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v167-table">
          TABLEAU TRAME v1.67 (6-06 HAUTE, 1 PASSE, 6,0 / 8,7 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 72 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
