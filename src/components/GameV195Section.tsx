import { V195_FEATURES, V195_SHOTS } from '../data/gameV195';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { Times } from './Times';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '154', label: 'ESPÈCES', tone: 'gold' },
  { value: '44', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '61', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '114', label: 'BOSS (70 + 44)', tone: 'red' },
  { value: '44/44', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.95.0 : LE COFFRE, LE GLAS et LE PANTHÉON (151 → 154 espèces, une par chapitre 2, 4 et 5), 44e gardien LE REMOUS en 4-09 LA DERNIÈRE PORTE (musée 43/43 → 44/44, code coop 44), 61e disposition LE CHANDELIER en 3-08 SCORIES et 5-04 LA NEF BLANCHE, passe d’arène (deux braseros allumés aux angles opposés du carré de 7,0 m dans les 44 arènes de gardien), trois captures (v195-a, v195-b, v195-c). */
const V195_INTRO =
  "La v1.95.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (151 → 154), une par chapitre : LE COFFRE (152e, chapitre 2 LE COFFRE, 48 PV, 2,3 m/s, 0x5ac8ff) télégraphie 1,4 s un disque 0x5ac8ff de 3,4 m centré sur ta position au début de l’armement et frappe 15 dégâts, sauf si tu brises le disque pendant l’armement d’un tir dont le regard pointe son centre à 12° près, à 16 m au plus ; LE GLAS (153e, chapitre 4 L’ABÎME, 46 PV, 2,2 m/s, 0xc0a0ff) télégraphie 1,25 s un losange 0xc0a0ff de 5,4 m de diagonale (2,7 m sur chaque axe) et frappe 16 dégâts dans le losange : les coins du carré de 5,4 m sont sûrs ; LE PANTHÉON (154e, chapitre 5 LE PANTHÉON, 56 PV, 2,6 m/s, 0xffe08a) télégraphie 1,3 s un disque 0xffe08a de 4,0 m et frappe 16 dégâts, sauf au joueur en glissade au moment de la frappe : l’onde passe au-dessus de lui. Un 44e gardien de salle, LE REMOUS (« Le tourbillon de la Dernière Porte », 4-09 LA DERNIÈRE PORTE, 300 PV, type zone, soin +40 PV, code coop 44), alterne LA NOYADE (disque 0x7a4cd8 de 4,2 m au point verrouillé, 1,3 s, 16 dégâts) et LE REMOUS (disque 0xb46cff de 3,6 m autour de lui, 1,0 s, 13 dégâts) ; après chacune il récupère 1,4 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m). La répartition des gardiens passe de 5/5/6/5/5/7/10 à 5/5/6/6/5/7/10 et le total de 113 à 114 boss (70 de niveau + 44 de salle). Une 61e disposition, LE CHANDELIER (fût central 1,2 × 2,6 × 1,2 m et deux coupes basses 2,0 × 0,9 × 2,0 m derrière la herse), remplace LA NEF en 3-08 SCORIES et LA ROTONDE en 5-04 LA NEF BLANCHE (LA NEF reste en 1-04, LA ROTONDE reste en 5-08). Enfin la passe d’arène 3D ajoute un seul décor commun aux 44 arènes de gardien de salle : deux braseros allumés aux deux angles opposés du carré de 7,0 m.";

export function GameV195Section() {
  return (
    <section id="v195" className="guide-section v144 v188 v189 v190 v191 v192 v193 v194 v195" aria-labelledby="v195-title">
      <SectionHead
        id="v195"
        kicker="LE JEU // VAGUE v1.95"
        title={
          <>
            LE COFFRE NE FRAPPE QUE SI TU NE BRISES PAS SON DISQUE ; LE GLAS NE FRAPPE QUE DANS SON LOSANGE ; LE PANTHÉON PASSE AU-DESSUS DE TA GLISSADE
            <br />
            <span className="is-blood">LE REMOUS ALTERNE DISQUE 4,2 m AU POINT VERROUILLÉ ET DISQUE 3,6 m AUTOUR DE LUI ; LE CHANDELIER SE DRESSE DERRIÈRE LA HERSE ET LES 44 ARÈNES GAGNENT DEUX BRASEROS ALLUMÉS.</span>
          </>
        }
        intro={<Times text={V195_INTRO} />}
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.95">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v195-species="154"
        data-v195-layouts="61"
        data-v195-bosses="114"
        data-v195-guardians="44"
        data-v195-museum="44"
        data-v195-version="1.95.0"
        data-v195-chapters="5-5-6-6-5-7-10"
        data-v195-perf="mesuree"
        data-v195-perf-median="31.8"
      >
        {V195_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v195-feature={feature.num}>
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
        {V195_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v195-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.95">
        <a href="#v194" onClick={() => audio.click()}>
          VAGUE PRÉCÉDENTE — v1.94 (#v194) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v195" onClick={() => audio.click()}>
          JOURNAL DE JEU v1.95 — #design-v195 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
