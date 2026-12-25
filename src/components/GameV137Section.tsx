import { V137_FEATURES, V137_PERF, V137_SHOTS } from '../data/gameV137';
import { SectionHead } from './ui';

/** VAGUE 45 — courte section : la marche visuelle v1.37.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV137Section() {
  return (
    <section id="v137" className="guide-section v137" aria-labelledby="v137-title">
      <SectionHead
        id="v137"
        kicker="LE JEU // MARCHE VISUELLE v1.37"
        title={
          <>
            UN DÉCOR QUI PREND DU RELIEF.
            <br />
            <span className="is-blood">UNE LUMIÈRE PAR CHAPITRE.</span>
          </>
        }
        intro="La v1.37.0 est une marche visuelle : le décor gagne du relief par cartes de normales, chaque chapitre reçoit son contre-jour coloré, une brume basse dérive au sol, le bord de champ s’adoucit et le HUD gagne en présence. Aucune règle de jeu n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V137_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V137_PERF.room}, {V137_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V137_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE</p>
          <p className="v137-perf__meta">
            {V137_PERF.calls} · {V137_PERF.tris}
          </p>
        </article>
      </div>

      <div className="v137-shots">
        {V137_SHOTS.map((shot) => (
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
        <a href="#design-v137">
          LIRE LA LECTURE v1.37 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
