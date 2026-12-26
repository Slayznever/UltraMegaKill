import { V138_FEATURES, V138_PERF, V138_SHOTS } from '../data/gameV138';
import { SectionHead } from './ui';

/** VAGUE 46 — courte section : la marche visuelle v1.38.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV138Section() {
  return (
    <section id="v138" className="guide-section v138" aria-labelledby="v138-title">
      <SectionHead
        id="v138"
        kicker="LE JEU // MARCHE VISUELLE v1.38"
        title={
          <>
            CHAQUE CHAPITRE A SON ÉTALONNAGE.
            <br />
            <span className="is-blood">CHAQUE TIR LAISSE UNE TRACE.</span>
          </>
        }
        intro="La v1.38.0 est une marche visuelle de plus : étalonnage couleur par chapitre, traînée anamorphique sur les hautes lumières, marques d’impact et fumée, touche des ennemis et points faibles des boss plus lisibles. Aucune règle de jeu n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V138_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V138_PERF.room}, {V138_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V138_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V138_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V138_PERF.calls} · {V138_PERF.tris}
          </p>
        </article>
      </div>

      <div className="v137-shots">
        {V138_SHOTS.map((shot) => (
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
        <a href="#design-v138">
          LIRE LA LECTURE v1.38 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
