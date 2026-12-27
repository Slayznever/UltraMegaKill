import { V143_FEATURES, V143_PERF, V143_SHOTS } from '../data/gameV143';
import { SectionHead } from './ui';

/** VAGUE 53 — courte section : la vague de contenu v1.43.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV143Section() {
  return (
    <section id="v143" className="guide-section v143" aria-labelledby="v143-title">
      <SectionHead
        id="v143"
        kicker="LE JEU // RELIEF, ESPÈCES ET PROFONDEUR v1.43"
        title={
          <>
            LES VIEUX CHAPITRES
            <br />
            <span className="is-blood">PRENNENT DU RELIEF.</span>
          </>
        }
        intro="La v1.43.0 pousse la profondeur de la 3D et la variété des salles : un relief réel (corniches, tuyaux, niches à lampe, grilles, poutres) dans les salles des chapitres 1 à 3, trois nouvelles espèces d’ennemis, un dixième boss de salle et une passe de profondeur d’image (brume volumétrique légère et halo de poussière). Aucune règle existante n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V143_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V143_PERF.room}, {V143_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V143_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V143_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V143_PERF.calls} · {V143_PERF.tris} · {V143_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA MESURE v1.42 : {V143_PERF.before.replace(/^v1\.42 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V143_SHOTS.map((shot) => (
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
        <a href="#design-v143">
          LIRE LA LECTURE v1.43 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
