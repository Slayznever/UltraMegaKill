import { V182_FEATURES, V182_SHOTS } from '../data/gameV182';
import { SectionHead } from './ui';
import { GameV182Lecture } from './GameV182Lecture';

/** v1.82.0 : LA SECOUSSE et LE MUET (113 → 115 espèces), 31e gardien LE BALANCIER en 6-04 LE CONVOYEUR CÉLESTE (musée 30/30 → 31/31, code coop 31), 48e disposition LE CIRQUE (4-03 et 6-08), passe visuelle, trois captures (v182-a, v182-b, v182-c). */
export function GameV182Section() {
  return (
    <section id="v182" className="guide-section v144" aria-labelledby="v182-title">
      <SectionHead
        id="v182"
        kicker="LE JEU // VAGUE v1.82"
        title={
          <>
            LA SECOUSSE FRAPPE 13 DÉGÂTS DANS SON CERCLE PAILLE DE 3,0 m, SAUF EN L’AIR ; LE MUET FRAPPE 14 DÉGÂTS DANS SON CERCLE BLEU GLACIER DE 2,9 m SEULEMENT SI TU AS TIRÉ ; LE BALANCIER OUVRE LE CONTRE-POIDS PUIS LE BALAYAGE
            <br />
            <span className="is-blood">ET LE CIRQUE DRESSE SIX BLOCS BAS EN ANNEAU — 115 ESPÈCES, 31 GARDIENS, 48 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.82.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Deux espèces (113 → 115) : LA SECOUSSE (48 PV, 3,2 m/s, 0xd8c05a) garde 8 à 13 m et télégraphie 0,9 s un cercle paille 0xd8c05a de rayon fixe 3,0 m posé au sol sur ta position ; à la fin, 13 dégâts seulement si tu es encore dedans ET à moins de 0,6 m du sol (l’air est sûr). LE MUET (52 PV, 3,0 m/s, 0x8ad0e0) garde 8 à 13 m et télégraphie 0,95 s un cercle bleu glacier 0x8ad0e0 de rayon fixe 2,9 m ; à la fin, 14 dégâts seulement si tu es encore dedans ET si tu as tiré depuis le début de l’armement (le poing, le fouet et les déplacements ne comptent pas). Un 31e gardien de salle, LE BALANCIER (6-04 LE CONVOYEUR CÉLESTE, chapitre 6 LA MACHINE-MONDE, 308 PV, type zone, soin +40 PV, code coop 31, musée 31/31) : LE CONTRE-POIDS (0,9 s, cercle or 0xffc05a de 3,2 m verrouillé, 15 dégâts) puis LE BALAYAGE (1,0 s, sept cercles or 0xffc05a de 1,7 m en éventail sur un arc de 4,6 m, 14 dégâts), frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 48e disposition, LE CIRQUE (4-03 LE LAC NOIR et 6-08 LA DYNAMO) : six blocs bas solides de 1,5 × 0,95 × 1,5 m en anneau de rayon 5,0 m autour du centre, ouvertures à 0° et 180°. Passe visuelle : modèles voxel dédiés, télégraphes au sol à liseré sombre, décor non solide du CIRQUE et de la salle du BALANCIER. Compteurs : 115 espèces, 48 dispositions, 70 niveaux, 31 gardiens de salle, 101 boss (70 + 31), 57 crânes, musée 31/31. Version 1.82.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v182-species="115"
        data-v182-layouts="48"
        data-v182-bosses="101"
        data-v182-guardians="31"
        data-v182-museum="31"
        data-v182-version="1.82.0"
        data-v182-chapters="4-4-5-5-4-5-4"
        data-v182-tg-cap="18"
        data-v182-tg-max="7"
        data-v182-perf="non-mesuree"
      >
        {V182_FEATURES.map((feature) => (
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
        {V182_SHOTS.map((shot) => (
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

      <GameV182Lecture />
    </section>
  );
}
