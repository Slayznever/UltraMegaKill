import { V148_FEATURES, V148_PERF, V148_SHOTS } from '../data/gameV148';
import { SectionHead } from './ui';

/** VAGUE 61 — section de la v1.48.0 : quatre espèces neuves (56 → 60) pour les chapitres 5 à 7, deux captures, trame 6-06 HAUTE. */
export function GameV148Section() {
  return (
    <section id="v148" className="guide-section v144" aria-labelledby="v148-title">
      <SectionHead
        id="v148"
        kicker="LE JEU // VAGUE v1.48"
        title={
          <>
            QUATRE ESPÈCES NEUVES POUR LES CHAPITRES 5 À 7,
            <br />
            <span className="is-blood">60 ESPÈCES AU ROSTER.</span>
          </>
        }
        intro="La v1.48.0 ajoute quatre espèces d’ennemi : LA PRIEURE (chapitre 5, soigne ses alliés), LE VOLANT (chapitre 6, rayon tournant), LE SCELLEUR (chapitre 7, sceau sous le joueur) et LA COULÉE (chapitres 5 à 7, traînée de métal fondu). Placement en dur dans quatre niveaux chacune, pools des chapitres 5 à 7, Survie, carnet de chasse, télégraphes au sol aussi côté invité coop. Aucun chiffre d’équilibrage existant n’a changé : 60 espèces, 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13 et 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V148_FEATURES.map((feature) => (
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
          <h3>
            TRAME DE LA SALLE {V148_PERF.room}, {V148_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V148_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V148_PERF.p95} · BUDGET DE 13 ms DÉPASSÉ</p>
          <p className="v137-perf__meta">
            {V148_PERF.calls} · {V148_PERF.tris} · {V148_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V148_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V148_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V148_SHOTS.map((shot) => (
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

      <p className="v137-more v146-lecture__links">
        <a href="#design-v148">
          LIRE LA v1.48 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v148-table">
          TABLEAU TRAME v1.48 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 61 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
