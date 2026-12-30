import {
  CHAPTERS_3D,
  LORE_SOURCE,
  SPECIES_CHAPTERS,
  SPECIES_CHAPTERS_TOTALS,
  SPECIES_SURVIVAL,
  SURVIVAL_POOL_INFO,
  type ChapterSpeciesFixedRow,
  type ChapterSpeciesRandomRow,
} from '../data/gameChaptersLore';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

function SpeciesLink({ type, name }: { type: string; name: string }) {
  return (
    <a className="loc-species-link" href={`#espece-${type}`} aria-label={`Fiche de ${name}`} onClick={() => audio.click()}>
      FICHE <span aria-hidden="true">→</span>
    </a>
  );
}

function RankCell({ rank }: { rank: number }) {
  return <span className="loc-rank">{rank === 1 ? '1re' : `${rank}e`}</span>;
}

/** Vague d'ajout lue dans enemyRoster.ts (champ wave ; v1.16 si absent pour une espèce nouvelle). */
function WaveNote({ wave }: { wave: string }) {
  return <>{wave ? ` · AJOUTÉE EN ${wave}` : ' · VAGUE D’AJOUT NON DOCUMENTÉE'}</>;
}

function FixedRow({ row }: { row: ChapterSpeciesFixedRow }) {
  return (
    <tr data-species={row.type} data-placement="fixe">
      <td data-label="RANG">
        <RankCell rank={row.rank} />
      </td>
      <th scope="row" data-label="ESPÈCE">
        <span className="loc-name">{row.name}</span>
        <span className="loc-sub">
          <code>#espece-{row.type}</code>
          <WaveNote wave={row.wave} />
        </span>
      </th>
      <td data-label="PV">
        <span className="loc-num">{row.hp}</span>
      </td>
      <td data-label="PLACEMENT">
        <span className="loc-place loc-place--fixed">{row.placement}</span>
      </td>
      <td data-label="FICHE">
        <SpeciesLink type={row.type} name={row.name} />
      </td>
    </tr>
  );
}

function RandomRow({ row }: { row: ChapterSpeciesRandomRow }) {
  return (
    <tr data-species={row.type} data-placement="alea">
      <td data-label="RANG">
        <RankCell rank={row.rank} />
      </td>
      <th scope="row" data-label="ESPÈCE">
        <span className="loc-name">{row.name}</span>
        <span className="loc-sub">
          <code>#espece-{row.type}</code>
          <WaveNote wave={row.wave} />
        </span>
      </th>
      <td data-label="PV">
        <span className="loc-num">{row.hp}</span>
      </td>
      <td data-label="PLACEMENT">
        <span className="loc-place loc-place--random">Tirage de salle / Survie — placement aléatoire</span>
        <span className="loc-sub">
          {row.spawn.length > 0
            ? `Tirage de salle (${row.spawn.length} niveau${row.spawn.length > 1 ? 'x' : ''} de spawn) · `
            : 'Tirage de salle · '}
          Survie vague {row.survivalWave}
        </span>
      </td>
      <td data-label="FICHE">
        <SpeciesLink type={row.type} name={row.name} />
      </td>
    </tr>
  );
}

/**
 * Page « LES ESPÈCES PAR CHAPITRE » (#especes-chapitres) : les 154 espèces de ENEMY_ROSTER
 * (enemyRoster.ts) réparties par chapitre selon les placements réels lus dans game-src
 * (spawns de niveau, CHAPTER_POOLS, placements forcés et posés en dur de gameSpeciesLevels.ts),
 * puis la section Survie (survivalWave et survivalPool). Ancre #espece-chapitre-<n> par chapitre.
 * Une espèce sans placement fixe dans un chapitre est classée en tirage de salle / Survie,
 * avec la mention de placement aléatoire et jamais un niveau inventé.
 */
