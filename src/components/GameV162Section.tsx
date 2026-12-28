import { V162_FEATURES, V162_PERF, V162_SHOTS } from '../data/gameV162';
import { SectionHead } from './ui';
import { GameV162Lecture } from './GameV162Lecture';

/** VAGUE 67 — section de la v1.62.0 : 18e gardien de salle LE FOURCHEUR (1-06 LES FOURCHES, 285 PV) et 8e type de danger DALLES À POINTES (trois niveaux), deux captures, trame 6-06 HAUTE, compteurs relus (18 gardiens, 8 dangers, 88 boss). Lecture détaillée #lecture-v162 embarquée en fin de section. */
export function GameV162Section() {
  return (
    <section id="v162" className="guide-section v144" aria-labelledby="v162-title">
      <SectionHead
        id="v162"
        kicker="LE JEU // VAGUE v1.62"
        title={
          <>
            UN DIX-HUITIÈME GARDIEN, UNE DALLE À POINTES,
            <br />
            <span className="is-blood">ET HUIT DANGERS DE SALLE.</span>
          </>
        }
        intro="La v1.62.0 est un lot de contenu seul : aucun PV, dégât, vitesse, seuil ni rayon d’une espèce, d’un boss ou d’un gardien existant ne bouge, et aucun des sept dangers de chapitre n’est modifié. Gardien (17 → 18) : LE FOURCHEUR, en 1-06 LES FOURCHES (chapitre 1 LE PRÉLUDE), 285 PV, type zone, soin +40 PV, 1 500 points, code coop 18 ; il garde 8 à 13 m à 1,43 m/s et alterne deux attaques télégrahiées et esquivables : FOURCHE (télégraphe 1,0 s, deux branches en V à ±0,42 rad autour de l’axe verrouillé, 14 m sur 2,2 m chacune, cercles rouges 0xff5a6a de 1,3 m, 13 dégâts non parables) et POINTE (télégraphe 0,95 s, cercle rouge de 2,8 m verrouillé sur ta position, 12 dégâts non parables) ; puis 1,4 s de récupération où il subit ×1,5 les dégâts (anneau doré), recharge 1,6 à 2,2 s ; herse commune, musée 18/18, télégraphes au sol transmis à l’invité par le champ tg. Danger (7 → 8) : les DALLES À POINTES, un danger qui se déclenche au passage du joueur (2,6 m), se voit au sol avant de frapper (anneau rouge qui clignote et grandit pendant 1,0 s), puis jaillit 0,8 s (neuf piquets de fer, rayon 1,9 m, 7 dégâts toutes les 0,4 s comme les autres dangers) et se repose 1,2 s ; il blesse en HAUT et en MOYEN, il est éteint en BAS ; placé dans trois niveaux seulement : 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE. Trame 6-06 HAUTE sur une seule passe : 27,6 ms de médiane / 35,5 ms de p95, au-dessus du budget de 13 ms, pas un gain (la 6-06 n’est pas touchée par le lot). Compteurs : 18 gardiens, 8 dangers, 70 niveaux, 70 boss de niveau, 88 boss au total, 78 espèces, 29 dispositions, 57 crânes, 10 ambiances, musée 18/18."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v162-guardians="18"
        data-v162-hazards="8"
        data-v162-bosses="88"
        data-v162-museum="18"
      >
        {V162_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V162_PERF.room}, {V162_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V162_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V162_PERF.p95} · UNE SEULE PASSE APRÈS LE LOT · MÉDIANE ET p95 AU-DESSUS DU BUDGET · PAS UN GAIN · BUDGET {V162_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V162_PERF.calls} · {V162_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V162_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V162_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V162_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V162_SHOTS.map((shot) => (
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

      <GameV162Lecture />
    </section>
  );
}
