import { V165_FEATURES, V165_PERF, V165_SHOTS } from '../data/gameV165';
import { GameV165Lecture } from './GameV165Lecture';
import { SectionHead } from './ui';

/** VAGUE 70 — section de la v1.65.0 : deux nouvelles espèces LE PISTEUR et L’ÉVENTAIL (84 espèces), 32e disposition LE BASTION, deux captures, trame 6-06 HAUTE, compteurs relus (84 espèces, 32 dispositions, 88 boss). */
export function GameV165Section() {
  return (
    <section id="v165" className="guide-section v144" aria-labelledby="v165-title">
      <SectionHead
        id="v165"
        kicker="LE JEU // VAGUE v1.65"
        title={
          <>
            DEUX ESPÈCES NEUVES, UN CERCLE QUI POURSUIT ET UN ÉVENTAIL DE CERCLES,
            <br />
            <span className="is-blood">ET UN BASTION DE PIERRE À DEUX TOURS.</span>
          </>
        }
        intro="La v1.65.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (82 → 84) : LE PISTEUR (83e, 46 PV, 2,8 m/s, télégraphe 1,2 s) et L’ÉVENTAIL (84e, 52 PV, 2,6 m/s, télégraphe 1,1 s), deux comportements inédits. LE PISTEUR garde 8 à 13 m à vue et, depuis 6 à 15 m et à vue, traque 1,2 s un cercle rose 0xe060a0 à liseré sombre dont le rayon se referme de 3,2 à 2,4 m : son centre n’est pas verrouillé, il se déplace vers toi à 4,0 m/s pendant les 1,2 s ; à la fin, si tu es à 2,4 m ou moins du centre : 7 dégâts non parables ; frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. L’ÉVENTAIL garde 9 à 14 m à vue et, depuis 6 à 14 m et à vue, télégraphie 1,1 s cinq cercles verts 0x9ae04a à liseré sombre, de 1,5 à 2,0 m de rayon, alignés en éventail sur l’axe verrouillé vers toi au début de l’armement (un cercle tous les 0,36 rad, de −0,72 à +0,72 rad, chacun centré à la distance où tu te trouves au début, entre 5 et 14 m de lui) ; à la fin, chaque cercle éclate : 8 dégâts non parables si tu es dans l’un d’eux (un seul coup) ; frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s. LE PISTEUR est imposé en 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE et 5-04 LA NEF BLANCHE ; L’ÉVENTAIL en 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU et 6-04 LE CONVOYEUR CÉLESTE ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (31 → 32) : LE BASTION, sept blocs solides (deux bastions 2,3 m, deux degrés moyens 1,6 m, deux degrés bas 0,95 m et un muret central 0,95 m) sur 1-05 LE DÉTROIT et 3-03 LE CREUSET. Trame 6-06 HAUTE : voir le bloc TRAME. Compteurs : 84 espèces, 32 dispositions, 70 niveaux, 18 gardiens de salle, 8 dangers, 70 boss de niveau, 88 boss au total, 57 crânes, 10 ambiances, musée 18/18, version 1.65.0."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v165-species="84"
        data-v165-layouts="32"
        data-v165-bosses="88"
        data-v165-pisteur-hp="46"
        data-v165-eventail-hp="52"
      >
        {V165_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V165_PERF.room}, {V165_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V165_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V165_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · BUDGET {V165_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V165_PERF.calls} · {V165_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V165_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V165_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V165_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V165_SHOTS.map((shot) => (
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

      <GameV165Lecture />
    </section>
  );
}
