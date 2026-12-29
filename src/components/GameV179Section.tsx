import { V179_FEATURES, V179_SHOTS } from '../data/gameV179';
import { SectionHead } from './ui';
import { GameV179Lecture } from './GameV179Lecture';

/** v1.79.0 : LE SIPHON et LE TISON (107 → 109 espèces), 28e gardien LE PÊNE en 7-05 LA SALLE DES SERRURES (musée 27/27 → 28/28, code coop 28), 45e disposition LE RÂTELIER (3-09 et 7-06), passe visuelle, trois captures (v179-a, v179-b, v179-c). */
export function GameV179Section() {
  return (
    <section id="v179" className="guide-section v144" aria-labelledby="v179-title">
      <SectionHead
        id="v179"
        kicker="LE JEU // VAGUE v1.79"
        title={
          <>
            LE SIPHON VOLE 12 PV DANS SON CERCLE CARMIN DE 2,8 m, LE TISON MARCHE 2,4 s À 4,6 m/s AVEC SA COURONNE ORANGE, LE PÊNE ALTERNE VERROU ET CONTRE-VERROU
            <br />
            <span className="is-blood">ET LE RÂTELIER DRESSE SEPT POTEAUX SOLIDES EN DEUX RANGÉES DÉCALÉES — 109 ESPÈCES, 28 GARDIENS, 45 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.79.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (107 → 109) : LE SIPHON (44 PV, 3,2 m/s, 0xe84a6a) télégraphie 0,95 s un cercle carmin 0xe84a6a à liseré sombre de rayon FIXE 2,8 m centré sur le point verrouillé, doublé d’un anneau de 1,1 m à ses pieds, et frappe 10 dégâts non parables si tu es dedans tout en se soignant de 12 PV sans dépasser ses PV max ; LE TISON (52 PV, 3,1 m/s, 0xffb24a) télégraphie 0,95 s un cercle orange 0xffb24a centré sur lui dont le rayon s’ouvre de 2,2 m à 3,4 m, puis allume sa couronne : 3,4 m létal 2,4 s pendant qu’il marche vers toi à 4,6 m/s, 12 dégâts au premier contact, un seul coup par allumage. Un 28e gardien de salle, LE PÊNE (7-05 LA SALLE DES SERRURES, LA PORTE DE CUIVRE, 315 PV, type zone, soin +40 PV, code coop 28, musée 28/28) : LE VERROU (1,0 s, cercle vert-de-gris 0x4affd0 de 3,0 m verrouillé sur ta position, 14 dégâts) puis LE CONTRE-VERROU (dès que la frappe tombe, 0,9 s, cercle de 2,8 m sur ta position à cet instant, 15 dégâts), frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 45e disposition, LE RÂTELIER (3-09 LA CHEMINÉE et 7-06 LES GOULOTTES) : sept poteaux solides de 0,5 × 0,5 × 2,4 m en deux rangées décalées derrière la herse, passages de 1,7 m. Passe visuelle : modèles voxel dédiés de 27 voxels pour LE SIPHON, LE TISON et LE PÊNE, télégraphes au sol, décor non solide de la salle du PÊNE et du RÂTELIER. Compteurs : 109 espèces, 45 dispositions, 70 niveaux, 28 gardiens de salle, 98 boss (70 + 28), 57 crânes, musée 28/28. Version 1.79.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v179-species="109"
        data-v179-layouts="45"
        data-v179-bosses="98"
        data-v179-guardians="28"
        data-v179-museum="28"
        data-v179-version="1.79.0"
        data-v179-chapters="4-4-4-4-4-4-4"
        data-v179-tg-cap="18"
        data-v179-tg-max="8"
        data-v179-perf="non-mesuree"
      >
        {V179_FEATURES.map((feature) => (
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
            06
          </span>
          <h3>TRAME 6-06 LE CARILLON — AUCUNE MESURE 6-06 POUR LA v1.79 : SALLE NON TOUCHÉE, SÉRIES v1.73 / v1.77 / v1.78 SEULEMENT (BUDGET 13,2 ms)</h3>
          <p className="v137-perf__value">v1.79 : NON MESURÉE · v1.78 : MÉDIANE 11,0 ms · v1.77 : MÉDIANE 8,5 ms ET 9,7 ms · v1.73 : MÉDIANE 11,9 ms ET 10,9 ms</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : LA SALLE DE TRAME N’EST PAS TOUCHÉE PAR LA v1.79 ; AUCUNE PASSE N’A ÉTÉ RELEVÉE POUR LA v1.79</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.78.0 : 11,0 / 14,9 ms PUIS 11,0 / 23,5 ms (224 APPELS · 96 040 TRIANGLES · 34 PROGRAMMES · 8 LUMIÈRES ; 137 APPELS · 89 484 TRIANGLES · 36 PROGRAMMES · 8 LUMIÈRES)</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.77.0, MÊME SALLE : 8,5 / 17,3 ms PUIS 9,7 / 913,2 ms</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73.0, MÊME SALLE : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v179-table, BLOC #design-v179</p>
        </article>
      </div>

      <div className="v137-shots">
        {V179_SHOTS.map((shot) => (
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

      <GameV179Lecture />
    </section>
  );
}
