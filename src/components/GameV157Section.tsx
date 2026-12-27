import { V157_FEATURES, V157_PERF, V157_SHOTS } from '../data/gameV157';
import { SectionHead } from './ui';

/** VAGUE 66 — section de la v1.57.0 : correctif des crânes d'or et de l'objet de lore, LE TAMBOUR 16e gardien de salle en 3-04 LES CLOCHES, deux captures, trame 6-06 HAUTE. */
export function GameV157Section() {
  return (
    <section id="v157" className="guide-section v144" aria-labelledby="v157-title">
      <SectionHead
        id="v157"
        kicker="LE JEU // VAGUE v1.57"
        title={
          <>
            LES CRÂNES D’OR TOURNENT DE NOUVEAU,
            <br />
            <span className="is-blood">UN SEIZIÈME GARDIEN VEILLE EN 3-04.</span>
          </>
        }
        intro="La v1.57.0 corrige le seul défaut de la v1.56.0 et ajoute un seizième gardien de salle. Correctif : les crânes d’or (c.mesh) et l’objet de lore (secretObject) étaient protégés par mark() seul dans level/level.ts ; leurs enfants, gelés par matrixWorldAutoUpdate = false, ne suivaient plus la rotation ni l’oscillation du parent. Ils passent à markTree() ; aucun autre groupe n’était concerné. Gardien : LE TAMBOUR en 3-04 LES CLOCHES (LA FOURNAISE, niveau 23, ambiance NUIT DE BRAISES ÉTOUFFÉES), qui n’avait ni gardien ni second boss, 315 PV, type zone, télégraphes au sol de 1,0 s (BATTUE : cercles de 2,4 m et 3,2 m, 15 dégâts) et 0,95 s (BANDE : 16 m sur 2,6 m, 12 dégâts), herse commune, soin +40 PV, code coop 16, musée 16/16. Compteurs : 16 gardiens, 86 boss (70 + 16), 70 espèces inchangées. Trame 6-06 HAUTE sur une passe : 14,7 ms de médiane / 18,9 ms de p95 (référence v1.56 appariée : 12,3 ms / 20,4 ms)."
        tag="FAIT"
      />

      <div className="v137-grid" data-v157-guardian="tambour" data-v157-species="70">
        {V157_FEATURES.map((feature) => (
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
            07
          </span>
          <h3>
            TRAME DE LA SALLE {V157_PERF.room}, {V157_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V157_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V157_PERF.p95} · UNE PASSE APRÈS LE LOT</p>
          <p className="v137-perf__meta">
            {V157_PERF.calls} · {V157_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V157_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V157_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V157_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V157_SHOTS.map((shot) => (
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
    </section>
  );
}
