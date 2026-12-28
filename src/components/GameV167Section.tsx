import { V167_FEATURES, V167_PERF, V167_SHOTS } from '../data/gameV167';
import { GameV167Lecture } from './GameV167Lecture';
import { SectionHead } from './ui';

/** VAGUE 72 — section de la v1.67.0 : deux nouvelles espèces LE PROJECTEUR et LE VITRAIL (88 espèces), 34e disposition L’ARÊTE, 19e gardien LE CARROUSEL (5-08 LES MARCHES D’OR), correction de texte de L’AURÉOLE, trois captures, trame 6-06 HAUTE, compteurs relus (88 espèces, 34 dispositions, 89 boss). */
export function GameV167Section() {
  return (
    <section id="v167" className="guide-section v144" aria-labelledby="v167-title">
      <SectionHead
        id="v167"
        kicker="LE JEU // VAGUE v1.67"
        title={
          <>
            UN FAISCEAU QUI BALAIE LA SALLE, UNE BULLE QUI ABSORBE TES TIRS,
            <br />
            <span className="is-blood">UNE ARÊTE AU CENTRE ET UN CARROUSEL DANS LE PANTHÉON.</span>
          </>
        }
        intro="La v1.67.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (86 → 88) : LE PROJECTEUR (87e, 52 PV, 2,6 m/s, télégraphe 1,0 s) et LE VITRAIL (88e, 46 PV, 2,9 m/s, télégraphe 0,9 s), deux mécaniques inédites. LE PROJECTEUR garde 9 à 14 m à vue et, depuis 5 à 14 m et à vue, télégraphie 1,0 s six cercles orange 0xff8a4a le long d’un trait de 11 m de chaque côté de lui, dans l’axe verrouillé vers toi ; puis le trait s’allume et balaie 100° en 1,3 s du côté de son orbite : 6 dégâts non parables au passage si tu es à 0,85 m ou moins du trait et à moins de 0,85 m au-dessus du sol du PROJECTEUR, une seule fois par balayage ; les murs arrêtent le trait ; récupération 0,8 s, recharge 2,8 à 3,6 s. LE VITRAIL garde 9 à 13 m à vue et, toutes les 4,5 à 5,5 s, s’arrête et télégraphie 0,9 s un cercle lavande 0xc8a0ff qui grandit de 1,2 à 2,8 m autour de lui ou de l’allié vivant le plus proche dans 8 m (hors gardiens, boss, sentinelles, cible) ; puis une bulle de 2,8 m se referme sur le porteur : elle absorbe 30 points de tirs légers (revolver, shotgun, nail, scie, feu, pièce, cuivre) et éclate au coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement) qui passe au porteur ; la bulle tient 14,0 s, le VITRAIL ne frappe pas. LE PROJECTEUR est imposé en 1-03 LE CONVOYEUR, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET et 5-07 LE TRÔNE VIDE ; LE VITRAIL en 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU et 6-08 LA DYNAMO ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg (bulle par bh / ba). Disposition (33 → 34) : L’ARÊTE, une arête solide de 2,2 m au centre et quatre couverts bas de 0,95 m, sur 1-03 LE CONVOYEUR et 7-07 LE LABYRINTHE D’ÉTAIN. Gardien (18 → 19) : LE CARROUSEL, 300 PV, en 5-08 LES MARCHES D’OR (LE PANTHÉON) — RONDE (six cercles rose 0xff8ad0 sur l’ellipse mesurée entre les murs et la herse, télégraphe 1,0 s, puis une meule fait le tour en 2,4 s : 15 dégâts dans 1,9 m, le centre est sûr) et COUPE (cercle rose 0xff8ad0 de 1,6 à 3,4 m, télégraphe 0,85 s, 13 dégâts) ; herse, soin +40 PV, fiche du musée, 19/19, code coop 19. Correction de texte : la ligne de L’AURÉOLE (guide et bestiaire) dit que l’armement se fait de 5 à 14 m et à vue et que le télégraphe s’ouvre de 1,2 à 1,8 m et de 2,8 à 4,2 m pendant les 1,0 s ; les zones forcées V166_FORCED_* et V167_FORCED_* sont dans level/level.ts, pas dans levels.ts. Trame 6-06 HAUTE : voir le bloc TRAME ci-dessous (nouvelle mesure v1.67.0)."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v167-species="88"
        data-v167-layouts="34"
        data-v167-bosses="89"
        data-v167-guardians="19"
        data-v167-projecteur-hp="52"
        data-v167-vitrail-hp="46"
        data-v167-carrousel-hp="300"
      >
        {V167_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V167_PERF.room}, {V167_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V167_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V167_PERF.p95} · UNE PASSE · BUDGET {V167_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V167_PERF.calls} · {V167_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V167_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V167_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V167_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V167_SHOTS.map((shot) => (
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

      <GameV167Lecture />
    </section>
  );
}
