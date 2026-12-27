import {
  V150_AMBIANCE_READING,
  V150_COUNTERS_READING,
  V150_PERF_READING,
  V150_SALLES_READING,
} from '../data/gameV150Lecture';

/** VAGUE 63 — lecture v1.50 : les trois dispositions neuves (ce que la salle impose, comment on y survit, où on la rencontre), la dixième ambiance REFLUX DE CUIVRE, le panneau des chiffres, les compteurs et la trame 6-06 HAUTE. */
export function GameV150Lecture() {
  return (
    <section id="lecture-v150" className="v150-lecture" aria-labelledby="lecture-v150-title">
      <h3 className="v150-lecture__title" id="lecture-v150-title">
        LECTURE v1.50 — TROIS SALLES NEUVES (21 → 24), DIXIÈME AMBIANCE REFLUX DE CUIVRE, TRAME 6-06
        INCHANGÉE
      </h3>
      <p className="v150-lecture__lead">
        Chaque chiffre ci-dessous est relu dans game-src (version 1.50.0) : level/level.ts,
        engine/renderData.ts, levels.ts et version.ts. Aucun chiffre d’équilibrage n’a changé.
      </p>
      <p className="v150-lecture__note">
        corrigé après relecture du code : 5-07 est LE TRÔNE VIDE (LES MARCHES D’OR est 5-08) ; REFLUX
        DE CUIVRE couvre 7-03 et 7-10 (index 62 et 69), 7-02 et 7-09 gardent SEUIL DE CUIVRE.
      </p>

      <h4 className="v150-lecture__sub">
        LES TROIS DISPOSITIONS NEUVES — ROOM_LAYOUT_NAMES 21 → 24 (UN NIVEAU CHACUNE)
      </h4>
      <div className="v150-rooms" data-v150-rooms="3">
        {V150_SALLES_READING.map((salle) => (
          <article className="v150-room" key={salle.id} data-v150-room={salle.id}>
            <header className="v150-room__head">
              <span className="v150-room__rank" aria-hidden="true">
                {salle.rank}
              </span>
              <h5 className="v150-room__name">{salle.name}</h5>
              <span className="v150-room__code">{salle.code}</span>
            </header>
            <p className="v150-room__where">
              {salle.chapter} · {salle.levelName} · {salle.index} · {salle.ambience}
            </p>
            <p className="v150-room__tag">{salle.tag}</p>
            <dl className="v150-room__dl">
              <div>
                <dt>CE QUE LA SALLE IMPOSE</dt>
                <dd>{salle.imposes}</dd>
              </div>
              <div>
                <dt>COMMENT ON Y SURVIT</dt>
                <dd>{salle.survit}</dd>
              </div>
              <div>
                <dt>OÙ ON LA RENCONTRE</dt>
                <dd>{salle.rencontre}</dd>
              </div>
            </dl>
            <p className="v150-room__source">{salle.source}</p>
          </article>
        ))}
      </div>

      <h4 className="v150-lecture__sub">L’AMBIANCE REFLUX DE CUIVRE — CHAPTER_AMBIENCE[9] (10 ENTRÉES)</h4>
      <article className="v150-ambience" data-v150-ambience="reflux-cuivre">
        <header className="v150-ambience__head">
          <h5>{V150_AMBIANCE_READING.name}</h5>
          <span className="v150-ambience__index">{V150_AMBIANCE_READING.index}</span>
        </header>
        <p className="v150-ambience__role">{V150_AMBIANCE_READING.role}</p>
        <dl className="v150-ambience__dl">
          <div>
            <dt>CE QUE L’AMBIANCE IMPOSE</dt>
            <dd>{V150_AMBIANCE_READING.imposes}</dd>
          </div>
          <div>
            <dt>COMMENT ON Y SURVIT</dt>
            <dd>{V150_AMBIANCE_READING.survit}</dd>
          </div>
          <div>
            <dt>OÙ ON LA RENCONTRE</dt>
            <dd>{V150_AMBIANCE_READING.where}</dd>
          </div>
        </dl>
        <p className="v150-room__source">{V150_AMBIANCE_READING.source}</p>
      </article>

      <h4 className="v150-lecture__sub">
        PANNEAU DES CHIFFRES — LES TROIS SALLES ET L’AMBIANCE, RELUS DANS LE CODE
      </h4>
      <div className="v150-numbers" data-v150-numbers="rooms">
        {V150_SALLES_READING.map((salle) => (
          <article className="v150-numbers__card" key={salle.id}>
            <h5>
              {salle.name} — {salle.code}
            </h5>
            <dl className="v150-numbers__dl">
              {salle.numbers.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
        <article className="v150-numbers__card v150-numbers__card--ambience">
          <h5>{V150_AMBIANCE_READING.name} — {V150_AMBIANCE_READING.index}</h5>
          <dl className="v150-numbers__dl">
            {V150_AMBIANCE_READING.numbers.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      <h4 className="v150-lecture__sub">COMPTEURS DE LA v1.50 (RELUS DANS game-src)</h4>
      <dl className="v150-counters">
        {V150_COUNTERS_READING.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h4 className="v150-lecture__sub">LA TRAME MESURÉE DE LA v1.50 — 6-06 HAUTE</h4>
      <article className="v150-perf" data-v150-perf="v150">
        <p className="v150-perf__ok">BUDGET DE 13 ms RESPECTÉ — MESURE UNIQUE</p>
        <h5>{V150_PERF_READING.title}</h5>
        <p className="v150-perf__text">{V150_PERF_READING.text}</p>
        <p className="v150-perf__frank">{V150_PERF_READING.frank}</p>
        <p className="v150-room__source">{V150_PERF_READING.source}</p>
      </article>

      <p className="v137-more v150-lecture__links">
        <a href="#design-v150">
          LIRE LA LECTURE v1.50 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v150-table">
          TABLEAU TRAME v1.50 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 63 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
