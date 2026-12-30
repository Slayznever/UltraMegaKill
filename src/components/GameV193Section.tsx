import { V193_FEATURES, V193_SHOTS } from '../data/gameV193';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV193Lecture } from './GameV193Lecture';
import { Times } from './Times';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '148', label: 'ESPÈCES', tone: 'gold' },
  { value: '42', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '59', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '112', label: 'BOSS (70 + 42)', tone: 'red' },
  { value: '42/42', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.93.0 : LA NASSE, L'AMORCE et LE CONTRETEMPS (145 → 148 espèces, une par chapitre 5, 6 et 7), 42e gardien L'ALTERNATEUR en 6-08 LA DYNAMO (musée 41/41 → 42/42, code coop 42), 59e disposition LA MEURTIÈRE en 7-06 LES GOULOTTES (LE RÂTELIER reste en 3-09), passe 3D du chapitre 6, trois captures (v193-a, v193-b, v193-c). */
const V193_INTRO =
  "La v1.93.0 est un lot de contenu et une passe 3D du chapitre 6 : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (145 → 148), une par chapitre : LA NASSE (146e, chapitre 5 LE PANTHÉON, 52 PV, 1,8 m/s, 0xd0a8ff) télégraphie 2,4 s un anneau 0xc8a8ff centré sur ta position au début de l’armement, qui se referme de 6,0 m à 0,8 m : 18 dégâts non parables dans les 6,0 m, 0 dehors ; frappe 0,35 s, récupération 1,0 s, recharge 3,6 à 4,4 s. L’AMORCE (147e, chapitre 6 LA MACHINE-MONDE, 46 PV, 2,5 m/s, 0xffd870) charge 1,6 s (anneau 0xffd870 qui grandit de 0,8 m à 1,8 m à ses pieds) puis tire UN trait 0xffe070 PARABLE à 16 m/s, 15 dégâts, prédiction 0,2 s ; frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. LE CONTRETEMPS (148e, chapitre 7 LA PORTE DE CUIVRE, 56 PV, 3,0 m/s, 0xff8ad8) fonce sur toi et, à 3,4 m ou moins, joue en deux temps : FEINTE de 0,45 s (anneau 0xffb0e0, aucun dégât) puis VRAIE FRAPPE de 0,55 s (anneau 0xff4ab8, 18 dégâts dans 2,8 m) ; frappe 0,3 s, récupération 0,9 s, recharge 1,8 à 2,4 s. Les trois entrent dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16) et sont forcées dans quatre niveaux de leur chapitre. Un 42e gardien de salle, L’ALTERNATEUR (6-08 LA DYNAMO, chapitre 6 LA MACHINE-MONDE, niveau 57, 330 PV, type zone — zone et tir —, soin +40 PV, code coop 42, musée 42/42) : LA DÉCHARGE, un disque 0xfff0a0 de 4,2 m de rayon centré sur ta position, 1,0 s, 15 dégâts ; L’ARC, 0,7 s puis trois orbes parables 0xfff0a0, 9 dégâts chacune, 13 m/s ; après chaque attaque, 1,5 s de récupération à ×1,5 (anneau doré 0xffe08a 1,5 → 2,5 m) ; frappe 0,35 s, recharge 2,0 à 2,8 s. ÉCART : le brief demandait un niveau 7-0x sans gardien, mais les dix salles du chapitre 7 en ont toutes un depuis la v1.92 ; L’ALTERNATEUR est donc posé dans la première salle libre voisine du chapitre 7, 6-08 LA DYNAMO, sans déplacer aucun gardien. Une 59e disposition, LA MEURTIÈRE (7-06 LES GOULOTTES seulement ; 7-06 quitte LE RÂTELIER, qui reste en 3-09) : mur-bouclier central 5,2 × 1,45 × 0,8 m et deux écrans de flanc 1,6 × 2,2 × 0,6 m en diagonale, jours de 1,7 m, débouchés de flanc de 1,2 m. Passe 3D du chapitre 6 (6-01 à 6-05, 6-07 à 6-10 ; 6-06 LE CARILLON exclue) : portique d’acier, tuyauterie de cuivre en trois hauteurs, deux cheminées, trois rouages sur trois plans, lampe à arc turquoise en plus, brume et poussière par salle. Mesures (profile(24, 6), medium, 1440×900, ANGLE Metal sur Apple M4 Pro) : 6-06 hors passe 9,1 ms ; 6-05 après la passe 11,5 ms ; arène de 6-08 après la passe 14,9 ms (gardien vaincu) et 14,6 ms (gardien en combat), au-dessus de la référence v1.80 de 12,1 ms pour l’arène de 6-08 ; aucune baisse de qualité. Compteurs : 148 espèces, 59 dispositions, 70 niveaux, 42 gardiens (4/5/6/5/5/7/10), 112 boss (70 + 42), 57 crânes, musée 42/42. Version 1.93.0.";

export function GameV193Section() {
  return (
    <section id="v193" className="guide-section v144 v188 v189 v190 v191 v192 v193" aria-labelledby="v193-title">
      <SectionHead
        id="v193"
        kicker="LE JEU // VAGUE v1.93"
        title={
          <>
            LA NASSE REFERME SON ANNEAU DE 6,0 m À 0,8 m ; L’AMORCE CHARGE 1,6 s PUIS TIRE UN TRAIT PARABLE ; LE CONTRETEMPS FEINTE 0,45 s AVANT DE FRAPPER
            <br />
            <span className="is-blood">L’ALTERNATEUR RÉCUPÈRE 1,5 s APRÈS CHAQUE ATTAQUE, LA MEURTIÈRE COUPE LA LIGNE DE VUE EN 7-06 ET LA MACHINE-MONDE GAGNE PORTIQUES, CHEMINÉES ET ROUAGES.</span>
          </>
        }
        intro={<Times text={V193_INTRO} />}
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.93">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v193-species="148"
        data-v193-layouts="59"
        data-v193-bosses="112"
        data-v193-guardians="42"
        data-v193-museum="42"
        data-v193-version="1.93.0"
        data-v193-chapters="4-5-6-5-5-7-10"
        data-v193-tg-cap="18"
        data-v193-perf="mesuree"
        data-v193-perf-median-605="11.5"
        data-v193-perf-median-608="14.9"
      >
        {V193_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v193-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>
              <Times text={feature.title} />
            </h3>
            <p>
              <Times text={feature.text} />
            </p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V193_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v193-shot={shot.id}>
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
              <span className="v137-shot__title">
                <Times text={shot.title} />
              </span>
              <span className="v137-shot__legend">
                <Times text={shot.legend} />
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.93">
        <a href="#espece-nasse" onClick={() => audio.click()}>
          LA NASSE — FICHE #espece-nasse <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-amorce" onClick={() => audio.click()}>
          L’AMORCE — FICHE #espece-amorce <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-contretemps" onClick={() => audio.click()}>
          LE CONTRETEMPS — FICHE #espece-contretemps <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-alternateur" onClick={() => audio.click()}>
          L’ALTERNATEUR — FICHE #gardien-alternateur <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-meurtriere" onClick={() => audio.click()}>
          LA MEURTIÈRE — FICHE #disposition-meurtriere <span aria-hidden="true">→</span>
        </a>
      </p>

      <p className="v151-lecture__links v188-shots__links" aria-label="Pages de lore liées à la passe 3D de la v1.93">
        <a href="#chapitres-3d" onClick={() => audio.click()}>
          VOIR AUSSI — LES 7 CHAPITRES EN 3D ({'#chapitres-3d'}) <span aria-hidden="true">→</span>
        </a>
        <a href="#especes-chapitres" onClick={() => audio.click()}>
          VOIR AUSSI — LES ESPÈCES PAR CHAPITRE ({'#especes-chapitres'}) <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV193Lecture />
    </section>
  );
}
