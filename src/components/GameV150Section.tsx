import { V150_FEATURES, V150_PERF, V150_SHOTS } from '../data/gameV150';
import { GameV150Lecture } from './GameV150Lecture';
import { SectionHead } from './ui';

/** VAGUE 63 — section de la v1.50.0 : trois dispositions de salle neuves (chapitres 5 à 7), dixième ambiance REFLUX DE CUIVRE, deux captures, trame 6-06 HAUTE, puis la lecture v1.50. */
export function GameV150Section() {
  return (
    <section id="v150" className="guide-section v144" aria-labelledby="v150-title">
      <SectionHead
        id="v150"
        kicker="LE JEU // VAGUE v1.50"
        title={
          <>
            TROIS SALLES NEUVES POUR POUSSER LA 3D,
            <br />
            <span className="is-blood">UNE PAR CHAPITRE 5 À 7.</span>
          </>
        }
        intro="La v1.50.0 change le décor après le tour du gardien : trois dispositions de salle neuves (ROOM_LAYOUT_NAMES 21 → 24), une par chapitre 5 à 7 — JUBÉ DES ORANTS en 5-07 (deux galeries surélevées reliées par une tribune, quatre balustrades de marbre), TRÉMIE DES ROUAGES en 6-02 (une tranchée en travers, deux passerelles étroites de 1,9 m), PONT DE CUIVRE en 7-09 (une seule passerelle de 2,6 m au-dessus de la tranchée) — et la dixième ambiance REFLUX DE CUIVRE (index 9), propre au chapitre 7. Rendu retravaillé avec les outils déjà là : marbre, laiton, acier, normales de relief, contre-jour, brume, ombres, éclairage, aucun nouveau shader. Aucun chiffre d’équilibrage existant n’a changé : 24 dispositions, 10 ambiances, 84 boss (70 + 14), 14 gardiens, 60 espèces, 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v150-layouts="24" data-v150-ambiances="10">
        {V150_FEATURES.map((feature) => (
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
          <h3>
            TRAME DE LA SALLE {V150_PERF.room}, {V150_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V150_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V150_PERF.p95} · BUDGET DE 13 ms RESPECTÉ</p>
          <p className="v137-perf__meta">
            {V150_PERF.calls} · {V150_PERF.tris} · {V150_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V150_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V150_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V150_SHOTS.map((shot) => (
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

      <GameV150Lecture />
    </section>
  );
}
