import { V169_FEATURES, V169_PERF, V169_SHOTS } from '../data/gameV169';
import { SectionHead } from './ui';
import { GameV169Lecture } from './GameV169Lecture';

/** VAGUE 74 — section de la v1.69.0 : deux nouvelles espèces LA TRAPPE et LE TOURNIQUET (92 espèces), 36e disposition LA CAGE, travail de forme sur 5-09 LE SANCTUAIRE (rendu seul), trois captures, trame 6-06 HAUTE, compteurs relus (92 espèces, 36 dispositions, 89 boss). */
export function GameV169Section() {
  return (
    <section id="v169" className="guide-section v144" aria-labelledby="v169-title">
      <SectionHead
        id="v169"
        kicker="LE JEU // VAGUE v1.69"
        title={
          <>
            UNE TRAPPE QUI NE SE REFERME QUE SI TU RESTES IMMOBILE, UN BOUCLIER QUI TOURNE AUTOUR DE TOI,
            <br />
            <span className="is-blood">UNE CAGE DE FER AU CENTRE ET UN SANCTUAIRE ENFIN LISIBLE.</span>
          </>
        }
        intro="La v1.69.0 est un lot de contenu seul, plus un travail de forme sur une salle : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (90 → 92) : LA TRAPPE (91e, 50 PV, 3,2 m/s, télégraphe 1,0 s) et LE TOURNIQUET (92e, 46 PV, 4,2 m/s, télégraphe 0,95 s), deux mécaniques inédites. LA TRAPPE garde 8 à 13 m à vue et, depuis 5 à 14 m et à vue, s’arrête et télégraphie 1,0 s un cercle rose vif 0xff5ad0 de 1,6 m centré sur ta position courante ; à 0,60 s elle pose l’ancre sur toi, et à la fin des 1,0 s elle se referme si tu es à moins de 1,6 m de l’ancre (distance droite depuis l’ancre posée à 0,60 s, pas le chemin parcouru) : 6 dégâts non parables ; le cercle est rose vif 0xff5ad0 tant que tu es pris et rose éteint 0x9a5a78 dès que tu as assez bougé ; frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s. LE TOURNIQUET orbite autour de toi à 4,2 m/s, à 6,5 m, bouclier tourné vers toi : tant qu’il tourne (ou sort de terre), son bouclier bloque les tirs légers (revolver, fusil à pompe, clous, pièces, scie, feu) ; un coup lourd (rail, roquette, explosion, mêlée, environnement, renvoi, arc, fouet) passe toujours ; depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s un cercle bleu 0x58c8ff de 1,2 → 2,0 m verrouillé sur ta position : 5 dégâts non parables à 2,0 m ou moins, frappe 0,45 s (bouclier baissé pendant l’armement, la frappe et la récupération), récupération 0,8 s, recharge 2,8 à 3,6 s. LA TRAPPE est imposée en 2-05 ARCHIVES FROIDES, 4-02 LES FOSSES, 5-04 LA NEF BLANCHE et 7-04 LE PONT DE LAMES ; LE TOURNIQUET en 1-04 SALLE DES PISTONS, 3-03 LE CREUSET, 4-06 SANS FOND et 6-04 LE CONVOYEUR CÉLESTE ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (35 → 36) : LA CAGE, cinq blocs solides — quatre montants de fer de 2,6 m aux coins d’un carré de 4,8 m de côté et un bloc bas central de 0,95 m — sur 4-05 LE LABYRINTHE et 6-03 LA CHAUDIÈRE. Forme : 5-09 LE SANCTUAIRE (niveau 48), salle sans décor propre, reçoit trois paires de pilastres d’ivoire non solides, trois arches de plafond, des bandes de sol, un faisceau, une brume pâle et quatre lampes à arc, sans aucune collision ni aucun ennemi changé. Trame 6-06 LE CARILLON en HAUTE, 1440×900, deux passes : 9,7 ms / 13,4 ms puis 8,8 ms / 10,6 ms (v1.68 : 9,2 / 13,7 ms), 245 à 247 appels, 98 062 à 99 168 triangles, 53 programmes, 8 lumières — rien de concluant."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v169-species="92"
        data-v169-layouts="36"
        data-v169-bosses="89"
        data-v169-guardians="19"
        data-v169-trappe-hp="50"
        data-v169-tourniquet-hp="46"
        data-v169-room="48"
      >
        {V169_FEATURES.map((feature) => (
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
            09
          </span>
          <h3>
            TRAME DE LA SALLE {V169_PERF.room}, {V169_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V169_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V169_PERF.p95} · DEUX PASSES · BUDGET {V169_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V169_PERF.calls} · {V169_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V169_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V169_PERF.after}</p>
          <p className="v137-perf__ref">VERDICT : {V169_PERF.verdict}</p>
          <p className="v137-perf__ref">MÉTHODE : {V169_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V169_SHOTS.map((shot) => (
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

      <GameV169Lecture />
    </section>
  );
}
