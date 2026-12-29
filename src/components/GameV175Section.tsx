import { V175_FEATURES, V175_SHOTS } from '../data/gameV175';
import { SectionHead } from './ui';
import { GameV175Lecture } from './GameV175Lecture';

/** v1.75.0 : L’ÉTAU et L’ARGUS (99 → 101 espèces), 24e gardien LE LINGOT en 3-08 SCORIES (musée 23/23 → 24/24, code coop 24), 41e disposition LES ORGUES (2-09 et 6-07), correction de commentaire de LE CALVAIRE, trois captures (v175-a, v175-b, v175-c). */
export function GameV175Section() {
  return (
    <section id="v175" className="guide-section v144" aria-labelledby="v175-title">
      <SectionHead
        id="v175"
        kicker="LE JEU // VAGUE v1.75"
        title={
          <>
            L’ÉTAU RESSERRE TES FLANCS DE DEUX CERCLES FIXES, L’ARGUS NE FRAPPE QU’À VUE INTACTE, LE LINGOT DÉVERSE LA COULÉE
            <br />
            <span className="is-blood">ET LES ORGUES DRESSENT SIX TUYAUX EN GRADINS — 101 ESPÈCES, 24 GARDIENS, 41 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.75.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (99 → 101) : L’ÉTAU (54 PV, 3,1 m/s, 0xe0b048) télégraphie 1,0 s deux cercles or 0xffc85a à liseré sombre de rayon FIXE 2,8 m, centrés à 2,2 m du point verrouillé sur la perpendiculaire à l’axe lui → joueur (barre transversale de 10,0 m de large), et frappe 11 dégâts si tu restes dans l’un des deux à la fin ; L’ARGUS (52 PV, 3,2 m/s, 0x58c8e8) télégraphie 1,1 s un cercle cyan 0x58c8e8 de rayon FIXE 4,6 m verrouillé sur ta position et frappe 10 dégâts si tu es dedans à la fin ET si sa ligne de vue est intacte (un solide entre vous annule le coup). Un 24e gardien de salle, LE LINGOT (3-08 SCORIES, LA FOURNAISE, 300 PV, type zone, soin +40 PV, code coop 24) : une attaque, LA COULÉE (1,1 s, cercle or 0xffb050 de rayon FIXE 4,2 m verrouillé sur ta position, 12 dégâts ; récupération 1,3 s à ×1,5, recharge 1,6 à 2,2 s). Une 41e disposition, LES ORGUES (2-09 SERRURE D’OR et 6-07 LE PILON) : six tuyaux de pierre solides jointifs en gradins (1,4 / 2,0 / 2,6 / 2,6 / 2,0 / 1,4 m), rangée de 7,2 m de large, derrière la herse. Correction de commentaire seulement : LE CALVAIRE n’a pas de jeu de 0,25 m entre le noyau et les bras, les bras touchent le noyau (2,45 − 1,35 = 1,10 m = demi-noyau, croix continue de 7,6 m). Compteurs : 101 espèces, 41 dispositions, 70 niveaux, 24 gardiens, 94 boss (70 + 24), 57 crânes, musée 24/24. Version 1.75.0, GAME_UPDATED 2026-12-28."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v175-species="101"
        data-v175-layouts="41"
        data-v175-bosses="94"
        data-v175-guardians="24"
        data-v175-museum="24"
        data-v175-version="1.75.0"
        data-v175-tg-cap="18"
        data-v175-tg-max="2"
      >
        {V175_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 LE CARILLON — NON CONCLUANTE (NON REMESURÉE PAR CE LOT)</h3>
          <p className="v137-perf__value">LOT JEU : MÉDIANE 10,0 / 11,9 ms · P95 13,4 / 16,6 ms · BUDGET 13 ms — VALEURS NON REVÉRIFIÉES ICI</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : PROTOCOLE ANNONCÉ PAR LE LOT JEU, PAS REJOUÉ PAR LA VAGUE SITE 89</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73 : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">LOT JEU : 243 ET 238 APPELS · 97 506 ET 97 320 TRIANGLES · 53 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v175-table (STATUT NON CONCLUANTE), BLOC #design-v175</p>
        </article>
      </div>

      <div className="v137-shots">
        {V175_SHOTS.map((shot) => (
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

      <GameV175Lecture />
    </section>
  );
}
