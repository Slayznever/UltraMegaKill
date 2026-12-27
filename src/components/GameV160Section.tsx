import { V160_FEATURES, V160_PERF, V160_SHOTS } from '../data/gameV160';
import { SectionHead } from './ui';
import { GameV160Lecture } from './GameV160Lecture';

/** VAGUE 66 — section de la v1.60.0 : LE MORTIER et LE CHANTRE (74 → 76 espèces), 17e gardien LE NOYEUR en 4-07 LE SILENCE (musée 17/17), deux captures, trame 6-06 HAUTE, compteurs relus, lecture #lecture-v160. */
export function GameV160Section() {
  return (
    <section id="v160" className="guide-section v144" aria-labelledby="v160-title">
      <SectionHead
        id="v160"
        kicker="LE JEU // VAGUE v1.60"
        title={
          <>
            UNE ARTILLERIE, UN SOUTIEN,
            <br />
            <span className="is-blood">ET UN DIX-SEPTIÈME GARDIEN.</span>
          </>
        }
        intro="La v1.60.0 est un lot de contenu seul : aucun PV, dégât, cadence, seuil, récompense ni temps existant ne bouge. Espèces (74 → 76) : LE MORTIER en L’ABÎME (4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE ; 44 PV, 2,6 m/s ; garde 10 à 18 m, aucune ligne de vue nécessaire, attaque armée dès 6 à 24 m ; télégraphe 1,05 s, cercle ambre 0xffb040 de 1,6 à 2,8 m sur la position verrouillée, puis obus en cloche de 0,75 s sur le cercle : 16 dégâts au centre, dégressifs jusqu’au bord, non parables, 0,9 s puis recharge 3,0 à 3,8 s) et LE CHANTRE en LE PANTHÉON (5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR ; 42 PV, 3,0 m/s ; garde 9 à 15 m, ne frappe pas ; télégraphe 1,0 s, cercle doré 0xffe070 de 2,0 à 7,0 m, puis RENFORT de 24 points pendant 6,0 s à quatre alliés au plus dans 7,0 m, anneau doré à leurs pieds ; 0,4 s puis recharge 4,0 à 5,0 s), toutes deux en Survie vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16) et visibles en coop par le champ tg. Gardien : LE NOYEUR, 17e boss de salle, en 4-07 LE SILENCE (L’ABÎME), 325 PV, type zone, soin +40 PV, 1 500 points ; MARÉE, BOURBIER, CRUE à 50 % des PV puis NOYADE en phase 2 ; herse commune, barre de vie, musée 17/17. Trame 6-06 HAUTE sur une seule passe : 7,2 ms de médiane / 8,8 ms de p95, non-régression sous le budget de 13 ms, pas un gain (la 6-06 n’est pas touchée par le lot). Compteurs : 76 espèces, 28 dispositions, 70 niveaux, 70 boss de niveau, 17 gardiens, 87 boss au total, 57 crânes, 10 ambiances, musée 17/17."
        tag="FAIT"
      />

      <div className="v137-grid" data-v160-species="76" data-v160-bosses="17" data-v160-museum="17">
        {V160_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V160_PERF.room}, {V160_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V160_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V160_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · NON-RÉGRESSION, PAS UN GAIN · BUDGET {V160_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V160_PERF.calls} · {V160_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V160_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V160_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V160_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V160_SHOTS.map((shot) => (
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

      <GameV160Lecture />
    </section>
  );
}
