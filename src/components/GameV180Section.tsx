import { V180_FEATURES, V180_SHOTS } from '../data/gameV180';
import { SectionHead } from './ui';
import { GameV180Lecture } from './GameV180Lecture';

/** v1.80.0 : LE FILET et LE VAN (109 → 111 espèces), 29e gardien LE MASSICOT en 3-05 LA COULÉE (musée 28/28 → 29/29, code coop 29), 46e disposition LE CROISILLON (5-09 et 7-10), passe visuelle, trois captures (v180-a, v180-b, v180-c). */
export function GameV180Section() {
  return (
    <section id="v180" className="guide-section v144" aria-labelledby="v180-title">
      <SectionHead
        id="v180"
        kicker="LE JEU // VAGUE v1.80"
        title={
          <>
            LE FILET TRAQUE DANS SON CERCLE INDIGO DE 2,6 m QUI GLISSE À 2,6 m/s, LE VAN BALAIE LA SALLE DE 0,9 À 5,6 m, LE MASSICOT ALTERNE LE COULOIR ET LE POINÇON
            <br />
            <span className="is-blood">ET LE CROISILLON DRESSE UNE CROIX SOLIDE ET QUATRE COUVERTS BAS — 111 ESPÈCES, 29 GARDIENS, 46 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.80.0 ajoute deux espèces (109 → 111) : LE FILET (48 PV, 3,0 m/s, 0x8a7aff) pose un cercle traqueur indigo 0x8a7aff de rayon FIXE 2,6 m sur ta position ; pendant 1,1 s son centre glisse vers toi à 2,6 m/s, puis 11 dégâts non parables si tu es dedans ; un pas de côté ou un dash le sème. LE VAN (54 PV, 2,9 m/s, 0xff6ad8) télégraphie 1,0 s un petit cercle fuchsia 0xff6ad8 de 0,9 m à ses pieds, puis lâche un anneau qui grandit de 0,9 à 5,6 m en 0,9 s et blesse au passage (12 dégâts, une fois par lâcher) ; on dash vers lui après le passage ou on reste au-delà de 5,6 m, sauter ne suffit pas. Un 29e gardien de salle, LE MASSICOT (3-05 LA COULÉE, chapitre 3 LA FOURNAISE, 310 PV, type Zone, soin +40 PV, code coop 29, musée 29/29) : LE COULOIR (deux rangées parallèles de quatre cercles cuivre 0xffb050 de 1,5 m à 2,4 m de l’axe, de 2,5 à 13,6 m, télégraphe 1,0 s, 13 dégâts ; le couloir central sous 0,9 m et l’extérieur au-delà de 3,9 m sont sûrs) puis LE POINÇON (cercle cuivre 0xffb050 de 3,2 m centré sur ta position, télégraphe 0,9 s, 15 dégâts), récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s. Une 46e disposition, LE CROISILLON (5-09 LE SANCTUAIRE et 7-10 LA PORTE DE CUIVRE) : croix solide de deux murs de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m au centre, plus quatre couverts bas de 1,6 × 0,95 × 1,6 m à ± 3,2 m, 6 blocs solides. Passe visuelle : modèles voxel de LE FILET, LE VAN et LE MASSICOT, télégraphes au sol, effets d’impact et de mort. Compteurs : 111 espèces, 46 dispositions, 70 niveaux, 29 gardiens de salle (répartition 4 / 4 / 5 / 4 / 4 / 4 / 4), 99 boss (70 + 29), 57 crânes, musée 29/29. Version 1.80.0, date 2026-12-29."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v180-species="111"
        data-v180-layouts="46"
        data-v180-bosses="99"
        data-v180-guardians="29"
        data-v180-museum="29"
        data-v180-version="1.80.0"
        data-v180-chapters="4-4-5-4-4-4-4"
        data-v180-perf="mesuree"
      >
        {V180_FEATURES.map((feature) => (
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
          <h3>TRAME 6-06 — PROFIL (16, 4) SUR 55, QUALITÉ MEDIUM : MÉDIANE 12,1 ms, P95 36 ms, 318 APPELS, 120 558 TRIANGLES, 8 LAMPES</h3>
          <p className="v137-perf__value">6-06 : MÉDIANE 12,1 ms · UPDATE 4,7 ms · SCÈNE 7,4 ms · RENDU 7,5 ms · P95 36 ms · 318 APPELS · 120 558 TRIANGLES · 8 LAMPES · MEDIUM</p>
          <p className="v137-perf__label">ANGLE METAL SUR APPLE M4 PRO : MACHINE PARTAGÉE, PAS UN GPU PHYSIQUE DÉDIÉ</p>
          <p className="v137-perf__ref">RELEVÉ FOURNI PAR LE CHAT JEU POUR LA v1.80.0 ; BUDGET DU SITE 13,2 ms</p>
          <p className="v137-perf__ref">RÉFÉRENCE PUBLIÉE v1.78.0, MÊME SALLE, QUALITÉ HAUTE : 11,0 / 14,9 ms PUIS 11,0 / 23,5 ms</p>
          <p className="v137-perf__ref">TABLEAU #render-perf-v180-table, BLOC #design-v180</p>
        </article>
      </div>

      <div className="v137-shots">
        {V180_SHOTS.map((shot) => (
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

      <GameV180Lecture />
    </section>
  );
}
