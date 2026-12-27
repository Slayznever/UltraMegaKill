import { V154_FEATURES, V154_PERF, V154_SHOTS } from '../data/gameV154';
import { SectionHead } from './ui';
import { GameV154Lecture } from './GameV154Lecture';

/** VAGUE 66 — section de la v1.54.0 : LE MIROIR (chapitre 2, LE COFFRE) et LA LOUPE (chapitre 3, LA FOURNAISE), deux espèces neuves (66 → 68), deux captures, trame 6-06 HAUTE. */
export function GameV154Section() {
  return (
    <section id="v154" className="guide-section v144" aria-labelledby="v154-title">
      <SectionHead
        id="v154"
        kicker="LE JEU // VAGUE v1.54"
        title={
          <>
            LE MIROIR ET LA LOUPE,
            <br />
            <span className="is-blood">DEUX ESPÈCES NEUVES (66 → 68).</span>
          </>
        }
        intro="La v1.54.0 ajoute deux espèces d’ennemis, une par chapitre : LE MIROIR en LE COFFRE (chapitre 2, 2-03 COFFRE-FORT 02) et LA LOUPE en LA FOURNAISE (chapitre 3, 3-02 LES BRAISES). LE MIROIR, 34 PV, 3,2 m/s : télégraphe 0,9 s (cercle doré à ses pieds et trois cercles dorés sur la ligne vers le joueur), puis glace levée 1,3 s — les tirs légers de face ne le blessent pas et repartent en orbe dorée parable (7 dégâts, 18 m/s, une par 0,2 s) ; explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet, flancs et dos passent. LA LOUPE, 40 PV, 3,0 m/s : télégraphe 0,9 s (cercle orange de 2,4 m au point verrouillé sur le joueur) ; rester dedans jusqu’au bout inflige 12 dégâts non parables, en sortir éteint le foyer sans dégât (récupération 0,5 s). Chacune est posée en dur dans quatre niveaux de son chapitre et entre dans le pool de son chapitre aux paliers 2 à 5 (premier niveau servi : 2-04 et 3-04) et en Survie (vague 12). Télégraphes hôte et invité (canal tg), orbe renvoyée dans le champ pr, calculés chez l’hôte seulement ; aucun chiffre d’équilibrage existant touché : 68 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances, 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v154-species="68" data-v154-new="2">
        {V154_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V154_PERF.room}, {V154_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V154_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V154_PERF.p95} · MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS</p>
          <p className="v137-perf__meta">
            {V154_PERF.calls} · {V154_PERF.tris} · {V154_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V154_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V154_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V154_SHOTS.map((shot) => (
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

      <GameV154Lecture />
    </section>
  );
}
