import { V186_FEATURES, V186_SHOTS } from '../data/gameV186';
import { SectionHead } from './ui';
import { GameV186Lecture } from './GameV186Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '127', label: 'ESPÈCES', tone: 'red' },
  { value: '35', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '52', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '105', label: 'BOSS (70 + 35)', tone: 'gold' },
  { value: '35/35', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.86.0 : LA POIGNE, LE PALET et LA NOURRICE (124 → 127 espèces), 35e gardien LE LOQUET en 7-09 LE GRAND PASSAGE (musée 34/34 → 35/35, code coop 35), 52e disposition LE TRÉPIED (7-02 et 7-09 ; L'ENCLUME reste à 2-07, LE RÉDUIT reste à 3-07), passe visuelle (carte d'ombre 3072 en ambiances 8 à 11 en qualité haute, lampe d'extrémité du COULOIR CENTRAL), trois captures (v186-a, v186-b, v186-c). */
export function GameV186Section() {
  return (
    <section id="v186" className="guide-section v144 v186" aria-labelledby="v186-title">
      <SectionHead
        id="v186"
        kicker="LE JEU // VAGUE v1.86"
        title={
          <>
            LA POIGNE FRAPPE 13 DÉGÂTS DANS SON CERCLE ROUGE DE 2,8 m SEULEMENT SI TU ES AUSSI DANS SON ARC FRONTAL DE 130° ; LE PALET NE PART QUE SI TU RESTES DANS SON CERCLE VERT ; LA NOURRICE SOIGNE +20 PV ET FRAPPE 14 DÉGÂTS DANS SON CERCLE ROSE
            <br />
            <span className="is-blood">LE LOQUET FAIT TOURNER QUATRE DISQUES DE CUIVRE DE 2,0 m SOUS COQUE FERMÉE, LE TRÉPIED DRESSE DEUX BLOCS BAS ET UN BLOC HAUT AUTOUR D’UNE ALLÉE LIBRE DE 4,2 m — 127 ESPÈCES, 35 GARDIENS, 52 DISPOSITIONS.</span>
          </>
        }
        intro="La v1.86.0 est un lot de contenu et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (124 → 127), toutes à mécanique conditionnelle : LA POIGNE (50 PV, 3,2 m/s, 0xff2e2e) télégraphie 1,0 s un cercle rouge 0xff2e2e de rayon fixe 2,8 m centré sur elle et inflige 13 dégâts seulement si tu es dans le cercle ET dans son arc frontal de 130° (elle ne se retourne pas pendant l’armement) ; LE PALET (46 PV, 2,9 m/s, 0x8aff3a) télégraphie 1,05 s un cercle vert 0x8aff3a de rayon fixe 2,8 m posé sur ta position et, si tu y es encore, lance un palet lent (5,0 m/s, 14 dégâts, parable) ; LA NOURRICE (48 PV, 2,9 m/s, 0xff8fd0) soigne l’allié ordinaire blessé le plus proche (+20 PV, portée 10,0 m) après 1,0 s et le cercle rose 0xff8fd0 de 3,0 m posé sur cet allié fait 14 dégâts. Un 35e gardien de salle, LE LOQUET (7-09 LE GRAND PASSAGE, chapitre 7 LA PORTE DE CUIVRE, niveau 68, 322 PV, type zone, soin +40 PV, code coop 35, musée 35/35) : coque fermée, invulnérable hors récupération, et une seule attaque, LE TOUR DE CLEF (1,2 s, quatre disques de cuivre 0xffb050 de 2,0 m dont les centres tournent en orbite à 5,0 m, un quart de tour en 1,2 s ; 15 dégâts dans un disque ; le centre à 3,0 m ou moins et l’extérieur au-delà de 7,0 m sont sûrs) ; récupération 1,5 s (seule fenêtre de dégâts, anneau doré 1,5 à 2,5 m), recharge 1,5 à 2,0 s. Une 52e disposition, LE TRÉPIED (7-02 LES PASSAGES, ex-ENCLUME, et 7-09 LE GRAND PASSAGE, ex-RÉDUIT ; L’ENCLUME reste à 2-07, LE RÉDUIT reste à 3-07) : deux blocs bas de 2,6 m de côté et 1,2 m de haut à x ± 3,4 m, un bloc haut de 3,4 × 2,4 × 3,0 m au fond, allée centrale libre de 4,2 m. Passe visuelle : carte d’ombre 3072 au lieu de 2048 dans les ambiances 8 à 11, en qualité haute seulement, et une lampe d’extrémité dans l’axe du COULOIR CENTRAL. Aucune mesure de trame n’est publiée pour la v1.86 : le dernier relevé réel reste celui de la v1.80."
        tag="FAIT"
      />

      <ul className="v186-keynums" aria-label="Les chiffres clés de la v1.86">
        {KEY_NUMBERS.map((item) => (
          <li className={`v186-keynum v186-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v186-species="127"
        data-v186-layouts="52"
        data-v186-bosses="105"
        data-v186-guardians="35"
        data-v186-museum="35"
        data-v186-version="1.86.0"
        data-v186-chapters="4-4-5-5-5-6-6"
        data-v186-tg-cap="18"
        data-v186-perf="non-mesuree"
      >
        {V186_FEATURES.map((feature) => (
          <article className="v137-card v186-card" key={feature.num} data-v186-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V186_SHOTS.map((shot) => (
          <figure className="v137-shot v186-shot" key={shot.id} data-v186-shot={shot.id}>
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

      <GameV186Lecture />
    </section>
  );
}
