import { V152_FEATURES, V152_PERF, V152_SHOTS } from '../data/gameV152';
import { SectionHead } from './ui';
import { GameV152Lecture } from './GameV152Lecture';

/** VAGUE 65 — section de la v1.52.0 : LE SONNEUR, quinzième gardien de salle (4-04 LES CLOCHES), la disposition CLOCHES DE BASALTE (24 → 25), deux captures, trame 6-06 HAUTE. */
export function GameV152Section() {
  return (
    <section id="v152" className="guide-section v144" aria-labelledby="v152-title">
      <SectionHead
        id="v152"
        kicker="LE JEU // VAGUE v1.52"
        title={
          <>
            LE SONNEUR, QUINZIÈME GARDIEN DE SALLE,
            <br />
            <span className="is-blood">ET CLOCHES DE BASALTE EN 4-04.</span>
          </>
        }
        intro="La v1.52.0 ajoute un quinzième gardien de salle : LE SONNEUR, 320 PV, type zone, en 4-04 LES CLOCHES (chapitre 4 L’ABÎME). Deux attaques : la VOLÉE DE CLOCHE (télégraphe 0,9 s, cinq orbes parables, 8 dégâts, 16 m/s) et le GLAS (télégraphe 1,1 s, les quatre cloches de laiton suspendues de l’arène sonnent : 14 dégâts dans 3,4 m sous chaque cloche). Après le GLAS, il s’ouvre 1,5 s (dégâts ×1,5, anneau doré). Code coop 15, télégraphes hôte et invité, herse, soin +40 PV, musée 15/15. Le chapitre 4 gagne aussi une disposition neuve, CLOCHES DE BASALTE (24 → 25), imposée en 4-04 et en 4-07 LE SILENCE. Aucun chiffre d’équilibrage existant n’a changé : 85 boss (70 + 15), 15 gardiens, 64 espèces, 25 dispositions, 10 ambiances et 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v152-guardians="15" data-v152-layouts="25">
        {V152_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V152_PERF.room}, {V152_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V152_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V152_PERF.p95} · MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS</p>
          <p className="v137-perf__meta">
            {V152_PERF.calls} · {V152_PERF.tris} · {V152_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V152_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V152_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V152_SHOTS.map((shot) => (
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

      <GameV152Lecture />
    </section>
  );
}
