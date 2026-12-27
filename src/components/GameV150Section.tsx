import { V150_FEATURES, V150_PERF, V150_SHOTS } from '../data/gameV150';
import { SectionHead } from './ui';

/** VAGUE 63 — section de la v1.50.0 : trois dispositions de salle neuves (chapitres 5 à 7), dixième ambiance REFLUX DE CUIVRE, deux captures, trame 6-06 HAUTE. */
export function GameV150Section() {
  return (
    <section id="v150" className="guide-section v144" aria-labelledby="v150-title">
      <SectionHead
        id="v150"
        kicker="LE JEU // VAGUE v1.50"
        title={
          <>
            TROIS SALLES NEUVES POUR POUSSER LA 3D,
            <br />
            <span className="is-blood">UNE PAR CHAPITRE 5 À 7.</span>
          </>
        }
        intro="La v1.50.0 change le décor après le tour du gardien : trois dispositions de salle neuves (ROOM_LAYOUT_NAMES 21 → 24), une par chapitre 5 à 7 — JUBÉ DES ORANTS en 5-07 (deux galeries surélevées reliées par une tribune, quatre balustrades de marbre), TRÉMIE DES ROUAGES en 6-02 (une tranchée en travers, deux passerelles étroites de 1,9 m), PONT DE CUIVRE en 7-09 (une seule passerelle de 2,6 m au-dessus de la tranchée) — et la dixième ambiance REFLUX DE CUIVRE (index 9), propre au chapitre 7, appliquée à 7-02 et 7-09. Rendu retravaillé avec les outils déjà là : marbre, laiton, acier, normales de relief, contre-jour, brume, ombres, éclairage, aucun nouveau shader. Aucun chiffre d’équilibrage existant n’a changé : 24 dispositions, 10 ambiances, 84 boss (70 + 14), 14 gardiens, 60 espèces, 57 crânes."
        tag="FAIT"
      />

      <div className="v137-grid" data-v150-layouts="24" data-v150-ambiances="10">
        {V150_FEATURES.map((feature) => (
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
            06
          </span>
          <h3>
            TRAME DE LA SALLE {V150_PERF.room}, {V150_PERF.quality.toUpperCase()}
          </h3>
          <p className="v137-perf__value">{V150_PERF.median}</p>
          <p className="v137-perf__label">DE MÉDIANE · {V150_PERF.p95} · BUDGET DE 13 ms RESPECTÉ</p>
          <p className="v137-perf__meta">
            {V150_PERF.calls} · {V150_PERF.tris} · {V150_PERF.programs}
          </p>
          <p className="v137-perf__ref">ENVIRONNEMENT : {V150_PERF.machine}</p>
          <p className="v137-perf__ref">RÉFÉRENCE : {V150_PERF.before}</p>
        </article>
      </div>

      <div className="v137-shots">
        {V150_SHOTS.map((shot) => (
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

      <div className="v149-lecture" id="lecture-v150">
        <h3 className="v149-lecture__title" id="lecture-v150-title">
          LECTURE v1.50 — TROIS SALLES NEUVES, UNE DIXIÈME AMBIANCE, TRAME 6-06 INCHANGÉE
        </h3>
        <p className="v149-lecture__lead">
          Chaque chiffre ci-dessous est relu dans game-src (version 1.50.0) : level/level.ts,
          engine/renderData.ts et version.ts. Aucun chiffre d’équilibrage existant n’a changé.
        </p>

        <h4 className="v149-lecture__sub">DISPOSITIONS DE SALLE — 21 → 24 (ROOM_LAYOUT_NAMES, UNE PAR CHAPITRE 5 À 7)</h4>
        <dl className="v149-counters">
          <div>
            <dt>JUBÉ DES ORANTS — 5-07 (46), LES MARCHES D’OR, LE PANTHÉON</dt>
            <dd>
              Deux galeries latérales surélevées de 0,9 m (3,4 m de large) reliées par une tribune du
              fond de 0,9 m (2,2 m de profondeur) : deux niveaux reliés. Quatre balustrades de marbre
              (1,6 × 1,35 × 0,7 m) à x ± 2,2 m, z = −0,34 l et −0,52 l : couvertures basses, allée
              centrale libre de 2,8 m. Marbre et laiton, poteaux, urns lumineuses, autel, arcs,
              faisceaux, brume.
            </dd>
          </div>
          <div>
            <dt>TRÉMIE DES ROUAGES — 6-02 (51), LES GRANDS ROUAGES, LA MACHINE-MONDE</dt>
            <dd>
              Tranchée de 0,95 m de haut et 3,4 m de profondeur à z = −0,5 l, en trois blocs (deux
              latéraux de |x| = 3,0 m au mur, un central de 2,2 m) : deux passerelles étroites de
              1,9 m centrées à x ± 2,05 m. Deux piliers de rouages (2,0 × 1,6 × 2,0 m) à
              x ± (w − 2,8), z = −0,78 l, couvrent l’arrière. Plaques noires mates, liserés et
              lueurs turquoise, buée, rouages, vapeur.
            </dd>
          </div>
          <div>
            <dt>PONT DE CUIVRE — 7-09 (68), LE GRAND PASSAGE, LA PORTE DE CUIVRE</dt>
            <dd>
              Tranchée de 0,9 m de haut sur la travée centrale (z de −0,31 l à −0,73 l, de
              |x| = 1,3 m au mur) : une seule passerelle de 2,6 m de large, au centre. Deux piliers
              de cuivre (1,8 × 1,6 × 1,8 m) à x ± 2,8 m, z = −0,86 l, couvrent la sortie. Rives et
              lueurs de cuivre, garde-fous bas, bandes de danger, chapiteaux à lanterne, brume
              vert-de-gris.
            </dd>
          </div>
          <div>
            <dt>LES 21 DISPOSITIONS EXISTANTES</dt>
            <dd>
              Inchangées : mêmes noms, mêmes blocs, mêmes salles. La table gameLayouts.ts est
              régénérée (24 entrées) ; 6-06 (LA SALLE DES ROUAGES), salle de trame, garde sa
              disposition GALERIES DE CONDUITES, son ambiance et son décor.
            </dd>
          </div>
        </dl>

        <h4 className="v149-lecture__sub">AMBIANCES — 9 → 10 (CHAPTER_AMBIENCE[9] : REFLUX DE CUIVRE, CHAPITRE 7)</h4>
        <dl className="v149-counters">
          <div>
            <dt>LUMIÈRE ET CONTRE-JOUR</dt>
            <dd>
              Ambiante 0x88b0a8 (0,68) ; hémisphérique 0x9ad8c4 / 0x1a140c (0,8) ; soleil 0xffc080
              (0,66) ; contre-jour 0xffa050 (0,5) opposé au soleil ; lampe 0xffe6c8 (14).
            </dd>
          </div>
          <div>
            <dt>BRUME, DÔME ET AIR</dt>
            <dd>
              Brume 0x0e2622, densité 0,017 (SEUIL DE CUIVRE : 0,012) ; fond 0x081614 ; dôme zénith
              0x06222a, horizon 0x3a9a86, soleil 0xffc890, 0,72 d’étoiles ; moucherons d’air
              0x9fe8cc ; environnement PBR 0x2a8a7a / 0x0a1614 / 0xffb060.
            </dd>
          </div>
          <div>
            <dt>ÉTALONNAGE</dt>
            <dd>
              Teinte [0,92, 1,04, 1], exposition 0,8, ombres [0,86, 1,02, 1,1], hautes lumières
              [1,12, 1,02, 0,86], halo [0,7, 1, 0,9], contraste 1,2, saturation 1,08, bloom 0,56
              (seuil 0,82), vignette 0,72, grain 0,05, courbe 0,22, traînée 0,12.
            </dd>
          </div>
          <div>
            <dt>NIVEAUX DU LOT (ambienceIndexForLevel)</dt>
            <dd>
              7-02 (61) et 7-09 (68) passent sous REFLUX DE CUIVRE (index 9). Les autres niveaux du
              chapitre 7 gardent SEUIL DE CUIVRE (index 6) ; CHAPTER_AMBIENCE_COUNT reste 7.
            </dd>
          </div>
        </dl>

        <h4 className="v149-lecture__sub">RENDU, ÉQUILIBRAGE ET COMPTEURS RELUS DANS game-src</h4>
        <dl className="v149-counters">
          <div>
            <dt>OUTILS DE RENDU (SANS NOUVEAU SHADER)</dt>
            <dd>
              dressV150Layout réutilise marbre, laiton, acier et cuivre (cartes de normales et
              reflets PBR déjà là), barres lumineuses, bandes de danger, halos, brume volumétrique,
              faisceaux, arcs de plafond, pilastres, chaînes, câbles, rouages, conduites, buses de
              vapeur et lampes à arc. Ombres portées HAUTE (solid castShadow/receiveShadow),
              contre-jour de l’ambiance. Aucun matériau ni programme de shader nouveau.
            </dd>
          </div>
          <div>
            <dt>ÉQUILIBRAGE</dt>
            <dd>
              Aucun chiffre existant touché : PV, dégâts, seuils, armes, boss, espèces et gardiens
              restent ceux de la v1.49.0. Seuls changements de jeu : trois salles neuves (blocs
              solides), une ambiance et le décor des trois salles.
            </dd>
          </div>
          <div>
            <dt>COMPTEURS</dt>
            <dd>
              24 dispositions, 10 ambiances, 70 niveaux, 7 chapitres, 84 boss (70 + 14), 14 gardiens,
              musée 14/14, 60 espèces, 57 crânes, version 1.50.0.
            </dd>
          </div>
          <div>
            <dt>TRAME 6-06 HAUTE</dt>
            <dd>
              10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes
              (update 3,5 ms, rendu 6,5 ms), 9 ennemis vivants. Contre 9,0 ms / 15,1 ms / 244 appels
              / 100 206 triangles / 71 programmes en v1.49 : 6-06 n’a pas changé, l’écart est dans
              la mesure. Budget de 13 ms respecté.
            </dd>
          </div>
        </dl>

        <p className="v137-more v149-lecture__links">
          <a href="#design-v150">
            LIRE LA LECTURE v1.50 DANS LE RENDU 3D <span aria-hidden="true">→</span>
          </a>
          <a href="#render-perf-v150-table">
            TABLEAU TRAME v1.50 (6-06 HAUTE) <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
