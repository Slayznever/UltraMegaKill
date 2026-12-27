import {
  V147_AMBIENCES_READING,
  V147_COUNTERS_READING,
  V147_LAYOUTS_READING,
  V147_PERF_READING,
  V147_SOUPIRAIL_READING,
  V147_SPECIES_READING,
} from '../data/gameV147Lecture';

/** VAGUE 60 — lecture v1.47 : les quatre nouvelles espèces (ce qu’elles font, comment les contrer, où les rencontrer), LE SOUPIRAIL (13e gardien de salle), les six dispositions neuves et les deux ambiances neuves, les compteurs et la trame du lot 4. */
export function GameV147Lecture() {
  return (
    <section id="lecture-v147" className="v147-lecture" aria-labelledby="lecture-v147-title">
      <h3 className="v147-lecture__title" id="lecture-v147-title">
        LECTURE v1.47 — LES QUATRE NOUVELLES ESPÈCES, LE SOUPIRAIL, SIX SALLES ET DEUX AMBIANCES
      </h3>
      <p className="v147-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.47.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v147-lecture__sub">LES QUATRE ESPÈCES DES CHAPITRES 1 À 4 (56 AU ROSTER)</h4>
      <div className="v147-species">
        {V147_SPECIES_READING.map((species) => (
          <article className="v147-species__card" key={species.id} data-v147-species={species.id}>
            <header className="v147-species__head">
              <h5>{species.name}</h5>
              <span className="v147-species__hp">{species.hp}</span>
            </header>
            <p className="v147-species__role">{species.role}</p>
            <dl className="v147-species__dl">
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
            </dl>
            <p className="v147-species__source">{species.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v147-lecture__sub">LE SOUPIRAIL — 13e GARDIEN DE SALLE (2-09, 300 PV)</h4>
      <article className="v147-boss" data-v147-species="soupirail">
        <header className="v147-boss__head">
          <h5>{V147_SOUPIRAIL_READING.name}</h5>
          <span className="v147-species__role">« {V147_SOUPIRAIL_READING.subtitle} »</span>
        </header>
        <dl className="v147-species__dl v147-boss__facts">
          {V147_SOUPIRAIL_READING.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="v147-boss__attacks">
          {V147_SOUPIRAIL_READING.attacks.map((attack) => (
            <div className="v147-boss__attack" key={attack.name}>
              <h6>{attack.name}</h6>
              <p>{attack.text}</p>
            </div>
          ))}
        </div>
        <p className="v147-boss__window">
          <b>LA FENÊTRE :</b> {V147_SOUPIRAIL_READING.window}
        </p>
        <p className="v147-boss__counter">
          <b>COMMENT LE CONTRE :</b> {V147_SOUPIRAIL_READING.counter}
        </p>
        <p className="v147-species__source">{V147_SOUPIRAIL_READING.source}</p>
      </article>

      <h4 className="v147-lecture__sub">SIX DISPOSITIONS NEUVES SUR 21 — CE QU’ON VOIT ET QUI Y VIT</h4>
      <div className="v147-layouts">
        {V147_LAYOUTS_READING.map((layout) => (
          <article className="v147-layout" key={layout.id} data-v147-layout={layout.id}>
            <header className="v147-layout__head">
              <h5>{layout.name}</h5>
              <p className="v147-layout__rooms">{layout.rooms}</p>
            </header>
            <dl className="v147-species__dl">
              <div>
                <dt>CE QU’ON VOIT</dt>
                <dd>{layout.sees}</dd>
              </div>
              <div>
                <dt>LE SOL</dt>
                <dd>{layout.floor}</dd>
              </div>
              <div>
                <dt>QUI Y VIT</dt>
                <dd>{layout.lives}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <h4 className="v147-lecture__sub">DEUX AMBIANCES NEUVES SUR 9 (CHAPTER_AMBIENCE, INDEX 7 ET 8)</h4>
      <div className="v147-ambiences">
        {V147_AMBIENCES_READING.map((ambience) => (
          <article className="v147-ambience" key={ambience.id} data-v147-ambience={ambience.id}>
            <h5>{ambience.name}</h5>
            <p className="v147-ambience__levels">NIVEAUX : {ambience.levels}</p>
            <p className="v147-ambience__text">{ambience.text}</p>
            <p className="v147-ambience__lives">QUI Y VIT : {ambience.lives}</p>
          </article>
        ))}
      </div>

      <h4 className="v147-lecture__sub">COMPTEURS DE LA v1.47 (RELUS DANS game-src)</h4>
      <dl className="v147-counters">
        {V147_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v147-lecture__sub">LA TRAME MESURÉE DU LOT 4</h4>
      <article className="v147-perf" data-v147-perf="v147">
        <h5>{V147_PERF_READING.title}</h5>
        <p className="v147-perf__text">{V147_PERF_READING.text}</p>
        <p className="v147-perf__cloud">{V147_PERF_READING.cloud}</p>
        <p className="v147-species__source">{V147_PERF_READING.source}</p>
      </article>

      <p className="v137-more v147-lecture__links">
        <a href="#design-v147">
          LIRE LA LECTURE v1.47 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v147-table">
          TABLEAU TRAME v1.47 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 60 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
