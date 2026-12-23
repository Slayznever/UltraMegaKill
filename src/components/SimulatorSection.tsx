import type { CSSProperties } from 'react';
import { LEVEL_COUNT } from '../../game-src/src/game/levels';
import {
  abyssLevels,
  copperLevels,
  machineLevels,
  pantheonLevels,
  simAdds,
  simChapterRange,
  simBorrows,
  simCanon,
  simCanonLinks,
  simChapters,
  simModuleUpdated,
  simModuleVersion,
  simStats,
  simUpdates,
} from '../data/simulator';
import { audio } from '../lib/audio';
import { GameGradePanel } from './GameGradePanel';
import { GameBossArchetypes } from './GameBossArchetypes';
import { GameRoomBosses } from './GameRoomBosses';
import { GameCopperChapter } from './GameCopperChapter';
import { GameLevelsTable } from './GameLevelsTable';
import { GameMuseumCard } from './GameMuseumCard';
import { GameRenderPanel } from './GameRenderPanel';
import { GameRosterSection } from './GameRosterSection';
import { GameRankCalculator } from './GameRankCalculator';
import { SectionHead, Tag } from './ui';

export function SimulatorSection() {
  return (
    <section id="simulateur" className="guide-section sim-section" aria-labelledby="simulateur-title">
      <SectionHead
        id="simulateur"
        kicker="02 // LE SIMULATEUR"
        title={
          <>
            UN JEU DANS LE JEU.
            <br />
            <span className="is-blood">L&apos;ABÎME N&apos;EST PAS LE CANON.</span>
          </>
        }
        intro="Le bouton JOUER de ce site ouvre un FPS maison : Le Simulateur. Il partage la mine, le sang et le style d'ULTRAKILL, mais son histoire est la sienne. Voici ce qu'il ajoute, ce qu'il emprunte, et ce qui reste du canon."
        tag="FAIT"
      />

      <dl className="sim-stats" aria-label="Le simulateur en chiffres">
        {simStats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="sim-contract">
        <span className="kicker">RÈGLE DE LECTURE</span>
        <p>
          <b>Le simulateur est un jeu de fan, pas une extension d&apos;ULTRAKILL.</b> Son chapitre final, l&apos;Abîme,
          n&apos;est pas la couche IX du jeu : c&apos;est sa propre histoire. La vraie Treachery n&apos;est pas sortie et
          reste marquée « À VENIR » dans le guide. Les sections de lore — personnages, couches, chronologie,
          dossiers, bestiaire, lexique — décrivent ULTRAKILL et ne sont jamais complétées par le simulateur. Seuls
          les encarts « SIMULATEUR WEB » de l&apos;Arsenal décrivent le jeu maison, et ils le signalent.
        </p>
      </div>

      <h3 className="subhead">
        <span>L&apos;ÉTAT DU MODULE</span>
        <span className="subhead__note">
          MISE À JOUR DU {simModuleUpdated} · v{simModuleVersion}
        </span>
      </h3>
      <ol className="sim-state">
        {simUpdates.map((update, index) => (
          <li key={update.name} className="sim-state__item">
            <div className="sim-state__top">
              <Tag value={update.state} />
              <span className="sim-state__idx" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h4>{update.name}</h4>
            <p>{update.detail}</p>
          </li>
        ))}
      </ol>

      <h3 className="subhead">
        <span>
          {simChapters.length} CHAPITRES, {LEVEL_COUNT} NIVEAUX
        </span>
        <span className="subhead__note">
          {simChapterRange.first} → {simChapterRange.last}
        </span>
      </h3>
      <div className="sim-chapters">
        {simChapters.map((chapter) => (
          <article
            key={chapter.num}
            className="sim-chapter"
            style={{ '--chapter-color': chapter.color } as CSSProperties}
          >
            <div className="sim-chapter__top">
              <span className="sim-chapter__num" aria-hidden="true">
                {chapter.num}
              </span>
              <span className="sim-chapter__origin">{chapter.origin}</span>
            </div>
            <h4>{chapter.name}</h4>
            <span className="sim-chapter__sub">{chapter.subtitle}</span>
            <p>{chapter.text}</p>
            <span className="sim-chapter__codes">{chapter.codes}</span>
          </article>
        ))}
      </div>

      <GameRankCalculator />

      <GameGradePanel />

      <GameMuseumCard />

      <GameLevelsTable />

      <GameCopperChapter />

      <GameBossArchetypes />

      <GameRoomBosses />

      <GameRosterSection />

      <GameRenderPanel />

      <div className="sim-split">
        <div className="sim-panel">
          <h3 className="subhead">
            <span>CE QUE LE SIMULATEUR AJOUTE</span>
            <span className="subhead__note">HORS CANON</span>
          </h3>
          <ul className="sim-list sim-list--add">
            {simAdds.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="sim-panel">
          <h3 className="subhead">
            <span>CE QU&apos;IL EMPRUNTE À ULTRAKILL</span>
            <span className="subhead__note">MOTIFS ET NOMS</span>
          </h3>
          <ul className="sim-list sim-list--borrow">
            {simBorrows.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sim-abyss">
        <div className="sim-abyss__head">
          <h3 className="subhead">
            <span>DANS L&apos;ABÎME : DIX NIVEAUX, DIX BOSS</span>
            <span className="subhead__note">CHAPITRE 4 · ORIGINAL</span>
          </h3>
          <p>
            Le chapitre 4 du simulateur porte le nom de Treachery, mais il ne raconte pas la couche IX. Ses dix niveaux
            et ses dix boss sont des créations du jeu maison, du premier au dernier :
          </p>
        </div>
        <ol className="sim-abyss__list">
          {abyssLevels.map((level) => (
            <li key={level.code}>
              <span className="sim-abyss__code">{level.code}</span>
              <span className="sim-abyss__name">{level.name}</span>
              <span className="sim-abyss__boss">{level.boss}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="sim-abyss sim-abyss--gold">
        <div className="sim-abyss__head">
          <h3 className="subhead">
            <span>LE PANTHÉON : DIX NIVEAUX, DIX BOSS</span>
            <span className="subhead__note">CHAPITRE 5 · POST-GAME</span>
          </h3>
          <p>
            Débloqué après les quarante niveaux, le chapitre 5 emprunte à l&apos;Orgueil son titre seulement : une
            cathédrale d&apos;ivoire et d&apos;or, ses propres niveaux, ses propres boss et son propre écran de fin.
          </p>
        </div>
        <ol className="sim-abyss__list">
          {pantheonLevels.map((level) => (
            <li key={level.code}>
              <span className="sim-abyss__code">{level.code}</span>
              <span className="sim-abyss__name">{level.name}</span>
              <span className="sim-abyss__boss">{level.boss}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="sim-abyss">
        <div className="sim-abyss__head">
          <h3 className="subhead">
            <span>LA MACHINE-MONDE : DIX NIVEAUX, DIX BOSS</span>
            <span className="subhead__note">CHAPITRE 6 · CRÉATION ORIGINALE</span>
          </h3>
          <p>
            Débloqué après les dix niveaux du Panthéon, le chapitre 6 raconte l&apos;horloge qui fait tourner
            l&apos;enfer : ses rouages, ses chaudières et son Cœur. Ses dix niveaux ont chacun leur boss.
          </p>
        </div>
        <ol className="sim-abyss__list">
          {machineLevels.map((level) => (
            <li key={level.code}>
              <span className="sim-abyss__code">{level.code}</span>
              <span className="sim-abyss__name">{level.name}</span>
              <span className="sim-abyss__boss">{level.boss}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="sim-abyss sim-abyss--copper">
        <div className="sim-abyss__head">
          <h3 className="subhead">
            <span>LA PORTE DE CUIVRE : DIX NIVEAUX, DIX BOSS</span>
            <span className="subhead__note">CHAPITRE 7 · FINAL (v1.24)</span>
          </h3>
          <p>
            Débloqué après les dix niveaux de la Machine-Monde, le septième et dernier chapitre mène au-delà des
            rouages : un lieu de cuivre et de passages, fait de portiques, de herses et de serrures. Dix niveaux, dix
            boss de 420 à 700 PV — dont le MÉTAMORPHE, qui change de phase à chaque palier de PV, et l&apos;INVOCATEUR,
            qui ouvre des portes à renforts —, cinq crânes d&apos;or dont la herse de cuivre, le danger de courant et
            l&apos;ambiance Seuil de cuivre.
          </p>
        </div>
        <ol className="sim-abyss__list">
          {copperLevels.map((level) => (
            <li key={level.code}>
              <span className="sim-abyss__code">{level.code}</span>
              <span className="sim-abyss__name">{level.name}</span>
              <span className="sim-abyss__boss">{level.boss}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="sim-canon">
        <h3 className="subhead">
          <span>CE QUI RESTE DU CANON</span>
          <span className="subhead__note">SECTIONS DE LORE</span>
        </h3>
        <ul className="sim-canon__list">
          {simCanon.map((item) => (
            <li key={item}>
              <span aria-hidden="true">▸</span> {item}
            </li>
          ))}
        </ul>
        <div className="sim-canon__links">
          {simCanonLinks.map((link) => (
            <a key={link.to} href={link.to} onClick={() => audio.click()}>
              {link.label} <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>

      <div className="sim-cta">
        <div>
          <span className="kicker">LE JEU MAISON</span>
          <h3>LE SIMULATEUR EST EN LIGNE.</h3>
          <p>
            Clavier et souris requis. Le module s&apos;ouvre dans un écran du site ; le moteur 3D ne se charge qu&apos;au
            clic sur JOUER.
          </p>
        </div>
        <div className="sim-cta__actions">
          <a className="btn btn--red" href="#/play" onClick={() => audio.click()}>
            OUVRIR LE MODULE JEU <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn--ghost" href="./game/" onClick={() => audio.click()}>
            LANCER LE SIMULATEUR <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
