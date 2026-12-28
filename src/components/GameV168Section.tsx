import { V168_FEATURES, V168_PERF, V168_SHOTS } from '../data/gameV168';
import { SectionHead } from './ui';
import { GameV168Lecture } from './GameV168Lecture';

/** VAGUE 73 — section de la v1.68.0 : deux nouvelles espèces LE BÛCHER et LE DÉDOUBLÉ (90 espèces), 35e disposition L’ENCLUME, correctif coop de LE RODEUR (champ hd), trois captures, trame 6-06 HAUTE, compteurs relus (90 espèces, 35 dispositions, 89 boss). */
export function GameV168Section() {
  return (
    <section id="v168" className="guide-section v144" aria-labelledby="v168-title">
      <SectionHead
        id="v168"
        kicker="LE JEU // VAGUE v1.68"
        title={
          <>
            UN MUR DE FEU QUI COUPE LA SALLE, UN DOUBLE QUI NAÎT QUAND TU LE TOUCHES,
            <br />
            <span className="is-blood">UNE ENCLUME AU CENTRE ET UN RODEUR ENFIN INVISIBLE EN COOP.</span>
          </>
        }
        intro="La v1.68.0 est un lot de contenu seul : aucun PV, dégât, vitesse, rayon, seuil ni temps d’une espèce, d’un boss, d’un gardien ou d’un danger existant ne bouge. Espèces (88 → 90) : LE BÛCHER (89e, 54 PV, 2,7 m/s, télégraphe 1,0 s) et LE DÉDOUBLÉ (90e, 48 PV, 3,0 m/s, télégraphe 0,95 s), deux mécaniques inédites. LE BÛCHER garde 8 à 13 m à vue et, depuis 5 à 14 m et à vue, télégraphie 1,0 s sept cercles orange-rouge 0xff5a28 le long d’un mur perpendiculaire à l’axe verrouillé, à 4,0 m de lui : 6,6 m de large ; puis le mur s’embrase 3,0 s et brûle 5 dégâts non parables toutes les 0,5 s tant que tu restes à 0,75 m ou moins du mur (|player.pos.y − bûcher.pos.y| < 2,6 m, hauteur relative au sol du BÛCHER ; un cercle dont le sol est à plus de 3 m sous lui est omis) ; récupération 0,8 s, recharge 3,2 à 4,0 s. LE DÉDOUBLÉ garde 8 à 13 m à vue et, depuis 5 à 14 m et à vue, télégraphie 0,95 s un cercle menthe 0x6affc0 de 1,4 → 2,2 m verrouillé sur toi : 5 dégâts non parables à 2,2 m ou moins (|player.pos.y − sol du point verrouillé| < 2,6 m), frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; surtout, la première fois qu’un coup le laisse vivant, il s’arrête et télégraphie 0,90 s un cercle menthe pâle 0x9affd0 de 1,0 → 2,2 m, puis une copie de 24 PV naît à 1,8 m sur son flanc (gen 1, elle ne se dédouble jamais). LE BÛCHER est imposé en 1-05 LE DÉTROIT, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE et 6-02 LES GRANDS ROUAGES ; LE DÉDOUBLÉ en 1-02 LES CENDRES, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU et 5-02 LES COLONNES ; tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et télégraphes au sol transmis à l’invité par le champ tg. Disposition (34 → 35) : L’ENCLUME, cinq blocs solides — enclume centrale de 2,3 m, socle bas, deux bigorneaux bas, bloc bas au fond — sur 2-07 CHAMBRE 404 et 7-02 LES PASSAGES. Coop : LE RODEUR envoie maintenant son état invisible (champ hd = 1) et l’invité masque corps, lueur et ombre. Trame 6-06 LE CARILLON en HAUTE, 1440×900, une passe : 9,2 ms de médiane / 13,7 ms de p95 (v1.67 : 6,0 / 8,7 ms), 240 appels, 98 904 triangles, 53 programmes, 8 lumières — pas un gain, médiane sous le budget de 13 ms, p95 au-dessus, la 6-06 n’est pas touchée par le lot. Compteurs : 90 espèces, 35 dispositions, 70 niveaux, 19 gardiens de salle, 89 boss, 57 crânes, musée 19/19. Version 1.68.0."
        tag="FAIT"
      />

      <div
        className="v137-grid"
        data-v168-species="90"
        data-v168-layouts="35"
        data-v168-bosses="89"
        data-v168-guardians="19"
        data-v168-bucher-hp="54"
        data-v168-dedouble-hp="48"
      >
        {V168_FEATURES.map((feature) => (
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
            TRAME DE LA SALLE {V168_PERF.room}, {V168_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V168_PERF.median}</p>
          <p className="v137-perf__label">
            DE MÉDIANE · {V168_PERF.p95} · UNE PASSE · BUDGET {V168_PERF.budget}
          </p>
          <p className="v137-perf__meta">
            {V168_PERF.calls} · {V168_PERF.tris}
          </p>
          <p className="v137-perf__ref">AVANT : {V168_PERF.before}</p>
          <p className="v137-perf__ref">APRÈS : {V168_PERF.after}</p>
          <p className="v137-perf__ref">MÉTHODE : {V168_PERF.machine}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V168_SHOTS.map((shot) => (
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

      <GameV168Lecture />
    </section>
  );
}
