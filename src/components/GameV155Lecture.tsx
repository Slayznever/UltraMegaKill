import {
  V155_COUNTERS_READING,
  V155_MECHANICS_READING,
  V155_PERF_READING,
  V155_SPECIES_READING,
} from '../data/gameV155Lecture';

/** VAGUE 66 — lecture v1.55 dans le style de #lecture-v151, #lecture-v153 et #lecture-v154 : LE PESE-OR, LA SOUPAPE et TERRASSES DE MARBRE (CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE), le panneau des chiffres (trois cartes), le compteur 70 espèces, les compteurs relus dans game-src et la trame 6-06 HAUTE, dite comme une régression. Les classes v151-* viennent de omega.css ; omega2.css passe les fiches sur une colonne et colore les cartes v1.55. */
export function GameV155Lecture() {
  return (
    <section id="lecture-v155" className="v151-lecture v155-lecture" aria-labelledby="lecture-v155-title">
      <h3 className="v151-lecture__title" id="lecture-v155-title">
        LECTURE v1.55 — LE PESE-OR, LA SOUPAPE ET TERRASSES DE MARBRE, DEUX ESPÈCES NEUVES (68 → 70) ET
        UNE 26e DISPOSITION
      </h3>
      <p className="v151-lecture__lead">
        Chaque chiffre et chaque règle ci-dessous sont relus dans game-src (version 1.55.0) :
        enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts et engine/renderData.ts. Aucun
        chiffre d’équilibrage existant n’a changé.
      </p>

      <h4 className="v151-lecture__sub">
        LE PESE-OR, LA SOUPAPE ET TERRASSES DE MARBRE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA
        RENCONTRE
      </h4>
      <div className="v151-species">
        {V155_SPECIES_READING.map((species) => (
          <article
            className="v151-species__card"
            key={species.id}
            data-v155-species={species.id}
          >
            <header className="v151-species__head">
              <h5>{species.name}</h5>
              <span className="v151-species__hp">{species.hp}</span>
            </header>
            <p className="v151-species__chapter">{species.chapter}</p>
            <p className="v151-species__role">{species.role}</p>
            <p className="v151-species__speed">{species.speed}</p>
            <dl className="v151-species__dl">
              <div>
                <dt>CE QU’ELLE FAIT</dt>
                <dd>{species.does}</dd>
              </div>
              <div>
                <dt>COMMENT LA CONTRE</dt>
                <dd>{species.counter}</dd>
              </div>
              <div>
                <dt>OÙ ON LA RENCONTRE</dt>
                <dd>{species.where}</dd>
              </div>
              <div className="v151-species__diff">
                <dt>{species.closeLabel ?? 'EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE'}</dt>
                <dd>{species.close}</dd>
              </div>
            </dl>
            <p className="v151-species__source">{species.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">
        PANNEAU DES CHIFFRES — TROIS CARTES, RELUES DANS enemyRoster.ts, enemies.ts ET level/level.ts
      </h4>
      <div className="v151-numbers">
        {V155_MECHANICS_READING.map((entry) => (
          <article className="v151-numbers__card" key={entry.id} data-v155-mechanics={entry.id}>
            <h5>{entry.name}</h5>
            <dl className="v151-numbers__dl">
              {entry.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <h4 className="v151-lecture__sub">COMPTEURS DE LA v1.55 (RELUS DANS game-src)</h4>
      <dl className="v151-counters" data-v155-counters="70">
        {V155_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v151-lecture__sub">LA TRAME MESURÉE DE LA v1.55 — 6-06 HAUTE : RÉGRESSION</h4>
      <article className="v151-perf" data-v155-perf="v155">
        <p className="v151-perf__alert">
          RÉGRESSION : MÉDIANE 14,7 ms ET p95 27,5 ms AU-DESSUS DU BUDGET DE 13 ms (v1.54 : 11,6 ms /
          17,0 ms) · 12 ENNEMIS VIVANTS AU DÉPART, 11 À LA FIN (MESURE NON APPARIÉE : LE POOL DU
          CHAPITRE 6 REÇOIT LA SOUPAPE, LE TIRAGE INITIAL CHANGE)
        </p>
        <h5>{V155_PERF_READING.title}</h5>
        <p className="v151-perf__text">{V155_PERF_READING.text}</p>
        <p className="v151-perf__frank">{V155_PERF_READING.frank}</p>
        <p className="v151-species__source">{V155_PERF_READING.source}</p>
      </article>

      <p className="v151-lecture__links">
        <a href="#design-v155">
          LIRE LA LECTURE v1.55 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v155-table">
          TABLEAU TRAME v1.55 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 66 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
