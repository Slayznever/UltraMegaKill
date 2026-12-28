import { V166_FEATURES, V166_PERF, V166_SHOTS } from '../data/gameV166';
import { GameV166Lecture } from './GameV166Lecture';
import { SectionHead } from './ui';

/** VAGUE 71 — section de la v1.66.0 : deux nouvelles espèces L’AURÉOLE et LE DEVIN (86 espèces), 33e disposition LE DÉDALE, deux corrections de texte du roster, deux captures, trame 6-06 HAUTE, compteurs relus (86 espèces, 33 dispositions, 88 boss). */
export function GameV166Section() {
  return (
    <section id="v166" className="guide-section v144" aria-labelledby="v166-title">
      <SectionHead
        id="v166"
        kicker="LE JEU // VAGUE v1.66"
        title={
          <>
            UNE COURONNE CREUSE AUTOUR DE TOI, UN CERCLE POSÉ LÀ OÙ TU ALLAIS,
            <br />
            <span className="is-blood">ET TROIS MURS EN CHICANE.</span>
          </>
        }
        intro="La v1.66.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (84 → 86) : L’AURÉOLE (85e, 48 PV, 2,9 m/s, télégraphe 1,0 s) et LE DEVIN (86e, 44 PV, 3,0 m/s, télégraphe 1,0 s), deux comportements inédits. L’AURÉOLE garde 7 à 12 m à vue et, depuis 5 à 14 m et à vue, télégraphie 1,0 s une couronne creuse dorée 0xf8c040 à liseré sombre, verrouillée sur ta position au début de l’armement : rayon intérieur 1,2 → 1,8 m, rayon extérieur 2,8 → 4,2 m ; à la fin, si tu es dans l’anneau (plus de 1,8 m et 4,2 m ou moins du centre) : 6 dégâts non parables ; le disque intérieur et l’extérieur sont sûrs ; frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. LE DEVIN garde 8 à 13 m à vue et, depuis 6 à 14 m et à vue, calcule à l’armement le point où tu seras dans 1,0 s à vitesse constante (ta position + ta vitesse × 1,0 s, décalage plafonné à 9,0 m) et y télégraphie 1,0 s un cercle cyan pâle 0x7ae0ff de 1,4 à 2,2 m de rayon, qui ne bouge plus ; à la fin, si tu es à 2,2 m ou moins de ce point : 7 dégâts non parables ; frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s. L’AURÉOLE est imposée en 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES et 6-02 LES GRANDS ROUAGES ; LE DEVIN en 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES et 5-06 LA COURONNE ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (32 → 33) : LE DÉDALE, trois murs solides de 2,2 m en chicane (couloir en S), sur 1-02 LES CENDRES et 2-06 LE PÉAGE. Corrections de texte du roster : la fiche de L’ÉCUEIL dit la règle réelle (un seul cercle solide par écueil, deux écueils possibles en Survie dès la vague 16) et celle de LE PISTEUR cite ses vrais niveaux forcés (1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE). Trame 6-06 HAUTE : voir le bloc TRAME. Compteurs : 86 espèces, 33 dispositions, 70 niveaux, 18 gardiens de salle, 8 dangers, 70 boss de niveau, 88 boss au total, 57 crânes, 10 ambiances, musée 18/18, version 1.66.0."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v166-species="86"
        data-v166-layouts="33"
        data-v166-bosses="88"
        data-v166-aureole-hp="48"
        data-v166-devin-hp="44"
      >
        {V166_FEATURES.map((feature) => (
          <article className="v137-card" key={feature.num}>
            <span className="v137-card__num" aria-hidden="true">
              {feature.num}
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
        <article className="v137-card v137-card--perf">
          <span className="v137-card__num" aria-hidden="true">
            08
          </span>
          <h3>
            TRAME DE LA SALLE {V166_PERF.room}, {V166_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V166_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V166_PERF.p95} · UNE SEULE PASSE RETENUE APRÈS LE LOT · BUDGET {V166_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V166_PERF.calls} · {V166_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V166_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V166_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V166_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V166_SHOTS.map((shot) => (
          <figure className="v137-shot" key={shot.id}>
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

      <GameV166Lecture />
    </section>
  );
}
