import { V170_FEATURES, V170_PERF, V170_SHOTS } from '../data/gameV170';
import { SectionHead } from './ui';
import { GameV170Lecture } from './GameV170Lecture';

/** VAGUE 75 — section de la v1.70.0 : 20e gardien de salle L’ÉQUERRE en 6-02 LES GRANDS ROUAGES (305 PV, AXE et DIAGONALE), 93e espèce LA GLU (flaque qui ralentit), 37e disposition LE CLOÎTRE, audit des apparitions forcées v1.66–v1.70, trois captures, trame 6-02 HAUTE, compteurs relus (93 espèces, 37 dispositions, 20 gardiens, 90 boss, musée 20/20). */
export function GameV170Section() {
  return (
    <section id="v170" className="guide-section v144" aria-labelledby="v170-title">
      <SectionHead
        id="v170"
        kicker="LE JEU // VAGUE v1.70"
        title={
          <>
            UN GARDIEN QUI COUPE LA SALLE EN DEUX BANDES CROISÉES, UNE FLAQUE QUI COLLE,
            <br />
            <span className="is-blood">UN CLOÎTRE DE NEUF BLOCS ET UN DEVIN REMIS DANS LE COULOIR.</span>
          </>
        }
        intro="La v1.70.0 est un lot de contenu : aucun PV, dégât, vitesse, rayon, seuil, cadence ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Gardien (19 → 20) : L’ÉQUERRE, en 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), 305 PV, type zone, 1 500 points, soin +40 PV, code coop 20. Son motif est propre : deux attaques seulement, en alternance stricte, et chacune dessine deux bandes perpendiculaires de 2,2 m de large, longues de 26 m au plus, centrées sur ta position verrouillée au début de l’armement. AXE : armement 1,0 s, bandes dans l’axe des murs (0° et 90°) ; DIAGONALE : armement 0,9 s, bandes à 45° et 135°. À la fin, 13 dégâts non parables si tu es dans une bande ; frappe 0,45 s ; récupération 1,4 s (anneau doré, dégâts subis ×1,5) ; recharge 1,4 à 1,9 s. Télégraphe : des cercles vert lime 0x9cff5a de 1,1 m tous les 2,6 m le long des deux bandes, écartés au-delà de la herse. Un pas de biais évite AXE, un pas le long d’un mur évite DIAGONALE ; la salle 6-02 garde sa géométrie de collision. Espèce (92 → 93) : LA GLU, 44 PV, 3,4 m/s, 520 points, soin 21, 0xd8e24a. Elle ne fait aucun dégât : depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 0,85 s un cercle 0xe2f05a qui grandit de 0,8 à 1,9 m verrouillé sur ta position ; à la fin elle pose une flaque de 1,9 m pendant 3,5 s, et tant que tu es dedans ta vitesse de déplacement est divisée par deux. Frappe 0,4 s, récupération 0,7 s, recharge 2,4 à 3,2 s. LA GLU est imposée en 2-06 LE PÉAGE, 3-05 LA COULÉE, 6-08 LA DYNAMO (chapitre du gardien) et 7-05 LA SALLE DES SERRURES ; elle rejoint la Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et ses cercles au sol passent à l’invité par le champ tg. Disposition (36 → 37) : LE CLOÎTRE, neuf blocs solides — une enceinte carrée de 7,2 m de côté (quatre murs de 0,8 m d’épaisseur et 0,95 m de haut, chacun percé d’une porte de 2,4 m en son milieu) et un socle central de 1,6 m de côté — sur 1-09 ASCENSEUR ZÉRO et 6-09 LE VERROU. Audit des apparitions forcées v1.66–v1.70 : 36 emplacements (9 espèces × 4) sur 28 niveaux, un seul dans un mur (LE DEVIN en 3-08 SCORIES, déplacé à p.x − 6,6), les quatre de LA GLU libres. Commentaire de level.ts corrigé pour la 5-09 (« trois arches de plafond »). Compteurs : 93 espèces, 83 nouvelles depuis la v1.16, 37 dispositions, 70 niveaux, 20 gardiens de salle, 8 dangers, 90 boss au total (70 + 20), 57 crânes, 10 ambiances, musée 20/20. Version 1.70.0."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v170-species="93"
        data-v170-layouts="37"
        data-v170-bosses="90"
        data-v170-guardians="20"
        data-v170-museum="20"
        data-v170-equerre-hp="305"
        data-v170-glu-hp="44"
        data-v170-room="51"
      >
        {V170_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V170_PERF.room}, {V170_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V170_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V170_PERF.p95} · DEUX PASSES · BUDGET {V170_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V170_PERF.calls} · {V170_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V170_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V170_PERF.after}</p>
          <p className="v137-perf__ref">VERDICT : {V170_PERF.verdict}</p>
          <p className="v137-perf__ref">MÉTHODE : {V170_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V170_SHOTS.map((shot) => (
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

      <GameV170Lecture />
    </section>
  );
}
