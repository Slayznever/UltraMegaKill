import {
  V156_COUNTERS_READING,
  V156_OPT_READING,
  V156_PAIRED_READING,
  V156_PERF_READING,
  V156_WHAT_CHANGED,
} from '../data/gameV156Lecture';

/**
 * VAGUE 66 — lecture v1.56 dans le style de #lecture-v151 à #lecture-v155 : les quatre optimisations
 * (CE QUI COÛTAIT / CE QUI EST FAIT / RISQUE OU RÉSERVE / SOURCE), la mesure appariée en deux colonnes
 * (AVANT v1.55.0 / APRÈS v1.56.0), le panneau des chiffres, les compteurs relus dans game-src et la phrase
 * honnête sur le budget de 13 ms. Le seul défaut trouvé est le gel des enfants des crânes d’or et de l’objet
 * de lore (mark() au lieu de markTree() dans level/level.ts) : il est écrit noir sur blanc.
 */
export function GameV156Lecture() {
  return (
    <section id="lecture-v156" className="v151-lecture v156-lecture" aria-labelledby="lecture-v156-title">
      <h3 className="v151-lecture__title" id="lecture-v156-title">
        LECTURE v1.56 — PERFORMANCE SEULE : GEL DES MATRICES STATIQUES DU NIVEAU, ENNEMIS, PARTICULES ET INDEX PAR
        NIVEAU — MESURE APPARIÉE 6-06 HAUTE DE 15,1 ms / 19,5 ms À 12,3 ms / 20,4 ms
      </h3>
      <p className="v151-lecture__lead">
        Chaque chiffre et chaque ligne ci-dessous sont relus dans game-src (version 1.56.0, commit 3f595b4) :
        level/level.ts, enemies/enemies.ts, fx/fx.ts et version.ts. La v1.56 est un lot de performance seule : aucun
        chiffre d’équilibrage touché, aucun décor ni effet retiré, 70 espèces, 26 dispositions, 85 boss, 15 gardiens,
        70 niveaux, 57 crânes, musée 15/15, 10 ambiances, GAME_VERSION 1.56.0.
      </p>

      <h4 className="v151-lecture__sub">
        CE QUI A ÉTÉ OPTIMISÉ ET POURQUOI ÇA COÛTAIT CHER — CE QUI EST FAIT, RISQUE OU RÉSERVE
      </h4>
      <div className="v151-species">
        {V156_OPT_READING.map((opt) => (
          <article className="v151-species__card" key={opt.id} data-v156-opt={opt.id}>
            <header className="v151-species__head">
              <h5>
                {opt.num} — {opt.name}
              </h5>
              <span className="v151-species__hp">{opt.hp}</span>
            </header>
            <p className="v151-species__chapter">{opt.chapter}</p>
            <p className="v151-species__role">{opt.role}</p>
            <p className="v151-species__speed">{opt.speed}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QUI COÛTAIT CHER</dt>
                <dd>{opt.does}</dd>
              </div>
              <div>
                <dt>CE QUI EST FAIT DANS LE CODE</dt>
                <dd>{opt.counter}</dd>
              </div>
              <div>
                <dt>RISQUE OU RÉSERVE, FICHIER ET LIGNE</dt>
                <dd>{opt.where}</dd>
              </div>
              <div className="v151-species__diff">
                <dt>VERDICT</dt>
                <dd>{opt.close}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{opt.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">
        LA MESURE APPARIÉE — 6-06 LE CARILLON EN HAUTE, MÊME GRAINE 20261227, MÊMES VIVANTS, MÊME MACHINE, EN
        ALTERNANCE
      </h4>
      <p className="v151-lecture__lead">{V156_PAIRED_READING.protocol}</p>
      <p className="v151-lecture__lead">{V156_PAIRED_READING.living}</p>
      <div className="v151-numbers v156-paired">
        {[V156_PAIRED_READING.before, V156_PAIRED_READING.after].map((col, i) => (
          <article
            className="v151-numbers__card"
            key={col.label}
            data-v156-paired={i === 0 ? 'before' : 'after'}
          >
            <h5>{col.label}</h5>
            <dl className="v151-numbers__dl">
              {col.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="v151-species__source">{col.passes}</p>
          </article>
        ))}
      </div>
      <p className="v151-lecture__lead">{V156_PAIRED_READING.delta}</p>

      <h4 className="v151-lecture__sub">
        PANNEAU DES CHIFFRES — CE QUI EST MESURÉ, CE QUI EST GAGNÉ, CE QUI NE L’EST PAS
      </h4>
      <div className="v151-numbers">
        <article className="v151-numbers__card" data-v156-mechanics="before-after">
          <h5>AVANT → APRÈS (6-06 HAUTE, APPARIÉ)</h5>
          <dl className="v151-numbers__dl">
            <div>
              <dt>MÉDIANE</dt>
              <dd>15,1 ms → 12,3 ms (−2,8 ms)</dd>
            </div>
            <div>
              <dt>p95</dt>
              <dd>19,5 ms → 20,4 ms (+0,9 ms : pas d’amélioration)</dd>
            </div>
            <div>
              <dt>updateMatrixWorld()</dt>
              <dd>5,1 à 5,2 ms → 1,1 à 1,2 ms (−3,9 ms environ)</dd>
            </div>
            <div>
              <dt>UPDATE</dt>
              <dd>3,9 à 4,7 ms → 3,2 à 3,8 ms</dd>
            </div>
            <div>
              <dt>SCÈNE</dt>
              <dd>9,6 à 10,6 ms → 7,6 à 9,2 ms</dd>
            </div>
          </dl>
        </article>
        <article className="v151-numbers__card" data-v156-mechanics="counters">
          <h5>DESSIN, PROGRAMMES, LUMIÈRES, VIVANTS</h5>
          <dl className="v151-numbers__dl">
            <div>
              <dt>APPELS DE DESSIN</dt>
              <dd>218 à 235 avant · 218 à 235 après (mêmes valeurs, le tirage varie d’une passe à l’autre)</dd>
            </div>
            <div>
              <dt>TRIANGLES</dt>
              <dd>99 120 sur la passe après à 218 appels</dd>
            </div>
            <div>
              <dt>PROGRAMMES / LUMIÈRES</dt>
              <dd>53 programmes, 8 lumières, avant comme après</dd>
            </div>
            <div>
              <dt>VIVANTS</dt>
              <dd>12 au départ, 11 à la fin (MARTYR tombé), identiques dans les deux builds</dd>
            </div>
            <div>
              <dt>BUDGET</dt>
              <dd>13 ms : médiane tenue (12,3 ms) sans marge nette, p95 au-dessus (17,7 à 25,5 ms)</dd>
            </div>
          </dl>
        </article>
        <article className="v151-numbers__card" data-v156-mechanics="published">
          <h5>POURQUOI LA v1.55 PUBLIÉE (14,7 / 27,5 ms) N’EST PAS LA RÉFÉRENCE</h5>
          <dl className="v151-numbers__dl">
            <div>
              <dt>v1.55 PUBLIÉE</dt>
              <dd>14,7 ms / 27,5 ms, 247 appels, 106 744 triangles : une passe, non appariée, autre tirage</dd>
            </div>
            <div>
              <dt>v1.55 APPARIÉE</dt>
              <dd>15,1 ms / 19,5 ms, 218 à 235 appels : la vraie colonne AVANT</dd>
            </div>
            <div>
              <dt>ÉCART 14,7 → 15,1 ms</dt>
              <dd>0,4 ms attribués à la mesure et au tirage, pas au code</dd>
            </div>
            <div>
              <dt>GAIN ATTRIBUABLE AU CODE</dt>
              <dd>2,8 ms de médiane (15,1 → 12,3 ms), pas 2,4 ms</dd>
            </div>
            <div>
              <dt>p95</dt>
              <dd>Ne s’améliore pas : les pointes viennent aussi du navigateur cloud</dd>
            </div>
          </dl>
        </article>
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.56 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v156-counters="70">
        {V156_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">LA TRAME MESURÉE DE LA v1.56 — 6-06 HAUTE : MÉDIANE SOUS 13 ms SANS MARGE NETTE</h4>
      <article className="v151-perf" data-v156-perf="paired">
        <p className="v151-perf__alert">{V156_PERF_READING.alert}</p>
        <h5>{V156_PERF_READING.title}</h5>
        <p className="v151-perf__text">{V156_PERF_READING.publishedV155}</p>
        <p className="v151-perf__text">{V156_PERF_READING.budget}</p>
        <p className="v151-perf__frank">{V156_PERF_READING.limits}</p>
        <p className="v151-species__source">{V156_PERF_READING.source}</p>
      </article>

      <h4 className="v151-lecture__sub">CE QUE LE LOT CHANGE VRAIMENT, ET LE SEUL DÉFAUT TROUVÉ</h4>
      <article className="v151-perf" data-v156-verdict="frozen-children">
        <p className="v151-perf__text">{V156_WHAT_CHANGED.files}</p>
        <p className="v151-perf__frank">{V156_WHAT_CHANGED.risk}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#design-v156">
          LIRE LA LECTURE v1.56 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v156-table">
          TABLEAU TRAME v1.56 (6-06 HAUTE, APPARIÉE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
