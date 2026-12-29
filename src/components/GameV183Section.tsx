import { V183_FEATURES, V183_SHOTS } from '../data/gameV183';
import { SectionHead } from './ui';
import { GameV183Lecture } from './GameV183Lecture';

/** v1.83.0 : LA LICE, LE BOULET et LE MENEUR (115 → 118 espèces), 32e gardien LE VANTAIL en 7-08 LA FORGE DES PORTES (musée 31/31 → 32/32, code coop 32), 49e disposition LE CHAS (7-07 et 7-08), passe visuelle des chapitres 6 et 7, trois captures (v183-a, v183-b, v183-c). */
export function GameV183Section() {
  return (
    <section id="v183" className="guide-section v144" aria-labelledby="v183-title">
      <SectionHead
        id="v183"
        kicker="LE JEU // VAGUE v1.83"
        title={
          <>
            LA LICE FRAPPE 13 DÉGÂTS DANS SON CERCLE VERT LIME DE 3,0 m SEULEMENT SI TU T’ES RAPPROCHÉ D’ELLE ; LE BOULET ROULE AU RAS DU SOL ET SE SAUTE ; LE MENEUR ACCÉLÈRE LA RECHARGE DES AUTRES ×1,6
            <br />
            <span className="is-blood">LE VANTAIL REFERME SES DEUX BATTANTS DE CUIVRE, LE CHAS DRESSE DEUX PILIERS — 118 ESPÈCES, 32 GARDIENS, 49 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.83.0 est un lot de contenu et une passe visuelle des chapitres 6 et 7 : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Trois espèces (115 → 118) : LA LICE (50 PV, 3,1 m/s, 0xd8ff5a) garde 8 à 13 m et télégraphie 1,0 s un cercle vert lime 0xd8ff5a de rayon fixe 3,0 m posé sur ta position ; à la fin, 13 dégâts seulement si tu es encore dedans ET que tu t’es rapproché d’elle d’au moins 0,5 m depuis le début de l’armement. LE BOULET (46 PV, 2,9 m/s, 0xf0a03a) télégraphie 0,75 s puis lance un boulet de cuivre qui roule au ras du sol (0,35 m) à 9 m/s dans la direction verrouillée, 15 dégâts parables ; un saut de plus de 0,65 m le laisse passer dessous. LE MENEUR (42 PV, 3,3 m/s, 0x6a8aff) ne frappe jamais : son aura de 9,0 m accélère la recharge des autres ennemis ordinaires ×1,6, avec un anneau bleu-roi au sol et un anneau de 1,1 m sur les alliés touchés (six au plus). Un 32e gardien de salle, LE VANTAIL (7-08 LA FORGE DES PORTES, chapitre 7 LA PORTE DE CUIVRE, 312 PV, type zone, soin +40 PV, code coop 32, musée 32/32) : UNE attaque, LA FERMETURE (1,1 s, deux disques de cuivre 0xffa860 de 2,4 m centrés sur la perpendiculaire à l’axe gardien → joueur, partant à ±5,0 m et se refermant à ±1,4 m du point verrouillé, 15 dégâts), frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 49e disposition, LE CHAS (7-07 LE LABYRINTE D’ÉTAIN et 7-08 LA FORGE DES PORTES) : deux piliers solides de 1,6 × 3,2 × 1,6 m à x ± 2,4 m, une porte de 3,2 m. Passe visuelle : ambiances SALLE DES VOLANTS (chapitre 6, sauf 6-06) et SEUIL DE PATINE (chapitre 7), usure acier et cuivre, décor non solide, modèles voxel dédiés. Compteurs : 118 espèces, 49 dispositions, 70 niveaux, 32 gardiens de salle (4/4/5/5/4/5/5), 102 boss (70 + 32), 57 crânes, musée 32/32. Version 1.83.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v183-species="118"
        data-v183-layouts="49"
        data-v183-bosses="102"
        data-v183-guardians="32"
        data-v183-museum="32"
        data-v183-version="1.83.0"
        data-v183-chapters="4-4-5-5-4-5-5"
        data-v183-tg-cap="18"
        data-v183-tg-max="7"
        data-v183-perf="non-mesuree"
      >
        {V183_FEATURES.map((feature) => (
          <article className="v137-card" key={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V183_SHOTS.map((shot) => (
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

      <GameV183Lecture />
    </section>
  );
}
