import { V142_FEATURES, V142_PERF, V142_SHOTS } from '../data/gameV142';
import { SectionHead } from './ui';

/** VAGUE 51 — courte section : la vague de contenu v1.42.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV142Section() {
  return (
    <section id="v142" className="guide-section v142" aria-labelledby="v142-title">
      <SectionHead
        id="v142"
        kicker="LE JEU // CONTENU ET DÉCORS v1.42"
        title={
          <>
            LES QUATRE DERNIERS CHAPITRES
            <br />
            <span className="is-blood">S’ANIMENT À LEUR TOUR.</span>
          </>
        }
        intro="La v1.42.0 ajoute du contenu au poli visuel de la v1.41 : décors des chapitres 4 à 7 au niveau des chapitres 1 à 3, objets animés propres à chaque chapitre, mise en scène d’entrée de chapitre, deux nouvelles espèces d’ennemis et un neuvième boss de salle. Aucune règle existante n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V142_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V142_PERF.room}, {V142_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V142_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V142_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V142_PERF.calls} · {V142_PERF.tris} · {V142_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA MESURE v1.41 : {V142_PERF.before.replace(/^v1\.41 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V142_SHOTS.map((shot) => (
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
        <a href="#design-v142">
          LIRE LA LECTURE v1.42 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
