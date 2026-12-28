import { V172_FEATURES, V172_SHOTS } from '../data/gameV172';
import { SectionHead } from './ui';
import { GameV172Lecture } from './GameV172Lecture';

/** v1.72.0 : LE VERGLAS et LA VOÛTE (93 → 95 espèces), 21e gardien LE MOULIN en 2-06 LE PÉAGE (musée 20/20 → 21/21, code coop 21), 38e disposition L’ÉCHIQUIER (3-06 et 5-05), télégraphes tg (10 cercles au plus, plafond 18 inchangé), deux captures (v172-a, v172-b), aucune mesure de trame nouvelle. */
export function GameV172Section() {
  return (
    <section id="v172" className="guide-section v144" aria-labelledby="v172-title">
      <SectionHead
        id="v172"
        kicker="LE JEU // VAGUE v1.72"
        title={
          <>
            LE VERGLAS GÈLE TON DASH, LA VOÛTE NE TOUCHE QUE CE QUI EST EN L’AIR, LE MOULIN TOURNE SES AILES
            <br />
            <span className="is-blood">ET L’ÉCHIQUIER POSE CINQ PILIERS DERRIÈRE LA HERSE — 95 ESPÈCES, 21 GARDIENS, 38 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.72.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (93 → 95) : LE VERGLAS (38 PV, 3,6 m/s, 0xbfe8ff) télégraphie 0,9 s un cercle 0xaef0ff de 0,9 à 2,4 m sur la position verrouillée du joueur ; sans blesser, il gèle le dash 3,0 s si tu es dedans à la fermeture. LA VOÛTE (34 PV, 3,4 m/s, 0xd0b0e8) télégraphie 0,9 s un cercle 0xe0b0f0 sous elle, puis une onde de 1,5 à 14,5 m en 0,8 s : 11 dégâts seulement si tu es en l’air. Un 21e gardien de salle, LE MOULIN (2-06 LE PÉAGE, LE COFFRE, 300 PV, type zone, soin +40 PV, code coop 21) : 1,0 s d’armement avec 10 cercles ambre 0xffd05a en deux ailes alignées sur toi, puis 2,4 s de rotation à 1,2 rad/s (12 dégâts une fois), 1,3 s de récupération (dégâts ×1,5), herse et soin +40 PV comme les autres gardiens. Une 38e disposition, L’ÉCHIQUIER (3-06 MÉTAL EN FUSION et 5-05 LES GRANDES ORGUES) : cinq piliers bas solides de 0,95 m derrière la herse, l’arène du gardien reste libre. Télégraphes : 1, 1 et 10 cercles au plus par le champ tg du snapshot, plafond 18 inchangé ; champ gi pour le gel du dash de l’invité. Compteurs : 95 espèces, 38 dispositions, 70 niveaux, 21 gardiens, 91 boss (70 + 21), 57 crânes, musée 21/21. Version 1.72.0, GAME_UPDATED 2026-12-28."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v172-species="95"
        data-v172-layouts="38"
        data-v172-bosses="91"
        data-v172-guardians="21"
        data-v172-museum="21"
        data-v172-version="1.72.0"
        data-v172-tg-cap="18"
        data-v172-tg-max="10"
      >
        {V172_FEATURES.map((feature) => (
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
          <h3>PAS DE NOUVELLE MESURE DE TRAME</h3>
          <p className="v137-perf__value">AUCUN CHANGEMENT DE RENDU MESURÉ</p>
          <p className="v137-perf__label">DEUX ESPÈCES, UN GARDIEN, UNE DISPOSITION · SNAPSHOT tg ET gi · VERSION</p>
          <p className="v137-perf__ref">AUCUN TABLEAU #render-perf-v172-table CRÉÉ</p>
          <p className="v137-perf__ref">DERNIÈRE TRAME PUBLIÉE : v1.70.0, 6-02 HAUTE</p>
          <p className="v137-perf__ref">(#render-perf-v170-table : 10,3 / 13,2 ms PUIS 11,7 / 17,2 ms)</p>
        </article>
      </div>

      <div className="v137-shots">
        {V172_SHOTS.map((shot) => (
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

      <GameV172Lecture />
    </section>
  );
}
