import { V168_CHECKS, V168_COUNTERS_READING, V168_VERDICT } from '../data/gameV168Lecture';

/**
 * VAGUE 83 — lecture v1.68 dans le style de #lecture-v167 : ce qui change
 * (LE BÛCHER, LE DÉDOUBLÉ, L’ENCLUME, le correctif coop hd de LE RODEUR, la trame 6-06 HAUTE),
 * ce qui est vérifié dans game-src, ce qui ne l’est pas, les précisions apportées au site
 * (hauteur du mur de feu relative au sol du BÛCHER, cercle omis au-delà de 3 m sous lui, mur
 * et copie côté invité par tg et instantané, gen non transmis, GAME_LAYOUT_COUNT du guide,
 * légendes v168-a, v168-b et v168-c réécrites d’après les images) et le verdict.
 */
export function GameV168Lecture() {
  return (
    <section id="lecture-v168" className="v151-lecture v157-lecture" aria-labelledby="lecture-v168-title">
      <h3 className="v151-lecture__title" id="lecture-v168-title">
        LECTURE v1.68 — LE BÛCHER (89e ESPÈCE, 54 PV, MUR DE FEU DE SEPT CERCLES 0xff5a28 DE 6,6 m DE LARGE À 4,0 m DE LUI,
        TÉLÉGRAPHE 1,0 s, PUIS 3,0 s DE FLAMMES, 5 DÉGÂTS TOUTES LES 0,5 s) ET LE DÉDOUBLÉ (90e ESPÈCE, 48 PV, TÉLÉGRAPHE 0,95 s
        D’UN CERCLE 0x6affc0 DE 1,4 → 2,2 m, PUIS 0,90 s DE DÉDOUBLEMENT EN UNE COPIE DE 24 PV À 1,8 m), L’ENCLUME (35e DISPOSITION,
        5 BLOCS) ET LE CORRECTIF COOP hd DE LE RODEUR — 90 ESPÈCES, 35 DISPOSITIONS, 19 GARDIENS, 89 BOSS (70 + 19), MUSÉE 19/19,
        TRAME 6-06 HAUTE 9,2 / 13,7 ms (PAS UN GAIN) : CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS
      </h3>
      <p className="v151-lecture__lead">{V168_VERDICT.intro}</p>

      <h4 className="v151-lecture__sub">CE QUI CHANGE, CE QUI EST VÉRIFIÉ DANS game-src, CE QUI NE L’EST PAS — VERDICT</h4>
      <div className="v151-species">
        {V168_CHECKS.map((check) => (
          <article className="v151-species__card" key={check.id} data-v168-check={check.id}>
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

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.68 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v168-counters="90">
        {V168_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS (NON REJOUÉ ICI), CORRECTIONS ET VERDICT</h4>
      <article className="v151-perf" data-v168-verdict="verified">
        <p className="v151-perf__text">{V168_VERDICT.verified}</p>
        <p className="v151-perf__frank">{V168_VERDICT.notVerified}</p>
      </article>
      <article className="v151-perf" data-v168-verdict="errata">
        <p className="v151-perf__alert">{V168_VERDICT.errata}</p>
        <p className="v151-species__source">{V168_VERDICT.verdict}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#v168">
          SECTION v1.68 : LE BÛCHER, LE DÉDOUBLÉ ET L’ENCLUME <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-roster">
          BESTIAIRE : LES 90 ESPÈCES (LE BÛCHER ET LE DÉDOUBLÉ EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-rendu-dispositions">
          DISPOSITIONS DE SALLE : LES 35 DISPOSITIONS (L’ENCLUME EN PLUS) <span aria-hidden="true">→</span>
        </a>
        <a href="#sim-boss-room">
          GARDIENS DE SALLE : LES 19 GARDIENS ET 89 BOSS <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v168">
          BLOC DESIGN v1.68 (LE BÛCHER, LE DÉDOUBLÉ, L’ENCLUME, LE RODEUR) <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v168-table">
          TABLEAU TRAME v1.68 (6-06 HAUTE, 1 PASSE, 9,2 / 13,7 ms, PAS UN GAIN) <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
