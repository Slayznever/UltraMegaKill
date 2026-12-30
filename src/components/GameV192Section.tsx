import { V192_FEATURES, V192_SHOTS } from '../data/gameV192';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV192Lecture } from './GameV192Lecture';
import { Times } from './Times';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '145', label: 'ESPÈCES', tone: 'gold' },
  { value: '41', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '58', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '111', label: 'BOSS (70 + 41)', tone: 'red' },
  { value: '41/41', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.92.0 : LA GUEUSE, LE CARREAU et LE BLINDEUR (142 → 145 espèces, une par chapitre 4, 5 et 6), 41e gardien LE HUBLOT en 7-01 LE SEUIL DE CUIVRE (musée 40/40 → 41/41, code coop 41), 58e disposition LA BASCULE en 7-04 LE PONT DE LAMES (LES CONDUITES restent en 6-03), passe visuelle légère, trois captures (v192-a, v192-b, v192-c). */
const V192_INTRO = "La v1.92.0 est un lot de contenu et une passe visuelle légère : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré, aucune lampe ni appel de dessin n’est ajouté hors de la nouvelle salle. Trois espèces (142 → 145), une par chapitre : LA GUEUSE (143e, chapitre 4 L’ABÎME, 54 PV, 2,2 m/s, 0xd8bc78) télégraphie 1,4 s (anneau 0xd8bc78 de 2,0 m à ses pieds) puis tire une grosse orbe 0xd8c890 (échelle 2,0, NON parable) à 8,5 m/s vers la position de la cible à cet instant : 20 dégâts ; frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s. LE CARREAU (144e, chapitre 5 LE PANTHÉON, 50 PV, 2,4 m/s, 0xfff4d0) télégraphie 1,2 s un cadre CARRÉ 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m) centré sur la position verrouillée au début de l’armement : 16 dégâts non parables dans le carré (|Δx| ≤ 2,3 m et |Δz| ≤ 2,3 m, |Δy| < 2,6 m), 0 dehors ; frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s ; le télégraphe est un cadre carré au sol, jamais un cercle. LE BLINDEUR (145e, chapitre 6 LA MACHINE-MONDE, 44 PV, 2,7 m/s, 0x58d8f0) ne vise jamais le joueur : il télégraphie 0,8 s (anneau 0x9ae8ff de 3,0 m à ses pieds) puis donne un bouclier temporaire (champ renfort) de 18 points pendant 8,0 s à trois alliés ordinaires au plus dans 6,5 m ; frappe 0,35 s, recharge 5,0 à 6,2 s. Les trois entrent dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16) et sont forcées dans quatre niveaux de leur chapitre. Un 41e gardien de salle, LE HUBLOT (7-01 LE SEUIL DE CUIVRE, chapitre 7 LA PORTE DE CUIVRE, niveau 60, 320 PV, type zone — zone et tir —, soin +40 PV, code coop 41, musée 41/41) : hors récupération, tous les coups sont absorbés par la fenêtre (hublot, 70 points) ; à zéro elle se brise et la coque s’ouvre 1,8 s (dégâts ×1,5), puis la fenêtre se reforme à 70 points. Deux attaques en alternance : LA PLAQUE DE CUIVRE — 1,2 s, cadre carré 0xffc070 de 4,4 m de côté (demi-côté 2,2 m) centré sur la position verrouillée, 16 dégâts dans le carré ; LE JET DE BRAISES — 0,6 s d’armement puis trois orbes parables 0xffc070 (8 dégâts chacune, 12 m/s) en éventail ; frappe 0,35 s, recharge 2,0 à 2,8 s. Une 58e disposition, LA BASCULE (7-04 LE PONT DE LAMES, ex-CONDUITES, qui restent en 6-03 LA CHAUDIÈRE) : fléau 1,8 × 2,6 × 5,2 m au centre, deux contrepoids 1,3 × 1,5 × 1,5 m en diagonale, plateau bas 3,4 × 0,55 × 1,3 m, quatre blocs, circulation en S. Passe visuelle : laiton 1,45 → 1,50, deux liserés de cuivre sur les flancs de la caisse de LA VOIE (3-02), halos et lumières des trois nouvelles espèces, de LE HUBLOT et de LA BASCULE. Trois captures : v192-a (LE CARREAU en 5-04 LA NEF BLANCHE), v192-b (LE HUBLOT en 7-01 LE SEUIL DE CUIVRE), v192-c (LA BASCULE en 7-04 LE PONT DE LAMES).";

export function GameV192Section() {
  return (
    <section id="v192" className="guide-section v144 v188 v189 v190 v191 v192" aria-labelledby="v192-title">
      <SectionHead
        id="v192"
        kicker="LE JEU // VAGUE v1.92"
        title={
          <>
            LA GUEUSE LANCE UNE ORBE LENTE ET LOURDE QUE LA PARADE NE RENVOIE PAS ; LE CARREAU DESSINE UN CADRE CARRÉ DE 4,6 m, PAS UN CERCLE ; LE BLINDEUR POSE UN BOUCLIER DE 18 POINTS
            <br />
            <span className="is-blood">LE HUBLOT CASSE SA FENÊTRE DE 70 POINTS POUR S’OUVRIR 1,8 s, ET LA BASCULE DRESSE FLÉAU, CONTREPOIDS ET PLATEAU EN 7-04.</span>
          </>
        }
        intro={<Times text={V192_INTRO} />}
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.92">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v192-species="145"
        data-v192-layouts="58"
        data-v192-bosses="111"
        data-v192-guardians="41"
        data-v192-museum="41"
        data-v192-version="1.92.0"
        data-v192-chapters="4-5-6-5-5-6-10"
        data-v192-tg-cap="18"
        data-v192-perf="non-mesuree"
      >
        {V192_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v192-feature={feature.num}>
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
        {V192_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v192-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.92">
        <a href="#espece-gueuse" onClick={() => audio.click()}>
          LA GUEUSE — FICHE #espece-gueuse <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-carreau" onClick={() => audio.click()}>
          LE CARREAU — FICHE #espece-carreau <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-blinde" onClick={() => audio.click()}>
          LE BLINDEUR — FICHE #espece-blinde <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-hublot" onClick={() => audio.click()}>
          LE HUBLOT — FICHE #gardien-hublot <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-bascule" onClick={() => audio.click()}>
          LA BASCULE — FICHE #disposition-bascule <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV192Lecture />
    </section>
  );
}
