import { V196_FEATURES, V196_SHOTS } from '../data/gameV196';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';
import { Times } from './Times';

const KEY_NUMBERS: { value: string; label: string; tone: string }[] = [
  { value: '157', label: 'ESPÈCES', tone: 'gold' },
  { value: '45', label: 'GARDIENS DE SALLE', tone: 'copper' },
  { value: '62', label: 'DISPOSITIONS', tone: 'patina' },
  { value: '115', label: 'BOSS (70 + 45)', tone: 'red' },
  { value: '45/45', label: 'MUSÉE', tone: 'ivory' },
];

/** v1.96.0 : LA PERSIENNE, LA MONTÉE et LE SIFFLET (154 → 157 espèces, chapitres 1, 5 et 6), 45e gardien LE CIBOIRE en 7-01 LE SEUIL DE CUIVRE (musée 44/44 → 45/45, code coop 45, relais avec LE HUBLOT), 62e disposition LA CITERNE en 2-02 SALLE DES COMPTES et 7-02 LES PASSAGES, passe visuelle du chapitre 7 LA PORTE DE CUIVRE (portiques de cuivre, nervures, braises), trois captures (v196-a, v196-b, v196-c). */
const V196_INTRO =
  "La v1.96.0 est un lot de contenu : aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge, aucun décor n’est retiré. Trois espèces (154 → 157), une par chapitre : LA PERSIENNE (155e, chapitre 1 LE PRÉLUDE, 50 PV, 2,4 m/s, 0xff7a5a) télégraphie 1,5 s deux bandes 0xff7a5a de 2,2 m de large qui traversent la salle sur x, centrées sur ta position au début de l’armement, et frappe 14 dégâts dans les bandes (1,2 m ≤ |Δz| ≤ 3,4 m) : le couloir de 2,4 m au centre (|Δz| < 1,2 m) et l’extérieur (> 3,4 m) sont sûrs ; LA MONTÉE (156e, chapitre 5 LE PANTHÉON, 54 PV, 2,2 m/s, 0x9fd8ff) télégraphie 1,6 s un disque 0x9fd8ff centré sur ta position verrouillée dont le rayon grandit de 1,2 m à 4,8 m, puis frappe 15 dégâts dans les 4,8 m : le centre n’est jamais sûr ; LE SIFFLET (157e, chapitre 6 LA MACHINE-MONDE, 46 PV, 2,6 m/s, 0x7dffc8) enchaîne trois pulsations d’anneau 0x7dffc8 de 3,0 m de rayon centrées sur lui, 0,55 s d’armement chacune, 9 dégâts, 0,5 s d’écart sans anneau armé. Les trois rejoignent la Survie à la vague 13 et sont forcées dans quatre salles chacune (12 niveaux forcés). Un 45e gardien de salle, LE CIBOIRE (« Le vase d’or du Seuil de Cuivre », 7-01 LE SEUIL DE CUIVRE, 320 PV, type zone, soin +40 PV, code coop 45), alterne LA PATÈNE (disque 0xe8c070 de 4,0 m au point verrouillé, 1,2 s, 15 dégâts) et L’OSTENSOIR (couronne 0xffe8a0 de 1,8 à 4,4 m autour de lui, 1,1 s, 13 dégâts, centre et extérieur sûrs) ; après chacune il récupère 1,4 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m). En 7-01, les deux gardiens se relaient : LE CIBOIRE surgit d’abord, LE HUBLOT prend le relais à sa mort, herse fermée. La répartition passe à 5/5/6/6/5/7/11 et le total à 115 boss (70 de niveau + 45 de salle). Une 62e disposition, LA CITERNE (cuve centrale 3,0 × 0,8 × 3,0 m et deux auges basses 1,4 × 0,6 × 3,4 m derrière la herse), remplace LE GRADIN en 2-02 SALLE DES COMPTES et LE CADRAN en 7-02 LES PASSAGES (LE GRADIN reste en 4-02, LE CADRAN reste en 7-10). Enfin la passe visuelle de LA PORTE DE CUIVRE ajoute trois portiques de cuivre étagés vers le fond, trois nervures par paroi, un liseré au plafond et des lits de braises, halos et nappe de braise, sans collision nouvelle ni lampe ajoutée.";

export function GameV196Section() {
  return (
    <section id="v196" className="guide-section v144 v188 v189 v190 v191 v192 v193 v194 v195 v196" aria-labelledby="v196-title">
      <SectionHead
        id="v196"
        kicker="LE JEU // VAGUE v1.96"
        title={
          <>
            LA PERSIENNE COUPE LA SALLE EN DEUX BANDES ; LA MONTÉE GRANDIT JUSQU’À 4,8 m ; LE SIFFLET FRAPPE TROIS FOIS
            <br />
            <span className="is-blood">LE CIBOIRE ET LE HUBLOT SE RELAIENT EN 7-01 ; LA CITERNE SE DRESSE EN 2-02 ET 7-02 ; LA PORTE DE CUIVRE GAGNE PORTIQUES, CUIVRE ET BRAISES.</span>
          </>
        }
        intro={<Times text={V196_INTRO} />}
        tag="FAIT"
      />

      <ul className="v187-keynums" aria-label="Les chiffres clés de la v1.96">
        {KEY_NUMBERS.map((item) => (
          <li className={`v187-keynum v187-keynum--${item.tone}`} key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="v137-grid"
        data-v196-species="157"
        data-v196-layouts="62"
        data-v196-bosses="115"
        data-v196-guardians="45"
        data-v196-museum="45"
        data-v196-version="1.96.0"
        data-v196-chapters="5-5-6-6-5-7-11"
        data-v196-forced="12"
      >
        {V196_FEATURES.map((feature) => (
          <article className="v137-card v187-card" key={feature.num} data-v196-feature={feature.num}>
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
        {V196_SHOTS.map((shot) => (
          <figure className="v137-shot v187-shot" key={shot.id} data-v196-shot={shot.id}>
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

      <p className="v151-lecture__links v188-shots__links" aria-label="Fiches liées aux captures de la v1.96">
        <a href="#v195" onClick={() => audio.click()}>
          VAGUE PRÉCÉDENTE — v1.95 (#v195) <span aria-hidden="true">→</span>
        </a>
        <a href="#design-v196" onClick={() => audio.click()}>
          JOURNAL DE JEU v1.96 — #design-v196 <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
