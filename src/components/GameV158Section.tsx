import { V158_FEATURES, V158_PERF, V158_SHOTS } from '../data/gameV158';
import { SectionHead } from './ui';
import { GameV158Lecture } from './GameV158Lecture';

/** VAGUE 66 — section de la v1.58.0 : errata du niveau 23 (3-04 SOUFFLET 03) et du contrôle markTree, L'ENRAYEUR et LE SUINTEMENT (70 → 72 espèces), ESTRADE DES NOYÉS (27e disposition), deux captures, trame 6-06 HAUTE, lecture #lecture-v158. */
export function GameV158Section() {
  return (
    <section id="v158" className="guide-section v144" aria-labelledby="v158-title">
      <SectionHead
        id="v158"
        kicker="LE JEU // VAGUE v1.58"
        title={
          <>
            DEUX ESPÈCES NEUVES, UNE ESTRADE DE BASALTE,
            <br />
            <span className="is-blood">ET DEUX ERRATA CORRIGÉS EN 3-04 SOUFFLET 03.</span>
          </>
        }
        intro="La v1.58.0 corrige deux points de la v1.57 et ajoute du contenu neuf. Errata : le niveau 23 est 3-04 SOUFFLET 03 (LES CLOCHES est le niveau 33 = 4-04, dans L’ABÎME, où veille LE SONNEUR), commentaires de bossData.ts corrigés ; le contrôle markTree est revérifié par matrices sur quatre autres crânes d’or sans défi (2-02, 3-02, 5-04, 7-02) et sur l’objet de lore, unique et au Prélude ; les 27 crânes à défi (cage, caisse, herse, engrenage) sur 57 ne tournent pas tant qu’ils sont verrouillés. Espèces (70 → 72) : L’ENRAYEUR en LA PORTE DE CUIVRE (7-02, 7-05, 7-08, 7-09 ; 40 PV, télégraphe 0,95 s, cercle bleu de 2,0 à 3,0 m, 8 dégâts et vitesse ×0,45 pendant 3,0 s) et LE SUINTEMENT en L’ABÎME (4-02, 4-03, 4-06, 4-09 ; 48 PV, télégraphe 0,95 s, cercle vert puis flaque de 2,4 m pendant 4,5 s, 8 dégâts toutes les 0,6 s), tous deux en Survie vague 18. Disposition : ESTRADE DES NOYÉS, 27e, en 4-02 et 4-06 (neuf blocs solides : estrade, deux piliers, deux degrés, quatre blocs de couvert). Aucun chiffre existant touché. Trame 6-06 HAUTE sur une seule passe : 9,1 ms de médiane / 19,2 ms de p95, non-régression sous le budget de 13 ms, pas un gain. La lecture #lecture-v158 détaille ce qui est vérifié, ce qui ne l’est pas et les corrections apportées au texte du chat jeu."
        tag="FAIT"
      />

      <div className="v137-grid" data-v158-species="72" data-v158-layout="estrade" data-v158-layouts="27">
        {V158_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V158_PERF.room}, {V158_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V158_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V158_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · NON-RÉGRESSION, PAS UN GAIN · BUDGET {V158_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V158_PERF.calls} · {V158_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V158_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V158_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V158_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V158_SHOTS.map((shot) => (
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

      <GameV158Lecture />
    </section>
  );
}
