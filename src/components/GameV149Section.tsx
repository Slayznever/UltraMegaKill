import { V149_FEATURES, V149_PERF, V149_SHOTS } from '../data/gameV149';
import { SectionHead } from './ui';

/** VAGUE 62 — section de la v1.49.0 : LE FONDEUR, quatorzième gardien de salle (3-06, LA FOURNAISE), deux captures, trame 6-06 HAUTE. */
export function GameV149Section() {
  return (
    <section id="v149" className="guide-section v144" aria-labelledby="v149-title">
      <SectionHead
        id="v149"
        kicker="LE JEU // VAGUE v1.49"
        title={
          <>
            LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE,
            <br />
            <span className="is-blood">DANS LA SALLE DU CREUSET (3-06).</span>
          </>
        }
        intro="La v1.49.0 ajoute un quatorzième gardien de salle : LE FONDEUR, 320 PV, type zone, en 3-06 (LE CREUSET, chapitre 3 LA FOURNAISE). Deux jets de fonte en ligne (télégraphe 0,9 s, 13 dégâts et recul), puis le BAIN DE FONTE : la salle brûle 2,0 s, seules les trois plaques froides sauvent (télégraphe 1,2 s). Après le bain, il s’ouvre 1,6 s (dégâts ×1,5, anneau doré). Code coop 14, télégraphes hôte et invité, herse, soin +40 PV, musée 14/14. Aucun chiffre d’équilibrage existant n’a changé : 84 boss (70 + 14), 14 gardiens, 60 espèces, 21 dispositions, 9 ambiances et 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid">
        {V149_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V149_PERF.room}, {V149_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V149_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V149_PERF.p95} · BUDGET DE 13 ms RESPECTÉ</p>
          <p className="v137-perf__meta">
            {V149_PERF.calls} · {V149_PERF.tris} · {V149_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V149_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V149_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V149_SHOTS.map((shot) => (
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
        <a href="#design-v149">
          LIRE LA v1.49 DANS LE RENDU 3D <span aria-hidden="true">→</span>
        </a>
        <a href="#render-perf-v149-table">
          TABLEAU TRAME v1.49 (6-06 HAUTE) <span aria-hidden="true">→</span>
        </a>
        <a href="#journal">
          JOURNAL DE LA VAGUE 62 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
