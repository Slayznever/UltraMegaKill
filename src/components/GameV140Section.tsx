import { V140_FEATURES, V140_PERF, V140_SHOTS } from '../data/gameV140';
import { SectionHead } from './ui';

/** VAGUE 48 — courte section : la finition visuelle v1.40.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV140Section() {
  return (
    <section id="v140" className="guide-section v140" aria-labelledby="v140-title">
      <SectionHead
        id="v140"
        kicker="LE JEU // MARCHE VISUELLE v1.40"
        title={
          <>
            LA LUMIÈRE GLISSE SUR L’ACIER.
            <br />
            <span className="is-blood">L’ÉCRAN SE RESSERRE.</span>
          </>
        }
        intro="La v1.40.0 est une vague de finition de plus : reflets animés sur les armes, reflets des surfaces qui respirent, halo plus doux, fondu d’entrée de niveau, aberration et vignette ajustées, particules qui scintillent, morts de boss et transitions d’enrage plus marquées. Aucune règle de jeu n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V140_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V140_PERF.room}, {V140_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V140_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V140_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V140_PERF.calls} · {V140_PERF.tris} · {V140_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA MESURE v1.39 : {V140_PERF.before.replace(/^v1\.39 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V140_SHOTS.map((shot) => (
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
        <a href="#design-v140">
          LIRE LA LECTURE v1.40 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
