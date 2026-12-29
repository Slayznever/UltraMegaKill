import { V176_FEATURES, V176_SHOTS } from '../data/gameV176';
import { SectionHead } from './ui';
import { GameV176Lecture } from './GameV176Lecture';

/** v1.76.0 : LES CISEAUX et LA GIRANDOLE (101 → 103 espèces), 25e gardien LE RESSORT en 2-08 LA CHAMBRE FORTE (musée 24/24 → 25/25, code coop 25), 42e disposition LES STALLES (3-03 et 5-06), vérification du commentaire de LE CALVAIRE (déjà corrigé), trois captures (v176-a, v176-b, v176-c). */
export function GameV176Section() {
  return (
    <section id="v176" className="guide-section v144" aria-labelledby="v176-title">
      <SectionHead
        id="v176"
        kicker="LE JEU // VAGUE v1.76"
        title={
          <>
            LES CISEAUX NE FRAPPENT QUE DANS LE RECOUVREMENT DE DEUX CERCLES, LA GIRANDOLE FAIT TOURNER TROIS DISQUES, LE RESSORT TEND LA POUTRE
            <br />
            <span className="is-blood">ET LES STALLES DRESSENT SIX BLOCS EN DEUX RANGÉES — 103 ESPÈCES, 25 GARDIENS, 42 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.76.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (101 → 103) : LES CISEAUX (50 PV, 3,0 m/s, 0x9a6ae0) télégraphient 1,1 s deux cercles violets 0x9a6ae0 à liseré sombre de rayon FIXE 3,0 m, le premier centré sur le point verrouillé, le second à 1,6 m derrière lui sur l’axe eux → toi, et frappent 11 dégâts seulement si tu es dans les DEUX cercles à la fois ; LA GIRANDOLE (48 PV, 3,1 m/s, 0xff9a3c) télégraphie 1,1 s trois disques orange 0xff9a3c de rayon FIXE 1,5 m centrés à 3,0 m du point verrouillé à 120°, tournant à 60°/s puis figés, et frappe 12 dégâts si tu es dans l’un des trois. Un 25e gardien de salle, LE RESSORT (2-08 LA CHAMBRE FORTE, LE COFFRE, 260 PV, type zone, soin +40 PV, code coop 25) : une attaque, LA POUTRE (1,1 s, bande acier 0xa0c8ff de 2,4 m de large et 14,0 m de long de lui vers ta position verrouillée, six cercles de 1,4 m au sol, 13 dégâts ; récupération 1,3 s à ×1,5, anneau doré 1,5 → 2,5 m, recharge 1,6 à 2,2 s). Une 42e disposition, LES STALLES (3-03 LE CREUSET et 5-06 LA COURONNE) : deux rangées de trois blocs de pierre solides (1,4 × 1,9 × 2,0 m) à x ± 2,4 m, allée centrale de 3,4 m, passages latéraux de 6,9 à 8,9 m, jeux de 2,2 à 2,8 m, derrière la herse. Vérification de commentaire : LE CALVAIRE était déjà corrigé en v1.75 (les bras touchent le noyau, 2,45 − 1,35 = 1,10 m = demi-noyau) ; rien d’autre n’est corrigé. Compteurs : 103 espèces, 42 dispositions, 70 niveaux, 25 gardiens, 95 boss (70 + 25), 57 crânes, musée 25/25. Version 1.76.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v176-species="103"
        data-v176-layouts="42"
        data-v176-bosses="95"
        data-v176-guardians="25"
        data-v176-museum="25"
        data-v176-version="1.76.0"
        data-v176-tg-cap="18"
        data-v176-tg-max="6"
      >
        {V176_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 LE CARILLON — NON CONCLUANTE (UNE SEULE PASSE, SALLE QUASI IMMOBILE)</h3>
          <p className="v137-perf__value">PASSE 1 : MÉDIANE 8,9 ms · P95 11,1 ms · BUDGET 13 ms — NON CONCLUANTE</p>
          <p className="v137-perf__label">6-06 LE CARILLON, HAUTE, 1440×900 : JOUEUR PLACÉ À 11,2 m SANS LES 140 PAS EN W, UNE PASSE, PAS DE DEUXIÈME PASSE</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.73 : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">PASSE 1 : 241 APPELS · 97 632 TRIANGLES · 55 PROGRAMMES · 8 LUMIÈRES</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v176-table (STATUT NON CONCLUANTE), BLOC #design-v176</p>
        </article>
      </div>

      <div className="v137-shots">
        {V176_SHOTS.map((shot) => (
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

      <GameV176Lecture />
    </section>
  );
}
