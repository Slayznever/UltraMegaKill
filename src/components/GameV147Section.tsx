import { V147_FEATURES, V147_PERF, V147_SHOTS } from '../data/gameV147';
import { SectionHead } from './ui';

/** VAGUE 60 — section courte de clôture de la v1.47.0 : LE SOUPIRAIL, quatre espèces, six salles neuves, neuf ambiances, quatre captures et la trame de 6-06. */
export function GameV147Section() {
  return (
    <section id="v147" className="guide-section v144" aria-labelledby="v147-title">
      <SectionHead
        id="v147"
        kicker="LE JEU // CLÔTURE DE LA VAGUE v1.47"
        title={
          <>
            LE SOUPIRAIL, QUATRE ESPÈCES,
            <br />
            <span className="is-blood">SIX SALLES NEUVES ET NEUF AMBIANCES.</span>
          </>
        }
        intro="La v1.47.0 clôt la vague : quatre espèces de plus (REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND ; 56 au roster), LE SOUPIRAIL treizième gardien de salle en 2-09 (300 PV), quatre dispositions et deux ambiances neuves pour les chapitres 1 à 4, deux dispositions neuves pour les chapitres 5 à 7 (21 dispositions, 9 ambiances), 83 boss (70 de niveau + 13 gardiens), musée 13/13 et 57 crânes. Aucun chiffre d’équilibrage existant n’a changé."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V147_FEATURES.map((feature) => (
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
          <h3>TRAME DE LA SALLE {V147_PERF.room}, {V147_PERF.quality.toUpperCase()}</h3>
          <p className="v137-perf__value">{V147_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V147_PERF.p95}</p>
          <p className="v137-perf__meta">
            {V147_PERF.calls} · {V147_PERF.tris} · {V147_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V147_PERF.machine}</p>
          <p className="v137-perf__ref">REPÈRES (MÊME PROTOCOLE, AUTRES PASSES) : {V147_PERF.before.replace(/^v1\.46 \(vague 58\) : /, 'v1.46 : ')}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V147_SHOTS.map((shot) => (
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
        <a href="#design-v147">
          LIRE LA v1.47 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v147-table">
          TABLEAU TRAME v1.47 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 60 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
