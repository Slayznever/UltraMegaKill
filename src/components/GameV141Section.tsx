import { V141_FEATURES, V141_PERF, V141_SHOTS } from '../data/gameV141';
import { SectionHead } from './ui';

/** VAGUE 50 — courte section : la marche visuelle v1.41.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV141Section() {
  return (
    <section id="v141" className="guide-section v141" aria-labelledby="v141-title">
      <SectionHead
        id="v141"
        kicker="LE JEU // MARCHE VISUELLE v1.41"
        title={
          <>
            LA ROUILLE SE DÉTAILLE.
            <br />
            <span className="is-blood">LE HALO SE RÉCHAUFFE.</span>
          </>
        }
        intro="La v1.41.0 est une marche de plus : décors des chapitres anciens plus fins, halation chaude autour des lampes et des explosions, grain qui suit la lumière, ciel et brume plus profonds, fumée du canon au tir, mort d’ennemi ordinaire plus dense. Aucune règle de jeu n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V141_FEATURES.map((feature) => (
          <article className="v137-card" key={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
        <article className="v137-card v137-card--perf">
          <span className="v137-card__num" aria-hidden="true">
            06
          </span>
          <h3>TRAME DE LA SALLE {V141_PERF.room}, {V141_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V141_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V141_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V141_PERF.calls} · {V141_PERF.tris} · {V141_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA MESURE v1.40 : {V141_PERF.before.replace(/^v1\.40 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V141_SHOTS.map((shot) => (
          <figure className="v137-shot" key={shot.id}>
            <div className="v137-shot__frame">
              <img
                src={`img/captures/${shot.id}-720.webp`}
                srcSet={`img/captures/${shot.id}-720.webp 720w, ${shot.src} 1440w`}
                sizes="(max-width: 640px) 92vw, (max-width: 1020px) 46vw, 30vw"
                alt={shot.alt}
                width={720}
                height={450}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <span className="v137-shot__title">{shot.title}</span>
              <span className="v137-shot__legend">{shot.legend}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="v137-more">
        <a href="#design-v141">
          LIRE LA LECTURE v1.41 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
