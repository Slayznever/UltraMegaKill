import { V139_FEATURES, V139_PERF, V139_SHOTS } from '../data/gameV139';
import { SectionHead } from './ui';

/** VAGUE 47 — courte section : la marche visuelle v1.39.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV139Section() {
  return (
    <section id="v139" className="guide-section v139" aria-labelledby="v139-title">
      <SectionHead
        id="v139"
        kicker="LE JEU // MARCHE VISUELLE v1.39"
        title={
          <>
            LES SALLES VIVENT.
            <br />
            <span className="is-blood">LES ARMES RÉPONDENT.</span>
          </>
        }
        intro="La v1.39.0 est une marche visuelle de plus, surtout sur la 3D et la mise en scène : décors animés, armes plus vivantes et plus lisibles, ennemis et boss de salle plus expressifs, finitions d’ombre, de lumière et d’écran. Aucune règle de jeu n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V139_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V139_PERF.room}, {V139_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V139_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V139_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V139_PERF.calls} · {V139_PERF.tris}
          </p>
        </article>
      </div>

      <div className="v137-shots">
        {V139_SHOTS.map((shot) => (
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
        <a href="#design-v139">
          LIRE LA LECTURE v1.39 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
