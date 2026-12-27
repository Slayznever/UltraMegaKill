import { V145_FEATURES, V145_PERF, V145_SHOTS } from '../data/gameV145';
import { SectionHead } from './ui';

/** VAGUE 57 — courte section : la vague visuelle v1.45.0 en quatre gestes, trois captures et la trame de 6-06. */
export function GameV145Section() {
  return (
    <section id="v145" className="guide-section v144" aria-labelledby="v145-title">
      <SectionHead
        id="v145"
        kicker="LE JEU // LUMIÈRE ET CONTENU DE SALLE v1.45"
        title={
          <>
            LA LUMIÈRE SE CALME,
            <br />
            <span className="is-blood">LES SALLES SE GARNISSENT.</span>
          </>
        }
        intro="La v1.45.0 corrige la lumière trop forte sur les modèles clairs (bloom, tone mapping, halation et halo additif de proximité), ajoute deux dispositions de salle (TURBINES JUMELLES en 6-05, ENGRENAGES DE CUIVRE en 7-05) et donne à chacune des attaques des onze gardiens de salle une marque au sol lisible, chez l’hôte comme chez l’invité en coop. Aucun chiffre d’équilibrage n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V145_FEATURES.map((feature) => (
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
            05
          </span>
          <h3>TRAME DE LA SALLE {V145_PERF.room}, {V145_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V145_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V145_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V145_PERF.calls} · {V145_PERF.tris} · {V145_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA TRAME v1.44 : {V145_PERF.before.replace(/^v1\.44 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V145_SHOTS.map((shot) => (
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
        <a href="#design-v145">
          LIRE LA LECTURE v1.45 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
