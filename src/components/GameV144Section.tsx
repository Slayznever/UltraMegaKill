import { V144_FEATURES, V144_PERF, V144_SHOTS } from '../data/gameV144';
import { SectionHead } from './ui';

/** VAGUE 55 — courte section : la vague de contenu v1.44.0 en cinq gestes, trois captures et la trame de 6-06. */
export function GameV144Section() {
  return (
    <section id="v144" className="guide-section v144" aria-labelledby="v144-title">
      <SectionHead
        id="v144"
        kicker="LE JEU // RELIEF, ESPÈCES ET VICTOIRE v1.44"
        title={
          <>
            LES QUATRE DERNIERS CHAPITRES
            <br />
            <span className="is-blood">PRENNENT DU RELIEF.</span>
          </>
        }
        intro="La v1.44.0 porte le relief de la v1.43 aux chapitres 4 à 7 avec un vocabulaire propre à chacun (passerelles et balcons de fonte, arcatures et statues en niche, conduites et passerelles techniques, linteaux et grilles de cuivre), ajoute trois espèces d’ennemis (GUETTEUR, BOURRON, CROCHETEUR), un onzième boss de salle (LE RÉGULATEUR, 6-03) et une vraie séquence de victoire de fin de campagne avec son bilan. Aucune règle existante n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V144_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V144_PERF.room}, {V144_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V144_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V144_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V144_PERF.calls} · {V144_PERF.tris} · {V144_PERF.programs}
          </p>
          <p className="v137-perf__ref">CONTRE LA MESURE v1.42 : {V144_PERF.before.replace(/^v1\.42 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V144_SHOTS.map((shot) => (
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
        <a href="#design-v144">
          LIRE LA LECTURE v1.44 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
