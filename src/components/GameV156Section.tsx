import { V156_FEATURES, V156_PERF, V156_SHOTS } from '../data/gameV156';
import { SectionHead } from './ui';
import { GameV156Lecture } from './GameV156Lecture';

/** VAGUE 66 — section de la v1.56.0 : lot de performance seule, trame 6-06 HAUTE appariée (15,1 → 12,3 ms de médiane), deux captures du rendu inchangé, lecture #lecture-v156. */
export function GameV156Section() {
  return (
    <section id="v156" className="guide-section v144" aria-labelledby="v156-title">
      <SectionHead
        id="v156"
        kicker="LE JEU // VAGUE v1.56"
        title={
          <>
            LA TRAME DE 6-06 REDESCEND,
            <br />
            <span className="is-blood">LE RENDU NE BOUGE PAS.</span>
          </>
        }
        intro="La v1.56.0 est un lot de performance seule : aucun contenu neuf, aucun chiffre d’équilibrage touché. La trame 6-06 LE CARILLON en HAUTE passe de 15,1 ms de médiane / 19,5 ms de p95 (v1.55.0 appariée, 3 passes) à 12,3 ms / 20,4 ms (v1.56.0 appariée, 4 passes), avec la même graine et la même liste de vivants (12 au départ, 11 à la fin). Médiane sous le budget de 13 ms, mais sans marge nette : une passe après mesure 14,9 ms et le p95 reste au-dessus de 13 ms. Ce qui est optimisé : gel des matrices statiques du niveau (updateMatrixWorld() de 5,1 à 1,2 ms), ennemis (plus d’allocation par type et par trame, sortie immédiate des types invisibles), particules (tampons réaffichés seulement si une particule bouge), halos et vapeurs (index par niveau). 70 espèces, 85 boss, 15 gardiens, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres : inchangés."
        tag="FAIT"
      />

      <div className="v137-grid" data-v156-perf="paired" data-v156-species="70">
        {V156_FEATURES.map((feature) => (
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
            07
          </span>
          <h3>
            TRAME DE LA SALLE {V156_PERF.room}, {V156_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V156_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V156_PERF.p95} · BUDGET DE 13 ms TENU SANS MARGE NETTE</p>
          <p className="v137-perf__meta">
            {V156_PERF.calls} · {V156_PERF.tris} · 8 lumières
          </p>
          <p className="v137-perf__ref">AVANT : {V156_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V156_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V156_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V156_SHOTS.map((shot) => (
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

      <GameV156Lecture />
    </section>
  );
}
