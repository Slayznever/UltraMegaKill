import { V189_FEATURES, V189_SHOTS } from '../data/gameV189';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { GameV189Lecture } from './GameV189Lecture';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '136', label: 'ESPÈCES', tone: 'gold' },
  { value: '38', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '55', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '108', label: 'BOSS (70 + 38)', tone: 'red' },
  { value: '38/38', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.89.0 : L'ÉTEINT, LE REVENANT et LE CALQUE (133 → 136 espèces), 38e gardien LA GÂCHETTE en 7-02 LES PASSAGES (musée 37/37 → 38/38, code coop 38), 55e disposition LA PASSERELLE (5-10 et 6-08 ; LE TIRE-BOUCHON reste à 3-10, LE CIRQUE reste à 4-03), correctifs coop (TISSERAND, ENRAYEUR, DÉDOUBLÉ gen), passe visuelle, trois captures (v189-a, v189-b, v189-c). */
export function GameV189Section() {
  return (
    <section id="v189" className="guide-section v144 v188 v189" aria-labelledby="v189-title">
      <SectionHead
        id="v189"
        kicker="LE JEU // VAGUE v1.89"
        title={
          <>
            LA COQUE DE L’ÉTEINT NE TOMBE QUE QUAND SA SALLE S’ÉTEINT 5,0 s ; LE REVENANT SE RELÈVE UNE FOIS À PV PLEINS SI TU NE L’ACHÈVES PAS À GENOU ; LE CALQUE TIRE DES ORBES COPIES DE TA DERNIÈRE ARME
            <br />
            <span className="is-blood">LA GÂCHETTE BLOQUE SA DÉTENTE SI TU TIENS SON CLIQUET DE 1,8 m, LA PASSERELLE BORDE L’ALLÉE DE 4,3 m — 136 ESPÈCES, 38 GARDIENS, 55 DISPOSITIONS, 108 BOSS.</span>
          </>
        }
        intro="La v1.89.0 est un lot de contenu, de correctifs coop et une passe visuelle : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (133 → 136) : L’ÉTEINT (52 PV, 2,9 m/s, 0x7c6cff) télégraphie 1,0 s un cercle indigo 0x7c6cff de rayon fixe 3,0 m qui fait 12 dégâts non parables puis éteint la salle 5,0 s — sa coque de lumière renvoie tous les coups tant que la salle est éclairée, il n’est vulnérable que dans le noir ; LE REVENANT (50 PV, 2,9 m/s, 0xfff0a8) télégraphie 1,0 s un cercle or pâle 0xfff0a8 de 3,0 m (13 dégâts) et son premier coup mortel le met à genoux 2,5 s à 1 PV : un coup au but l’achève, sinon il se relève à PV pleins une seule fois ; LE CALQUE (46 PV, 2,9 m/s, 0xd0a0ff) télégraphie 1,0 s un anneau 0xd0a0ff de 2,4 m sur lui (aucun dégât) puis tire des orbes parables copies de ta dernière famille d’arme (REVOLVER 10, SHOTGUN 5 × 3, NAILGUN 4 × 2, RAIL 16, ROCKET 12, ARC 6 × 3, COPPER 9, BRAS 12). Un 38e gardien de salle, LA GÂCHETTE (7-02 LES PASSAGES, chapitre 7, niveau 61, 324 PV, type zone, soin +40 PV, code coop 38, musée 38/38) : coque fermée hors récupération, LE COUP DE GÂCHETTE (1,2 s, grand disque cuivre 0xffc070 de 4,6 m au point verrouillé et cliquet vert d’eau 0x8ce8d0 de 1,8 m à 4,0 m du gardien) — une cible dans le cliquet bloque la détente (0 dégât, coque ouverte 2,4 s), sinon 16 dégâts et coque ouverte 1,5 s (dégâts ×1,5), frappe 0,35 s, recharge 2,2 à 3,0 s. Une 55e disposition, LA PASSERELLE (5-10 L’ŒIL DE DIEU, ex-TIRE-BOUCHON, et 6-08 LA DYNAMO, ex-CIRQUE ; LE TIRE-BOUCHON reste à 3-10, LE CIRQUE reste à 4-03). Correctifs coop : le fil du TISSERAND et L’ENRAYEUR ralentissent aussi le coéquipier (champs gw et gg), la copie du DÉDOUBLÉ envoie son gen. Passe visuelle : acier, grille, béton et marbre plus réfléchissants, silhouettes ×1,28 en ambiances 8 à 11, barre de boss avec reflet, et le commentaire des ambiances v1.88 renommé. Trois captures : v189-a, v189-b, v189-c."
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.89">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v189-species="136"
        data-v189-layouts="55"
        data-v189-bosses="108"
        data-v189-guardians="38"
        data-v189-museum="38"
        data-v189-version="1.89.0"
        data-v189-chapters="4-4-5-5-5-6-9"
        data-v189-tg-cap="18"
        data-v189-perf="non-mesuree"
      >
        {V189_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v189-feature={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

      <div className="v137-shots">
        {V189_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v189-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.89">
        <a href="#espece-eteint" onClick={() => audio.click()}>
          L’ÉTEINT — FICHE #espece-eteint <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-revenant" onClick={() => audio.click()}>
          LE REVENANT — FICHE #espece-revenant <span aria-hidden="true">→</span>
        </a>
        <a href="#espece-calque" onClick={() => audio.click()}>
          LE CALQUE — FICHE #espece-calque <span aria-hidden="true">→</span>
        </a>
        <a href="#gardien-gachette" onClick={() => audio.click()}>
          LA GÂCHETTE — FICHE #gardien-gachette <span aria-hidden="true">→</span>
        </a>
        <a href="#disposition-passerelle" onClick={() => audio.click()}>
          LA PASSERELLE — FICHE #disposition-passerelle <span aria-hidden="true">→</span>
        </a>
      </p>

      <GameV189Lecture />
    </section>
  );
}
