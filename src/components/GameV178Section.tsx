import { V178_FEATURES, V178_SHOTS } from '../data/gameV178';
import { SectionHead } from './ui';
import { GameV178Lecture } from './GameV178Lecture';

/** v1.78.0 : LE RESSAC et L'ÉTREINTE (105 → 107 espèces), 27e gardien LE PISTON en 1-04 SALLE DES PISTONS (musée 26/26 → 27/27, code coop 27), 44e disposition LE TIRE-BOUCHON (3-10 et 5-10), passe visuelle, trois captures (v178-a, v178-b, v178-c). */
export function GameV178Section() {
  return (
    <section id="v178" className="guide-section v144" aria-labelledby="v178-title">
      <SectionHead
        id="v178"
        kicker="LE JEU // VAGUE v1.78"
        title={
          <>
            LE RESSAC FRAPPE TA MOITIÉ ARRIÈRE, L’ÉTREINTE REFERME SON CERCLE DE 6,0 m À 2,0 m, LE PISTON ALTERNE PRESSÉ ET REFOULEMENT
            <br />
            <span className="is-blood">ET LE TIRE-BOUCHON DRESSE QUATRE MURS EN CHICANE — 107 ESPÈCES, 27 GARDIENS, 44 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.78.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (105 → 107) : LE RESSAC (50 PV, 3,0 m/s, 0x5ac8ff) télégraphie 1,0 s un demi-cercle bleu 0x5ac8ff à liseré sombre de rayon FIXE 4,0 m centré sur le point verrouillé et ouvert du côté opposé à lui (8 disques de 1,9 m : un au point verrouillé, sept à 2,1 m du côté opposé à ±28°, ±55° et ±80°) et frappe 12 dégâts si tu es dans la moitié arrière ; L’ÉTREINTE (56 PV, 2,8 m/s, 0xd86aff) télégraphie 1,2 s un cercle violet 0xd86aff centré sur le point verrouillé dont le rayon se referme de 6,0 m à 2,0 m et frappe 12 dégâts si tu es HORS du cercle final. Un 27e gardien de salle, LE PISTON (1-04 SALLE DES PISTONS, LE PRÉLUDE, 305 PV, type zone, soin +40 PV, code coop 27) : LA PRESSE (1,0 s, cercle cuivre 0xff8a3c de 3,0 m verrouillé sur ta position, 13 dégâts) puis LE REFOULEMENT (1,1 s, anneau cuivre 0xff8a3c de 1,4 à 4,6 m, 14 dégâts dans la couronne), récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 44e disposition, LE TIRE-BOUCHON (3-10 CŒUR DU FOUR et 5-10 L’ŒIL DE DIEU) : quatre murs d’acier solides de 2,4 m en chicane double S, 1,6 w de large, 0,8 m d’épaisseur, passage de 0,4 w alterné, derrière la herse. Passe visuelle : modèles voxel dédiés de 25, 26 et 23 voxels pour LE RESSAC, L’ÉTREINTE et LE PISTON, télégraphes au sol, décor non solide de la salle du PISTON et du TIRE-BOUCHON. Compteurs : 107 espèces, 44 dispositions, 70 niveaux, 27 gardiens, 97 boss (70 + 27), 57 crânes, musée 27/27. Version 1.78.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v178-species="107"
        data-v178-layouts="44"
        data-v178-bosses="97"
        data-v178-guardians="27"
        data-v178-museum="27"
        data-v178-version="1.78.0"
        data-v178-chapters="4-4-4-4-4-4-3"
        data-v178-tg-cap="18"
        data-v178-tg-max="8"
      >
        {V178_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 LE CARILLON — DEUX SÉRIES DE MESURE, MÉDIANES 11,0 ms ET 11,0 ms (BUDGET 13,2 ms)</h3>
          <p className="v137-perf__value">PASSE 1 : MÉDIANE 11,0 ms · P95 14,9 ms · PASSE 2 : MÉDIANE 11,0 ms · P95 23,5 ms</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : g.begin(55), 140 PAS EN W, 100 PAS SUR PLACE, g.profile(24, 6), DEUX SÉRIES</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73 : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">v1.77.0, MÊME SALLE : 8,5 / 17,3 ms PUIS 9,7 / 913,2 ms</p>
          <p className="v137-perf__ref">PASSE 1 : 224 APPELS · 96 040 TRIANGLES · 34 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">PASSE 2 : 137 APPELS · 89 484 TRIANGLES · 36 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v178-table, BLOC #design-v178</p>
        </article>
      </div>

      <div className="v137-shots">
        {V178_SHOTS.map((shot) => (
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

      <GameV178Lecture />
    </section>
  );
}
