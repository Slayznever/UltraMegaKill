import { CHAPTERS_3D, CHAPTERS_3D_TOTALS, LORE_SOURCE } from '../data/gameChaptersLore';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

const fmtDensity = (value: number): string => value.toFixed(3).replace('.', ',');
const fmtDecimal = (value: number): string => String(value).replace('.', ',');

/**
 * Page « LES 7 CHAPITRES EN 3D » (#chapitres-3d) : pour chaque chapitre, son nom, son
 * sous-titre, son ambiance (CHAPTER_AMBIENCE et ambienceIndexForLevel de renderData.ts),
 * les éléments de décor réellement posés par level.ts, et ses compteurs (LEVEL_META,
 * levelHasSecret, ROOM_BOSSES). Une fiche par chapitre, ancre #chapitre-3d-<n>.
 */
export function GameChapitres3D() {
  return (
    <section id="chapitres-3d" className="loc" aria-labelledby="chapitres-3d-title" data-lore-page="chapitres-3d">
      <SectionHead
        id="chapitres-3d"
        kicker="08++++++ // LES 7 CHAPITRES EN 3D — AMBIANCE, DÉCOR ET COMPTEURS"
        title="LES 7 CHAPITRES EN 3D"
        intro={
          <>
            Ce que le jeu pose vraiment dans chaque chapitre : son ambiance, lue dans{' '}
            <code>renderData.ts</code> (brume, air, dôme, exposition), et les éléments de décor posés par{' '}
            <code>level/level.ts</code> — tuyauteries, cheminées, rouages, portiques, conduites, colonnes, herse,
            brumes, lampes. Les compteurs (niveaux, boss de niveau, gardiens de salle, crânes) sortent de{' '}
            <code>levels.ts</code>, <code>levelHasSecret</code> et <code>bossData.ts</code>.
          </>
        }
      />

      <p className="loc__lead" data-lore-source={LORE_SOURCE}>
        Une fiche par chapitre, <b>#chapitre-3d-1</b> à <b>#chapitre-3d-7</b>. Les noms d’éléments reprennent ceux du
        source ; la fonction de <code>level.ts</code> qui les pose est indiquée entre parenthèses. Le tableau récapitulatif
        en fin de section donne les totaux des sept chapitres.
      </p>

      <p className="loc__stats" data-chapitres3d-stats="true">
        {CHAPTERS_3D_TOTALS.chapters} CHAPITRES · {CHAPTERS_3D_TOTALS.levels} NIVEAUX · {CHAPTERS_3D_TOTALS.levelBosses} BOSS
        DE NIVEAU · {CHAPTERS_3D_TOTALS.guardians} GARDIENS DE SALLE · {CHAPTERS_3D_TOTALS.skulls} CRÂNES
      </p>

      <ul className="loc-keynums" aria-label="Les chiffres clés des 7 chapitres en 3D">
        <li className="loc-keynum loc-keynum--gold" data-lore-key="chapitres">
          <b>{CHAPTERS_3D_TOTALS.chapters}</b>
          <span>CHAPITRES</span>
        </li>
        <li className="loc-keynum loc-keynum--copper" data-lore-key="niveaux">
          <b>{CHAPTERS_3D_TOTALS.levels}</b>
          <span>NIVEAUX (10 PAR CHAPITRE)</span>
        </li>
        <li className="loc-keynum loc-keynum--patina" data-lore-key="boss-niveau">
          <b>{CHAPTERS_3D_TOTALS.levelBosses}</b>
          <span>BOSS DE NIVEAU (10 PAR CHAPITRE)</span>
        </li>
        <li className="loc-keynum loc-keynum--red" data-lore-key="gardiens">
          <b>{CHAPTERS_3D_TOTALS.guardians}</b>
          <span>GARDIENS DE SALLE</span>
        </li>
        <li className="loc-keynum loc-keynum--ivory" data-lore-key="cranes">
          <b>{CHAPTERS_3D_TOTALS.skulls}</b>
          <span>CRÂNES</span>
        </li>
      </ul>

      <nav className="loc-toc" aria-label="Chapitres de la page LES 7 CHAPITRES EN 3D">
        {CHAPTERS_3D.map((chapter) => (
          <a key={chapter.number} href={`#chapitre-3d-${chapter.number}`} onClick={() => audio.click()}>
            {chapter.number} · {chapter.name}
          </a>
        ))}
        <a href="#chapitres-3d-tableau" onClick={() => audio.click()}>
          TABLEAU RÉCAPITULATIF
        </a>
      </nav>

      <div className="loc-chapters">
        {CHAPTERS_3D.map((chapter) => (
          <article
            key={chapter.number}
            id={`chapitre-3d-${chapter.number}`}
            className="loc-chapter"
            data-chapitre3d={chapter.number}
            style={{ ['--loc-accent' as string]: chapter.color }}
          >
            <header className="loc-chapter__head">
              <span className="loc-chapter__num">CHAPITRE {chapter.number}</span>
              <h3>{chapter.name}</h3>
              <span className="loc-chapter__sub">{chapter.subtitle}</span>
            </header>

            <p className="loc-chapter__counts">
              {chapter.levelCount} NIVEAUX · {chapter.levelBossCount} BOSS DE NIVEAU · {chapter.guardianCount}{' '}
              {chapter.guardianCount > 1 ? 'GARDIENS DE SALLE' : 'GARDIEN DE SALLE'} · {chapter.skullCount}{' '}
              {chapter.skullCount > 1 ? 'CRÂNES' : 'CRÂNE'}
            </p>

            <dl className="loc-facts">
              <div>
                <dt>AMBIANCE</dt>
                <dd>
                  <b>{chapter.ambience.title}</b> (<code>{chapter.ambience.key}</code>) — brume{' '}
                  <span className="loc-swatch" style={{ background: chapter.ambience.fog }} aria-hidden="true" />{' '}
                  <code>{chapter.ambience.fog}</code>, densité {fmtDensity(chapter.ambience.fogDensity)} · air :{' '}
                  {chapter.ambience.airLabel} (<code>{chapter.ambience.airKind}</code>) · dôme : zénith{' '}
                  <code>{chapter.ambience.domeTop}</code>, horizon <code>{chapter.ambience.domeHorizon}</code>, soleil{' '}
                  <code>{chapter.ambience.domeSun}</code>, étoiles {fmtDecimal(chapter.ambience.domeStars)} · lumière
                  ambiante <code>{chapter.ambience.ambient}</code> (intensité{' '}
                  {fmtDecimal(chapter.ambience.ambientInt)}) · exposition lunaire{' '}
                  {fmtDecimal(chapter.ambience.moonExposure)}.
                  {chapter.ambience.variants.length > 0 ? (
                    <>
                      {' '}
                      Ambiances de salle :{' '}
                      {chapter.ambience.variants.map((variant, index) => (
                        <span key={variant.key}>
                          {index > 0 ? ' ; ' : ''}
                          <b>{variant.title}</b> (<code>{variant.key}</code>) sur {variant.levels.join(' · ')}
                        </span>
                      ))}
                      .
                    </>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt>NIVEAUX</dt>
                <dd>
                  {chapter.levels.map((level, index) => (
                    <span key={level.code}>
                      {index > 0 ? ' · ' : ''}
                      <code>{level.code}</code> {level.name}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>GARDIENS DE SALLE</dt>
                <dd>
                  {chapter.guardians.length > 0
                    ? chapter.guardians.map((guardian, index) => (
                        <span key={guardian.id}>
                          {index > 0 ? ' · ' : ''}
                          <a href={`#gardien-${guardian.id}`} onClick={() => audio.click()}>
                            {guardian.name}
                          </a>
                        </span>
                      ))
                    : 'Aucun gardien de salle dans ROOM_BOSSES pour ce chapitre.'}
                </dd>
              </div>
            </dl>

            <h4 className="loc-chapter__title">DÉCOR POSÉ DANS LES SALLES ({chapter.decor.length})</h4>
            <ul className="loc-decor">
              {chapter.decor.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <code>{item.source}</code>
                </li>
              ))}
            </ul>

            {chapter.note ? <p className="loc-chapter__note">{chapter.note}</p> : null}

            {chapter.captures.length > 0 ? (
              <p className="loc-chapter__captures">
                <b>CAPTURES DE LA GALERIE POUR CE CHAPITRE :</b>{' '}
                {chapter.captures.map((capture, index) => (
                  <span key={capture.id}>
                    {index > 0 ? ' · ' : ''}« {capture.title} »
                  </span>
                ))}
                . Aucune image n’est ajoutée ici : ces captures sont dans la galerie du guide.
              </p>
            ) : (
              <p className="loc-chapter__captures">Aucune capture de ce chapitre n’est publiée dans la galerie.</p>
            )}

            <p className="loc-chapter__links">
              <a href={`#espece-chapitre-${chapter.number}`} onClick={() => audio.click()}>
                ESPÈCES DU CHAPITRE {chapter.number} — #espece-chapitre-{chapter.number} <span aria-hidden="true">→</span>
              </a>
            </p>
          </article>
        ))}
      </div>

      <h3 id="chapitres-3d-tableau" className="loc-subtitle">
        TABLEAU RÉCAPITULATIF DES 7 CHAPITRES
      </h3>
      <div className="loc-table-wrap">
        <table className="loc-table loc-table--summary" data-chapitres3d-table="true">
          <caption className="sr-only">
            Les 7 chapitres : ambiance, nombre de niveaux, nombre de boss de niveau, nombre de gardiens de salle et
            nombre de crânes, avec les totaux
          </caption>
          <thead>
            <tr>
              <th scope="col">CHAPITRE</th>
              <th scope="col">AMBIANCE</th>
              <th scope="col">NIVEAUX</th>
              <th scope="col">BOSS DE NIVEAU</th>
              <th scope="col">GARDIENS DE SALLE</th>
              <th scope="col">CRÂNES</th>
            </tr>
          </thead>
          <tbody>
            {CHAPTERS_3D.map((chapter) => (
              <tr key={chapter.number} data-chapitre-row={chapter.number}>
                <th scope="row" data-label="CHAPITRE">
                  <a href={`#chapitre-3d-${chapter.number}`} onClick={() => audio.click()}>
                    {chapter.number} · {chapter.name}
                  </a>
                  <span className="loc-sub">{chapter.subtitle}</span>
                </th>
                <td data-label="AMBIANCE">
                  <span className="loc-cell">
                    {chapter.ambience.title}
                    <span className="loc-sub">
                      {chapter.ambience.variants.length > 0
                        ? `+ ${chapter.ambience.variants.map((variant) => variant.title).join(' · ')}`
                        : `brume ${chapter.ambience.fog} · ${chapter.ambience.airLabel}`}
                    </span>
                  </span>
                </td>
                <td data-label="NIVEAUX">
                  <span className="loc-cell loc-num">{chapter.levelCount}</span>
                </td>
                <td data-label="BOSS DE NIVEAU">
                  <span className="loc-cell loc-num">{chapter.levelBossCount}</span>
                </td>
                <td data-label="GARDIENS DE SALLE">
                  <span className="loc-cell loc-num">{chapter.guardianCount}</span>
                </td>
                <td data-label="CRÂNES">
                  <span className="loc-cell loc-num">{chapter.skullCount}</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr data-chapitres3d-total-row="true">
              <th scope="row">TOTAL · {CHAPTERS_3D_TOTALS.chapters} CHAPITRES</th>
              <td data-label="AMBIANCE">
                <span className="loc-cell">7 ambiances de chapitre</span>
              </td>
              <td data-label="NIVEAUX">
                <span className="loc-cell loc-num" data-chapitres3d-total="niveaux">
                  {CHAPTERS_3D_TOTALS.levels}
                </span>
              </td>
              <td data-label="BOSS DE NIVEAU">
                <span className="loc-cell loc-num" data-chapitres3d-total="boss-niveau">
                  {CHAPTERS_3D_TOTALS.levelBosses}
                </span>
              </td>
              <td data-label="GARDIENS DE SALLE">
                <span className="loc-cell loc-num" data-chapitres3d-total="gardiens">
                  {CHAPTERS_3D_TOTALS.guardians}
                </span>
              </td>
              <td data-label="CRÂNES">
                <span className="loc-cell loc-num" data-chapitres3d-total="cranes">
                  {CHAPTERS_3D_TOTALS.skulls}
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="loc__foot">
        Chaque chapitre compte 10 niveaux et 10 boss de niveau (un par niveau). Les gardiens de salle sont les entrées de{' '}
        <code>ROOM_BOSSES</code> (<code>bossData.ts</code>) : {CHAPTERS_3D.map((chapter) => chapter.guardianCount).join(' / ')} ={' '}
        {CHAPTERS_3D_TOTALS.guardians}. Les crânes comptent les
        niveaux où <code>levelHasSecret</code> est vrai : 10 / 9 / 9 / 9 / 10 / 5 / 5 = 57. Le décor listé est celui des
        salles procédurales ; les salles historiques gardent leur décor propre. Voir aussi{' '}
        <a href="#especes-chapitres" onClick={() => audio.click()}>
          LES ESPÈCES PAR CHAPITRE
        </a>{' '}
        et{' '}
        <a href="#v193" onClick={() => audio.click()}>
          LA PASSE 3D v1.93 DU CHAPITRE 6
        </a>
        .
      </p>

      <p className="loc__lead" data-cenotaphe-note="true">
        <b>LE CÉNOTAPHE (60e disposition, chapitre 1 LE PRÉLUDE, 1-02 LES CENDRES et 1-10 LA VEILLE) :</b> cinq volumes
        solides derrière la herse, à z = cz = −0,56 l — le tombeau central 2,4 × 1,1 × 5,4 m à (x ; cz), deux stèles
        1,2 × 2,6 × 0,8 m à (x − 2,9 ; cz + 2,0) et (x + 2,9 ; cz − 2,0), deux dés de coin 1,6 × 0,6 × 1,6 m à
        (x − 2,9 ; cz − 3,4) et (x + 2,9 ; cz + 3,4). Deux jours de 1,1 m entre le tombeau et chaque stèle, couloirs de
        flanc d’au moins 1,3 m et passage central de 4,2 m derrière le tombeau ; sas et arène du gardien (z ≥ −0,34 l)
        libres. Liseré d’or 0xffe0a0 sur le tombeau et les stèles, liseré de cuivre 0xffb050 sur les dés, trois halos,
        brume basse, aucune lampe dynamique en plus (dressV194Layout). LE DÉDALE reste en 2-06 LE PÉAGE et LA DIAGONALE
        reste en 4-10 LE CŒUR DE L’ABÎME.
      </p>

      <p className="loc__lead" data-arena-seal="true">
        <b>PASSE D’ARÈNE 3D v1.94–v1.95 — LE SCEAU D’ARÈNE 0xffd27a ET LES DEUX BRASEROS :</b> un seul ajout de décor, commun aux{' '}
        {CHAPTERS_3D_TOTALS.guardians} arènes de gardien de salle (<code>if (roomBossForLevel(info.index))</code> dans{' '}
        <code>level/level.ts</code>) : un carré doré de 7,0 m de côté tracé au sol par quatre barres lumineuses de 0,10 m de
        large, à 7 cm du sol (0,05 m d’épaisseur, opacité 0,42), et quatre éclats d’angle de 0,9 m, centré sur le point
        d’apparition du gardien (x ; zDoor + 5,0). Aucun décor n’est retiré, aucune lampe dynamique n’est ajoutée : les
        barres passent par <code>lightBar</code> (lots fusionnés par teinte). Depuis la v1.95, deux braseros allumés sont posés en diagonale aux
        deux angles opposés du carré, à (x − 3,5 ; sealZ − 3,5) et (x + 3,5 ; sealZ + 3,5), avec sealZ = zDoor + 5,0 :
        piédestal et cuve de fer (<code>decoMat 0x2e2620</code>, décor non solide), braise <code>0xff8a3a</code>, deux flammes
        en cônes additifs (<code>0xffa050</code> extérieur, <code>0xfff0c0</code> intérieur) qui vacillent, halo additif
        <code>0xffa050</code> ; aucune lampe dynamique en plus, les 8 lampes restent 8.
      </p>

      <p className="loc__lead" data-chandelier-note="true">
        <b>LE CHANDELIER (61e disposition, chapitre 3 LA FOURNAISE en 3-08 SCORIES et chapitre 5 LE PANTHÉON en 5-04 LA NEF BLANCHE) :</b>{' '}
        trois volumes solides derrière la herse, à z = cz = −0,56 l — le fût central 1,2 × 2,6 × 1,2 m à (x ; cz), les
        deux coupes basses 2,0 × 0,9 × 2,0 m à (x − 3,4 ; cz + 1,8) et (x + 3,4 ; cz − 1,8). Deux jours de 1,8 m entre le
        fût et chaque coupe, couloirs de flanc de plus de 2,7 m et passage central derrière le fût ; sas et arène du
        gardien (z ≥ −0,34 l) libres. Dressage : barre lumineuse carrée d’or <code>0xffe08a</code> de 1,0 m au sommet du fût
        (y = 2,64 m), barres de cuivre <code>0xffb050</code> de 1,8 m au sommet des deux coupes (y = 0,94 m), trois halos,
        brume basse, aucune lampe dynamique en plus (dressV195Layout). LA NEF reste en 1-04 SALLE DES PISTONS, LA ROTONDE
        reste en 5-08 LES MARCHES D’OR et LA COUR reste en 4-09 LA DERNIÈRE PORTE.
      </p>

      <p className="loc__lead" data-citerne-note="true">
        <b>LA CITERNE (62e disposition, chapitre 2 LE COFFRE en 2-02 SALLE DES COMPTES et chapitre 7 LA PORTE DE CUIVRE en 7-02 LES PASSAGES) :</b>{' '}
        trois volumes solides derrière la herse, à z = cz = −0,56 l — la cuve centrale 3,0 × 0,8 × 3,0 m à (x ; cz), les deux
        auges basses 1,4 × 0,6 × 3,4 m à (x − 3,4 ; cz) et (x + 3,4 ; cz). Deux passages de 1,2 m entre la cuve et chaque auge,
        couloirs de flanc d’au moins 1,6 m (salle de 10 à 12 m de large) et passage central derrière la cuve ; sas et arène du
        gardien (z ≥ −0,34 l) libres. Dressage : liseré d’eau <code>0x6ad8ff</code> de 2,6 × 2,6 m sur la cuve (y = 0,84 m) et
        liseré pâle <code>0xe8f8ff</code> de 1,8 × 1,8 m (y = 0,86 m), halo d’eau ; liserés de cuivre <code>0xffb050</code> de
        1,2 × 3,2 m sur les deux auges (y = 0,64 m), halos de cuivre ; brume basse d’eau, aucune lampe dynamique en plus
        (dressV196Layout). LE GRADIN reste en 4-02 LES FOSSES et LE CADRAN reste en 7-10 LA PORTE DE CUIVRE ; LA NEF reste en
        1-04 SALLE DES PISTONS, LE CARREFOUR en 6-05 L’HORLOGE MÈRE et LE CHANDELIER en 3-08 SCORIES et 5-04 LA NEF BLANCHE.
      </p>

      <p className="loc__lead" data-v196-cuivre="true">
        <b>PASSE VISUELLE DU CHAPITRE 7 LA PORTE DE CUIVRE (v1.96) :</b> <code>dressV196Cuivre</code>, appelée pour le chapitre 7
        seulement (indice 6, <code>dressV183Cuivre</code> conservée) : trois portiques de cuivre étagés vers le fond, à
        z = −0,78 l, −0,86 l et −0,94 l (montants 0,3 × barY × 0,3 m, traverse de largeur halfW × 2 + 0,3 m, liseré de cuivre
        <code>0xffb050</code> et halo de cuivre sombre <code>0xb87038</code>), trois nervures verticales de cuivre sur chaque
        paroi (z = −l × (0,42 + 0,17 i), section 0,22 × min(h − 1,8 ; 4,4) × 0,4 m), liseré de cuivre sombre au plafond
        (y = min(h − 0,72 ; 6,0) m), lits de braises <code>0xff8a3a</code> au pied des portiques et le long des parois de
        l’arène, halos de braise et nappe de brume braise au ras du sol (fogVolume). Aucune collision nouvelle, aucun décor
        retiré, aucune lampe ajoutée ni changée, aucun chiffre de gameplay ; portiques et nervures sont sautés dans un bloc
        de disposition (<code>inLayoutBlocks</code>).
      </p>
    </section>
  );
}
