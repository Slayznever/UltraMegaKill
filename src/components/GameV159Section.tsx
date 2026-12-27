import { V159_FEATURES, V159_PERF, V159_SHOTS } from '../data/gameV159';
import { SectionHead } from './ui';
import { GameV159Lecture } from './GameV159Lecture';

/** VAGUE 66 — section de la v1.59.0 : LE BOUTOIR et LA RONDE (72 → 74 espèces), COULOIR DES MARTYRS (28e disposition, 5-02 et 5-06), deux captures, trame 6-06 HAUTE, compteurs relus, lecture #lecture-v159. */
export function GameV159Section() {
  return (
    <section id="v159" className="guide-section v144" aria-labelledby="v159-title">
      <SectionHead
        id="v159"
        kicker="LE JEU // VAGUE v1.59"
        title={
          <>
            DEUX ESPÈCES NEUVES, UN COULOIR DE MARBRE,
            <br />
            <span className="is-blood">ET AUCUN CHIFFRE EXISTANT TOUCHÉ.</span>
          </>
        }
        intro="La v1.59.0 est un lot de contenu seul : aucun PV, dégât, cadence, seuil, récompense ni temps existant ne bouge. Espèces (72 → 74) : LE BOUTOIR en LA FOURNAISE (3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES ; 52 PV, 3,0 m/s ; garde 8 à 14 m, attaque armée dès 5 à 16 m en vue ; télégraphe 0,95 s, couloir rouge 0xff5a3c de six cercles de 1,0 à 1,5 m sur 16 m, puis charge 19 m/s sur 16 m, 15 dégâts non parables à 1,9 m ou moins) et LA RONDE en LA MACHINE-MONDE (6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO ; 44 PV, 2,9 m/s ; garde 9 à 14 m, attaque armée dès 5 à 15 m en vue ; trois cercles violets 0xc9a0ff de 1,4 à 2,4 m, 0,95 s chacun, 8 dégâts non parables par cercle), toutes deux en Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16) et visibles en coop par le champ tg. Disposition : COULOIR DES MARTYRS, 28e, en 5-02 LES COLONNES et 5-06 LA COURONNE (huit blocs solides : deux murs de 1,15 m formant un couloir de 3,6 m, un muret de couvert, une galerie de 0,95 m à deux degrés, deux blocs de couvert ; le décor ajouté est sans collision). Trame 6-06 HAUTE sur une seule passe : 11,4 ms de médiane / 16,0 ms de p95, non-régression sous le budget de 13 ms, pas un gain (le pool du chapitre 6 reçoit LA RONDE). Compteurs : 74 espèces, 28 dispositions, 70 niveaux, 70 boss de niveau, 16 gardiens, 86 boss au total, 57 crânes, 10 ambiances, musée 16/16."
        tag="FAIT"
      />

      <div className="v137-grid" data-v159-species="74" data-v159-layout="martyrs" data-v159-layouts="28">
        {V159_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V159_PERF.room}, {V159_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V159_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V159_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · NON-RÉGRESSION, PAS UN GAIN · BUDGET {V159_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V159_PERF.calls} · {V159_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V159_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V159_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V159_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V159_SHOTS.map((shot) => (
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

      <GameV159Lecture />
    </section>
  );
}
