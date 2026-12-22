import {
  QUALITY_DETECTED,
  QUALITY_DETECT_RULES,
  QUALITY_SETTING_LABEL,
  QUALITY_STORAGE_KEY,
  GAME_LAYOUTS,
  RENDER_CHAPTERS,
  RENDER_LEVELS_PER_CHAPTER,
  RENDER_MOOD_ROWS,
  RENDER_PIPELINE,
  RENDER_QUALITIES,
  RENDER_VERSION,
  renderNumber,
} from '../data/gameRender';

/** Rendu 3D, qualité graphique et ambiances par chapitre (v1.16), lus dans renderData.ts et settings.ts. */
export function GameRenderPanel() {
  return (
    <div className="grn" id="sim-rendu" role="region" aria-labelledby="grn-title">
      <div className="glv__head">
        <p className="kicker">RENDU 3D // QUALITÉ GRAPHIQUE // AMBIANCES PAR CHAPITRE</p>
        <h3 className="glv__title" id="grn-title">
          TROIS QUALITÉS, UN POST-TRAITEMENT HDR.
          <br />
          <span className="is-blood">UNE AMBIANCE PAR CHAPITRE.</span>
        </h3>
        <p className="glv__lead">
          Le module v{RENDER_VERSION} ajoute le réglage <b>{QUALITY_SETTING_LABEL}</b> (
          {RENDER_QUALITIES.map((q) => q.label).join(' / ')}) dans les options, mémorisé dans{' '}
          <code>{QUALITY_STORAGE_KEY}</code>, et une ambiance complète par chapitre. Les trois qualités, la chaîne de
          post-traitement, l’étalonnage et les six ambiances ci-dessous sont lus dans{' '}
          <code>game-src/src/game/engine/renderData.ts</code> et <code>game-src/src/game/settings.ts</code>.
        </p>
      </div>

      <div className="grn-qualities" role="list" aria-label="Les trois qualités graphiques">
        {RENDER_QUALITIES.map((q) => (
          <article
            key={q.id}
            className={`grn-q grn-q--${q.id}${q.id === QUALITY_DETECTED ? ' is-detected' : ''}`}
            role="listitem"
            data-quality={q.id}
            data-scale={q.scale}
            data-msaa={q.msaa}
          >
            <header className="grn-q__head">
              <h4>{q.label}</h4>
              {q.id === QUALITY_DETECTED ? <span className="grn-q__badge">DÉTECTÉ SUR CET APPAREIL</span> : null}
            </header>
            <dl className="grn-q__stats">
              <div>
                <dt>RENDU INTERNE</dt>
                <dd>
                  {renderNumber(q.scale * 100)} % · pixel ratio ≤ {renderNumber(q.ratioCap)}
                </dd>
              </div>
              <div>
                <dt>BLOOM</dt>
                <dd>{q.bloom ? `${q.bloomPasses} PASSE${q.bloomPasses > 1 ? 'S' : ''} H+V` : 'DÉSACTIVÉ'}</dd>
              </div>
              <div>
                <dt>ANTICRÉNELAGE</dt>
                <dd>{q.msaa > 0 ? `MSAA ${q.msaa}×` : 'FXAA'}</dd>
              </div>
              <div>
                <dt>OMBRES PORTÉES</dt>
                <dd>{q.effects.shadows ? 'OUI (SOLEIL, DÉCORS, SOLIDES)' : 'NON'}</dd>
              </div>
              <div>
                <dt>SOLEIL DIRECTIONNEL</dt>
                <dd>×{renderNumber(q.effects.sunMul)}</dd>
              </div>
              <div>
                <dt>REFLETS PBR</dt>
                <dd>
                  SCÈNE {renderNumber(q.effects.sceneEnv)} · NIVEAU {renderNumber(q.effects.levelEnv)}
                </dd>
              </div>
              <div>
                <dt>PARTICULES</dt>
                <dd>{renderNumber(q.effects.particles * 100)} %</dd>
              </div>
              <div>
                <dt>LUMIÈRES DYNAMIQUES</dt>
                <dd>{q.effects.dynamicLights ? 'OUI' : 'COUPÉES'}</dd>
              </div>
              <div>
                <dt>DÉCORS LOURDS</dt>
                <dd>{q.effects.heavyDeco ? 'OUI' : 'ALLÉGÉS'}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <p className="grn-note">
        Détection automatique au premier lancement (<code>detectDefaultQuality</code>) : {QUALITY_DETECT_RULES.join(' ')} Le
        réglage se change dans les options du jeu et reste mémorisé dans <code>{QUALITY_STORAGE_KEY}</code>. Pour le décor
        lourd (arches, colonnes, câbles, bannières, débris, buses, rouages), le réglage <b>{QUALITY_SETTING_LABEL}</b> le
        masque en <b>BAS</b> et l’affiche en <b>MOYEN</b> et <b>HAUT</b> ; les lampes restent.
      </p>

      <div className="grn-block" id="sim-rendu-dispositions">
        <p className="kicker">DISPOSITIONS DE SALLE — {GAME_LAYOUTS.length} DISPOSITIONS</p>
        <h4 className="subhead">UNE SALLE PROPRE À CHAQUE CHAPITRE 1 À 5, MACHINERIE CENTRALE EN 6-06</h4>
        <p className="grn-note">
          Chaque zone procédurale prend la disposition rendue par <code>roomLayoutFor</code> (lus dans{' '}
          <code>game-src/src/game/level/level.ts</code>, hors salle historique du slot 0) : salle ouverte, piliers, couloir
          central et galeries surélevées pour la base, puis une disposition dédiée par chapitre en v1.21 (CHICANE DES
          CÂBLES, SALLE DES COFFRES, LIGNE DES FORGES, ÎLOTS SÉPARÉS, COLONNADE CENTRALE) et la MACHINERIE CENTRALE du
          chapitre 6. Chacune change la couverture, les lignes de tir, les apparitions et les secrets.
        </p>
        <div className="gsn-table-wrap">
          <table className="gsn-table grn-table" id="render-layouts-table">
            <caption>Dispositions de salle lues dans level.ts (ROOM_LAYOUT_NAMES, roomLayoutFor)</caption>
            <thead>
              <tr>
                <th scope="col">DISPOSITION</th>
                <th scope="col">NIVEAUX</th>
              </tr>
            </thead>
            <tbody>
              {GAME_LAYOUTS.map((layout) => (
                <tr key={layout.id} data-layout={layout.id}>
                  <th scope="row">{layout.name}</th>
                  <td data-label="NIVEAUX">{layout.levels.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grn-block" id="sim-rendu-pipeline">
        <p className="kicker">LE POST-TRAITEMENT, PASSE PAR PASSE</p>
        <h4 className="subhead">QUATRE ÉTAPES, DE LA SCÈNE HDR À LA PRÉSENTATION</h4>
        <ol className="grn-pipe">
          {RENDER_PIPELINE.map((step, index) => (
            <li key={step.id} className="grn-pipe__step" data-step={step.id}>
              <span className="grn-pipe__n" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h5>{step.title}</h5>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grn-block" id="sim-rendu-mood">
        <p className="kicker">L’ÉTALONNAGE — PostMood</p>
        <h4 className="subhead">CE QUE CHAQUE AMBIANCE RÈGLE AVANT ET APRÈS LE TONE MAPPING</h4>
        <div className="gsn-table-wrap">
          <table className="gsn-table grn-table" id="render-mood-table">
            <caption>Paramètres de l’étalonnage lus dans renderData.ts (DEFAULT_MOOD)</caption>
            <thead>
              <tr>
                <th scope="col">PARAMÈTRE</th>
                <th scope="col">RÔLE</th>
                <th scope="col">DÉFAUT</th>
              </tr>
            </thead>
            <tbody>
              {RENDER_MOOD_ROWS.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.label}</th>
                  <td data-label="RÔLE">{row.role}</td>
                  <td data-label="DÉFAUT" className="grn-table__val">
                    {row.def}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grn-block" id="sim-rendu-ambiances">
        <p className="kicker">AMBIANCES DES SIX CHAPITRES</p>
        <h4 className="subhead">LUMIÈRES, BROUILLARD, DÔME CÉLESTE, PMREM ET ÉTALONNAGE</h4>
        <p className="grn-note">
          Chaque niveau applique l’ambiance de son chapitre (<code>Math.floor(niveau / {RENDER_LEVELS_PER_CHAPTER})</code>
          ) : lumières, brouillard exponentiel, dôme céleste visible par les oculus des plafonds, environnement PBR
          régénéré (PMREM) et étalonnage de la passe de composition.
        </p>
        <div className="grn-chapters">
          {RENDER_CHAPTERS.map((ch) => (
            <article key={ch.key} className="grn-chapter" data-chapter={ch.key} data-fog={ch.fogDensity} data-stars={ch.domeStars}>
              <header className="grn-chapter__head">
                <span className="grn-chapter__num" aria-hidden="true">
                  {ch.num}
                </span>
                <div>
                  <h5>{ch.title}</h5>
                  <span className="grn-chapter__sub">
                    {ch.chapterName} · {ch.codes}
                  </span>
                </div>
              </header>
              <div className="grn-chapter__swatches" aria-hidden="true">
                <span style={{ background: ch.swatch.zenith }} title="Zénith" />
                <span style={{ background: ch.swatch.horizon }} title="Horizon" />
                <span style={{ background: ch.swatch.sun }} title="Soleil" />
                <span style={{ background: ch.swatch.fog }} title="Brouillard" />
              </div>
              <dl className="grn-chapter__stats">
                <div>
                  <dt>BROUILLARD</dt>
                  <dd>{renderNumber(ch.fogDensity)}</dd>
                </div>
                <div>
                  <dt>ÉTOILES</dt>
                  <dd>{renderNumber(ch.domeStars)}</dd>
                </div>
                <div>
                  <dt>EXPOSITION</dt>
                  <dd>{renderNumber(ch.exposure)}</dd>
                </div>
                <div>
                  <dt>BLOOM</dt>
                  <dd>
                    {renderNumber(ch.bloom)} · seuil {renderNumber(ch.bloomThreshold)}
                  </dd>
                </div>
                <div>
                  <dt>CONTRASTE</dt>
                  <dd>{renderNumber(ch.contrast)}</dd>
                </div>
                <div>
                  <dt>SATURATION</dt>
                  <dd>{renderNumber(ch.saturation)}</dd>
                </div>
                <div>
                  <dt>VIGNETTE</dt>
                  <dd>{renderNumber(ch.vignette)}</dd>
                </div>
                <div>
                  <dt>GRAIN</dt>
                  <dd>{renderNumber(ch.grain)}</dd>
                </div>
                <div>
                  <dt>SCANLINES</dt>
                  <dd>{renderNumber(ch.scan)}</dd>
                </div>
                <div>
                  <dt>ABERRATION</dt>
                  <dd>{renderNumber(ch.aberration)}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      <p className="gsn-source">
        Sources : <code>game-src/src/game/engine/renderData.ts</code> (POST_QUALITY, DEFAULT_MOOD, CHAPTER_AMBIENCE),{' '}
        <code>game-src/src/game/engine/post.ts</code> (cible HDR, bloom séparable, ACES, FXAA, MSAA 4×),{' '}
        <code>game-src/src/game/engine/ambience.ts</code> (lumières, dôme céleste, PMREM),{' '}
        <code>game-src/src/game/settings.ts</code> (QUALITÉ GRAPHIQUE, détection automatique, {QUALITY_STORAGE_KEY}),{' '}
        <code>game-src/src/game/game.ts</code> (applyQuality, applyAmbience), <code>fx/fx.ts</code> et{' '}
        <code>level/level.ts</code> (particules, lumières dynamiques, décors lourds, reflets, ombres),{' '}
        <code>game-src/src/game/levels.ts</code> (chapitres, {RENDER_LEVELS_PER_CHAPTER} niveaux par chapitre).
      </p>
    </div>
  );
}
