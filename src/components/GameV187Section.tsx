import { V187_FEATURES, V187_SHOTS } from '../data/gameV187';
import { SectionHead } from './ui';
import { GameV187Lecture } from './GameV187Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '130', label: 'ESPÈCES', tone: 'gold' },
  { value: '36', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '53', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '106', label: 'BOSS (70 + 36)', tone: 'red' },
  { value: '36/36', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.87.0 : LE FARAUD, LA BIELLE et LE COULIS (127 → 130 espèces), 36e gardien LE PIGNON en 7-07 LE LABYRINTHE D'ÉTAIN (musée 35/35 → 36/36, code coop 36), 53e disposition LA CLEF (7-07 et 7-10 ; LE CARREFOUR reste à 6-05, LE CROISILLON reste à 5-09), seuil de gardien devant la herse des 36 salles à gardien, trois captures (v187-a, v187-b, v187-c). */
export function GameV187Section() {
  return (
    <section id="v187" className="guide-section v144 v187" aria-labelledby="v187-title">
      <SectionHead
        id="v187"
        kicker="LE JEU // VAGUE v1.87"
        title={
          <>
            LE FARAUD NE FRAPPE 13 DÉGÂTS DANS SON CERCLE OR DE 3,0 m QUE SI TU ES INTACT ; LE CERCLE BLEU ACIER DE LA BIELLE SE FEND EN DEUX DISQUES QUI FILENT LE LONG DE L’AXE ; LE TRAIT LATÉRAL DU COULIS BARRE LA SALLE DE ONZE DISQUES
            <br />
            <span className="is-blood">LE PIGNON FAIT TOURNER SIX DISQUES DE CUIVRE DE 1,3 m SUR UN ANNEAU DE 3,6 m AUTOUR DE TOI, LA CLEF DRESSE SEPT BLOCS DE LAITON — 130 ESPÈCES, 36 GARDIENS, 53 DISPOSITIONS, 106 BOSS.</span>
          </>
        }
        intro="La v1.87.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (127 → 130) : LE FARAUD (45 PV, 2,9 m/s, 0xffd23a) télégraphie 1,0 s un cercle or 0xffd23a de rayon fixe 3,0 m sur ta position et inflige 13 dégâts seulement si tu es encore dans le cercle ET que tu n’as aucune blessure — tous tes PV pleins ; LA BIELLE (52 PV, 2,8 m/s, 0x6ab8ff) télégraphie 1,0 s un cercle bleu acier 0x6ab8ff de rayon fixe 3,0 m, puis le cercle se fend en deux disques de 1,4 m qui filent de part et d’autre le long de l’axe à 10,0 m/s sur 6,0 m en 0,6 s (14 dégâts non parables au premier contact) ; LE COULIS (49 PV, 2,9 m/s, 0xf0f0ff) télégraphie 1,0 s un trait latéral de onze disques 0xf0f0ff de 1,0 m espacés de 1,8 m, en travers de la salle à ta hauteur (13 dégâts non parables dans la bande : avance ou recule d’un pas). Un 36e gardien de salle, LE PIGNON (7-07 LE LABYRINTHE D’ÉTAIN, chapitre 7 LA PORTE DE CUIVRE, niveau 66, 318 PV, type zone, soin +40 PV, code coop 36, musée 36/36) : vulnérable à tout moment, une seule attaque, LA ROUE DENTÉE (1,2 s, six disques de cuivre 0xffc070 de 1,3 m dont les centres sont sur un anneau de 3,6 m autour du point verrouillé, 60° en 1,2 s ; 14 dégâts dans un disque ; le centre à 2,3 m ou moins et l’extérieur au-delà de 4,9 m sont sûrs), récupération 1,3 s, recharge 1,6 à 2,2 s. Une 53e disposition, LA CLEF (7-07 LE LABYRINTHE D’ÉTAIN, ex-CARREFOUR, et 7-10 LA PORTE DE CUIVRE, ex-CROISILLON ; LE CARREFOUR reste à 6-05, LE CROISILLON reste à 5-09 ; LE TRÉPIED reste en 7-02 et 7-09, LE CHAS reste en 7-08) : sept blocs solides de laiton — tige de 1,2 × 1,6 × min(4,6 ; 0,16 l) m, anneau au fond, deux dents. Passe visuelle : un seuil de gardien devant la herse des 36 salles à gardien (deux bandes au sol, deux montants sur les parois, un halo, teintés par l’ambiance, sans lampe dynamique). Aucune mesure de trame n’est publiée pour la v1.87 : le dernier relevé réel reste celui de la v1.80."
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.87">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v187-species="130"
        data-v187-layouts="53"
        data-v187-bosses="106"
        data-v187-guardians="36"
        data-v187-museum="36"
        data-v187-version="1.87.0"
        data-v187-chapters="4-4-5-5-5-6-7"
        data-v187-tg-cap="18"
        data-v187-perf="non-mesuree"
      >
        {V187_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v187-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V187_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v187-shot={shot.id}>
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

      <GameV187Lecture />
    </section>
  );
}
