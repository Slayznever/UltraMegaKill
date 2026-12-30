import { V188_FEATURES, V188_SHOTS } from '../data/gameV188';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV188Lecture } from './GameV188Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '133', label: 'ESPÈCES', tone: 'gold' },
  { value: '37', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '54', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '107', label: 'BOSS (70 + 37)', tone: 'red' },
  { value: '37/37', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.88.0 : LE RÉPONS, LE DÉCLIC et L'AVANCE (130 → 133 espèces), 37e gardien LE MANDAT en 7-10 LA PORTE DE CUIVRE (musée 36/36 → 37/37, code coop 37), 54e disposition LE CADRAN (7-02 et 7-10 ; LE TRÉPIED reste à 7-09, LA CLEF reste à 7-07), passe visuelle du laiton patiné en ambiances 8, 9 et 10, trois captures (v188-a, v188-b, v188-c). */
export function GameV188Section() {
  return (
    <section id="v188" className="guide-section v144 v188" aria-labelledby="v188-title">
      <SectionHead
        id="v188"
        kicker="LE JEU // VAGUE v1.88"
        title={
          <>
            LE RÉPONS FRAPPE DEUX FOIS DANS LE MÊME CERCLE OR BLANC DE 3,0 m, À 0,95 s PUIS 0,55 s PLUS TARD ; LE CERCLE VERT D’EAU DU DÉCLIC SE PARE AU CORPS À CORPS (F) DÈS 0,6 s ; LE CERCLE CUIVRE ROUGE DE L’AVANCE SE VIDE DÈS UN SEUL COUP AU BUT
            <br />
            <span className="is-blood">LE MANDAT DRESSE TROIS CERCLES DORÉS DE 1,8 m QUI INVOQUENT DES L’AVANCE, LE CADRAN TOURNE HUIT BLOCS DE LAITON SUR 3,0 m — 133 ESPÈCES, 37 GARDIENS, 54 DISPOSITIONS, 107 BOSS.</span>
          </>
        }
        intro="La v1.88.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (130 → 133) : LE RÉPONS (47 PV, 2,9 m/s, 0xfff0c8) télégraphie 0,95 s un cercle or blanc 0xfff0c8 de rayon fixe 3,0 m sur ta position, frappe 13 dégâts non parables, puis le même cercle reprend 0,55 s au même point et frappe encore 13 dégâts ; LE DÉCLIC (50 PV, 2,8 m/s, 0xa8ffd8) garde 4 à 7 m et télégraphie 1,0 s un cercle vert d’eau 0xa8ffd8 de rayon fixe 3,0 m, PARABLE dès 0,6 s : un coup de mêlée (F) porté face à elle à moins de 3,6 m l’étourdit 2,4 s, lui coûte 8 PV et annule la frappe, sinon 14 dégâts non parables ; L’AVANCE (48 PV, 2,9 m/s, 0xff8a4a) télégraphie 0,95 s un cercle cuivre rouge 0xff8a4a de rayon fixe 3,0 m, qui ne fait 13 dégâts non parables que si tu es dedans ET qu’il n’a perdu aucun PV pendant l’armement — un seul coup au but vide le cercle. Un 37e gardien de salle, LE MANDAT (7-10 LA PORTE DE CUIVRE, chapitre 7 LA PORTE DE CUIVRE, niveau 69, 312 PV, type invocation, soin +40 PV, code coop 37, musée 37/37) : vulnérable à tout moment, une seule attaque, LE MANDAT (1,2 s, trois cercles 0xffb050 de 1,8 m — le point verrouillé et deux latéraux à 3,4 m sur la perpendiculaire ; chaque cercle vide invoque un L’AVANCE, deux serviteurs vivants au plus ; un cercle tenu est brisé ; aucun dégât direct ; frappe 0,35 s, récupération 1,2 s, recharge 2,0 à 2,6 s). Une 54e disposition, LE CADRAN (7-02 LES PASSAGES, ex-TRÉPIED, et 7-10 LA PORTE DE CUIVRE, ex-CLEF ; LE TRÉPIED reste à 7-09, LA CLEF reste à 7-07) : un tour de huit blocs de laiton de 1,2 m sur un rayon de 3,0 m, un moyeu de 1,0 × 1,1 × 1,0 m et une aiguille de 0,4 × 0,8 × 2,4 m vers le fond. Passe visuelle : dans les ambiances 8, 9 et 10, le laiton est tiré vers la patine 0x8fd8c0 de 10 / 14 / 20 % et devient un peu plus mat (rugosité +0,04 / +0,07 / +0,10, environnement ×0,94 / ×0,90 / ×0,86). Aucune mesure de trame n’est publiée pour la v1.88 : renvoi au relevé de la v1.80."
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.88">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v188-species="133"
        data-v188-layouts="54"
        data-v188-bosses="107"
        data-v188-guardians="37"
        data-v188-museum="37"
        data-v188-version="1.88.0"
        data-v188-chapters="4-4-5-5-5-6-8"
        data-v188-tg-cap="18"
        data-v188-perf="non-mesuree"
      >
        {V188_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v188-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V188_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v188-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.88">
        <a href="#espece-repons" onClick={() => audio.click()}>
          LE RÉPONS — FICHE #espece-repons <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-declic" onClick={() => audio.click()}>
          LE DÉCLIC — FICHE #espece-declic <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-avance" onClick={() => audio.click()}>
          L’AVANCE — FICHE #espece-avance <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-mandat" onClick={() => audio.click()}>
          LE MANDAT — FICHE #gardien-mandat <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-cadran" onClick={() => audio.click()}>
          LE CADRAN — FICHE #disposition-cadran <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV188Lecture />
    </section>
  );
}
