import { V163_FEATURES, V163_PERF, V163_SHOTS } from '../data/gameV163';
import { SectionHead } from './ui';
import { GameV163Lecture } from './GameV163Lecture';

/** VAGUE 68 — section de la v1.63.0 : deux nouvelles espèces LE PIVOT et L’ENTRAVE (80 espèces), 30e disposition BELVÉDÈRE SUR PILOTIS, deux captures, trame 6-06 HAUTE, compteurs relus (80 espèces, 30 dispositions, 88 boss). */
export function GameV163Section() {
  return (
    <section id="v163" className="guide-section v144" aria-labelledby="v163-title">
      <SectionHead
        id="v163"
        kicker="LE JEU // VAGUE v1.63"
        title={
          <>
            DEUX ESPÈCES NEUVES, UN ÉCHANGEUR ET UNE ENCHAÎNEUSE,
            <br />
            <span className="is-blood">ET UN BELVÉDÈRE SUR PILOTIS.</span>
          </>
        }
        intro="La v1.63.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (78 → 80) : LE PIVOT (79e, 46 PV, 4,2 m/s, télégraphe 1,0 s) et L’ENTRAVE (80e, 50 PV, 3,6 m/s, télégraphe 1,0 s), deux comportements inédits. LE PIVOT garde 8 à 13 m à vue et, depuis 5 à 18 m, s’arrête et télégraphie 1,0 s un cercle magenta 0xe060ff à liseré sombre de 1,7 à 2,9 m verrouillé sur ta position, plus un anneau magenta de 1,3 m à ses pieds ; à la fin, si tu es encore dans le cercle : 6 dégâts non parables et ÉCHANGE DE PLACE — tu te retrouves là où il se tenait, lui là où tu étais ; récupération 0,8 s, recharge 2,6 à 3,4 s. L’ENTRAVE garde 7 à 12 m à vue et, depuis 5 à 16 m, s’arrête et télégraphie 1,0 s un cercle vert 0x6aff9a à liseré sombre de 1,6 à 2,6 m verrouillé sur ta position ; à la fin, si tu es encore dans le cercle : 5 dégâts non parables et tu restes ENCHAÎNÉ 2,0 s au point verrouillé (rayon 2,6 m, toute vitesse d’éloignement annulée, le dash ne rompt pas la chaîne, sa mort la rompt) ; récupération 0,8 s, recharge 3,0 à 3,8 s. LE PIVOT est imposé en 2-03 COFFRE-FORT 02, 3-03 LE CREUSET, 4-03 LE LAC NOIR et 7-05 LA SALLE DES SERRURES ; L’ENTRAVE en 1-08 LE VENTRE, 2-06 LE PÉAGE, 3-07 LE MARTEAU et 5-07 LE TRÔNE VIDE ; toutes deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (29 → 30) : BELVÉDÈRE SUR PILOTIS, sept blocs solides (tour de guet 2,3 m, promenade haute 1,1 m, retour sur pilotis au fond, deux degrés 0,72 m et 0,36 m, deux couverts 0,95 m) sur 1-08 LE VENTRE et 2-03 COFFRE-FORT 02. Trame 6-06 HAUTE sur une seule passe : 11,2 ms de médiane / 16,7 ms de p95, médiane sous le budget de 13 ms, p95 au-dessus — non-régression du contenu, pas un gain (la 6-06 n’est pas touchée par le lot). Compteurs : 80 espèces, 30 dispositions, 70 niveaux, 18 gardiens de salle, 8 dangers, 70 boss de niveau, 88 boss au total, 57 crânes, 10 ambiances, musée 18/18."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v163-species="80"
        data-v163-layouts="30"
        data-v163-bosses="88"
        data-v163-pivot-hp="46"
        data-v163-entrave-hp="50"
      >
        {V163_FEATURES.map((feature) => (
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
            08
          </span>
          <h3>
            TRAME DE LA SALLE {V163_PERF.room}, {V163_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V163_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V163_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · MÉDIANE SOUS LE BUDGET, p95 AU-DESSUS · NON-RÉGRESSION DU CONTENU, PAS UN GAIN · BUDGET {V163_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V163_PERF.calls} · {V163_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V163_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V163_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V163_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V163_SHOTS.map((shot) => (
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

      <GameV163Lecture />
    </section>
  );
}
