import { V184_FEATURES, V184_SHOTS } from '../data/gameV184';
import { SectionHead } from './ui';
import { GameV184Lecture } from './GameV184Lecture';

/** v1.84.0 : LE PLANTON, LE CHAROGNARD et LA FEINTE (118 → 121 espèces), 33e gardien LE LUSTRE en 5-06 LA COURONNE (musée 32/32 → 33/33, code coop 33), 50e disposition LE GRADIN (2-02 et 4-02), passe visuelle des chapitres 4 et 5, trois captures (v184-a, v184-b, v184-c). */
export function GameV184Section() {
  return (
    <section id="v184" className="guide-section v144" aria-labelledby="v184-title">
      <SectionHead
        id="v184"
        kicker="LE JEU // VAGUE v1.84"
        title={
          <>
            LE PLANTON FRAPPE 13 DÉGÂTS DANS SON CERCLE VERT D’EAU DE 3,0 m SEULEMENT SI TU BOUGES DE PLUS DE 1,2 m ; LE CHAROGNARD FRAPPE 15 DÉGÂTS SEULEMENT SOUS LA MOITIÉ DE TES PV ; LA FEINTE TÉLÉGRAPHIE DEUX FOIS LE MÊME CERCLE VIOLET
            <br />
            <span className="is-blood">LE LUSTRE JOUE LE CERCLE D’OR AVEC SON REFUGE QUI GLISSE, LE GRADIN DRESSE DEUX GRADINS LATÉRAUX — 121 ESPÈCES, 33 GARDIENS, 50 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.84.0 est un lot de contenu et une passe visuelle des chapitres 4 et 5 : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Trois espèces (118 → 121) : LE PLANTON (48 PV, 3,0 m/s, 0x8ce8d0) garde 8 à 13 m et télégraphie 1,0 s un cercle vert d’eau 0x8ce8d0 de rayon fixe 3,0 m posé sur ta position ; à la fin, 13 dégâts seulement si tu es encore dedans ET que tu t’es déplacé de plus de 1,2 m depuis le début de l’armement. LE CHAROGNARD (44 PV, 3,2 m/s, 0xff8a6a) télégraphie 1,05 s un cercle rouge braise 0xff8a6a de rayon fixe 3,2 m ; 15 dégâts seulement si tu es encore dedans ET que tu as moins de la moitié de tes PV. LA FEINTE (45 PV, 3,1 m/s, 0xd07aff) télégraphie deux temps au même point verrouillé, un cercle violet 0xd07aff de rayon fixe 3,2 m : 0,9 s de feinte sans dégât, puis 0,55 s de second temps qui frappe 15 dégâts. Un 33e gardien de salle, LE LUSTRE (5-06 LA COURONNE, chapitre 5 LE PANTHÉON, niveau 45, 300 PV, type zone, soin +40 PV, code coop 33, musée 33/33) : UNE attaque, LE CERCLE D’OR (1,2 s, anneau de danger rouge 0xff5a4a de 11,0 m centré sur ton point verrouillé et cercle-refuge vert 0x8affb0 de 1,7 m qui part du gardien et glisse jusqu’à ce point, 15 dégâts dans le danger hors du refuge), frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,6 à 2,1 s. Une 50e disposition, LE GRADIN (2-02 SALLE DES COMPTES et 4-02 LES FOSSES) : deux gradins latéraux à deux degrés (0,6 m puis 1,2 m de haut), allée centrale libre de 3,2 m. Passe visuelle : colonnes de basalte à liseré violet et de marbre doré, usure de l’abîme et du marbre, décor non solide, modèles voxel dédiés. Compteurs : 121 espèces, 50 dispositions, 70 niveaux, 33 gardiens de salle (4/4/5/5/5/5/5), 103 boss (70 + 33), 57 crânes, musée 33/33. Version 1.84.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v184-species="121"
        data-v184-layouts="50"
        data-v184-bosses="103"
        data-v184-guardians="33"
        data-v184-museum="33"
        data-v184-version="1.84.0"
        data-v184-chapters="4-4-5-5-5-5-5"
        data-v184-tg-cap="18"
        data-v184-perf="non-mesuree"
      >
        {V184_FEATURES.map((feature) => (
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
        {V184_SHOTS.map((shot) => (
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

      <GameV184Lecture />
    </section>
  );
}
