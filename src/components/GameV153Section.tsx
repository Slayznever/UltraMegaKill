import { V153_FEATURES, V153_PERF, V153_SHOTS } from '../data/gameV153';
import { SectionHead } from './ui';
import { GameV153Lecture } from './GameV153Lecture';

/** VAGUE 66 — section de la v1.53.0 : LE BALAYEUR (6-02, LA MACHINE-MONDE) et LA CLOISON (7-02, LA PORTE DE CUIVRE), deux espèces neuves (64 → 66), deux captures, trame 6-06 HAUTE. */
export function GameV153Section() {
  return (
    <section id="v153" className="guide-section v144" aria-labelledby="v153-title">
      <SectionHead
        id="v153"
        kicker="LE JEU // VAGUE v1.53"
        title={
          <>
            LE BALAYEUR ET LA CLOISON,
            <br />
            <span className="is-blood">DEUX ESPÈCES NEUVES (64 → 66).</span>
          </>
        }
        intro="La v1.53.0 ajoute deux espèces d’ennemis, une par chapitre : LE BALAYEUR en LA MACHINE-MONDE (chapitre 6, 6-02 LES GRANDS ROUAGES) et LA CLOISON en LA PORTE DE CUIVRE (chapitre 7, 7-02 LES PASSAGES). LE BALAYEUR, 36 PV, 2,6 m/s : télégraphe 0,9 s (six cercles turquoise au sol sur sa ligne), puis un rideau de courant de 28 m de large balaie la salle vers l’entrée à 9,5 m/s pendant 3,2 s — 12 dégâts, non parable, le dash passe. LA CLOISON, 38 PV, 2,8 m/s : aucun dégât direct ; télégraphe 0,9 s (cercle cuivre à 2,6 m devant elle), puis une cloison de cuivre de 2,6 m sur 1,9 m qui reste 6 s et coupe les tirs et la ligne de vue. Chacune est posée en dur dans quatre niveaux de son chapitre, entre dans le pool de son chapitre aux paliers 2 à 5 et en Survie (vague 14, vague 16). Télégraphes hôte et invité, coop, aucun chiffre d’équilibrage existant touché : 66 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances, 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v153-species="66" data-v153-new="2">
        {V153_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V153_PERF.room}, {V153_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V153_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V153_PERF.p95} · MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS</p>
          <p className="v137-perf__meta">
            {V153_PERF.calls} · {V153_PERF.tris} · {V153_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V153_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V153_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V153_SHOTS.map((shot) => (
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

      <GameV153Lecture />
    </section>
  );
}
