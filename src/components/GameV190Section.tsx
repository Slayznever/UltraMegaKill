import { V190_FEATURES, V190_SHOTS } from '../data/gameV190';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV190Lecture } from './GameV190Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '139', label: 'ESPÈCES', tone: 'gold' },
  { value: '39', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '56', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '109', label: 'BOSS (70 + 39)', tone: 'red' },
  { value: '39/39', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.90.0 : LE BÂILLANT, LA VRILLE et LE RENVOI (136 → 139 espèces), 39e gardien LE TAMPON en 2-04 LE GRAND LIVRE (musée 38/38 → 39/39, code coop 39), 56e disposition LE CHARIOT (3-03 et 3-07 ; LES STALLES reste à 5-06, LE RÉDUIT n’est plus imposé ni tiré par aucun niveau), passe visuelle légère, trois captures (v190-a, v190-b, v190-c). */
export function GameV190Section() {
  return (
    <section id="v190" className="guide-section v144 v188 v189 v190" aria-labelledby="v190-title">
      <SectionHead
        id="v190"
        kicker="LE JEU // VAGUE v1.90"
        title={
          <>
            LE BÂILLANT NE S’OUVRE QUE PENDANT LES 0,9 s DE SON CERCLE ; LA VRILLE ÉPARGNE QUI SE COLLE À ELLE À 2,0 m ; LE RENVOI NE TOMBE QUE SOUS UNE PARADE RENVOYÉE
            <br />
            <span className="is-blood">LE TAMPON FRAPPE DEUX FOIS AU MÊME POINT — DISQUE DE 2,2 m PUIS ANNEAU DE 4,6 m — ET LE CHARIOT BLOQUE LE CENTRE DE LA SALLE.</span>
          </>
        }
        intro="La v1.90.0 est un lot de contenu et une passe visuelle légère : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré, aucune lampe ni appel de dessin n’est ajouté. Trois espèces (136 → 139) : LE BÂILLANT (44 PV, 2,6 m/s, 0xffd27a) a une coquille fermée hors armement — tous les coups ricochent ; depuis 5 à 14 m il télégraphie 0,9 s un cercle ambre 0xffd27a de rayon fixe 3,0 m, sa coquille est ouverte pendant tout l’armement, puis 11 dégâts non parables dans le cercle et la coquille se referme ; LA VRILLE (50 PV, 2,7 m/s, 0x9be8c8) est une mécanique de position — disque vert d’eau 0x9be8c8 de 5,0 m au point verrouillé, 1,1 s, 13 dégâts, SAUF si tu es à 2,0 m ou moins de l’ennemi lui-même : le refuge est collé à elle ; LE RENVOI (42 PV, 2,7 m/s, 0xc8e0ff) a des plaques à réflexion — seul un projectile renvoyé par la parade (source « reflect », 12 dégâts par orbe renvoyé) le blesse, tout le reste ricoche ; il télégraphie 0,8 s un anneau bleu 0xc8e0ff de 2,4 m autour de lui (aucun dégât) puis tire un orbe lent parable (10 dégâts, 12 m/s). Un 39e gardien de salle, LE TAMPON (2-04 LE GRAND LIVRE, chapitre 2, niveau 13, 318 PV, type zone, soin +40 PV, code coop 39, musée 39/39) : coque fermée hors récupération, LE COUP DE TAMPON à deux temps qui se répondent — 1,2 s, disque central cuivre 0xffb050 de 2,2 m au point verrouillé, 15 dégâts dans le disque, puis anneau d’encre violet 0xb07cff de 2,2 à 4,6 m autour du même point, 0,55 s, 15 dégâts dans la bande ; dehors au premier temps, dash à l’intérieur avant le second ; frappe 0,35 s, récupération 1,6 s (dégâts ×1,5), recharge 2,2 à 3,0 s. Une 56e disposition, LE CHARIOT (3-03 LE CREUSET, ex-STALLES, et 3-07 LE MARTEAU, ex-RÉDUIT ; LES STALLES reste à 5-06, LE RÉDUIT n’est plus imposé ni tiré par aucun niveau : 7-09 porte LE TRÉPIED depuis la v1.86) : caisse de fonte 3,0 × 1,8 × 5,0 m, quatre roues 1,0 × 1,0 × 1,2 m, deux brancards 0,4 × 0,4 × 1,5 m, passages latéraux libres. Passe visuelle : rouille 0,85 → 0,92, balisage 0,70 → 0,78, braise 0,85 → 0,90 (reflets d’environnement). Trois captures : v190-a (LE BÂILLANT en 2-02 SALLE DES COMPTES), v190-b (LE TAMPON en 2-04 LE GRAND LIVRE), v190-c (LE CHARIOT en 3-07 LE MARTEAU)."
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.90">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v190-species="139"
        data-v190-layouts="56"
        data-v190-bosses="109"
        data-v190-guardians="39"
        data-v190-museum="39"
        data-v190-version="1.90.0"
        data-v190-chapters="4-5-5-5-5-6-9"
        data-v190-tg-cap="18"
        data-v190-perf="non-mesuree"
      >
        {V190_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v190-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V190_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v190-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.90">
        <a href="#espece-baillant" onClick={() => audio.click()}>
          LE BÂILLANT — FICHE #espece-baillant <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-vrille" onClick={() => audio.click()}>
          LA VRILLE — FICHE #espece-vrille <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-renvoi" onClick={() => audio.click()}>
          LE RENVOI — FICHE #espece-renvoi <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-tampon" onClick={() => audio.click()}>
          LE TAMPON — FICHE #gardien-tampon <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-chariot" onClick={() => audio.click()}>
          LE CHARIOT — FICHE #disposition-chariot <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV190Lecture />
    </section>
  );
}
