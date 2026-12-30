import { V191_FEATURES, V191_SHOTS } from '../data/gameV191';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV191Lecture } from './GameV191Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '142', label: 'ESPÈCES', tone: 'gold' },
  { value: '40', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '57', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '110', label: 'BOSS (70 + 40)', tone: 'red' },
  { value: '40/40', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.91.0 : LE RÂLE, L’UNIQUE et LE LAMINOIR (139 → 142 espèces, une par chapitre 4, 5 et 6), 40e gardien LA TUYÈRE en 3-10 CŒUR DU FOUR (musée 39/39 → 40/40, code coop 40), 57e disposition LA VOIE en 3-02 LES BRAISES (L’AMPHITHÉÂTRE reste à 2-05), passe visuelle légère, trois captures (v191-a, v191-b, v191-c). */
export function GameV191Section() {
  return (
    <section id="v191" className="guide-section v144 v188 v189 v190 v191" aria-labelledby="v191-title">
      <SectionHead
        id="v191"
        kicker="LE JEU // VAGUE v1.91"
        title={
          <>
            LE RÂLE RE-VERROUILLE SON DISQUE À CHAQUE FRAPPE, TROIS FOIS DE SUITE ; L’UNIQUE NE FRAPPE QUE S’IL EST SEUL ; LE LAMINOIR VERROUILLE UN CÔNE DE 7,0 m
            <br />
            <span className="is-blood">LA TUYÈRE CÔNE PUIS TROIS ORBES PARABLES, ET LA VOIE POSE SON WAGONNET AU CENTRE DE 3-02.</span>
          </>
        }
        intro="La v1.91.0 est un lot de contenu et une passe visuelle légère : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré, aucune lampe ni appel de dessin n’est ajouté hors de la nouvelle salle. Trois espèces (139 → 142), une par chapitre : LE RÂLE (140e, chapitre 4 L’ABÎME, 46 PV, 2,8 m/s, 0x9a8cff) enchaîne trois frappes de 0,6 s ; chaque disque 0x9a8cff de 3,0 m est re-verrouillé sur ta position au début de sa propre frappe, 10 dégâts non parables à la fin de chacune, frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s. L’UNIQUE (141e, chapitre 5 LE PANTHÉON, 48 PV, 2,6 m/s, 0xffb8d8) télégraphie 1,0 s un disque 0xffb8d8 de 3,0 m qui ne frappe 13 dégâts que s’il est seul : aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui. LE LAMINOIR (142e, chapitre 6 LA MACHINE-MONDE, 52 PV, 2,9 m/s, 0x8cf0c0) verrouille la direction vers ta position et télégraphie 1,0 s un cône 0x8cf0c0 de 7,0 m et 60° : 13 dégâts non parables dans le cône, sûr derrière ou sur les côtés. Un 40e gardien de salle, LA TUYÈRE (3-10 CŒUR DU FOUR, chapitre 3, niveau 29, 320 PV, type zone, soin +40 PV, code coop 40, musée 40/40) : coque fermée hors récupération, LE JET DE TUYÈRE à deux temps — 1,2 s, cône 0xff9a40 de 6,5 m et 60° dans la direction verrouillée, 15 dégâts dans le cône, puis 0,55 s d’armement et trois orbes parables 0xffb050 (8 dégâts chacune, 14 m/s) en éventail ; frappe 0,35 s, récupération 1,4 s (dégâts ×1,5), recharge 2,0 à 2,8 s. Une 57e disposition, LA VOIE (3-02 LES BRAISES, ex-AMPHITHÉÂTRE, qui reste à 2-05 ARCHIVES FROIDES) : wagonnet de fonte 2,4 × 1,4 × 3,4 m au centre, quatre roues 0,9 × 0,9 × 0,9 m à x ± 1,7 m, deux rails 0,3 × 0,12 × 1,56 m, sept blocs, passages latéraux de 3,35 m. Passe visuelle : acier 1,32 → 1,36, carrelage d’acier 1,25 → 1,30 (reflets d’environnement), lampe pulsée de cuivre de LA VOIE. Trois captures : v191-a (LE RÂLE en 4-03 LE LAC NOIR, son disque hors cadre), v191-b (LA TUYÈRE en 3-10 CŒUR DU FOUR, cône et orbes hors cadre), v191-c (LA VOIE en 3-02 LES BRAISES)."
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.91">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v191-species="142"
        data-v191-layouts="57"
        data-v191-bosses="110"
        data-v191-guardians="40"
        data-v191-museum="40"
        data-v191-version="1.91.0"
        data-v191-chapters="4-5-6-5-5-6-9"
        data-v191-tg-cap="18"
        data-v191-perf="non-mesuree"
      >
        {V191_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v191-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V191_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v191-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.91">
        <a href="#espece-rale" onClick={() => audio.click()}>
          LE RÂLE — FICHE #espece-rale <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-unique" onClick={() => audio.click()}>
          L’UNIQUE — FICHE #espece-unique <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-laminoir" onClick={() => audio.click()}>
          LE LAMINOIR — FICHE #espece-laminoir <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-tuyere" onClick={() => audio.click()}>
          LA TUYÈRE — FICHE #gardien-tuyere <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-voie" onClick={() => audio.click()}>
          LA VOIE — FICHE #disposition-voie <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV191Lecture />
    </section>
  );
}
