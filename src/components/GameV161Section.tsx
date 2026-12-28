import { V161_FEATURES, V161_PERF, V161_SHOTS } from '../data/gameV161';
import { SectionHead } from './ui';
import { GameV161Lecture } from './GameV161Lecture';

/** VAGUE 66 — section de la v1.61.0 : LE RODEUR et LE PHARE (76 → 78 espèces), 29e disposition REMPARTS CROISÉS en 3-05 et 3-07, deux captures, trame 6-06 HAUTE, compteurs relus. Lecture détaillée #lecture-v161 embarquée en fin de section. */
export function GameV161Section() {
  return (
    <section id="v161" className="guide-section v144" aria-labelledby="v161-title">
      <SectionHead
        id="v161"
        kicker="LE JEU // VAGUE v1.61"
        title={
          <>
            UNE EMBUSCADE INVISIBLE, UN RAYON CONTINU,
            <br />
            <span className="is-blood">ET UNE VINGT-NEUVIÈME DISPOSITION.</span>
          </>
        }
        intro="La v1.61.0 est un lot de contenu seul : aucun PV, dégât, cadence, seuil, récompense ni temps existant ne bouge. Espèces (76 → 78) : LE RODEUR en LE COFFRE (2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE ; 40 PV, 3,6 m/s ; invisible en approche, anneau violet 0x6a5cc8 de 0,55 m à ses pieds ; attaque armée sous 9 m, télégraphe 1,0 s, cercle violet 0x9a8cff de 1,6 à 2,8 m verrouillé sur le joueur, jusqu’à 14 dégâts non parables au centre et 4 au bord ; frappe 0,45 s, récupération visible 0,7 s, recharge 2,4 à 3,2 s) et LE PHARE en LA PORTE DE CUIVRE (7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE ; 46 PV, 2,4 m/s ; garde 8 à 14 m, attaque armée de 4 à 16 m à vue ; télégraphe 1,0 s, cinq cercles cyan 0x38d8e8 de 0,9 m à 2,5 / 5,5 / 8,5 / 11,5 / 14,5 m sur l’axe verrouillé, la visée suit 0,6 s puis se fige ; rayon continu de 16 m pendant 2,2 s, 6 dégâts non parables toutes les 0,7 s, trois touches au plus, 18 dégâts, bande de 0,75 m, arrêté par un mur ; récupération 0,8 s, recharge 3,2 à 4,0 s), toutes deux en Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16), en pool de chapitre dès le palier 2 et diffusées en coop par le champ tg. Disposition (28 → 29) : REMPARTS CROISÉS, en 3-05 LA COULÉE et 3-07 LE MARTEAU seulement : rempart bas 0,95 m à deux degrés, rempart haut 1,60 m à trois degrés, mur central 4,2 × 2,4 × 0,8 m, deux couverts de 0,95 m, dix blocs solides. Errata v1.60 : commentaire bossData.ts reformulé (index 3 = chapitre 4 L’ABÎME, niveau 36 = 4-07 LE SILENCE). Trame 6-06 HAUTE sur une seule passe : 12,0 ms de médiane / 16,0 ms de p95, médiane sous le budget de 13 ms mais p95 au-dessus, pas un gain (la 6-06 n’est pas touchée par le lot). Compteurs : 78 espèces, 29 dispositions, 70 niveaux, 70 boss de niveau, 17 gardiens, 87 boss au total, 57 crânes, 10 ambiances, musée 17/17."
        tag="FAIT"
      />

      <div className="v137-grid" data-v161-species="78" data-v161-layouts="29" data-v161-bosses="17" data-v161-museum="17">
        {V161_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V161_PERF.room}, {V161_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V161_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V161_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · MÉDIANE SOUS LE BUDGET, p95 AU-DESSUS · PAS UN GAIN · BUDGET {V161_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V161_PERF.calls} · {V161_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V161_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V161_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V161_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V161_SHOTS.map((shot) => (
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

      <GameV161Lecture />
    </section>
  );
}
