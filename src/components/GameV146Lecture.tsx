import {
  V146_ARMS_AIR_READING,
  V146_CONTREPOIDS_READING,
  V146_SPECIES_READING,
} from '../data/gameV146Lecture';

/** VAGUE 59 — lecture v1.46 : les quatre nouvelles espèces (ce qu’elles font, comment les contrer, où les rencontrer), LE CONTREPOIDS (12e gardien de salle), le métal des armes et l’air par chapitre. */
export function GameV146Lecture() {
  return (
    <section id="lecture-v146" className="v146-lecture" aria-labelledby="lecture-v146-title">
      <h3 className="v146-lecture__title" id="lecture-v146-title">
        LECTURE v1.46 — LES QUATRE NOUVELLES ESPÈCES, LE CONTREPOIDS, LES ARMES ET L’AIR
      </h3>
      <p className="v146-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.46.0). Aucun chiffre d’équilibrage
        existant n’a changé.
      </p>

      <h4 className="v146-lecture__sub">LES QUATRE ESPÈCES (52 AU ROSTER)</h4>
      <div className="v146-species">
        {V146_SPECIES_READING.map((species) => (
          <article className="v146-species__card" key={species.id} data-v146-species={species.id}>
            <header className="v146-species__head">
              <h5>{species.name}</h5>
              <span className="v146-species__hp">{species.hp}</span>
            </header>
            <p className="v146-species__role">{species.role}</p>
            <dl className="v146-species__dl">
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
            <p className="v146-species__source">{species.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v146-lecture__sub">LE CONTREPOIDS — 12e GARDIEN DE SALLE</h4>
      <article className="v146-boss" data-v146-species="contrepoids">
        <header className="v146-boss__head">
          <h5>{V146_CONTREPOIDS_READING.name}</h5>
          <span className="v146-species__role">« {V146_CONTREPOIDS_READING.subtitle} »</span>
        </header>
        <dl className="v146-species__dl v146-boss__facts">
          {V146_CONTREPOIDS_READING.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="v146-boss__attacks">
          {V146_CONTREPOIDS_READING.attacks.map((attack) => (
            <div className="v146-boss__attack" key={attack.name}>
              <h6>{attack.name}</h6>
              <p>{attack.text}</p>
            </div>
          ))}
        </div>
        <p className="v146-boss__window">
          <b>LA FENÊTRE :</b> {V146_CONTREPOIDS_READING.window}
        </p>
        <p className="v146-boss__counter">
          <b>COMMENT LE CONTRE :</b> {V146_CONTREPOIDS_READING.counter}
        </p>
        <p className="v146-species__source">{V146_CONTREPOIDS_READING.source}</p>
      </article>

      <h4 className="v146-lecture__sub">LES ARMES ET L’AIR</h4>
      <div className="v146-arms">
        <article className="v146-arms__card">
          <h5>{V146_ARMS_AIR_READING.arms.title}</h5>
          <p>{V146_ARMS_AIR_READING.arms.text}</p>
        </article>
        <article className="v146-arms__card">
          <h5>{V146_ARMS_AIR_READING.air.title}</h5>
          <p>{V146_ARMS_AIR_READING.air.text}</p>
        </article>
      </div>

      <p className="v137-more v146-lecture__links">
        <a href="#design-v146">
          LIRE LA LECTURE v1.46 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v146-table">
          TABLEAU TRAME 6-06 HAUTE <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 59 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
