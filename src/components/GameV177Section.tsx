import { V177_FEATURES, V177_SHOTS } from '../data/gameV177';
import { SectionHead } from './ui';
import { GameV177Lecture } from './GameV177Lecture';

/** v1.77.0 : LA NICHE et LE BASILIC (103 → 105 espèces), 26e gardien LE RELIQUAIRE en 5-04 LA NEF BLANCHE (musée 25/25 → 26/26, code coop 26), 43e disposition LA DIAGONALE (1-10 et 4-10), passe visuelle, trois captures (v177-a, v177-b, v177-c). */
export function GameV177Section() {
  return (
    <section id="v177" className="guide-section v144" aria-labelledby="v177-title">
      <SectionHead
        id="v177"
        kicker="LE JEU // VAGUE v1.77"
        title={
          <>
            LA NICHE OUVRE UN CERCLE-REFUGE TURQUOISE, LE BASILIC NE FRAPPE QUE SI TU LE REGARDES, LE RELIQUAIRE FRAPPE DEUX FOIS AU MÊME POINT
            <br />
            <span className="is-blood">ET LA DIAGONALE MONTE SIX MARCHES DE GAUCHE À DROITE — 105 ESPÈCES, 26 GARDIENS, 43 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.77.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (103 → 105) : LA NICHE (52 PV, 3,0 m/s, 0x3ae8c0) télégraphie 1,1 s un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon FIXE 2,6 m centré à 4,0 m du point verrouillé sur la perpendiculaire (à ta gauche, à droite si solide ou herse) et frappe 12 dégâts si tu es HORS du cercle ; LE BASILIC (46 PV, 3,2 m/s, 0x8ee04a) télégraphie 1,0 s un cercle vert 0x8ee04a de rayon FIXE 3,0 m verrouillé sur ta position et frappe 11 dégâts si tu es dedans ET si tu le regardes (cône de 50°). Un 26e gardien de salle, LE RELIQUAIRE (5-04 LA NEF BLANCHE, LE PANTHÉON, 310 PV, type zone, soin +40 PV, code coop 26) : LA RELIQUE (1,0 s, cercle or blanc 0xffe9b0 de 3,2 m verrouillé sur ta position, 12 dégâts) puis LA RIPOSTE (0,5 s plus tard, même cercle, 11 dégâts), récupération 1,5 s à ×1,5, recharge 1,5 à 2,0 s. Une 43e disposition, LA DIAGONALE (1-10 LA VEILLE et 4-10 LE CŒUR DE L’ABÎME) : six marches de pierre solides jointives de 1,4 × 2,2 m, hauteurs 0,40 à 2,40 m, en escalier de la gauche-sur vers la droite-sur, derrière la herse. Passe visuelle : modèles voxel dédiés de 23 voxels pour LA NICHE et LE BASILIC, lueur d’impact de 0,09 s dans fx.impact, décor non solide de LA DIAGONALE. Compteurs : 105 espèces, 43 dispositions, 70 niveaux, 26 gardiens, 96 boss (70 + 26), 57 crânes, musée 26/26. Version 1.77.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v177-species="105"
        data-v177-layouts="43"
        data-v177-bosses="96"
        data-v177-guardians="26"
        data-v177-museum="26"
        data-v177-version="1.77.0"
        data-v177-chapters="3-4-4-4-4-4-3"
        data-v177-tg-cap="18"
        data-v177-tg-max="1"
      >
        {V177_FEATURES.map((feature) => (
          <article className="v137-card" key={feature.num} data-v177-feature={feature.num}>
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
          <h3>TRAME 6-06 LE CARILLON — DEUX PASSES COMPLÈTES, MÉDIANES 8,5 ms ET 9,7 ms (BUDGET 13,2 ms)</h3>
          <p className="v137-perf__value">PASSE 1 : MÉDIANE 8,5 ms · P95 17,3 ms · PASSE 2 : MÉDIANE 9,7 ms · P95 913,2 ms</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : g.begin(55), 140 PAS EN W, 100 PAS SUR PLACE, g.profile(24, 6), DEUX PASSES</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73 : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">PASSE 1 : 229 APPELS · 96 226 TRIANGLES · 37 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">PASSE 2 : 138 APPELS · 89 438 TRIANGLES · 37 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v177-table, BLOC #design-v177</p>
        </article>
      </div>

      <div className="v137-shots">
        {V177_SHOTS.map((shot) => (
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

      <GameV177Lecture />
    </section>
  );
}
