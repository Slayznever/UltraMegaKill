import { V174_FEATURES, V174_SHOTS } from '../data/gameV174';
import { RENDER_PERF_V174 } from '../data/gameV174Render';
import { SectionHead } from './ui';
import { GameV174Lecture } from './GameV174Lecture';

/** v1.74.0 : LA BRIDE et LA CHAPELLE (97 → 99 espèces), 23e gardien LE TREUIL en 1-03 LE CONVOYEUR (musée 22/22 → 23/23, code coop 23), 40e disposition LE CALVAIRE (4-08 et 7-03), réparations (commentaire de LE BATTANT, 11 emplacements forcés déplacés), trois captures (v174-a, v174-b, v174-c), aucune trame remesurée. */
export function GameV174Section() {
  return (
    <section id="v174" className="guide-section v144" aria-labelledby="v174-title">
      <SectionHead
        id="v174"
        kicker="LE JEU // VAGUE v1.74"
        title={
          <>
            LA BRIDE INTERDIT LE DASH, LA CHAPELLE N’ÉPARGNE QUE SON PETIT CERCLE VERT, LE TREUIL BAT LA CORDE ET LA MANILLE
            <br />
            <span className="is-blood">ET LE CALVAIRE DRESSE SA CROIX — 99 ESPÈCES, 23 GARDIENS, 40 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.74.0 est un lot de contenu et de réparations : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (97 → 99) : LA BRIDE (46 PV, 3,4 m/s, 0xd85a78) télégraphie 1,1 s un cercle rose 0xff5a8a verrouillé sur ta position (0,8 → 4,6 m) et frappe 10 dégâts si tu restes dedans OU si tu as dashé pendant l’armement à 16 m ou moins d’elle ; LA CHAPELLE (56 PV, 3,3 m/s, 0xb0a0e8) télégraphie 1,4 s un grand cercle 0xff5a7a centré sur elle (0,8 → 15,0 m) et un petit refuge 0x7dffb0 de 1,7 m à 6,0 m, puis frappe 12 dégâts dans tout le grand cercle sauf dans le petit. Un 23e gardien de salle, LE TREUIL (1-03 LE CONVOYEUR, LE PRÉLUDE, 290 PV, type zone, soin +40 PV, code coop 23) : LA CORDE (1,0 s, six cercles 0x8ad8ff de 1,4 m à 3,6 m tous les 60°, 12 dégâts, centre et extérieur sûrs) puis LA MANILLE (0,95 s, cercle sous lui 1,8 → 2,6 m et cercle sur ta position verrouillée 1,6 → 3,0 m, 13 dégâts). Une 40e disposition, LE CALVAIRE (4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES) : une croix de cinq blocs solides, noyau 2,2 m × 0,95 m et quatre bras 2,7 m × 1,5 m × 1,6 m à 2,45 m du centre, 7,6 m d’un bout à l’autre. Réparations : commentaire de la fiche de LE BATTANT corrigé (chapitre 7 LA PORTE DE CUIVRE), 8 apparitions forcées v1.67–v1.69 qui chevauchaient une caisse ou un baril, 2 paires et 2 voisinages trop courts déplacés (11 emplacements, même z, mêmes types, mêmes effectifs). Compteurs : 99 espèces, 40 dispositions, 70 niveaux, 23 gardiens, 93 boss (70 + 23), 57 crânes, musée 23/23. Version 1.74.0, GAME_UPDATED 2026-12-28."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v174-species="99"
        data-v174-layouts="40"
        data-v174-bosses="93"
        data-v174-guardians="23"
        data-v174-museum="23"
        data-v174-version="1.74.0"
        data-v174-tg-cap="18"
        data-v174-tg-max="6"
      >
        {V174_FEATURES.map((feature) => (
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
          <h3>TRAME : AUCUNE MESURE NOUVELLE DANS CE LOT</h3>
          <p className="v137-perf__value">PAS DE TABLEAU DE TRAME v1.74</p>
          <p className="v137-perf__label">6-06 LE CARILLON, RENDU ET MATÉRIAUX NON TOUCHÉS</p>
          <p className="v137-perf__ref">RÉFÉRENCE v1.73 (6-06 HAUTE) : 11,9 / 15,1 ms PUIS 10,9 / 21,9 ms</p>
          <p className="v137-perf__ref">SALLES DU LOT (37, 62, 2, 41, 46, 54, 64, 43, 57, 61, 68) NON PROFILÉES</p>
          <p className="v137-perf__ref">BLOC #design-v174</p>
          <p className="v137-perf__ref">{RENDER_PERF_V174.note}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V174_SHOTS.map((shot) => (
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

      <GameV174Lecture />
    </section>
  );
}
