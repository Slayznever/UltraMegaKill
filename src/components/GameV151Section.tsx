import { V151_FEATURES, V151_PERF, V151_SHOTS } from '../data/gameV151';
import { SectionHead } from './ui';
import { GameV151Lecture } from './GameV151Lecture';

/** VAGUE 64 — section de la v1.51.0 : quatre espèces neuves (60 → 64) pour les chapitres 4 à 7, une capture, trame 6-06 HAUTE. */
export function GameV151Section() {
  return (
    <section id="v151" className="guide-section v144" aria-labelledby="v151-title">
      <SectionHead
        id="v151"
        kicker="LE JEU // VAGUE v1.51"
        title={
          <>
            QUATRE ESPÈCES NEUVES POUR LES CHAPITRES 4 À 7,
            <br />
            <span className="is-blood">64 ESPÈCES AU ROSTER.</span>
          </>
        }
        intro="La v1.51.0 ajoute quatre espèces d’ennemi : LE RÉPÉTEUR (chapitre 4, frappe la position que tu occupais il y a 1,2 s), LE PERFORATEUR (chapitre 5, son orbe traverse murs et couverts), L’ACCUMULATEUR (chapitre 6, sa salve d’orbes passe de 1 à 5 et ne redescend jamais) et LE GRAVEUR (chapitre 7, grave une croix de cuivre de 9 m au sol). Placement en dur dans quatre niveaux chacune, pool de leur chapitre aux paliers 2 à 5 (stage 1 à 4 ; dès le 4e niveau : 4-04, 5-04, 6-04, 7-04), Survie, carnet de chasse, télégraphes au sol aussi côté invité coop. Aucun chiffre d’équilibrage existant n’a changé : 64 espèces, 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, 24 dispositions, 10 ambiances, musée 14/14 et 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V151_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V151_PERF.room}, {V151_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V151_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V151_PERF.p95} · MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS</p>
          <p className="v137-perf__meta">
            {V151_PERF.calls} · {V151_PERF.tris} · {V151_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V151_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V151_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V151_SHOTS.map((shot) => (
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

      <GameV151Lecture />
    </section>
  );
}
