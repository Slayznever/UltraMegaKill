import { V155_FEATURES, V155_PERF, V155_SHOTS } from '../data/gameV155';
import { SectionHead } from './ui';
import { GameV155Lecture } from './GameV155Lecture';

/** VAGUE 66 — section de la v1.55.0 : LE PESE-OR (chapitre 5, LE PANTHÉON) et LA SOUPAPE (chapitre 6, LA MACHINE-MONDE), deux espèces neuves (68 → 70), 26e disposition TERRASSES DE MARBRE, deux captures, trame 6-06 HAUTE (régression), lecture #lecture-v155. */
export function GameV155Section() {
  return (
    <section id="v155" className="guide-section v144" aria-labelledby="v155-title">
      <SectionHead
        id="v155"
        kicker="LE JEU // VAGUE v1.55"
        title={
          <>
            LE PESE-OR ET LA SOUPAPE,
            <br />
            <span className="is-blood">DEUX ESPÈCES NEUVES (68 → 70).</span>
          </>
        }
        intro="La v1.55.0 ajoute deux espèces d’ennemis, une par chapitre, et une 26e disposition de salle. LE PESE-OR en LE PANTHÉON (chapitre 5, 5-03 LE CHŒUR DE MARBRE), 38 PV, 3,1 m/s : télégraphe 0,9 s (cercle jaune-vert 0xf4ff4a sous le joueur verrouillé, 1,4 → 2,0 m, et grand cercle derrière lui, tangent sous ses pieds, 4,4 → 5,6 m) ; rester dedans ou reculer coûte 12 dégâts non parables, avancer de plus de 2,0 m ou se décaler de plus de 2,0 m sur le côté t’en sort. LA SOUPAPE en LA MACHINE-MONDE (chapitre 6, 6-02 LES GRANDS ROUAGES), 44 PV, 3,4 m/s : télégraphe 0,9 s (cercles magenta 0xff3ad0 concentriques au point verrouillé, 2,2 → 3,2 m et 0,7 → 1,0 m) ; rester au sol dedans coûte 12 dégâts non parables, un saut, un dash, un bloc à 0,6 m ou la sortie du cercle t’en sort. TERRASSES DE MARBRE (marbre et or existants, aucun shader neuf) est posée en dur sur 5-03 LE CHŒUR DE MARBRE ; finition visuelle : liseré sombre sous les deux télégraphes, hôte et invité. Chacune est posée en dur dans quatre niveaux de son chapitre et entre dans le pool de son chapitre aux paliers 2 à 5 (premier niveau servi : 5-04 et 6-04) et en Survie (vague 16). Aucun chiffre d’équilibrage existant touché : 70 espèces, 85 boss, 15 gardiens, 26 dispositions, 10 ambiances, 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v155-species="70" data-v155-new="2" data-v155-layouts="26">
        {V155_FEATURES.map((feature) => (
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
          <h3>
            TRAME DE LA SALLE {V155_PERF.room}, {V155_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V155_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V155_PERF.p95} · RÉGRESSION : MÉDIANE ET p95 AU-DESSUS DU BUDGET DE 13 ms (v1.54 : 11,6 ms / 17,0 ms)</p>
          <p className="v137-perf__meta">
            {V155_PERF.calls} · {V155_PERF.tris} · {V155_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V155_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V155_PERF.before}</p>
          <p className="v137-perf__ref">
            FRANCHEMENT : régression, médiane et p95 au-dessus du budget de 13 ms ; mesure non appariée
            (la 6-06 n’est pas modifiée, mais son pool reçoit LA SOUPAPE et le tirage initial change).
          </p>
        </article>
      </div>

      <div className="v137-shots">
        {V155_SHOTS.map((shot) => (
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

      <GameV155Lecture />
    </section>
  );
}
