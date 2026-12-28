import { V164_FEATURES, V164_PERF, V164_SHOTS } from '../data/gameV164';
import { GameV164Lecture } from './GameV164Lecture';
import { SectionHead } from './ui';

/** VAGUE 69 — section de la v1.64.0 : deux nouvelles espèces L’ÉCHO et L’ÉCUEIL (82 espèces), 31e disposition L’AMPHITHÉÂTRE, deux captures, trame 6-06 HAUTE, compteurs relus (82 espèces, 31 dispositions, 88 boss). */
export function GameV164Section() {
  return (
    <section id="v164" className="guide-section v144" aria-labelledby="v164-title">
      <SectionHead
        id="v164"
        kicker="LE JEU // VAGUE v1.64"
        title={
          <>
            DEUX ESPÈCES NEUVES, UN COPIEUR ET UN DRESSEUR DE MUR,
            <br />
            <span className="is-blood">ET UN AMPHITHÉÂTRE DE GRADINS SOLIDES.</span>
          </>
        }
        intro="La v1.64.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (80 → 82) : L’ÉCHO (81e, 44 PV, 3,4 m/s, télégraphe 1,0 s) et L’ÉCUEIL (82e, 56 PV, 2,8 m/s, télégraphe 1,0 s), deux comportements inédits. L’ÉCHO ne poursuit pas : il garde un décalage fixe de 6 à 8 m et copie tes pas ; depuis 3,5 à 10 m et à vue, il télégraphie 1,0 s un cercle cyan 0x36c8b8 à liseré sombre de 1,6 à 2,7 m verrouillé sur ta position ; à la fin, si tu es encore dans le cercle : 5 dégâts non parables, puis il change de côté ; récupération 0,8 s, recharge 2,8 à 3,6 s. L’ÉCUEIL garde 6 à 10 m à vue et, depuis 4 à 14 m, télégraphie 1,0 s un cercle ardoise 0x7a9ab8 à liseré sombre de 1,8 à 3,0 m verrouillé sur ta position ; à la fin : 4 dégâts non parables et repoussé au bord si tu es dedans, puis le cercle devient SOLIDE 3,0 s (rayon 3,0 m, au plus un cercle solide par écueil : contrainte de position du joueur local dans aiEcueil, pas une boîte de collision) ; récupération 0,8 s, recharge 2,6 à 3,4 s. L’ÉCHO est imposé en 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE et 6-08 LA DYNAMO ; L’ÉCUEIL en 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE et 7-02 LES PASSAGES ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (30 → 31) : L’AMPHITHÉÂTRE, six blocs solides (gradin bas 0,95 m, gradin moyen 1,6 m, gradin haut 2,3 m, pilier 2,3 m, deux couverts 0,95 m) sur 2-05 ARCHIVES FROIDES et 3-02 LES BRAISES. Trame 6-06 HAUTE sur une seule passe : 13,3 ms de médiane / 18,2 ms de p95, médiane et p95 au-dessus du budget de 13 ms — non-régression du contenu, pas un gain (la 6-06 n’est pas touchée par le lot). Compteurs : 82 espèces, 31 dispositions, 70 niveaux, 18 gardiens de salle, 8 dangers, 70 boss de niveau, 88 boss au total, 57 crânes, 10 ambiances, musée 18/18. Version 1.64.0."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v164-species="82"
        data-v164-layouts="31"
        data-v164-bosses="88"
        data-v164-echo-hp="44"
        data-v164-ecueil-hp="56"
      >
        {V164_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V164_PERF.room}, {V164_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V164_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V164_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · MÉDIANE ET p95 AU-DESSUS DU BUDGET · NON-RÉGRESSION DU CONTENU, PAS UN GAIN · BUDGET {V164_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V164_PERF.calls} · {V164_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V164_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V164_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V164_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V164_SHOTS.map((shot) => (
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

      <GameV164Lecture />
    </section>
  );
}
