import { V185_FEATURES, V185_SHOTS } from '../data/gameV185';
import { SectionHead } from './ui';
import { GameV185Lecture } from './GameV185Lecture';

/** v1.85.0 : LA RANCUNE, LA DÎME et LE CORTÈGE (121 → 124 espèces), 34e gardien LE NOYAU en 6-10 LE CŒUR DE LA MACHINE (musée 33/33 → 34/34, code coop 34), 51e disposition LE CARREFOUR (6-05 et 7-07 ; LE CHAS reste en 7-08), passe de lisibilité des ambiances 8 à 11, trois captures (v185-a, v185-b, v185-c). */
export function GameV185Section() {
  return (
    <section id="v185" className="guide-section v144 v185" aria-labelledby="v185-title">
      <SectionHead
        id="v185"
        kicker="LE JEU // VAGUE v1.85"
        title={
          <>
            LA RANCUNE FRAPPE 13 DÉGÂTS DANS SON CERCLE ROSE DE 3,0 m SEULEMENT SI TU L’AS BLESSÉE PENDANT L’ARMEMENT ; LA DÎME FRAPPE 15 DÉGÂTS SEULEMENT SI TES PV ONT AUGMENTÉ ; LE CORTÈGE FRAPPE 15 DÉGÂTS SEULEMENT SI UN AUTRE ENNEMI ORDINAIRE VIT À 8,0 m OU MOINS
            <br />
            <span className="is-blood">LE NOYAU JOUE LE COURT-CIRCUIT ET LES DEUX PÔLES SOUS COQUE FERMÉE, LE CARREFOUR DRESSE QUATRE BLOCS BAS AUTOUR D’UNE ALLÉE DE 3,0 m — 124 ESPÈCES, 34 GARDIENS, 51 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.85.0 est un lot de contenu et une passe de lisibilité des salles sombres : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (121 → 124), toutes à mécanique conditionnelle : LA RANCUNE (47 PV, 3,1 m/s, 0xff4a7a) télégraphie 1,0 s un cercle rose 0xff4a7a de rayon fixe 3,0 m posé sur ta position et inflige 13 dégâts seulement si tu es encore dedans ET que tu l’as blessée pendant l’armement ; LA DÎME (46 PV, 3,0 m/s, 0xffe066) télégraphie 1,05 s un cercle or pâle 0xffe066 de rayon fixe 3,2 m et inflige 15 dégâts seulement si tu es encore dedans ET que tes PV ont augmenté pendant l’armement ; LE CORTÈGE (49 PV, 2,9 m/s, 0x5ac8ff) télégraphie 1,05 s un cercle cyan 0x5ac8ff de rayon fixe 3,2 m et inflige 15 dégâts seulement si tu es encore dedans ET qu’un autre ennemi ordinaire vivant est à 8,0 m ou moins de lui. Un 34e gardien de salle, LE NOYAU (6-10 LE CŒUR DE LA MACHINE, chapitre 6 LA MACHINE-MONDE, niveau 59, 316 PV, type zone, soin +40 PV, code coop 34, musée 34/34) : coque fermée, invulnérable hors récupération, et deux attaques alternées, LE COURT-CIRCUIT (1,0 s, quatre cercles orange 0xff7a3a de 1,8 m en croix à 3,6 m du point verrouillé, 14 dégâts) et LES DEUX PÔLES (1,1 s, deux cercles cyan 0x7ae0ff de 2,8 m, au point verrouillé et sur le gardien, 15 dégâts) ; récupération 1,6 s (seule fenêtre de dégâts, anneau doré 1,5 à 2,5 m), recharge 1,5 à 2,0 s, garde 8 à 13 m. Une 51e disposition, LE CARREFOUR (6-05 L’HORLOGE MÈRE, ex-TURBINES, et 7-07 LE LABYRINTHE D’ÉTAIN, ex-CHAS ; 7-08 garde LE CHAS) : quatre blocs bas de 1,1 m en deux rangées de deux de part et d’autre d’une allée centrale de 3,0 m, liserés cyan sur la rangée avant et cuivre sur l’arrière. Passe de lisibilité : lampe locale dans les ambiances 8 à 11 (intensité 22, portée 24), contraste des silhouettes des ennemis ordinaires ×1,22 dans ces salles, tous les télégraphes au sol à opacité 1 avec liseré sombre 0x10140a. Compteurs : 124 espèces, 51 dispositions, 70 niveaux, 34 gardiens de salle (4/4/5/5/5/6/5), 104 boss (70 + 34), 57 crânes, musée 34/34. Version 1.85.0, GAME_UPDATED 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v185-species="124"
        data-v185-layouts="51"
        data-v185-bosses="104"
        data-v185-guardians="34"
        data-v185-museum="34"
        data-v185-version="1.85.0"
        data-v185-chapters="4-4-5-5-5-6-5"
        data-v185-tg-cap="18"
        data-v185-perf="non-mesuree"
      >
        {V185_FEATURES.map((feature) => (
          <article className="v137-card v185-card" key={feature.num} data-v185-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V185_SHOTS.map((shot) => (
          <figure className="v137-shot v185-shot" key={shot.id} data-v185-shot={shot.id}>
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

      <GameV185Lecture />
    </section>
  );
}
