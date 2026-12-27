import { V146_FEATURES, V146_PERF, V146_SHOTS } from '../data/gameV146';
import { SectionHead } from './ui';

/** VAGUE 58 — courte section : la vague v1.46.0 (quatre espèces, LE CONTREPOIDS, métal des armes, air) en quatre cartes, quatre captures et la trame de 6-06. */
export function GameV146Section() {
  return (
    <section id="v146" className="guide-section v144" aria-labelledby="v146-title">
      <SectionHead
        id="v146"
        kicker="LE JEU // QUATRE ESPÈCES, UN POIDS, DU MÉTAL ET DE L’AIR v1.46"
        title={
          <>
            QUATRE NOUVELLES ESPÈCES,
            <br />
            <span className="is-blood">UN DOUZIÈME GARDIEN ET DU VRAI MÉTAL.</span>
          </>
        }
        intro="La v1.46.0 ajoute quatre espèces (RIVETEUR, PORTE-SCEAU, BASCULEUR, CLAIRON), LE CONTREPOIDS douzième gardien de salle en 6-09 (315 PV), un métal plus sombre et usé pour chaque arme de main avec ses parties émissives colorées, et une famille de particules d’air par ambiance (braises, poussière, moucherons de cuivre). Aucun chiffre d’équilibrage existant n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V146_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V146_PERF.room}, {V146_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V146_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V146_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V146_PERF.calls} · {V146_PERF.tris} · {V146_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V146_PERF.machine}</p>
          <p className="v137-perf__ref">REPÈRE v1.45 (MÊME PROTOCOLE, AUTRE PASSE) : {V146_PERF.before.replace(/^v1\.45 : /, '')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V146_SHOTS.map((shot) => (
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
        <a href="#design-v146">
          LIRE LA LECTURE v1.46 ET LE TABLEAU TRAME DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
