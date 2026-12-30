import { V194_FEATURES, V194_SHOTS } from '../data/gameV194';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { Times } from './Times';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '151', label: 'ESPÈCES', tone: 'gold' },
  { value: '43', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '60', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '113', label: 'BOSS (70 + 43)', tone: 'red' },
  { value: '43/43', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.94.0 : LA VIGIE, LA CENDRE et LE GUET-APENS (148 → 151 espèces, une par chapitre 1, 3 et 7), 43e gardien LE LAMPADAIRE en 1-10 LA VEILLE (musée 42/42 → 43/43, code coop 43), 60e disposition LE CÉNOTAPHE en 1-02 LES CENDRES et 1-10 LA VEILLE, passe d’arène 3D (sceau d’arène 0xffd27a au sol des 43 arènes), trois captures (v194-a, v194-b, v194-c). */
const V194_INTRO =
  "La v1.94.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (148 → 151), une par chapitre : LA VIGIE (149e, chapitre 1 LE PRÉLUDE, 44 PV, 2,6 m/s, 0x9fe8a0) télégraphie 1,25 s un disque 0x9fe8a0 de 3,6 m centré sur ta position au début de l’armement et ne frappe 16 dégâts que si tu es dedans ET que tu ne la regardes plus ; LA CENDRE (150e, chapitre 3 LA FOURNAISE, 50 PV, 2,0 m/s, 0xffb070) télégraphie 1,1 s un disque 0xffb070 de 3,8 m qui s’éteint sans blesser, puis la frappe de 17 dégâts tombe 0,5 s plus tard au même endroit ; LE GUET-APENS (151e, chapitre 7 LA PORTE DE CUIVRE, 54 PV, 3,1 m/s, 0xffe0b0) télégraphie 1,35 s un disque 0xffe0b0 de 3,8 m et ne frappe 18 dégâts que si tu es dedans ET que la ligne de vue est coupée. Un 43e gardien de salle, LE LAMPADAIRE (« La lampe de la Veille », 1-10 LA VEILLE, 310 PV, type zone, soin +40 PV, code coop 43), alterne LA COULURE (couronne 0xffe0a0 de 2,4 à 5,0 m autour du point verrouillé, 1,1 s, 14 dégâts dans la couronne) et LA FLAMBE (disque 0xffb050 de 3,2 m autour de lui, 0,9 s, 12 dégâts) ; après chacune il récupère 1,5 s (dégâts ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m). La répartition des gardiens passe de 4/5/6/5/5/7/10 à 5/5/6/5/5/7/10 et le total de 112 à 113 boss (70 de niveau + 43 de salle). Une 60e disposition, LE CÉNOTAPHE (tombeau central bas, deux stèles et deux dés de coin derrière la herse), remplace LE DÉDALE en 1-02 LES CENDRES et LA DIAGONALE en 1-10 LA VEILLE (LE DÉDALE reste en 2-06, LA DIAGONALE reste en 4-10). Enfin la passe d’arène 3D ajoute un seul décor commun aux 43 arènes de gardien de salle : le sceau d’arène 0xffd27a, carré doré de 7,0 m de côté tracé au sol.";

export function GameV194Section() {
  return (
    <section id="v194" className="guide-section v144 v188 v189 v190 v191 v192 v193 v194" aria-labelledby="v194-title">
      <SectionHead
        id="v194"
        kicker="LE JEU // VAGUE v1.94"
        title={
          <>
            LA VIGIE NE FRAPPE QUE DANS TON DOS ; LA CENDRE ÉTEINT SON DISQUE AVANT DE FRAPPER ; LE GUET-APENS NE FRAPPE QUE SI TU TE CACHES
            <br />
            <span className="is-blood">LE LAMPADAIRE ALTERNE COURONNE 2,4 → 5,0 m ET DISQUE 3,2 m PUIS RÉCUPÈRE 1,5 s ; LE CÉNOTAPHE SE DRESSE DERRIÈRE LA HERSE ET LES 43 ARÈNES GAGNENT LEUR SCEAU DORÉ.</span>
          </>
        }
        intro={<Times text={V194_INTRO} />}
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.94">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v194-species="151"
        data-v194-layouts="60"
        data-v194-bosses="113"
        data-v194-guardians="43"
        data-v194-museum="43"
        data-v194-version="1.94.0"
        data-v194-chapters="5-5-6-5-5-7-10"
        data-v194-perf="mesuree"
        data-v194-perf-median-608="30.3"
      >
        {V194_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v194-feature={feature.num}>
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
        {V194_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v194-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.94">
        <a href="#v193" onClick={() => audio.click()}>
          VAGUE PRÉCÉDENTE — v1.93 (#v193) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v194" onClick={() => audio.click()}>
          JOURNAL DE JEU v1.94 — #design-v194 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
