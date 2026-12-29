import { V181_FEATURES, V181_SHOTS } from '../data/gameV181';
import { SectionHead } from './ui';
import { GameV181Lecture } from './GameV181Lecture';

/** v1.81.0 : LA SÈVE et L'ÉTOUPE (111 → 113 espèces), 30e gardien LE GOUFFRE en 4-06 SANS FOND (musée 29/29 → 30/30, code coop 30), 47e disposition LE RÉDUIT (3-07 et 7-09), passe visuelle, trois captures (v181-a, v181-b, v181-c). */
export function GameV181Section() {
  return (
    <section id="v181" className="guide-section v144" aria-labelledby="v181-title">
      <SectionHead
        id="v181"
        kicker="LE JEU // VAGUE v1.81"
        title={
          <>
            LA SÈVE SOIGNE 10 PV PAR ALLIÉ DANS SON ANNEAU VERT DE 8,0 m, L’ÉTOUPE ENRAYE TES ARMES 3,0 s DANS SON CERCLE LILAS DE 2,8 m, LE GOUFFRE OUVRE LES RIVES PUIS LE FOND
            <br />
            <span className="is-blood">ET LE RÉDUIT DRESSE UNE ENCEINTE SOLIDE EN U — 113 ESPÈCES, 30 GARDIENS, 47 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.81.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (111 → 113) : LA SÈVE (46 PV, 3,3 m/s, 0x6ae05a) ne frappe pas ; elle garde 7 à 12 m et télégraphie 0,85 s un anneau vert 0x6ae05a qui s’ouvre de 1,0 m à 8,0 m, puis rend 10 PV à chaque autre ennemi vivant dans 8,0 m, sans dépasser ses PV max (jamais elle-même). L’ÉTOUPE (50 PV, 3,1 m/s, 0xc0a0e0) garde 8 à 13 m et télégraphie 0,95 s un cercle lilas 0xc0a0e0 de rayon fixe 2,8 m verrouillé sur ta position ; à la fin, sans dégât, elle enraye tes armes à feu et le LANCE-CUIVRE 3,0 s (le poing et le fouet restent). Un 30e gardien de salle, LE GOUFFRE (4-06 SANS FOND, chapitre 4 L’ABÎME, 305 PV, type zone, soin +40 PV, code coop 30, musée 30/30) : LES RIVES (1,0 s, bandes bleu nuit 0x6a9aff de 3,0 m le long des deux murs latéraux, 14 dégâts) puis LE FOND (0,9 s, cercle 0x6a9aff de 3,2 m verrouillé, 15 dégâts), frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 47e disposition, LE RÉDUIT (3-07 LE MARTEAU et 7-09 LE GRAND PASSAGE) : enceinte solide en U de quatre blocs ouverte vers l’entrée. Passe visuelle : modèles voxel dédiés, télégraphes au sol, décor non solide du RÉDUIT et de la salle du GOUFFRE, ambiance abime plus contrastée. Compteurs : 113 espèces, 47 dispositions, 70 niveaux, 30 gardiens de salle, 100 boss (70 + 30), 57 crânes, musée 30/30. Version 1.81.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v181-species="113"
        data-v181-layouts="47"
        data-v181-bosses="100"
        data-v181-guardians="30"
        data-v181-museum="30"
        data-v181-version="1.81.0"
        data-v181-chapters="4-4-5-5-4-4-4"
        data-v181-tg-cap="18"
        data-v181-tg-max="8"
        data-v181-perf="non-mesuree"
      >
        {V181_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 LE CARILLON — AUCUNE MESURE 6-06 POUR LA v1.81 : SALLE NON TOUCHÉE, SÉRIES v1.73 / v1.77 / v1.78 SEULEMENT (BUDGET 13,2 ms)</h3>
          <p className="v137-perf__value">v1.81 : NON MESURÉE · v1.78 : MÉDIANE 11,0 ms · v1.77 : MÉDIANE 8,5 ms ET 9,7 ms · v1.73 : MÉDIANE 11,9 ms ET 10,9 ms</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : LA SALLE DE TRAME N’EST PAS TOUCHÉE PAR LA v1.81 ; AUCUNE PASSE N’A ÉTÉ RELEVÉE POUR LA v1.81</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.78.0 : 11,0 / 14,9 ms PUIS 11,0 / 23,5 ms (224 APPELS · 96 040 TRIANGLES · 34 PROGRAMMES · 8 LUMIÈRES ; 137 APPELS · 89 484 TRIANGLES · 36 PROGRAMMES · 8 LUMIÈRES)</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.77.0, MÊME SALLE : 8,5 / 17,3 ms PUIS 9,7 / 913,2 ms</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73.0, MÊME SALLE : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v181-table, BLOC #design-v181</p>
        </article>
      </div>

      <div className="v137-shots">
        {V181_SHOTS.map((shot) => (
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

      <GameV181Lecture />
    </section>
  );
}