export function GameEspecesChapitres() {
  const T = SPECIES_CHAPTERS_TOTALS;
  return (
    <section id="especes-chapitres" className="loc" aria-labelledby="especes-chapitres-title" data-lore-page="especes-chapitres">
      <SectionHead
        id="especes-chapitres"
        kicker="08+++++++ // LES ESPÈCES PAR CHAPITRE — PLACEMENT RÉEL, TIRAGE DE SALLE ET SURVIE"
        title="LES ESPÈCES PAR CHAPITRE"
        intro={
          <>
            Les {T.total} espèces de{' '}
            <code>ENEMY_ROSTER</code>{' '}
            (<code>enemyRoster.ts</code>){' '}
            réparties dans les 7 chapitres, avec leur rang, leurs PV, leur placement réel et le lien vers leur fiche{' '}
            <code>#espece-&lt;type&gt;</code>. Les placements sont lus dans{' '}
            <code>level/level.ts</code> et <code>game.ts</code> (listes de spawn, réservoirs de salle, placements forcés
            et posés en dur) via <code>gameSpeciesLevels.ts</code> ; la vague d’entrée en Survie vient de{' '}
            <code>enemyRoster.ts</code>.
          </>
        }
      />

      <p className="loc__lead" data-lore-source={LORE_SOURCE}>
        <b>MÉTHODE :</b> chaque espèce compte dans un chapitre dès qu’elle peut y apparaître — spawn de niveau,
        réservoir de salle du chapitre, placement forcé ou posé en dur. Une même espèce peut donc compter dans plusieurs
        chapitres : la somme des colonnes est de {T.chapterSum} pour {T.total} espèces distinctes, et les 7 chapitres
        réunis couvrent les {T.speciesInChapters} espèces. Dans un chapitre, une espèce sans placement fixe (forcé ou
        posé en dur) est classée en <b>tirage de salle / Survie</b> : son placement est aléatoire, aucun niveau n’est
        inventé. La vague d’ajout affichée sous chaque espèce est le champ <code>wave</code> de{' '}
        <code>enemyRoster.ts</code> (v1.16 quand il est absent pour une espèce nouvelle) ; pour les 10 espèces
        historiques, le source ne documente aucune vague d’ajout, et la page le dit.
      </p>

      <p className="loc__stats" data-specieschapitres-stats="true">
        {T.total} ESPÈCES · {T.chapters} CHAPITRES · {T.chapterSum} LIGNES DE CHAPITRE ({T.fixedSum} FIXES, {T.randomSum}{' '}
        EN TIRAGE DE SALLE / SURVIE) · {T.speciesInChapters} ESPÈCES DISTINCTES COUVERTES
      </p>

      <ul className="loc-keynums" aria-label="Les chiffres clés des espèces par chapitre">
        <li className="loc-keynum loc-keynum--gold" data-lore-key="total">
          <b>{T.total}</b>
          <span>ESPÈCES DE ENEMY_ROSTER</span>
        </li>
        <li className="loc-keynum loc-keynum--copper" data-lore-key="chapitres">
          <b>{T.chapters}</b>
          <span>CHAPITRES</span>
        </li>
        <li className="loc-keynum loc-keynum--patina" data-lore-key="somme">
          <b>{T.chapterSum}</b>
          <span>SOMME DES COLONNES (UNE ESPÈCE PEUT COMPTER DANS PLUSIEURS CHAPITRES)</span>
        </li>
        <li className="loc-keynum loc-keynum--red" data-lore-key="fixes">
          <b>{T.fixedSum}</b>
          <span>LIGNES EN PLACEMENT FIXE</span>
        </li>
        <li className="loc-keynum loc-keynum--ivory" data-lore-key="survie">
          <b>{SPECIES_SURVIVAL.length}</b>
          <span>ESPÈCES ONT UNE VAGUE D’ENTRÉE EN SURVIE (CHAMP survivalWave)</span>
        </li>
      </ul>

      <p
        className="loc__lead"
        data-survival-pool-union={SURVIVAL_POOL_INFO.union}
        data-survival-pool-wave1={SURVIVAL_POOL_INFO.wave1.join(', ')}
      >
        <b>RÉSERVOIR DE LA SURVIE :</b> la fonction <code>survivalPool(wave)</code> (<code>game.ts</code>) réunit{' '}
        {SURVIVAL_POOL_INFO.union} espèces sur l’ensemble des vagues
        {SURVIVAL_POOL_INFO.unionAllRoster ? ' (tout ENEMY_ROSTER)' : ''}. Elle s’ouvre par paliers de vague : à la
        vague 1, elle ne contient que {SURVIVAL_POOL_INFO.wave1.length} espèces distinctes ({SURVIVAL_POOL_INFO.wave1.join(', ')}).
        Une espèce du roster n’est donc pas garantie à chaque vague ; sa première vague possible est son champ{' '}
        <code>survivalWave</code>.
      </p>

      <ul className="loc-chaptercounts" aria-label="Nombre d’espèces par chapitre">
        {SPECIES_CHAPTERS.map((chapter) => (
          <li key={chapter.number} data-specieschapitres-chapter-count={chapter.number} data-count={chapter.count}>
            <a href={`#espece-chapitre-${chapter.number}`} onClick={() => audio.click()}>
              <span className="loc-chaptercounts__num">CHAP. {chapter.number}</span>
              <span className="loc-chaptercounts__name">{chapter.name}</span>
              <b>{chapter.count}</b>
              <span className="loc-chaptercounts__sub">
                {chapter.fixedCount} fixes · {chapter.randomCount} en tirage
              </span>
            </a>
          </li>
        ))}
      </ul>

      <nav className="loc-toc" aria-label="Chapitres et Survie de la page LES ESPÈCES PAR CHAPITRE">
        {SPECIES_CHAPTERS.map((chapter) => (
          <a key={chapter.number} href={`#espece-chapitre-${chapter.number}`} onClick={() => audio.click()}>
            {chapter.number} · {chapter.name} ({chapter.count})
          </a>
        ))}
        <a href="#especes-survie" onClick={() => audio.click()}>
          SURVIE ({SPECIES_SURVIVAL.length})
        </a>
      </nav>

      <div className="loc-species">
        {SPECIES_CHAPTERS.map((chapter) => {
          const chapterInfo = CHAPTERS_3D[chapter.number - 1];
          return (
            <section
              key={chapter.number}
              id={`espece-chapitre-${chapter.number}`}
              className="loc-species-chapter"
              data-espece-chapitre={chapter.number}
              style={{ ['--loc-accent' as string]: chapterInfo?.color ?? '#d9a621' }}
            >
              <header className="loc-species-chapter__head">
                <span className="loc-chapter__num">CHAPITRE {chapter.number}</span>
                <h3>{chapter.name}</h3>
                <p className="loc-species-chapter__counts">
                  <b data-espece-chapitre-count={chapter.count}>{chapter.count} ESPÈCES</b> · {chapter.fixedCount} en
                  placement fixe · {chapter.randomCount} en tirage de salle / Survie
                </p>
              </header>

              <div className="loc-table-wrap">
                <table className="loc-table loc-table--species" data-espece-chapitre-table={chapter.number}>
                  <caption className="sr-only">
                    Espèces pouvant apparaître au chapitre {chapter.number} {chapter.name} : rang, espèce, PV, placement
                    et lien vers la fiche
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">RANG</th>
                      <th scope="col">ESPÈCE</th>
                      <th scope="col">PV</th>
                      <th scope="col">PLACEMENT</th>
                      <th scope="col">FICHE</th>
                    </tr>
                  </thead>
                  <tbody data-espece-chapitre-group="fixe">
                    <tr className="loc-group">
                      <th scope="colgroup" colSpan={5}>
                        PLACEMENT FIXE DANS LE CHAPITRE — {chapter.fixedCount} ESPÈCE
                        {chapter.fixedCount > 1 ? 'S' : ''}
                      </th>
                    </tr>
                    {chapter.fixed.map((row) => (
                      <FixedRow key={row.type} row={row} />
                    ))}
                  </tbody>
                  <tbody data-espece-chapitre-group="alea">
                    <tr className="loc-group">
                      <th scope="colgroup" colSpan={5}>
                        TIRAGE DE SALLE / SURVIE — PLACEMENT ALÉATOIRE — {chapter.randomCount} ESPÈCE
                        {chapter.randomCount > 1 ? 'S' : ''}
                      </th>
                    </tr>
                    {chapter.random.map((row) => (
                      <RandomRow key={row.type} row={row} />
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="loc-species-chapter__links">
                <a href={`#chapitre-3d-${chapter.number}`} onClick={() => audio.click()}>
                  DÉCOR ET AMBIANCE DU CHAPITRE {chapter.number} — #chapitre-3d-{chapter.number}{' '}
                  <span aria-hidden="true">→</span>
                </a>
              </p>
            </section>
          );
        })}

        <section id="especes-survie" className="loc-species-chapter" data-especes-survie="true">
          <header className="loc-species-chapter__head">
            <span className="loc-chapter__num">SURVIE</span>
            <h3>SURVIE — LES {SPECIES_SURVIVAL.length} ESPÈCES DU RÉSERVOIR (SUR L’ENSEMBLE DES VAGUES)</h3>
            <p className="loc-species-chapter__counts">
              <b data-especes-survie-count={SPECIES_SURVIVAL.length}>{SPECIES_SURVIVAL.length} ESPÈCES</b> · vague
              d’entrée lue dans <code>ENEMY_ROSTER.survivalWave</code>
            </p>
          </header>
          <p className="loc__lead">
            En Survie, les espèces sont tirées au hasard dans le réservoir <code>survivalPool(wave)</code> (
            <code>game.ts</code>), qui s’ouvre par paliers : à la vague 1, {SURVIVAL_POOL_INFO.wave1.length} espèces
            distinctes seulement ({SURVIVAL_POOL_INFO.wave1.join(', ')}). Aucun niveau n’est associé à une espèce ici. La
            colonne « vague d’entrée » donne la première vague de Survie où l’espèce peut sortir (
            <code>survivalWave</code>, lue dans <code>enemyRoster.ts</code>).
          </p>
          <div className="loc-table-wrap">
            <table className="loc-table loc-table--species" data-especes-survie-table="true">
              <caption className="sr-only">
                Les {SPECIES_SURVIVAL.length} espèces de la Survie : rang, espèce, PV, vague d’entrée, placement
                aléatoire et lien vers la fiche
              </caption>
              <thead>
                <tr>
                  <th scope="col">RANG</th>
                  <th scope="col">ESPÈCE</th>
                  <th scope="col">PV</th>
                  <th scope="col">VAGUE D’ENTRÉE</th>
                  <th scope="col">PLACEMENT</th>
                  <th scope="col">FICHE</th>
                </tr>
              </thead>
              <tbody>
                {SPECIES_SURVIVAL.map((row) => (
                  <tr key={row.type} data-species={row.type} data-placement="survie">
                    <td data-label="RANG">
                      <RankCell rank={row.rank} />
                    </td>
                    <th scope="row" data-label="ESPÈCE">
                      <span className="loc-name">{row.name}</span>
                      <span className="loc-sub">
                        <code>#espece-{row.type}</code>
                        <WaveNote wave={row.wave} />
                      </span>
                    </th>
                    <td data-label="PV">
                      <span className="loc-num">{row.hp}</span>
                    </td>
                    <td data-label="VAGUE D’ENTRÉE">
                      <span className="loc-num">{row.survivalWave}</span>
                    </td>
                    <td data-label="PLACEMENT">
                      <span className="loc-place loc-place--random">Tirage aléatoire (survivalPool)</span>
                    </td>
                    <td data-label="FICHE">
                      <SpeciesLink type={row.type} name={row.name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <p className="loc__foot">
        Rangs : ordre des {T.total} entrées de <code>ENEMY_ROSTER</code> (1re à {T.total}e). PV : champ <code>hp</code>{' '}
        de chaque entrée. Vague d’ajout : champ <code>wave</code> de <code>enemyRoster.ts</code> (v1.16 quand il est
        absent pour une espèce nouvelle) ; les 10 espèces historiques n’ont pas de vague d’ajout documentée. Placement fixe : niveau(x) où l’espèce est forcée ou posée en dur par le code, lus dans{' '}
        <code>gameSpeciesLevels.ts</code> (généré depuis <code>game-src</code>). Tirage de salle : espèce du réservoir
        du chapitre sans placement fixe ; son niveau n’est jamais garanti. Voir aussi{' '}
        <a href="#espece-chapitre-7" onClick={() => audio.click()}>
          LES ESPÈCES DU CHAPITRE 7
        </a>
        ,{' '}
        <a href="#trouver-especes" onClick={() => audio.click()}>
          OÙ TROUVER CHAQUE ESPÈCE
        </a>{' '}
        et{' '}
        <a href="#chapitres-3d" onClick={() => audio.click()}>
          LES 7 CHAPITRES EN 3D
        </a>
        .
      </p>
    </section>
  );
}
