import { V173_FEATURES, V173_SHOTS } from '../data/gameV173';
import { SectionHead } from './ui';
import { GameV173Lecture } from './GameV173Lecture';

/** v1.73.0 : LE CRIBLE et L’ENTONNOIR (95 → 97 espèces), 22e gardien LE BATTANT en 7-04 LE PONT DE LAMES (musée 21/21 → 22/22, code coop 22), 39e disposition LE PEIGNE (2-10 et 6-10), télégraphes tg par le snapshot existant et variante 22, trois captures (v173-a, v173-b, v173-c), trame 6-06 HAUTE en deux passes. */
export function GameV173Section() {
  return (
    <section id="v173" className="guide-section v144" aria-labelledby="v173-title">
      <SectionHead
        id="v173"
        kicker="LE JEU // VAGUE v1.73"
        title={
          <>
            LE CRIBLE LAISSE UNE SEULE CASE CREUSE, L’ENTONNOIR RAMÈNE SON FRONT VERS LUI, LE BATTANT FRAPPE DEUX FOIS
            <br />
            <span className="is-blood">ET LE PEIGNE DRESSE CINQ DENTS — 97 ESPÈCES, 22 GARDIENS, 39 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.73.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (95 → 97) : LE CRIBLE (54 PV, 3,3 m/s, 0xe0a84a) télégraphie 1,2 s une grille de 3 × 3 cases centrée sur la position verrouillée du joueur, huit cercles ocre 0xffc24a de 1,2 m et une case creuse tirée au hasard, puis 9 dégâts si tu restes dans une case pleine. L’ENTONNOIR (50 PV, 3,2 m/s, 0x4ae0c8) télégraphie 1,0 s un cercle 0x4ae0c8 sous lui (0,8 → 9,0 m), puis un front revient de 9,0 à 2,4 m en 1,8 s : 12 dégâts au passage, rien à moins de 1,8 m ni à l’intérieur du front. Un 22e gardien de salle, LE BATTANT (7-04 LE PONT DE LAMES, LA PORTE DE CUIVRE, 295 PV, type zone, soin +40 PV, code coop 22) : DEUX TEMPS au même point verrouillé, LA LAME (0,95 s, cinq cercles 0xff8a5a de 1,3 m, 11 dégâts) puis LE BATTANT (0,9 s, un cercle de 1,2 → 3,2 m, 14 dégâts), herse et soin +40 PV comme les autres gardiens. Une 39e disposition, LE PEIGNE (2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE) : cinq dents solides de 2,2 m, passages de 1,3 m. Télégraphes par le champ tg du snapshot existant, variante 22 pour LE BATTANT, aucun changement du net. Commentaire « quatre niveaux précis par espèce » de level.ts corrigé. Compteurs : 97 espèces, 39 dispositions, 70 niveaux, 22 gardiens, 92 boss (70 + 22), 57 crânes, musée 22/22. Version 1.73.0, GAME_UPDATED 2026-12-28."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v173-species="97"
        data-v173-layouts="39"
        data-v173-bosses="92"
        data-v173-guardians="22"
        data-v173-museum="22"
        data-v173-version="1.73.0"
        data-v173-tg-cap="18"
        data-v173-tg-max="8"
      >
        {V173_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 HAUTE : MÉDIANE 11,9 / 10,9 ms, P95 15,1 / 21,9 ms</h3>
          <p className="v137-perf__value">2 PASSES, MÊME SALLE QUE LA RÉFÉRENCE v1.69</p>
          <p className="v137-perf__label">247 / 245 APPELS · 97 984 / 97 774 TRIANGLES · 53 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">RÉFÉRENCE v1.69 (6-06) : 9,7 / 13,4 ms PUIS 8,8 / 10,6 ms</p>
          <p className="v137-perf__ref">NON-RÉGRESSION NON PROUVÉE : +2,15 ms EN MÉDIANE</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v173-table, BLOC #design-v173</p>
        </article>
      </div>

      <div className="v137-shots">
        {V173_SHOTS.map((shot) => (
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

      <GameV173Lecture />
    </section>
  );
}
