import {
  QUALITY_DETECTED,
  QUALITY_DETECT_RULES,
  QUALITY_SETTING_LABEL,
  QUALITY_STORAGE_KEY,
  GAME_LAYOUTS,
  RENDER_CHAPTERS,
  RENDER_EXTRA_AMBIENCES,
  RENDER_LEVELS_PER_CHAPTER,
  RENDER_MOOD_ROWS,
  RENDER_PIPELINE,
  RENDER_QUALITIES,
  RENDER_VERSION,
  renderNumber,
} from '../data/gameRender';
import { V137_SHOTS } from '../data/gameV137';
import { V138_SHOTS } from '../data/gameV138';
import { V139_SHOTS } from '../data/gameV139';
import { V140_SHOTS } from '../data/gameV140';
import { V145_SHOTS } from '../data/gameV145';
import { DESIGN_V161, RENDER_PERF_V161 } from '../data/gameV161Render';
import { DESIGN_V163, RENDER_PERF_V163 } from '../data/gameV163Render';
import { DESIGN_V166, RENDER_PERF_V166 } from '../data/gameV166Render';
import { DESIGN_V168, RENDER_PERF_V168 } from '../data/gameV168Render';
import { DESIGN_V169, RENDER_PERF_V169 } from '../data/gameV169Render';
import { DESIGN_V170, RENDER_PERF_V170 } from '../data/gameV170Render';
import { DESIGN_V171 } from '../data/gameV171Render';
import { DESIGN_V173, RENDER_PERF_V173 } from '../data/gameV173Render';
import { DESIGN_V182 } from '../data/gameV182Render';
import { DESIGN_V183 } from '../data/gameV183Render';
import { DESIGN_V184 } from '../data/gameV184Render';
import { DESIGN_V185 } from '../data/gameV185Render';
import { DESIGN_V186 } from '../data/gameV186Render';
import { DESIGN_V188 } from '../data/gameV188Render';
import { DESIGN_V189, DESIGN_V190 } from '../data/gameV190Render';
import { DESIGN_V191 } from '../data/gameV191Render';
import { DESIGN_V196 } from '../data/gameV196Render';
import { DESIGN_V195 } from '../data/gameV195Render';
import { DESIGN_V194 } from '../data/gameV194Render';
import { DESIGN_V193 } from '../data/gameV193Render';
import { DESIGN_V192 } from '../data/gameV192Render';
import { DESIGN_V187 } from '../data/gameV187Render';
import { DESIGN_V181, RENDER_PERF_V181 } from '../data/gameV181Render';
import { DESIGN_V180, RENDER_PERF_V180 } from '../data/gameV180Render';
import { DESIGN_V179, RENDER_PERF_V179 } from '../data/gameV179Render';
import { DESIGN_V178, RENDER_PERF_V178 } from '../data/gameV178Render';
import { audio } from '../lib/audio';
import { Times } from './Times';
import { DESIGN_V177, RENDER_PERF_V177 } from '../data/gameV177Render';
import { DESIGN_V176, RENDER_PERF_V176 } from '../data/gameV176Render';
import { DESIGN_V175, RENDER_PERF_V175 } from '../data/gameV175Render';
import { DESIGN_V174, RENDER_PERF_V174 } from '../data/gameV174Render';
import { V169_FORM_ROOM } from '../data/gameV169';
import { DESIGN_V167, RENDER_PERF_V167 } from '../data/gameV167Render';
import { DESIGN_V165, RENDER_PERF_V165 } from '../data/gameV165Render';
import { DESIGN_V164, RENDER_PERF_V164 } from '../data/gameV164Render';
import { DESIGN_V162, RENDER_PERF_V162 } from '../data/gameV162Render';
import { V162_POINTES } from '../data/gameV162';
import { DESIGN_V160, RENDER_PERF_V160 } from '../data/gameV160Render';
import { DESIGN_V159, RENDER_PERF_V159 } from '../data/gameV159Render';
import { DESIGN_V158, RENDER_PERF_V158 } from '../data/gameV158Render';
import { DESIGN_V157, RENDER_PERF_V157 } from '../data/gameV157Render';
import { V156_SHOTS } from '../data/gameV156';
import { DESIGN_V156, RENDER_PERF_V156 } from '../data/gameV156Render';
import { V155_SHOTS } from '../data/gameV155';
import { DESIGN_V155, RENDER_PERF_V155 } from '../data/gameV155Render';
import { V154_SHOTS } from '../data/gameV154Render';
import { DESIGN_V154, RENDER_PERF_V154 } from '../data/gameV154Render';
import { V153_SHOTS } from '../data/gameV153';
import { DESIGN_V153, RENDER_PERF_V153 } from '../data/gameV153Render';
import { V152_SHOTS } from '../data/gameV152';
import { DESIGN_V152, RENDER_PERF_V152 } from '../data/gameV152Render';
import { V151_SHOTS } from '../data/gameV151';
import { DESIGN_V151, RENDER_PERF_V151 } from '../data/gameV151Render';
import { V150_SHOTS } from '../data/gameV150';
import { DESIGN_V150, RENDER_PERF_V150 } from '../data/gameV150Render';
import { V149_SHOTS } from '../data/gameV149';
import { DESIGN_V149, RENDER_PERF_V149 } from '../data/gameV149Render';
import { V148_SHOTS } from '../data/gameV148';
import { DESIGN_V148, RENDER_PERF_V148 } from '../data/gameV148Render';
import { V147_SHOTS } from '../data/gameV147';
import { DESIGN_V147, RENDER_PERF_V147 } from '../data/gameV147Render';
import { V146_SHOTS } from '../data/gameV146';
import { DESIGN_V146, RENDER_PERF_V146 } from '../data/gameV146Render';
import { V144_SHOTS } from '../data/gameV144';
import { V143_SHOTS } from '../data/gameV143';
import { V142_SHOTS } from '../data/gameV142';
import { V141_SHOTS } from '../data/gameV141';
import { DESIGN_V145, RENDER_PERF_V145, DESIGN_V144, RENDER_PERF_V144, DESIGN_V143, RENDER_PERF_V143, DESIGN_V142, RENDER_PERF_V142, DESIGN_V128, DESIGN_V129, DESIGN_V130, DESIGN_V131, DESIGN_V132, DESIGN_V134, DESIGN_V135, DESIGN_V136, DESIGN_V137, DESIGN_V138, DESIGN_V139, DESIGN_V140, DESIGN_V141, RENDER_PERF_V140, RENDER_PERF_V141, RENDER_PERF_V139, RENDER_PERF_V138, RENDER_PERF_V135, RENDER_PERF_V136, RENDER_PERF_V137, HAZARD_NOTE, HAZARD_ROWS, HAZARD_TIMING, RENDER_PERF, RENDER_PERF_V124, RENDER_PERF_V125, RENDER_PERF_V126, RENDER_PERF_V127, RENDER_PERF_V132 } from '../data/gameHazards';

/** Entier avec espace fine insécable entre les milliers (88 786). */
const formatCount = (value: number): string => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
/** Temps de trame avec une décimale, virgule française (21,0 ms). */
const formatMs = (value: number): string => value.toFixed(1).replace('.', ',');

/** Rendu 3D, qualité graphique et ambiances par chapitre (v1.16), lus dans renderData.ts et settings.ts. */
export function GameRenderPanel() {
  const highPass = RENDER_PERF_V125.levels.filter((row) => row.high.median < RENDER_PERF_V125.highBudgetMs);
  const highFail = RENDER_PERF_V125.levels.filter((row) => row.high.median >= RENDER_PERF_V125.highBudgetMs);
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
          post-traitement, l’étalonnage et les neuf ambiances ci-dessous sont lus dans{' '}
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

      <div className="grn-block" id="sim-rendu-dangers">
        <p className="kicker">DANGERS DE SALLE — UN TYPE PAR CHAPITRE (v1.22, COURANT AU CHAPITRE 7 EN v1.24)</p>
        <h4 className="subhead">TÉLÉGRAPHIÉS, ACTIFS PUIS AU REPOS — ÉTEINTS EN QUALITÉ BAS</h4>
        <p className="grn-note">{HAZARD_NOTE}</p>
        <p className="grn-note" data-hazard-v162="true">
          Huitième type hors chapitre depuis la v1.62 : {V162_POINTES.name} (type « {V162_POINTES.kind} »), déclenché au
          passage du joueur, visible au sol avant de frapper, dans trois niveaux seulement — {V162_POINTES.levels} :
          rayon {renderNumber(V162_POINTES.radius)} m, déclenchement à {renderNumber(V162_POINTES.trigger)} m,
          télégraphe {renderNumber(V162_POINTES.warn)} s, actif {renderNumber(V162_POINTES.active)} s, repos{' '}
          {renderNumber(V162_POINTES.rest)} s, {V162_POINTES.damage} dégâts toutes les{' '}
          {renderNumber(V162_POINTES.damageTick)} s en HAUT et en MOYEN, éteinte en BAS. HAZARD_BY_CHAPTER reste à sept
          types et aucun des sept dangers de chapitre n’est modifié (détail dans #design-v162). La v1.63 n’ajoute ni danger ni gardien de salle : ces huit types sont ceux de la v1.62.0.
        </p>
        <div className="gsn-table-wrap">
          <table className="gsn-table grn-table" id="render-hazards-table">
            <caption>
              Dangers de salle lus dans level.ts (HAZARD_BY_CHAPTER, HAZARD_RADIUS, chapterHazard) : cycle{' '}
              {renderNumber(HAZARD_TIMING.warnS)} s d’avertissement + {renderNumber(HAZARD_TIMING.activeS)} s actif +{' '}
              {renderNumber(HAZARD_TIMING.restS)} s de repos (période {renderNumber(HAZARD_TIMING.periodS)} s),{' '}
              {HAZARD_TIMING.damage} dégâts toutes les {renderNumber(HAZARD_TIMING.damageTickS)} s
            </caption>
            <thead>
              <tr>
                <th scope="col">CHAPITRE</th>
                <th scope="col">DANGER</th>
                <th scope="col">RAYON</th>
                <th scope="col">ASPECT</th>
              </tr>
            </thead>
            <tbody>
              {HAZARD_ROWS.map((row) => (
                <tr key={row.id} data-hazard={row.id}>
                  <th scope="row">
                    {row.chapterNum} · {row.chapterName} <small>{row.codes}</small>
                  </th>
                  <td data-label="DANGER">{row.name}</td>
                  <td data-label="RAYON">{renderNumber(row.radius)} m</td>
                  <td data-label="ASPECT">{row.look}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="grn-note">
          Mode QUALITÉ BAS : les dangers de salle sont éteints (maillages lourds masqués, aucun armement, aucune zone
          blessante) ; seule la lampe à arc légère qui les signale reste allumée. {HAZARD_TIMING.perRoom}.
        </p>
      </div>

      <div className="grn-block" id="sim-rendu-perf">
        <p className="kicker">PERFORMANCE DE LA QUALITÉ HAUT — {RENDER_PERF.version}</p>
        <h4 className="subhead">
          DE {renderNumber(RENDER_PERF.beforeMinMs)}–{renderNumber(RENDER_PERF.beforeMaxMs)} MS À{' '}
          {renderNumber(RENDER_PERF.afterMinMs)}–{renderNumber(RENDER_PERF.afterMaxMs)} MS SELON LE CHAPITRE
        </h4>
        <p className="grn-note">
          En QUALITÉ HAUT, le temps de trame passe de {renderNumber(RENDER_PERF.beforeMinMs)} à{' '}
          {renderNumber(RENDER_PERF.beforeMaxMs)} ms avant la {RENDER_PERF.version} à {renderNumber(RENDER_PERF.afterMinMs)} à{' '}
          {renderNumber(RENDER_PERF.afterMaxMs)} ms selon le chapitre, sur un rendu logiciel en {RENDER_PERF.resolution}.{' '}
          {RENDER_PERF.caveat}
        </p>
        <div className="gsn-table-wrap">
          <table className="gsn-table grn-table" id="render-perf-table">
            <caption>
              Temps de trame médian en HAUT ({RENDER_PERF.version}) sur rendu logiciel {RENDER_PERF.resolution}, médiane de 16
              images après 4 images de chauffe
            </caption>
            <thead>
              <tr>
                <th scope="col">NIVEAU</th>
                <th scope="col">MÉDIANE HAUT</th>
              </tr>
            </thead>
            <tbody>
              {RENDER_PERF.levels.map((row) => (
                <tr key={row.code} data-level={row.code}>
                  <th scope="row">{row.code}</th>
                  <td data-label="MÉDIANE HAUT">{renderNumber(row.ms)} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="grn-note">
          {RENDER_PERF.changes} Comparatif : {RENDER_PERF.lowRange}. Ces chiffres viennent du rapport de la{' '}
          {RENDER_PERF.version} ; ils ne sont pas une promesse de fps sur une carte graphique réelle.
        </p>
        <div className="grn-v124" id="render-perf-v124">
          <h5>LECTURE v1.24 — CE QUI EST MESURÉ ET CE QUI NE L’EST PAS</h5>
          <p>
            <b>BUDGET HAUT : SOUS {RENDER_PERF_V124.highBudgetMs} MS.</b> {RENDER_PERF_V124.note}
          </p>
          <p data-bas-noisy="true">
            <b>MÉDIANES BAS BRUITÉES :</b> {RENDER_PERF_V124.basNote}
          </p>
          <p>
            <b>AUCUNE MESURE CHIFFRÉE v1.24 DANS game-src :</b> la v1.24 n’a pas livré de nouvelle campagne ; le chapitre 7
            est vérifié par conception (mêmes lots instanciés, mêmes lampes plafonnées, même culling, décor lourd masqué
            en BAS), pas par un nouveau tableau de temps de trame.
          </p>
        </div>
        <div className="grn-v124" id="render-perf-v125">
          <h5>LECTURE v1.25 — POURQUOI LA QUALITÉ BAS ÉTAIT PLUS LOURDE QUE LA HAUT</h5>
          <p data-bas-fix="true">
            <b>LA CAUSE :</b> {RENDER_PERF_V125.cause}
          </p>
          <p>
            <b>LE CORRECTIF :</b> {RENDER_PERF_V125.fix}
          </p>
          <p>
            <b>PLAFONDS v1.25 :</b> lampes {RENDER_PERF_V125.lampCaps.high} / {RENDER_PERF_V125.lampCaps.medium} /{' '}
            {RENDER_PERF_V125.lampCaps.low} · halos {RENDER_PERF_V125.glowCaps.high} / {RENDER_PERF_V125.glowCaps.medium} /{' '}
            {RENDER_PERF_V125.glowCaps.low} · distance des halos {RENDER_PERF_V125.glowDistances.high} /{' '}
            {RENDER_PERF_V125.glowDistances.medium} / {RENDER_PERF_V125.glowDistances.low} m (HAUT / MOYEN / BAS).
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V125.protocol} {RENDER_PERF_V125.caveat}
          </p>
          <p className="grn-alert" data-high-budget={highFail.length > 0 ? 'not-met' : 'met'}>
            <b>
              BUDGET HAUT SOUS {renderNumber(RENDER_PERF_V125.highBudgetMs)} MS :{' '}
              {highFail.length > 0 ? 'PAS TENU PARTOUT EN RENDU LOGICIEL' : 'TENU'}.
            </b>{' '}
            {highPass.length > 0
              ? `Seul${highPass.length > 1 ? 's' : ''} ${highPass
                  .map((row) => `${row.code} (${renderNumber(row.high.median)} ms)`)
                  .join(', ')} ${highPass.length > 1 ? 'passent' : 'passe'}`
              : 'Aucun niveau ne passe'}
            {highFail.length > 0
              ? ` ; ${highFail
                  .map((row) => `${row.code} (${renderNumber(row.high.median)} ms)`)
                  .join(', ')} ${highFail.length > 1 ? 'dépassent' : 'dépasse'} ${renderNumber(
                  RENDER_PERF_V125.highBudgetMs,
                )} ms.`
              : '.'}{' '}
            {RENDER_PERF_V125.gpuCaveat}
          </p>
          {RENDER_PERF_V125.levels.length > 0 ? (
            <div className="gsn-table-wrap">
              <table className="gsn-table grn-table" id="render-perf-v125-table">
                <caption>
                  Temps de trame v1.25 en ms (médiane / p95) en HAUT, MOYEN et BAS, rendu logiciel headless{' '}
                  {RENDER_PERF.resolution}, pas un GPU réel
                </caption>
                <thead>
                  <tr>
                    <th scope="col">NIVEAU</th>
                    <th scope="col">HAUT MÉDIANE / P95</th>
                    <th scope="col">MOYEN MÉDIANE / P95</th>
                    <th scope="col">BAS MÉDIANE / P95</th>
                  </tr>
                </thead>
                <tbody>
                  {RENDER_PERF_V125.levels.map((row) => (
                    <tr key={row.code} data-level={row.code}>
                      <th scope="row">{row.code}</th>
                      <td data-label="HAUT">
                        {renderNumber(row.high.median)} ms / {renderNumber(row.high.p95)} ms
                      </td>
                      <td data-label="MOYEN">
                        {renderNumber(row.medium.median)} ms / {renderNumber(row.medium.p95)} ms
                      </td>
                      <td data-label="BAS">
                        {renderNumber(row.low.median)} ms / {renderNumber(row.low.p95)} ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="grn-note" data-perf-v125-pending="true">
              Tableau de mesures v1.25 (1-03, 4-03, 6-06, 7-05 · HAUT / MOYEN / BAS · médiane et p95) : campagne en cours,
              chiffres à publier au prochain relevé.
            </p>
          )}
          <p className="grn-note" data-perf-v125-note="true">
            {RENDER_PERF_V125.note}
          </p>
        </div>
        <div className="grn-v124" id="render-perf-v126">
          <h5>LECTURE v1.26 — OÙ PART LE TEMPS ET CE QUI A ÉTÉ COUPÉ</h5>
          <p>
            <b>LA CAUSE :</b> {RENDER_PERF_V126.cause}
          </p>
          <p>
            <b>LE CORRECTIF :</b> {RENDER_PERF_V126.fix}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V126.protocol}
          </p>
          <p className="grn-alert" data-perf-v126-medium={RENDER_PERF_V126.mediumMeasured ? 'measured' : 'not-measured'} data-perf-v126-mode="logiciel">
            <b>QUALITÉ MOYEN : NON RELEVÉE.</b> La campagne v1.26 n’a relevé que le HAUT et le BAS (la recompilation
            des shaders à chaque changement de qualité prenait plusieurs dizaines de secondes dans le navigateur de
            test). <b>RENDU LOGICIEL, PAS UN GPU RÉEL :</b> ces chiffres viennent du navigateur de test, pas d’une
            mesure sur une carte graphique.
          </p>
          {RENDER_PERF_V126.levels.length > 0 ? (
            <div className="gsn-table-wrap">
              <table className="gsn-table grn-table grn-perf-v126-table" id="render-perf-v126-table">
                <caption>
                  Temps de trame v1.26 en ms (médiane / p95) et appels de dessin, navigateur de test, 1440×900 — rendu
                  logiciel, pas un GPU réel. Avant = build v1.25.0, après = build v1.26.0 ; la source ne donne pas de
                  relevé « avant » en BAS.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">NIVEAU</th>
                    <th scope="col">HAUT AVANT (v1.25) MÉD. / P95</th>
                    <th scope="col">HAUT AVANT APPELS</th>
                    <th scope="col">HAUT APRÈS (v1.26) MÉD. / P95</th>
                    <th scope="col">HAUT APRÈS APPELS / TRIANGLES</th>
                    <th scope="col">BAS APRÈS (v1.26) MÉD. / P95</th>
                    <th scope="col">BAS APRÈS APPELS</th>
                  </tr>
                </thead>
                <tbody>
                  {RENDER_PERF_V126.levels.map((row) => (
                    <tr key={row.code} data-level={row.code}>
                      <th scope="row">{row.code}</th>
                      <td data-label="HAUT AVANT">
                        {(row.before.median === null ? '—' : `${renderNumber(row.before.median)} ms`) +
                          (row.before.p95 !== null ? ` / ${renderNumber(row.before.p95)} ms` : ' / —')}
                      </td>
                      <td data-label="HAUT AVANT APPELS">
                        {row.before.calls === null ? '—' : `${row.before.calls} appels`}
                      </td>
                      <td data-label="HAUT APRÈS">
                        {renderNumber(row.after.high.median)} ms / {renderNumber(row.after.high.p95)} ms
                      </td>
                      <td data-label="HAUT APRÈS APPELS">
                        {row.after.high.calls} appels · {Math.round(row.after.high.tris / 1000)} k triangles
                      </td>
                      <td data-label="BAS APRÈS">
                        {renderNumber(row.after.low.median)} ms / {renderNumber(row.after.low.p95)} ms
                      </td>
                      <td data-label="BAS APRÈS APPELS">{row.after.low.calls} appels</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <p className="grn-note" data-perf-v126-note="true">
            {RENDER_PERF_V126.note}
          </p>
          <p className="grn-note" data-perf-v126-caveat="true">
            {RENDER_PERF_V126.caveat} {RENDER_PERF_V126.gpuCaveat}
          </p>
        </div>
        <div className="grn-v124" id="render-perf-v127">
          <h5>LECTURE v1.27 — QUALITÉ MOYEN, PASSE 3D SUR DEUX CHAPITRES, CAPTURES RÉPARÉES</h5>
          <p>
            <b>CAPTURE :</b> {RENDER_PERF_V127.capture}
          </p>
          <p>
            <b>MOYEN :</b> {RENDER_PERF_V127.medium}
          </p>
          <p>
            <b>PASSE 3D :</b> {RENDER_PERF_V127.design}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V127.protocol}
          </p>
          {RENDER_PERF_V127.levels.length > 0 ? (
            <div className="gsn-table-wrap">
              <table className="gsn-table grn-table grn-perf-v127-table" id="render-perf-v127-table">
                <caption>
                  Temps de trame v1.27 en ms (médiane / p95) et appels de dessin, Chromium du cloud, ANGLE Metal en
                  rendu logiciel (pas un GPU réel), 1440×900. Avant = build v1.26.0 re-mesuré dans les mêmes conditions
                </caption>
                <thead>
                  <tr>
                    <th scope="col">NIVEAU</th>
                    <th scope="col">HAUT AVANT (v1.26)</th>
                    <th scope="col">HAUT APRÈS (v1.27)</th>
                    <th scope="col">MOYEN AVANT (v1.26)</th>
                    <th scope="col">MOYEN APRÈS (v1.27)</th>
                    <th scope="col">BAS AVANT (v1.26)</th>
                    <th scope="col">BAS APRÈS (v1.27)</th>
                    <th scope="col">APPELS H / M / B</th>
                  </tr>
                </thead>
                <tbody>
                  {RENDER_PERF_V127.levels.map((row) => (
                    <tr key={row.code} data-level={row.code}>
                      <th scope="row">
                        {row.code}
                        {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                      </th>
                      <td data-label="HAUT AVANT">
                        {renderNumber(row.before.high.median)} ms / {renderNumber(row.before.high.p95)} ms
                      </td>
                      <td data-label="HAUT APRÈS">
                        {renderNumber(row.after.high.median)} ms / {renderNumber(row.after.high.p95)} ms
                      </td>
                      <td data-label="MOYEN AVANT">
                        {renderNumber(row.before.medium.median)} ms / {renderNumber(row.before.medium.p95)} ms
                      </td>
                      <td data-label="MOYEN APRÈS">
                        {renderNumber(row.after.medium.median)} ms / {renderNumber(row.after.medium.p95)} ms
                      </td>
                      <td data-label="BAS AVANT">
                        {renderNumber(row.before.low.median)} ms / {renderNumber(row.before.low.p95)} ms
                      </td>
                      <td data-label="BAS APRÈS">
                        {renderNumber(row.after.low.median)} ms / {renderNumber(row.after.low.p95)} ms
                      </td>
                      <td data-label="APPELS">
                        {row.after.high.calls} / {row.after.medium.calls} / {row.after.low.calls}
                        <br />
                        <small>{Math.round(row.after.high.tris / 1000)} k triangles en HAUT</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <p className="grn-note" data-perf-v127-note="true">
            {RENDER_PERF_V127.note}
          </p>
          <p className="grn-note" data-perf-v127-caveat="true">
            {RENDER_PERF_V127.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v128">
          <h5>LECTURE v1.28 — PASSE 3D DU PRÉLUDE (CHAPITRE 1), 32 ESPÈCES, SIX BOSS DE SALLE</h5>
          <p>
            <b>PRÉLUDE :</b> {DESIGN_V128.prelude}
          </p>
          <p>
            <b>CONTENU :</b> {DESIGN_V128.content}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V128.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v129">
          <h5>LECTURE v1.29 — QUATRE NOUVELLES ESPÈCES (36 AU TOTAL), CHAPITRES 1 À 4 ET SURVIE, CAPTURES DES CHAPITRES 1, 2 ET 3</h5>
          <p>
            <b>BESTIAIRE :</b> {DESIGN_V129.roster}
          </p>
          <p>
            <b>NIVEAUX :</b> {DESIGN_V129.levels}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V129.captures}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V129.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v130">
          <h5>LECTURE v1.30 — LE BRASIER EN 1-09 (7 BOSS DE SALLE), MÂCHOIRES DE PIERRE EN 1-07 ET 2-04, CAPTURES DU DÉCOR DE PRÈS</h5>
          <p>
            <b>BOSS DE SALLE :</b> {DESIGN_V130.boss}
          </p>
          <p>
            <b>DISPOSITION :</b> {DESIGN_V130.layout}
          </p>
          <p>
            <b>DÉCOR :</b> {DESIGN_V130.decor}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V130.captures}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V130.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v131">
          <h5>LECTURE v1.31 — PASSE 3D DE L’ABÎME ET DU PANTHÉON, JOUTEUR ET JETEUR (38 ESPÈCES), CHAPITRES 4 À 7 ET SURVIE DÈS LA VAGUE 10</h5>
          <p>
            <b>DÉCOR :</b> {DESIGN_V131.decor}
          </p>
          <p>
            <b>BESTIAIRE :</b> {DESIGN_V131.species}
          </p>
          <p>
            <b>NIVEAUX :</b> {DESIGN_V131.levels}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V131.captures}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V131.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v132">
          <h5>LECTURE v1.32 — ORBES EN CLOCHE DU JETEUR DIFFUSÉES EN COOP, REMPART ET VENTOUSE (40 ESPÈCES), CHAPITRES 5 À 7 ET SURVIE DÈS LA VAGUE 12, TRAME HAUT / MOYEN / BAS SUR 4-03, 5-06, 6-06 ET 7-05</h5>
          <p>
            <b>COOP :</b> {DESIGN_V132.coop}
          </p>
          <p>
            <b>BESTIAIRE :</b> {DESIGN_V132.species}
          </p>
          <p>
            <b>NIVEAUX :</b> {DESIGN_V132.levels}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V132.captures}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V132.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v134">
          <h5>LECTURE v1.34 — L’ŒIL DE LA FAILLE, 8e BOSS DE SALLE EN 4-08 (300 PV, SOIN +40 PV), REGARD BALAYANT, PAUPIÈRES ET LENTILLE DE FAILLE À CASSER POUR L’AVEUGLER</h5>
          <p>
            <b>GARDIEN :</b> {DESIGN_V134.boss}
          </p>
          <p>
            <b>MÉCANIQUE :</b> {DESIGN_V134.meca}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V134.coop}
          </p>
          <p>
            <b>MUSÉE :</b> {DESIGN_V134.musee}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V134.captures}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V134.perf}
          </p>
        </div>
        <div className="grn-v124" id="design-v141">
          <h5>LECTURE v1.41 — MARCHE VISUELLE : DÉCORS ANCIENS PLUS FINS (ROUILLE, BÉTON, ACIER), HALATION CHAUDE AUTOUR DES HAUTES LUMIÈRES, GRAIN PAR LUMINANCE, CIEL PLUS PROFOND ET BRUME QUI ACCROCHE LA LUMIÈRE, FUMÉE DU CANON AU TIR, MORT D’ENNEMI ORDINAIRE PLUS DENSE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V141.resume}
          </p>
          <p>
            <b>DÉCORS :</b> {DESIGN_V141.decors}
          </p>
          <p>
            <b>LUMIÈRE ET ÉCRAN :</b> {DESIGN_V141.lumiere}
          </p>
          <p>
            <b>ATMOSPHÈRE :</b> {DESIGN_V141.atmosphere}
          </p>
          <p>
            <b>ARMES ET ENNEMIS :</b> {DESIGN_V141.ennemis}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V141.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V141.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V141.captures}
          </p>
          <div className="grn-v137-shots">
            {V141_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V141.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v141-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.40.0 et build v1.41.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.40 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.41</th>
                  <th scope="col">APPELS v1.40 → v1.41</th>
                  <th scope="col">TRIANGLES v1.40 → v1.41</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V141.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.40">
                      {formatMs(row.v140.median)} ms / {formatMs(row.v140.p95)} ms
                    </td>
                    <td data-label="v1.41">
                      {formatMs(row.v141.median)} ms / {formatMs(row.v141.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v140.calls} → {row.v141.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v140.tris)} → {formatCount(row.v141.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v140.programs} → {row.v141.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V141.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V141.protocol}
          </p>
          <p className="grn-note" data-perf-v141-before="true">
            <b>AVANT :</b> {RENDER_PERF_V141.before}
          </p>
          <p className="grn-note" data-perf-v141-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V141.after}
          </p>
          <p className="grn-note" data-perf-v141-note="true">
            {RENDER_PERF_V141.note}
          </p>
          <p className="grn-note" data-perf-v141-caveat="true">
            {RENDER_PERF_V141.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v167" data-design-v167="true">
          <h5>LECTURE v1.67 — DEUX ESPÈCES NEUVES (86 → 88 : LE PROJECTEUR ET LE VITRAIL), 34e DISPOSITION L’ARÊTE, 19e GARDIEN LE CARROUSEL (5-08 LES MARCHES D’OR), CORRECTION DE TEXTE DE L’AURÉOLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V167.resume}
          </p>
          <p>
            <b>LE PROJECTEUR :</b> {DESIGN_V167.projecteur}
          </p>
          <p>
            <b>FAISCEAU DU PROJECTEUR :</b> {DESIGN_V167.projecteurFaisceau}
          </p>
          <p>
            <b>LE VITRAIL :</b> {DESIGN_V167.vitrail}
          </p>
          <p>
            <b>BULLE DU VITRAIL :</b> {DESIGN_V167.vitrailBulle}
          </p>
          <p>
            <b>L’ARÊTE :</b> {DESIGN_V167.arete}
          </p>
          <p>
            <b>LE CARROUSEL :</b> {DESIGN_V167.carrousel}
          </p>
          <p>
            <b>RONDE ET COUPE :</b> {DESIGN_V167.carrouselRonde}
          </p>
          <p>
            <b>CORRECTION DE TEXTE :</b> {DESIGN_V167.correction}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V167.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V167.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V167.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V167.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V167.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V167.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V167.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v167-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.66.0 → v1.67.0. Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.66.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.66 (1 PASSE)</th>
                  <th scope="col">HAUT v1.67 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V167.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.66">
                      {formatMs(row.v166.median)} ms / {formatMs(row.v166.p95)} ms
                    </td>
                    <td data-label="v1.67">
                      {formatMs(row.v167.median)} ms / {formatMs(row.v167.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v166.calls} → {row.v167.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v166.programs} → {row.v167.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v166.lights} → {row.v167.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V167.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V167.protocol}
          </p>
          <p className="grn-note" data-perf-v167-before="true">
            <b>AVANT :</b> {RENDER_PERF_V167.before}
          </p>
          <p className="grn-note" data-perf-v167-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V167.after}
          </p>
          <p className="grn-note" data-perf-v167-note="true">
            {RENDER_PERF_V167.note}
          </p>
          <p className="grn-note" data-perf-v167-caveat="true">
            {RENDER_PERF_V167.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V167.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v180" data-design-v180="true" data-design-v180-perf="true" data-design-v180-perf-status="concluante-mediane">
          <h5>LECTURE v1.80 — 110e ESPÈCE LE FILET (CERCLE TRAQUEUR INDIGO 0x8a7aff DE RAYON FIXE 2,6 m POSÉ SUR TA POSITION, DONT LE CENTRE GLISSE VERS TOI À 2,6 m/s PENDANT 1,1 s, 11 DÉGÂTS), 111e ESPÈCE LE VAN (TÉLÉGRAPHE 1,0 s D’UN CERCLE FUCHSIA 0xff6ad8 DE 0,9 m, PUIS ANNEAU DE 0,9 À 5,6 m EN 0,9 s, 12 DÉGÂTS AU PASSAGE), 29e GARDIEN LE MASSICOT (3-05 LA COULÉE, LA FOURNAISE, 310 PV, TYPE ZONE, LE COULOIR PUIS LE POINÇON, SOIN +40 PV, CODE COOP 29), 46e DISPOSITION LE CROISILLON (5-09 ET 7-10), PASSE VISUELLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V180.resume}
          </p>
          <p>
            <b>LE FILET :</b> {DESIGN_V180.filet}
          </p>
          <p>
            <b>LE CERCLE TRAQUEUR :</b> {DESIGN_V180.filetCercle}
          </p>
          <p>
            <b>LE VAN :</b> {DESIGN_V180.van}
          </p>
          <p>
            <b>L’ANNEAU BALAYEUR :</b> {DESIGN_V180.vanAnneau}
          </p>
          <p>
            <b>LE MASSICOT :</b> {DESIGN_V180.massicot}
          </p>
          <p>
            <b>LE COULOIR PUIS LE POINÇON :</b> {DESIGN_V180.massicotDeuxAttaques}
          </p>
          <p>
            <b>LE CROISILLON :</b> {DESIGN_V180.croisillon}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V180.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V180.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V180.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V180.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V180.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V180.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v180-table">
              <caption>
                Trame de la salle 6-06, profil (16, 4) sur 55, qualité medium, ANGLE Metal sur Apple M4 Pro : médiane 12,1 ms (update 4,7 / scène 7,4 / rendu 7,5), p95 36 ms, 318 appels de dessin, 120 558 triangles, 8 lampes. Relevé fourni par le chat jeu ; machine partagée, pas un GPU physique dédié. Référence publiée v1.78.0 (qualité HAUTE) : 11,0 / 14,9 ms puis 11,0 / 23,5 ms ; budget du site 13,2 ms.
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">MÉDIANE</th>
                  <th scope="col">P95</th>
                  <th scope="col">UPDATE / SCÈNE / RENDU</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">TRIANGLES</th>
                  <th scope="col">LAMPES</th>
                  <th scope="col">QUALITÉ</th>
                  <th scope="col">MACHINE</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V180.passes.map((pass) => (
                  <tr key={pass.label} data-perf-v180="mesuree">
                    <th scope="row">{pass.label}</th>
                    <td data-label="MÉDIANE">{pass.median}</td>
                    <td data-label="P95">{pass.p95}</td>
                    <td data-label="UPDATE / SCÈNE / RENDU">
                      {pass.update} / {pass.scene} / {pass.render}
                    </td>
                    <td data-label="APPELS">{pass.calls}</td>
                    <td data-label="TRIANGLES">{pass.tris}</td>
                    <td data-label="LAMPES">{pass.lights}</td>
                    <td data-label="QUALITÉ">{pass.quality}</td>
                    <td data-label="MACHINE">{RENDER_PERF_V180.machine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V180.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V180.protocol}
          </p>
          <p>
            <b>RÉFÉRENCE v1.78.0 (6-06 LE CARILLON, 2 PASSES, QUALITÉ HAUTE) :</b>{' '}
            {RENDER_PERF_V180.refV178
              .map((pass) => `${pass.pass} : ${pass.median} / ${pass.p95} (${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières)`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v180-note="true">
            {RENDER_PERF_V180.note}
          </p>
          <p className="grn-note" data-perf-v180-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V180.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V180.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V180.limites}
          </p>
          <p>
            <b>GARDIEN DE SALLE EN 3-05 :</b>{' '}
            <a href="#gardien-massicot" onClick={() => audio.click()}>
              LE MASSICOT — FICHE #gardien-massicot
            </a>
            <span aria-hidden="true"> →</span>
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v196" data-design-v196="true">
          <h5>LECTURE v1.96 — TROIS ESPÈCES (LA PERSIENNE, LA MONTÉE, LE SIFFLET ; 154 → 157), 45e GARDIEN LE CIBOIRE (7-01 LE SEUIL DE CUIVRE ; RÉPARTITION 5/5/6/6/5/7/11 ; RELAIS AVEC LE HUBLOT, HERSE FERMÉE), 62e DISPOSITION LA CITERNE (2-02 SALLE DES COMPTES ET 7-02 LES PASSAGES), PASSE VISUELLE DU CHAPITRE 7 LA PORTE DE CUIVRE : PORTIQUES DE CUIVRE, NERVIURES, LISERÉ AU PLAFOND, LITS DE BRAISES — AUCUNE COLLISION NOUVELLE, AUCUNE LAMPE AJOUTÉE</h5>
          <p>
            <b>JOURNAL DE JEU v1.96 :</b> <Times text={DESIGN_V196.resume} />
          </p>
          <p>
            <b>PASSE VISUELLE DU CHAPITRE 7 :</b> <Times text={DESIGN_V196.visuel} />
          </p>
          <p>
            <b>CONTENU :</b> <Times text={DESIGN_V196.contenu} />
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> <Times text={DESIGN_V196.verifs} />
          </p>
          <p>
            <b>NON TESTÉ :</b> <Times text={DESIGN_V196.limites} />
          </p>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v196" onClick={() => audio.click()}>
              SECTION v1.96 — #v196
            </a>
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v195" data-design-v195="true" data-design-v195-perf="true" data-design-v195-perf-status="mesuree">
          <h5>LECTURE v1.95 — TROIS ESPÈCES (LE COFFRE, LE GLAS, LE PANTHÉON ; 151 → 154), 44e GARDIEN LE REMOUS (4-09 LA DERNIÈRE PORTE ; RÉPARTITION 5/5/6/6/5/7/10), 61e DISPOSITION LE CHANDELIER (3-08 SCORIES ET 5-04 LA NEF BLANCHE), PASSE D’ARÈNE 3D : DEUX BRASEROS ALLUMÉS AUX ANGLES OPPOSÉS DU CARRÉ DE 7,0 m DES 44 ARÈNES DE GARDIEN DE SALLE — CONTRÔLE DE TRAME : ARÈNE DE 4-09 LA DERNIÈRE PORTE, LE REMOUS EN COMBAT, 31,8 ms AU TOTAL, 276 APPELS, 95 794 TRIANGLES, 8 LAMPES, MÉDIANE, QUALITÉ MEDIUM</h5>
          <p>
            <b>JOURNAL DE JEU v1.95 :</b> <Times text={DESIGN_V195.resume} />
          </p>
          <p>
            <b>PASSE D’ARÈNE 3D :</b> <Times text={DESIGN_V195.visuel} />
          </p>
          <p>
            <b>CONTENU :</b> <Times text={DESIGN_V195.contenu} />
          </p>
          <p>
            <b>TRAME :</b> <Times text={DESIGN_V195.perf} />
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v195-table">
              <caption>
                Contrôle de trame v1.95 : profile(24, 6), qualité medium, 1440×900, navigateur cloud (ANGLE Metal sur Apple M4 Pro), 2026-12-30, arène de 4-09 LA DERNIÈRE PORTE pendant le combat de LE REMOUS. 8 lampes, comme en v1.94 ; aucun décor retiré, aucune qualité baissée. La mesure v1.94 (30,3 ms, 323 appels, 173 606 triangles) venait de l’arène de 6-08 LA DYNAMO : salles et gardiens différents, les deux relevés ne sont pas comparables strictement.
              </caption>
              <thead>
                <tr>
                  <th scope="col">SALLE / VUE</th>
                  <th scope="col">MÉDIANE TOTALE</th>
                  <th scope="col">P95</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">TRIANGLES</th>
                  <th scope="col">LAMPES</th>
                  <th scope="col">QUALITÉ</th>
                </tr>
              </thead>
              <tbody>
                <tr data-perf-v195="4-09-garde">
                  <th scope="row">4-09 LA DERNIÈRE PORTE, arène (LE REMOUS en combat)</th>
                  <td data-label="MÉDIANE TOTALE">31,8 ms</td>
                  <td data-label="P95">43,8 ms</td>
                  <td data-label="APPELS">276</td>
                  <td data-label="TRIANGLES">95 794</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v195" onClick={() => audio.click()}>
              SECTION v1.95 — #v195
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> <Times text={DESIGN_V195.verifs} />
          </p>
          <p>
            <b>NON TESTÉ :</b> <Times text={DESIGN_V195.limites} />
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v194" data-design-v194="true" data-design-v194-perf="true" data-design-v194-perf-status="mesuree">
          <h5>LECTURE v1.94 — TROIS ESPÈCES (LA VIGIE, LA CENDRE, LE GUET-APENS ; 148 → 151), 43e GARDIEN LE LAMPADAIRE (1-10 LA VEILLE ; RÉPARTITION 5/5/6/5/5/7/10), 60e DISPOSITION LE CÉNOTAPHE (1-02 LES CENDRES ET 1-10 LA VEILLE), PASSE D’ARÈNE 3D : LE SCEAU D’ARÈNE 0xffd27a AU SOL DES 43 ARÈNES DE GARDIEN DE SALLE — CONTRÔLE DE TRAME : ARÈNE DE 6-08 LA DYNAMO, L’ALTERNATEUR EN COMBAT, 30,3 ms AU TOTAL (RENDU 14,3 ms), 323 APPELS, 173 606 TRIANGLES, 8 LAMPES, MÉDIANE, QUALITÉ MEDIUM</h5>
          <p>
            <b>JOURNAL DE JEU v1.94 :</b> <Times text={DESIGN_V194.resume} />
          </p>
          <p>
            <b>PASSE D’ARÈNE 3D :</b> <Times text={DESIGN_V194.visuel} />
          </p>
          <p>
            <b>CONTENU :</b> <Times text={DESIGN_V194.contenu} />
          </p>
          <p>
            <b>TRAME :</b> <Times text={DESIGN_V194.perf} />
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v194-table">
              <caption>
                Contrôle de trame v1.94 : profile(24, 6), qualité medium, 1440×900, navigateur cloud (ANGLE Metal sur Apple M4 Pro), 2026-12-30, arène de 6-08 LA DYNAMO pendant le combat de L’ALTERNATEUR. 8 lampes, comme en v1.93 ; aucun décor retiré, aucune qualité baissée. La mesure v1.93 de la même arène (14,9 ms gardien vaincu / 14,6 ms en combat) venait d’une session locale : les deux relevés ne sont pas comparables strictement.
              </caption>
              <thead>
                <tr>
                  <th scope="col">SALLE / VUE</th>
                  <th scope="col">MÉDIANE TOTALE</th>
                  <th scope="col">P95</th>
                  <th scope="col">UPDATE / SCÈNE / RENDU</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">TRIANGLES</th>
                  <th scope="col">LAMPES</th>
                  <th scope="col">QUALITÉ</th>
                </tr>
              </thead>
              <tbody>
                <tr data-perf-v194="6-08-garde">
                  <th scope="row">6-08 LA DYNAMO, arène (L’ALTERNATEUR en combat)</th>
                  <td data-label="MÉDIANE TOTALE">30,3 ms</td>
                  <td data-label="P95">70,9 ms</td>
                  <td data-label="UPDATE / SCÈNE / RENDU">13,0 / 14,1 / 14,3 ms</td>
                  <td data-label="APPELS">323</td>
                  <td data-label="TRIANGLES">173 606</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v194" onClick={() => audio.click()}>
              SECTION v1.94 — #v194
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> <Times text={DESIGN_V194.verifs} />
          </p>
          <p>
            <b>NON TESTÉ :</b> <Times text={DESIGN_V194.limites} />
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v193" data-design-v193="true" data-design-v193-perf="true" data-design-v193-perf-status="mesuree">
          <h5>LECTURE v1.93 — TROIS ESPÈCES (LA NASSE, L’AMORCE, LE CONTRETEMPS), 42e GARDIEN L’ALTERNATEUR (6-08 LA DYNAMO ; ÉCART : LES DIX SALLES DU CHAPITRE 7 AVAIENT DÉJÀ UN GARDIEN), 59e DISPOSITION LA MEURTIÈRE (7-06 LES GOULOTTES), PASSE 3D DU CHAPITRE 6 LA MACHINE-MONDE (PORTIQUE, TUYAUTERIE, CHEMINÉES, ROUAGES, LAMPE TURQUOISE, BRUME ET POUSSIÈRE PAR SALLE) — TRAME MESURÉE : 6-06 HORS PASSE 9,1 ms, 6-05 APRÈS LA PASSE 11,5 ms, ARÈNE DE 6-08 APRÈS LA PASSE 14,9 ms (GARDIEN VAINCU) / 14,6 ms (GARDIEN EN COMBAT), MÉDIANES, QUALITÉ MEDIUM</h5>
          <p>
            <b>JOURNAL DE JEU v1.93 :</b> <Times text={DESIGN_V193.resume} />
          </p>
          <p>
            <b>PASSE 3D DU CHAPITRE 6 :</b> <Times text={DESIGN_V193.visuel} />
          </p>
          <p>
            <b>CONTENU :</b> <Times text={DESIGN_V193.contenu} />
          </p>
          <p>
            <b>TRAME :</b> <Times text={DESIGN_V193.perf} />
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v193-table">
              <caption>
                Trame du chapitre 6 après la passe v1.93 : profile(24, 6), qualité medium, 1440×900, ANGLE Metal sur Apple M4 Pro, 2026-12-30. 6-06 LE CARILLON (salle de référence, hors passe) : médiane 9,1 ms, p95 19,6 ms. 6-05 L’HORLOGE MÈRE après la passe : médiane 11,5 ms, p95 16,5 ms. Arène de 6-08 LA DYNAMO après la passe : médiane 14,9 ms (gardien vaincu) et 14,6 ms (L’ALTERNATEUR en combat). Référence publiée v1.80 (6-06, medium) : médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes. Aucune baisse de qualité n’a été appliquée.
              </caption>
              <thead>
                <tr>
                  <th scope="col">SALLE / VUE</th>
                  <th scope="col">MÉDIANE</th>
                  <th scope="col">P95</th>
                  <th scope="col">UPDATE / SCÈNE / RENDU</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">TRIANGLES</th>
                  <th scope="col">LAMPES</th>
                  <th scope="col">QUALITÉ</th>
                </tr>
              </thead>
              <tbody>
                <tr data-perf-v193="6-06">
                  <th scope="row">6-06 LE CARILLON (hors passe, référence)</th>
                  <td data-label="MÉDIANE">9,1 ms</td>
                  <td data-label="P95">19,6 ms</td>
                  <td data-label="UPDATE / SCÈNE / RENDU">2,5 / 6,2 / 6,3 ms</td>
                  <td data-label="APPELS">311</td>
                  <td data-label="TRIANGLES">108 304</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
                <tr data-perf-v193="6-05">
                  <th scope="row">6-05 L’HORLOGE MÈRE (après la passe)</th>
                  <td data-label="MÉDIANE">11,5 ms</td>
                  <td data-label="P95">16,5 ms</td>
                  <td data-label="UPDATE / SCÈNE / RENDU">2,9 / 7,9 / 8,1 ms</td>
                  <td data-label="APPELS">279</td>
                  <td data-label="TRIANGLES">136 840</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
                <tr data-perf-v193="6-08-sans-gardien">
                  <th scope="row">6-08 LA DYNAMO, arène (après la passe, gardien vaincu)</th>
                  <td data-label="MÉDIANE">14,9 ms</td>
                  <td data-label="P95">34,5 ms</td>
                  <td data-label="UPDATE / SCÈNE / RENDU">3,7 / 10,5 / 10,6 ms</td>
                  <td data-label="APPELS">328</td>
                  <td data-label="TRIANGLES">140 628</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
                <tr data-perf-v193="6-08-garde">
                  <th scope="row">6-08 LA DYNAMO, arène (L’ALTERNATEUR en combat)</th>
                  <td data-label="MÉDIANE">14,6 ms</td>
                  <td data-label="P95">27,4 ms</td>
                  <td data-label="UPDATE / SCÈNE / RENDU">4,1 / 10,0 / 10,9 ms</td>
                  <td data-label="APPELS">406</td>
                  <td data-label="TRIANGLES">144 378</td>
                  <td data-label="LAMPES">8</td>
                  <td data-label="QUALITÉ">medium</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v193" onClick={() => audio.click()}>
              SECTION v1.93 — #v193
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> <Times text={DESIGN_V193.verifs} />
          </p>
          <p>
            <b>NON TESTÉ :</b> <Times text={DESIGN_V193.limites} />
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v192" data-design-v192="true" data-design-v192-perf="false" data-design-v192-perf-status="non-mesuree">
          <h5>LECTURE v1.92 — PASSE VISUELLE LÉGÈRE : LAITON ENVIRONNEMENT 1,45 → 1,50, DEUX LISERÉS DE CUIVRE SUR LES FLANCS DE LA CAISSE DE LA VOIE (3-02), HALOS ET LUMIÈRES DES NOUVEAUX VENUS ; TROIS ESPÈCES (LA GUEUSE, LE CARREAU, LE BLINDEUR), 41e GARDIEN LE HUBLOT (7-01 LE SEUIL DE CUIVRE), 58e DISPOSITION LA BASCULE (7-04 LE PONT DE LAMES) — AUCUNE MESURE DE TRAME v1.92 (DERNIER RELEVÉ RÉEL : v1.80)</h5>
          <p>
            <b>JOURNAL DE JEU v1.92 :</b> <Times text={DESIGN_V192.resume} />
          </p>
          <p>
            <b>PASSE VISUELLE v1.92 :</b> <Times text={DESIGN_V192.visuel} />
          </p>
          <p>
            <b>CONTENU :</b> <Times text={DESIGN_V192.contenu} />
          </p>
          <p>
            <b>TRAME :</b> <Times text={DESIGN_V192.perf} />
          </p>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v192" onClick={() => audio.click()}>
              SECTION v1.92 — #v192
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> <Times text={DESIGN_V192.verifs} />
          </p>
          <p>
            <b>NON TESTÉ :</b> <Times text={DESIGN_V192.limites} />
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v191" data-design-v191="true" data-design-v191-perf="false" data-design-v191-perf-status="non-mesuree">
          <h5>LECTURE v1.91 — PASSE VISUELLE LÉGÈRE : ACIER ENVIRONNEMENT 1,32 → 1,36, CARRELAGE D’ACIER 1,25 → 1,30, LAMPE PULSÉE DE CUIVRE DE LA VOIE ; TROIS ESPÈCES (LE RÂLE, L’UNIQUE, LE LAMINOIR), 40e GARDIEN LA TUYÈRE (3-10 CŒUR DU FOUR), 57e DISPOSITION LA VOIE (3-02 LES BRAISES) — AUCUNE MESURE DE TRAME v1.91 (DERNIER RELEVÉ RÉEL : v1.80)</h5>
          <p>
            <b>JOURNAL DE JEU v1.91 :</b> {DESIGN_V191.resume}
          </p>
          <p>
            <b>PASSE VISUELLE v1.91 :</b> {DESIGN_V191.visuel}
          </p>
          <p>
            <b>CONTENU :</b> {DESIGN_V191.contenu}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V191.perf}
          </p>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v191" onClick={() => audio.click()}>
              SECTION v1.91 — #v191
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V191.verifs}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V191.limites}
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v190" data-design-v190="true" data-design-v190-perf="false" data-design-v190-perf-status="non-mesuree">
          <h5>LECTURE v1.90 — PASSE VISUELLE LÉGÈRE : ROUILLE ENVIRONNEMENT 0,85 → 0,92, BALISAGE 0,70 → 0,78, BRAISE 0,85 → 0,90 ; TROIS ESPÈCES (LE BÂILLANT, LA VRILLE, LE RENVOI), 39e GARDIEN LE TAMPON (2-04 LE GRAND LIVRE), 56e DISPOSITION LE CHARIOT (3-03 ET 3-07) — AUCUNE MESURE DE TRAME v1.90</h5>
          <p>
            <b>JOURNAL DE JEU v1.90 :</b> {DESIGN_V190.resume}
          </p>
          <p>
            <b>PASSE VISUELLE v1.90 :</b> {DESIGN_V190.visuel}
          </p>
          <p>
            <b>CONTENU :</b> {DESIGN_V190.contenu}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V190.perf}
          </p>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v190" onClick={() => audio.click()}>
              SECTION v1.90 — #v190
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V190.verifs}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V190.limites}
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v189" data-design-v189="true" data-design-v189-perf="false" data-design-v189-perf-status="non-mesuree">
          <h5>LECTURE v1.89 — PASSE VISUELLE : ACIER RUGOSITÉ 0,27 → 0,25 ET ENV 1,25 → 1,32, GRILLE 0,42 → 0,40 ET 0,95 → 1,02, BÉTON ENV 0,42 → 0,48, MARBRE 0,95 → 1,02, SILHOUETTES DES ENNEMIS ORDINAIRES ×1,22 → ×1,28 EN AMBIANCES 8 À 11, BARRE DE BOSS AVEC REFLET ET LISERÉ — AUCUNE MESURE DE TRAME v1.89 (DERNIER RELEVÉ RÉEL : v1.80)</h5>
          <p>
            <b>JOURNAL DE JEU v1.89 :</b> {DESIGN_V189.resume}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V189.visuel}
          </p>
          <p>
            <b>LISIBILITÉ :</b> {DESIGN_V189.readability}
          </p>
          <p>
            <b>BARRE DE BOSS :</b> {DESIGN_V189.bossBar}
          </p>
          <p>
            <b>COMMENTAIRE :</b> {DESIGN_V189.comment}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V189.perf}
          </p>
          <p>
            <b>VOIR :</b>{' '}
            <a href="#v189" onClick={() => audio.click()}>
              SECTION v1.89 — #v189
            </a>
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V189.verifs}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V189.limites}
          </p>
        </div>
        <div className="grn-v124 v188-design" id="design-v188" data-design-v188="true" data-design-v188-perf="false" data-design-v188-perf-status="non-mesuree">
          <h5>LECTURE v1.88 — 131e ESPÈCE LE RÉPONS (CERCLE OR BLANC 0xfff0c8 DE 3,0 m VERROUILLÉ, 0,95 s PUIS 0,55 s AU MÊME POINT, 13 + 13 DÉGÂTS), 132e ESPÈCE LE DÉCLIC (CERCLE VERT D’EAU 0xa8ffd8 DE 3,0 m PARABLE DÈS 0,6 s, 1,0 s, 14 DÉGÂTS ; PARADE AU CORPS À CORPS FACE À ELLE À MOINS DE 3,6 m : ÉTOURDIE 2,4 s, 8 PV), 133e ESPÈCE L’AVANCE (CERCLE CUIVRE ROUGE 0xff8a4a DE 3,0 m, 0,95 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QU’IL N’A PERDU AUCUN PV PENDANT L’ARMEMENT), 37e GARDIEN DE SALLE LE MANDAT (7-10 LA PORTE DE CUIVRE, 312 PV, TYPE INVOCATION, SOIN +40 PV, LE MANDAT : TROIS CERCLES 0xffb050 DE 1,8 m, CHAQUE CERCLE VIDE INVOQUE UN L’AVANCE, DEUX SERVITEURS VIVANTS AU PLUS, UN CERCLE TENU EST BRISÉ), 54e DISPOSITION LE CADRAN (7-02 ET 7-10) ET PASSE VISUELLE : LE LAITON PATINÉ EN AMBIANCES 8, 9 ET 10 — AUCUNE MESURE DE TRAME v1.88</h5>
          <p>
            <b>JOURNAL DE JEU v1.88 :</b> {DESIGN_V188.resume}
          </p>
          <p>
            <b>LE RÉPONS :</b> {DESIGN_V188.repons}
          </p>
          <p>
            <b>LE DÉCLIC :</b> {DESIGN_V188.declic}
          </p>
          <p>
            <b>L’AVANCE :</b> {DESIGN_V188.avance}
          </p>
          <p>
            <b>LE MANDAT :</b> {DESIGN_V188.mandat}
          </p>
          <p>
            <b>L’ORDRE DE LA PORTE :</b> {DESIGN_V188.mandatAttaque}
          </p>
          <p>
            <b>LE CADRAN :</b> {DESIGN_V188.cadran}
          </p>
          <p>
            <b>CE QUI BOUGE DANS LES NIVEAUX :</b> {DESIGN_V188.cadranRetraits}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V188.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V188.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V188.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V188.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V188.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V188.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V188.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V188.limites}
          </p>
        </div>
        <div className="grn-v124 v187-design" id="design-v187" data-design-v187="true" data-design-v187-perf="false" data-design-v187-perf-status="non-mesuree">
          <h5>LECTURE v1.87 — 128e ESPÈCE LE FARAUD (CERCLE OR 0xffd23a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES INTACT — TOUS TES PV — PENDANT LES 1,0 s), 129e ESPÈCE LA BIELLE (CERCLE BLEU ACIER 0x6ab8ff DE 3,0 m QUI SE FEND EN DEUX DISQUES DE 1,4 m FILANT DE PART ET D’AUTRE LE LONG DE L’AXE, 1,0 s, 14 DÉGÂTS AU PREMIER CONTACT), 130e ESPÈCE LE COULIS (TRAIT LATÉRAL DE ONZE DISQUES 0xf0f0ff DE 1,0 m EN TRAVERS DE LA SALLE, 1,0 s, 13 DÉGÂTS DANS LA BANDE), 36e GARDIEN DE SALLE LE PIGNON (7-07 LE LABYRINTHE D’ÉTAIN, 318 PV, TYPE ZONE, SOIN +40 PV, LA ROUE DENTÉE), 53e DISPOSITION LA CLEF (7-07 ET 7-10) ET PASSE VISUELLE : SEUIL DE GARDIEN À L’APLOMB DE LA HERSE</h5>
          <p>
            <b>JOURNAL DE JEU v1.87 :</b> {DESIGN_V187.resume}
          </p>
          <p>
            <b>LE FARAUD :</b> {DESIGN_V187.faraud}
          </p>
          <p>
            <b>LA BIELLE :</b> {DESIGN_V187.bielle}
          </p>
          <p>
            <b>LE COULIS :</b> {DESIGN_V187.coulis}
          </p>
          <p>
            <b>LE PIGNON :</b> {DESIGN_V187.pignon}
          </p>
          <p>
            <b>LA ROUE DENTÉE :</b> {DESIGN_V187.pignonAttaque}
          </p>
          <p>
            <b>LA CLEF :</b> {DESIGN_V187.clef}
          </p>
          <p>
            <b>CE QUI BOUGE DANS LES NIVEAUX :</b> {DESIGN_V187.clefRetraits}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V187.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V187.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V187.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V187.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V187.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V187.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V187.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V187.limites}
          </p>
        </div>
        <div className="grn-v124 v186-design" id="design-v186" data-design-v186="true" data-design-v186-perf="false" data-design-v186-perf-status="non-mesuree">
          <h5>LECTURE v1.86 — 125e ESPÈCE LA POIGNE (CERCLE ROUGE 0xff2e2e DE 2,8 m CENTRÉ SUR ELLE, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DANS LE CERCLE ET DANS SON ARC FRONTAL DE 130°), 126e ESPÈCE LE PALET (CERCLE VERT 0x8aff3a DE 2,8 m SUR TA POSITION, 1,05 s, PALET À 5,0 m/s, 14 DÉGÂTS PARABLES), 127e ESPÈCE LA NOURRICE (SOIN +20 PV À L’ALLIÉ BLESSÉ LE PLUS PROCHE, CERCLE ROSE 0xff8fd0 DE 3,0 m SUR CET ALLIÉ, 1,0 s, 14 DÉGÂTS), 35e GARDIEN LE LOQUET (7-09 LE GRAND PASSAGE, 322 PV, COQUE FERMÉE, LE TOUR DE CLEF, QUATRE DISQUES DE CUIVRE DE 2,0 m EN ORBITE À 5,0 m, SOIN +40 PV, CODE COOP 35), 52e DISPOSITION LE TRÉPIED (7-02 ET 7-09 ; L’ENCLUME RESTE À 2-07, LE RÉDUIT RESTE À 3-07) ET PASSE VISUELLE (CARTE D’OMBRE 3072 EN AMBIANCES 8 À 11 EN QUALITÉ HAUTE, LAMPE D’EXTRÉMITÉ DU COULOIR CENTRAL) — AUCUNE MESURE DE TRAME v1.86</h5>
          <p>
            <b>JOURNAL DE JEU v1.86 :</b> {DESIGN_V186.resume}
          </p>
          <p>
            <b>LA POIGNE :</b> {DESIGN_V186.poigne}
          </p>
          <p>
            <b>LE PALET :</b> {DESIGN_V186.palet}
          </p>
          <p>
            <b>LA NOURRICE :</b> {DESIGN_V186.nourrice}
          </p>
          <p>
            <b>LE LOQUET :</b> {DESIGN_V186.loquet}
          </p>
          <p>
            <b>LA COQUE FERMÉE :</b> {DESIGN_V186.loquetCoque}
          </p>
          <p>
            <b>LE TOUR DE CLEF :</b> {DESIGN_V186.loquetAttaque}
          </p>
          <p>
            <b>LE TRÉPIED :</b> {DESIGN_V186.trepied}
          </p>
          <p>
            <b>L’ENCLUME, LE RÉDUIT, LE CARREFOUR, LE CHAS ET LA 6-06 :</b> {DESIGN_V186.carrefourChas}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V186.visuel}
          </p>
          <p>
            <b>LA CARTE D’OMBRE :</b> {DESIGN_V186.visuelOmbres}
          </p>
          <p>
            <b>LA LAMPE DU COULOIR CENTRAL :</b> {DESIGN_V186.visuelCouloir}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V186.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V186.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V186.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V186.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V186.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V186.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V186.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v185" data-design-v185="true" data-design-v185-perf="false" data-design-v185-perf-status="non-mesuree">
          <h5>LECTURE v1.85 — 122e ESPÈCE LA RANCUNE (CERCLE ROSE 0xff4a7a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU L’AS BLESSÉE PENDANT L’ARMEMENT), 123e ESPÈCE LA DÎME (CERCLE OR PÂLE 0xffe066 DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI TES PV ONT AUGMENTÉ), 124e ESPÈCE LE CORTÈGE (CERCLE CYAN 0x5ac8ff DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI UN AUTRE ENNEMI ORDINAIRE VIVANT EST À 8,0 m OU MOINS), 34e GARDIEN LE NOYAU (6-10 LE CŒUR DE LA MACHINE, 316 PV, COQUE FERMÉE, LE COURT-CIRCUIT ET LES DEUX PÔLES, SOIN +40 PV, CODE COOP 34), 51e DISPOSITION LE CARREFOUR (6-05 ET 7-07 ; LE CHAS RESTE EN 7-08) ET PASSE DE LISIBILITÉ DES AMBIANCES 8 À 11 — AUCUNE MESURE DE TRAME v1.85</h5>
          <p>
            <b>JOURNAL DE JEU v1.85 :</b> {DESIGN_V185.resume}
          </p>
          <p>
            <b>LA RANCUNE :</b> {DESIGN_V185.rancune}
          </p>
          <p>
            <b>LA DÎME :</b> {DESIGN_V185.dime}
          </p>
          <p>
            <b>LE CORTÈGE :</b> {DESIGN_V185.cortege}
          </p>
          <p>
            <b>LE NOYAU :</b> {DESIGN_V185.noyau}
          </p>
          <p>
            <b>LA COQUE FERMÉE :</b> {DESIGN_V185.noyauCoque}
          </p>
          <p>
            <b>LE COURT-CIRCUIT ET LES DEUX PÔLES :</b> {DESIGN_V185.noyauAttaques}
          </p>
          <p>
            <b>LE CARREFOUR :</b> {DESIGN_V185.carrefour}
          </p>
          <p>
            <b>LE CHAS ET LA 6-06 :</b> {DESIGN_V185.chas}
          </p>
          <p>
            <b>PASSE DE LISIBILITÉ :</b> {DESIGN_V185.lisibilite}
          </p>
          <p>
            <b>LA LAMPE LOCALE :</b> {DESIGN_V185.lisibiliteLampe}
          </p>
          <p>
            <b>LE CONTRASTE DES SILHOUETTES :</b> {DESIGN_V185.lisibiliteContraste}
          </p>
          <p>
            <b>LES TÉLÉGRAPHES AU SOL :</b> {DESIGN_V185.lisibiliteTelegraphes}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V185.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V185.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V185.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V185.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V185.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V185.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V185.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v184" data-design-v184="true" data-design-v184-perf="false" data-design-v184-perf-status="non-mesuree">
          <h5>LECTURE v1.84 — 119e ESPÈCE LE PLANTON (CERCLE VERT D'EAU 0x8ce8d0 DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QUE TU T'ES DÉPLACÉ DE PLUS DE 1,2 m), 120e ESPÈCE LE CHAROGNARD (CERCLE ROUGE BRAISE 0xff8a6a DE 3,2 m VERROUILLÉ, 1,05 s, 15 DÉGÂTS SEULEMENT SI TU ES DEDANS ET SOUS LA MOITIÉ DE TES PV), 121e ESPÈCE LA FEINTE (CERCLE VIOLET 0xd07aff DE 3,2 m EN DEUX TEMPS : 0,9 s DE FEINTE SANS DÉGÂT PUIS 0,55 s DE SECOND TEMPS QUI FRAPPE 15 DÉGÂTS), 33e GARDIEN LE LUSTRE (5-06 LA COURONNE, CHAPITRE 5 LE PANTHÉON, 300 PV, LE CERCLE D'OR : ANNEAU ROUGE DE 11,0 m ET REFUGE VERT DE 1,7 m QUI GLISSE, SOIN +40 PV, CODE COOP 33), 50e DISPOSITION LE GRADIN (2-02 ET 4-02) ET PASSE VISUELLE DES CHAPITRES 4 ET 5 — AUCUNE MESURE DE TRAME v1.84</h5>
          <p>
            <b>JOURNAL DE JEU v1.84 :</b> {DESIGN_V184.resume}
          </p>
          <p>
            <b>LE PLANTON :</b> {DESIGN_V184.planton}
          </p>
          <p>
            <b>LE CERCLE VERT D'EAU ET LE DÉPLACEMENT :</b> {DESIGN_V184.plantonCercle}
          </p>
          <p>
            <b>LE CHAROGNARD :</b> {DESIGN_V184.charognard}
          </p>
          <p>
            <b>LE CERCLE ROUGE BRAISE ET LES PV SOUS LA MOITIÉ :</b> {DESIGN_V184.charognardPv}
          </p>
          <p>
            <b>LA FEINTE :</b> {DESIGN_V184.feinte}
          </p>
          <p>
            <b>LES DEUX TEMPS AU MÊME POINT :</b> {DESIGN_V184.feinteDeuxTemps}
          </p>
          <p>
            <b>LE LUSTRE :</b> {DESIGN_V184.lustre}
          </p>
          <p>
            <b>LE CERCLE D'OR ET LE REFUGE QUI GLISSE :</b> {DESIGN_V184.lustreCercleOr}
          </p>
          <p>
            <b>LE GRADIN :</b> {DESIGN_V184.gradin}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V184.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V184.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V184.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V184.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V184.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V184.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V184.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V184.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v183" data-design-v183="true" data-design-v183-perf="false" data-design-v183-perf-status="non-mesuree">
          <h5>LECTURE v1.83 — 116e ESPÈCE LA LICE (CERCLE VERT LIME 0xd8ff5a DE 3,0 m VERROUILLÉ, 1,0 s, 13 DÉGÂTS SEULEMENT SI TU ES DEDANS ET QUE TU T'ES RAPPROCHÉ D'AU MOINS 0,5 m), 117e ESPÈCE LE BOULET (BOULET DE CUIVRE 0xf0a03a QUI ROULE AU RAS DU SOL À 9 m/s, 15 DÉGÂTS PARABLES, UN SAUT PASSE AU-DESSUS), 118e ESPÈCE LE MENEUR (AUCUNE ATTAQUE, AURA BLEU-ROI 0x6a8aff DE 9,0 m QUI RECHARGE LES AUTRES ENNEMIS 1,6 FOIS PLUS VITE), 32e GARDIEN LE VANTAIL (7-08 LA FORGE DES PORTES, 312 PV, LA FERMETURE : DEUX BATTANTS DE CUIVRE QUI SE REFERMENT), 49e DISPOSITION LE CHAS (7-07 ET 7-08) ET PASSE VISUELLE DES CHAPITRES 6 ET 7</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V183.resume}
          </p>
          <p>
            <b>LA LICE :</b> {DESIGN_V183.lice}
          </p>
          <p>
            <b>LE CERCLE VERT LIME ET LE RAPPROCHEMENT :</b> {DESIGN_V183.liceCercle}
          </p>
          <p>
            <b>LE BOULET :</b> {DESIGN_V183.boulet}
          </p>
          <p>
            <b>LE BOULET ROULANT ET LE SAUT :</b> {DESIGN_V183.bouletRoulant}
          </p>
          <p>
            <b>LE MENEUR :</b> {DESIGN_V183.meneur}
          </p>
          <p>
            <b>L'AURA BLEU-ROI ET LA RECHARGE ACCÉLÉRÉE :</b> {DESIGN_V183.meneurAura}
          </p>
          <p>
            <b>LE VANTAIL :</b> {DESIGN_V183.vantail}
          </p>
          <p>
            <b>LA FERMETURE :</b> {DESIGN_V183.vantailFermeture}
          </p>
          <p>
            <b>LE CHAS :</b> {DESIGN_V183.chas}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V183.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V183.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V183.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V183.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V183.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V183.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V183.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V183.limites}
          </p>
          <p>
            <b>GARDIEN DE SALLE EN 7-08 :</b>{' '}
            <a href="#gardien-vantail" onClick={() => audio.click()}>
              LE VANTAIL — FICHE #gardien-vantail
            </a>
            <span aria-hidden="true"> →</span>
          </p>
        </div>
        <div className="grn-v124" id="design-v182" data-design-v182="true" data-design-v182-perf="false" data-design-v182-perf-status="non-mesuree">
          <h5>LECTURE v1.82 — 114e ESPÈCE LA SECOUSSE (CERCLE PAILLE 0xd8c05a DE 3,0 m VERROUILLÉ, 0,9 s, 13 DÉGÂTS AU SOL SEULEMENT, L’AIR À PLUS DE 0,6 m EST SÛR), 115e ESPÈCE LE MUET (CERCLE BLEU GLACIER 0x8ad0e0 DE 2,9 m VERROUILLÉ, 0,95 s, 14 DÉGÂTS SEULEMENT SI TU AS TIRÉ DEPUIS L’ARMEMENT), 31e GARDIEN LE BALANCIER (6-04 LE CONVOYEUR CÉLESTE, 308 PV, LE CONTRE-POIDS PUIS LE BALAYAGE, SOIN +40 PV, CODE COOP 31), 48e DISPOSITION LE CIRQUE (4-03 ET 6-08) — AUCUNE MESURE DE TRAME v1.82, PAS DE TABLEAU #render-perf-v182-table</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V182.resume}
          </p>
          <p>
            <b>LA SECOUSSE :</b> {DESIGN_V182.secousse}
          </p>
          <p>
            <b>LE CERCLE PAILLE ET L’AIR :</b> {DESIGN_V182.secousseCercle}
          </p>
          <p>
            <b>LE MUET :</b> {DESIGN_V182.muet}
          </p>
          <p>
            <b>LE CERCLE BLEU GLACIER ET LES TIRS :</b> {DESIGN_V182.muetCercle}
          </p>
          <p>
            <b>LE BALANCIER :</b> {DESIGN_V182.balancier}
          </p>
          <p>
            <b>LE CONTRE-POIDS PUIS LE BALAYAGE :</b> {DESIGN_V182.balancierDeuxTemps}
          </p>
          <p>
            <b>LE CIRQUE :</b> {DESIGN_V182.cirque}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V182.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V182.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V182.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V182.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V182.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V182.verifs}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V182.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V182.limites}
          </p>
          <p>
            <b>GARDIEN DE SALLE EN 6-04 :</b>{' '}
            <a href="#gardien-balancier" onClick={() => audio.click()}>
              LE BALANCIER — FICHE #gardien-balancier
            </a>
            <span aria-hidden="true"> →</span>
          </p>
          <p>
            <b>DISPOSITION EN 4-03 ET 6-08 :</b>{' '}
            <a href="#disposition-cirque" onClick={() => audio.click()}>
              LE CIRQUE — FICHE #disposition-cirque
            </a>
            <span aria-hidden="true"> →</span>
          </p>
        </div>
        <div className="grn-v124" id="design-v181" data-design-v181="true" data-design-v181-perf="true" data-design-v181-perf-status="non-mesuree">
          <h5>LECTURE v1.81 — 112e ESPÈCE LA SÈVE (ANNEAU VERT 0x6ae05a OUVERT DE 1,0 m À 8,0 m PENDANT 0,85 s, +10 PV PAR ALLIÉ VIVANT DANS 8,0 m SANS DÉPASSER SES PV MAX, ELLE NE FRAPPE PAS), 113e ESPÈCE L’ÉTOUPE (CERCLE LILAS 0xc0a0e0 DE RAYON FIXE 2,8 m VERROUILLÉ, 0,95 s, ENRAYE LES ARMES À FEU ET LE LANCE-CUIVRE 3,0 s SANS DÉGÂT), 30e GARDIEN LE GOUFFRE (4-06 SANS FOND, CHAPITRE 4 L’ABÎME, 305 PV, LES RIVES PUIS LE FOND), 47e DISPOSITION LE RÉDUIT (3-07 ET 7-09), PASSE VISUELLE ET AMBIANCE ABÎME</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V181.resume}
          </p>
          <p>
            <b>LA SÈVE :</b> {DESIGN_V181.seve}
          </p>
          <p>
            <b>L’ANNEAU VERT :</b> {DESIGN_V181.seveAnneau}
          </p>
          <p>
            <b>L’ÉTOUPE :</b> {DESIGN_V181.etoupe}
          </p>
          <p>
            <b>LE CERCLE LILAS ET L’ENRAYEMENT :</b> {DESIGN_V181.etoupeCercle}
          </p>
          <p>
            <b>LE GOUFFRE :</b> {DESIGN_V181.gouffre}
          </p>
          <p>
            <b>LES RIVES PUIS LE FOND :</b> {DESIGN_V181.gouffreDeuxTemps}
          </p>
          <p>
            <b>LE RÉDUIT :</b> {DESIGN_V181.reduit}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V181.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V181.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V181.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V181.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V181.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V181.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v181-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : aucune mesure n’a été publiée pour la v1.81.0 (salle de trame non touchée par le lot) ; le tableau reprend les séries publiées par le site pour la v1.73.0, la v1.77.0 et la v1.78.0 (même salle, même protocole), budget 13,2 ms.
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.77 — MÉDIANE / P95</th>
                  <th scope="col">v1.78 — MÉDIANE / P95</th>
                  <th scope="col">v1.81 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V181.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V181.refV173[index]?.median} / {RENDER_PERF_V181.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.77">
                      {RENDER_PERF_V181.refV177[index]?.median} / {RENDER_PERF_V181.refV177[index]?.p95}
                    </td>
                    <td data-label="v1.78">
                      {RENDER_PERF_V181.refV178[index]?.median} / {RENDER_PERF_V181.refV178[index]?.p95}
                    </td>
                    <td data-label="v1.81">{pass.median} / {pass.p95}</td>
                    <td data-label="BUDGET">{RENDER_PERF_V181.budget} ms</td>
                    <td data-label="STATUT">NON MESURÉE EN v1.81</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V181.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V181.protocol}
          </p>
          <p className="grn-note" data-perf-v181-note="true">
            {RENDER_PERF_V181.note}
          </p>
          <p className="grn-note" data-perf-v181-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V181.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V181.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V181.limites}
          </p>
          <p>
            <b>GARDIEN DE SALLE EN 4-06 :</b>{' '}
            <a href="#gardien-gouffre" onClick={() => audio.click()}>
              LE GOUFFRE — FICHE #gardien-gouffre
            </a>
            <span aria-hidden="true"> →</span>
          </p>
        </div>
        <div className="grn-v124" id="design-v179" data-design-v179="true" data-design-v179-perf="true" data-design-v179-perf-status="non-mesuree">
          <h5>LECTURE v1.79 — 108e ESPÈCE LE SIPHON (CERCLE CARMIN 0xe84a6a DE 2,8 m VERROUILLÉ SUR TA POSITION ET ANNEAU DE 1,1 m À SES PIEDS, 0,95 s, 10 DÉGÂTS ET 12 PV SE SOIGNANT SANS DÉPASSER SES PV MAX), 109e ESPÈCE LE TISON (CERCLE ORANGE 0xffb24a CENTRÉ SUR LUI OUVERT DE 2,2 À 3,4 m PENDANT 0,95 s, PUIS COURONNE LÉTALE 2,4 s À 4,6 m/s, 12 DÉGÂTS AU PREMIER CONTACT), 28e GARDIEN LE PÊNE (7-05 LA SALLE DES SERRURES, LA PORTE DE CUIVRE, 315 PV, LE VERROU PUIS LE CONTRE-VERROU), 45e DISPOSITION LE RÂTELIER (3-09 ET 7-06), PASSE VISUELLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V179.resume}
          </p>
          <p>
            <b>LE SIPHON :</b> {DESIGN_V179.siphon}
          </p>
          <p>
            <b>LE CERCLE CARMIN :</b> {DESIGN_V179.siphonCercle}
          </p>
          <p>
            <b>LE TISON :</b> {DESIGN_V179.tison}
          </p>
          <p>
            <b>LA COURONNE ORANGE :</b> {DESIGN_V179.tisonCouronne}
          </p>
          <p>
            <b>LE PÊNE :</b> {DESIGN_V179.pene}
          </p>
          <p>
            <b>LE VERROU PUIS LE CONTRE-VERROU :</b> {DESIGN_V179.peneDeuxTemps}
          </p>
          <p>
            <b>LE RÂTELIER :</b> {DESIGN_V179.ratelier}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V179.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V179.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V179.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V179.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V179.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V179.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v179-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : aucune mesure n’a été publiée pour la v1.79.0 (salle de trame non touchée par le lot) ; le tableau reprend les séries publiées par le site pour la v1.73.0, la v1.77.0 et la v1.78.0 (même salle, même protocole), budget 13,2 ms.
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.77 — MÉDIANE / P95</th>
                  <th scope="col">v1.78 — MÉDIANE / P95</th>
                  <th scope="col">v1.79 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V179.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V179.refV173[index]?.median} / {RENDER_PERF_V179.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.77">
                      {RENDER_PERF_V179.refV177[index]?.median} / {RENDER_PERF_V179.refV177[index]?.p95}
                    </td>
                    <td data-label="v1.78">
                      {RENDER_PERF_V179.refV178[index]?.median} / {RENDER_PERF_V179.refV178[index]?.p95}
                    </td>
                    <td data-label="v1.79">{pass.median} / {pass.p95}</td>
                    <td data-label="BUDGET">{RENDER_PERF_V179.budget} ms</td>
                    <td data-label="STATUT">NON MESURÉE EN v1.79</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V179.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V179.protocol}
          </p>
          <p>
            <b>RÉFÉRENCE v1.78.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V179.refV178
              .map((pass) => `${pass.pass} : ${pass.median} / ${pass.p95} (${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières)`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.77.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V179.refV177
              .map((pass) => `${pass.pass} : ${pass.median} / ${pass.p95} (${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières)`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.73.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V179.refV173
              .map((pass) => `${pass.pass} : ${pass.median} / ${pass.p95} (${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières)`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v179-note="true">
            {RENDER_PERF_V179.note}
          </p>
          <p className="grn-note" data-perf-v179-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V179.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V179.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V179.limites}
          </p>
          <p>
            <b>GARDIEN DE SALLE EN 7-05 :</b>{' '}
            <a href="#gardien-pene" onClick={() => audio.click()}>
              LE PÊNE — FICHE #gardien-pene
            </a>{' '}
            <span aria-hidden="true"> →</span>
          </p>
        </div>
        <div className="grn-v124" id="design-v178" data-design-v178="true" data-design-v178-perf="true" data-design-v178-perf-status="concluante-medianes">
          <h5>LECTURE v1.78 — 106e ESPÈCE LE RESSAC (DEMI-CERCLE ARRIÈRE BLEU 0x5ac8ff DE 4,0 m, 1,0 s, 12 DÉGÂTS DANS LA MOITIÉ ARRIÈRE, 8 DISQUES DE 1,9 m), 107e ESPÈCE L’ÉTREINTE (CERCLE VIOLET 0xd86aff REFERMÉ DE 6,0 m À 2,0 m, 1,2 s, 12 DÉGÂTS SI TU ES HORS DU CERCLE FINAL), 27e GARDIEN LE PISTON (1-04 SALLE DES PISTONS, LE PRÉLUDE, 305 PV, LA PRESSE PUIS LE REFOULEMENT), 44e DISPOSITION LE TIRE-BOUCHON (3-10 ET 5-10), PASSE VISUELLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V178.resume}
          </p>
          <p>
            <b>LE RESSAC :</b> {DESIGN_V178.ressac}
          </p>
          <p>
            <b>LE DEMI-CERCLE ARRIÈRE :</b> {DESIGN_V178.ressacDemiCercle}
          </p>
          <p>
            <b>L’ÉTREINTE :</b> {DESIGN_V178.etreinte}
          </p>
          <p>
            <b>LE CERCLE QUI SE REFERME :</b> {DESIGN_V178.etreinteCercle}
          </p>
          <p>
            <b>LE PISTON :</b> {DESIGN_V178.piston}
          </p>
          <p>
            <b>LA PRESSE PUIS LE REFOULEMENT :</b> {DESIGN_V178.pistonDeuxAttaques}
          </p>
          <p>
            <b>LE TIRE-BOUCHON :</b> {DESIGN_V178.tirebouchon}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V178.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V178.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V178.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V178.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V178.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V178.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v178-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : deux séries de mesure pour la v1.78.0 (médianes 11,0 et 11,0 ms sous le budget de 13,2 ms, p95 14,9 et 23,5 ms) ; références publiées par le site : v1.73.0 (même salle, même protocole) et v1.77.0 (même salle, même script).
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.77 — MÉDIANE / P95</th>
                  <th scope="col">v1.78 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V178.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V178.refV173[index]?.median} / {RENDER_PERF_V178.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.77">
                      {RENDER_PERF_V178.refV177[index]?.median} / {RENDER_PERF_V178.refV177[index]?.p95}
                    </td>
                    <td data-label="v1.78">
                      {pass.median} / {pass.p95}
                    </td>
                    <td data-label="BUDGET">{RENDER_PERF_V178.budget} ms</td>
                    <td data-label="STATUT">MÉDIANE SOUS LE BUDGET</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V178.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V178.protocol}
          </p>
          <p>
            <b>COMPTEURS v1.78.0 (6-06 LE CARILLON, 2 SÉRIES) :</b>{' '}
            {RENDER_PERF_V178.passes
              .map((pass) => `${pass.label} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.73.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V178.refV173
              .map((pass) => `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.77.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V178.refV177
              .map((pass) => `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v178-note="true">
            {RENDER_PERF_V178.note}
          </p>
          <p className="grn-note" data-perf-v178-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V178.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V178.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V178.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v177" data-design-v177="true" data-design-v177-perf="true" data-design-v177-perf-status="concluante-medianes">
          <h5>LECTURE v1.77 — 104e ESPÈCE LA NICHE (CERCLE-REFUGE TURQUOISE 0x3ae8c0 DE 2,6 m À 4,0 m DU POINT VERROUILLÉ, 1,1 s, 12 DÉGÂTS SI TU ES HORS DU CERCLE), 105e ESPÈCE LE BASILIC (CERCLE VERT 0x8ee04a DE 3,0 m VERROUILLÉ, 1,0 s, 11 DÉGÂTS SI TU ES DEDANS ET SI TU LE REGARDES, CÔNE DE 50°), 26e GARDIEN LE RELIQUAIRE (5-04 LA NEF BLANCHE, LE PANTHÉON, 310 PV, LA RELIQUE PUIS LA RIPOSTE), 43e DISPOSITION LA DIAGONALE (1-10 ET 4-10), PASSE VISUELLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V177.resume}
          </p>
          <p>
            <b>LA NICHE :</b> {DESIGN_V177.niche}
          </p>
          <p>
            <b>LE CERCLE-REFUGE :</b> {DESIGN_V177.nicheRefuge}
          </p>
          <p>
            <b>LE BASILIC :</b> {DESIGN_V177.basilic}
          </p>
          <p>
            <b>LE CERCLE VERROUILLÉ ET LE REGARD :</b> {DESIGN_V177.basilicCercle}
          </p>
          <p>
            <b>LE RELIQUAIRE :</b> {DESIGN_V177.reliquaire}
          </p>
          <p>
            <b>LA RELIQUE PUIS LA RIPOSTE :</b> {DESIGN_V177.reliquaireDeuxTemps}
          </p>
          <p>
            <b>LA DIAGONALE :</b> {DESIGN_V177.diagonale}
          </p>
          <p>
            <b>PASSE VISUELLE :</b> {DESIGN_V177.visuel}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V177.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V177.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V177.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V177.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V177.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v177-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : deux passes complètes pour la v1.77.0 (médianes 8,5 et 9,7 ms sous le budget de 13,2 ms, p95 17,3 et 913,2 ms) ; référence publiée par le site : v1.73.0, même salle et même protocole.
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.77 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V177.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V177.refV173[index]?.median} / {RENDER_PERF_V177.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.77">
                      {pass.median} / {pass.p95}
                    </td>
                    <td data-label="BUDGET">{RENDER_PERF_V177.budget} ms</td>
                    <td data-label="STATUT">{index === 0 ? 'MÉDIANE SOUS LE BUDGET' : 'MÉDIANE SOUS LE BUDGET, P95 EN PIC'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V177.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V177.protocol}
          </p>
          <p>
            <b>COMPTEURS v1.77.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V177.passes
              .map((pass) => `${pass.label} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.73.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V177.refV173
              .map((pass) => `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v177-note="true">
            {RENDER_PERF_V177.note}
          </p>
          <p className="grn-note" data-perf-v177-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V177.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V177.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V177.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v176" data-design-v176="true" data-design-v176-perf="true" data-design-v176-perf-status="non-concluante">
          <h5>LECTURE v1.76 — 102e ESPÈCE LES CISEAUX (DEUX CERCLES CROISÉS 0x9a6ae0 DE 3,0 m, LE SECOND À 1,6 m DERRIÈRE LE POINT VERROUILLÉ, 1,1 s, 11 DÉGÂTS SEULEMENT DANS LES DEUX), 103e ESPÈCE LA GIRANDOLE (TROIS DISQUES 0xff9a3c DE 1,5 m À 3,0 m DU POINT VERROUILLÉ, 60°/s, 1,1 s, 12 DÉGÂTS), 25e GARDIEN LE RESSORT (2-08 LA CHAMBRE FORTE, 260 PV, LA POUTRE), 42e DISPOSITION LES STALLES (3-03 ET 5-06), VÉRIFICATION DU COMMENTAIRE DE LE CALVAIRE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V176.resume}
          </p>
          <p>
            <b>LES CISEAUX :</b> {DESIGN_V176.ciseaux}
          </p>
          <p>
            <b>DEUX CERCLES CROISÉS :</b> {DESIGN_V176.ciseauxCercles}
          </p>
          <p>
            <b>LA GIRANDOLE :</b> {DESIGN_V176.girandole}
          </p>
          <p>
            <b>TROIS DISQUES QUI TOURNENT :</b> {DESIGN_V176.girandoleDisques}
          </p>
          <p>
            <b>LE RESSORT :</b> {DESIGN_V176.ressort}
          </p>
          <p>
            <b>LA POUTRE :</b> {DESIGN_V176.ressortPoutre}
          </p>
          <p>
            <b>LES STALLES :</b> {DESIGN_V176.stalles}
          </p>
          <p>
            <b>VÉRIFICATION DE COMMENTAIRE (LE CALVAIRE) :</b> {DESIGN_V176.commentaire}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V176.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V176.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V176.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V176.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V176.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v176-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : une seule passe mesurée pour la v1.76.0, salle quasi immobile (NON CONCLUANTE) ; dernière référence publiée par le site : v1.73.0, même salle et protocole complet (budget 13 ms en médiane).
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.76 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V176.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V176.refV173[index]?.median} / {RENDER_PERF_V176.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.76">
                      {pass.median} / {pass.p95}
                    </td>
                    <td data-label="BUDGET">{RENDER_PERF_V176.budget} ms</td>
                    <td data-label="STATUT">NON CONCLUANTE</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V176.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V176.protocol}
          </p>
          <p>
            <b>COMPTEURS v1.76.0 (6-06 LE CARILLON, PASSE 1 SEULE) :</b>{' '}
            {RENDER_PERF_V176.passes
              .map((pass) => `${pass.label} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.73.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V176.refV173
              .map((pass) => `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v176-note="true">
            {RENDER_PERF_V176.note}
          </p>
          <p className="grn-note" data-perf-v176-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V176.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V176.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V176.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v175" data-design-v175="true" data-design-v175-perf="true" data-design-v175-perf-status="non-concluante">
          <h5>LECTURE v1.75 — 100e ESPÈCE L’ÉTAU (DEUX CERCLES FIXES 0xffc85a DE 2,8 m À 2,2 m SUR TES FLANCS, 1,0 s, 11 DÉGÂTS), 101e ESPÈCE L’ARGUS (CERCLE FIXE 0x58c8e8 DE 4,6 m VERROUILLÉ, 1,1 s, 10 DÉGÂTS SEULEMENT À VUE INTACTE), 24e GARDIEN LE LINGOT (3-08 SCORIES, 300 PV, LA COULÉE), 41e DISPOSITION LES ORGUES (2-09 ET 6-07), CORRECTION DE COMMENTAIRE DE LE CALVAIRE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V175.resume}
          </p>
          <p>
            <b>L’ÉTAU :</b> {DESIGN_V175.etau}
          </p>
          <p>
            <b>DEUX CERCLES FIXES :</b> {DESIGN_V175.etauCercles}
          </p>
          <p>
            <b>L’ARGUS :</b> {DESIGN_V175.argus}
          </p>
          <p>
            <b>CERCLE VERROUILLÉ ET LIGNE DE VUE :</b> {DESIGN_V175.argusCercle}
          </p>
          <p>
            <b>LE LINGOT :</b> {DESIGN_V175.lingot}
          </p>
          <p>
            <b>LA COULÉE :</b> {DESIGN_V175.lingotMotif}
          </p>
          <p>
            <b>LES ORGUES :</b> {DESIGN_V175.orgues}
          </p>
          <p>
            <b>CORRECTION DE COMMENTAIRE (LE CALVAIRE) :</b> {DESIGN_V175.commentaire}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V175.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V175.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V175.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V175.perf}
          </p>
          <p>
            <b>VÉRIFICATIONS :</b> {DESIGN_V175.verifs}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v175-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, 1440×900 : valeurs de la v1.75.0 annoncées par le lot jeu et NON CONCLUANTES (trame non remesurée par la vague site 89) ; dernière référence publiée par le site : v1.73.0, même salle et même protocole (budget 13 ms en médiane).
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">v1.75 — MÉDIANE / P95 (LOT JEU, NON REMESURÉ)</th>
                  <th scope="col">BUDGET</th>
                  <th scope="col">STATUT</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V175.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.73">
                      {RENDER_PERF_V175.refV173[index]?.median} / {RENDER_PERF_V175.refV173[index]?.p95}
                    </td>
                    <td data-label="v1.75">
                      {pass.median} / {pass.p95}
                    </td>
                    <td data-label="BUDGET">{RENDER_PERF_V175.budget} ms</td>
                    <td data-label="STATUT">NON CONCLUANTE</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>STATUT DE LA TRAME :</b> {RENDER_PERF_V175.status}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V175.protocol}
          </p>
          <p>
            <b>COMPTEURS v1.75.0 (6-06 LE CARILLON, 2 PASSES — LOT JEU, NON REMESURÉS) :</b>{' '}
            {RENDER_PERF_V175.passes
              .map((pass) => `${pass.label} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p>
            <b>RÉFÉRENCE v1.73.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V175.refV173
              .map((pass) => `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`)
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v175-note="true">
            {RENDER_PERF_V175.note}
          </p>
          <p className="grn-note" data-perf-v175-caveat="true">
            <b>LECTURE :</b> {RENDER_PERF_V175.caveat}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V175.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V175.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v174" data-design-v174="true" data-design-v174-perf="false">
          <h5>LECTURE v1.74 — 98e ESPÈCE LA BRIDE (CERCLE VERROUILLÉ 0,8 → 4,6 m, DASH INTERDIT), 99e ESPÈCE LA CHAPELLE (GRAND CERCLE 0,8 → 15,0 m, REFUGE VERT 1,7 m À 6,0 m), 23e GARDIEN LE TREUIL (1-03 LE CONVOYEUR, 290 PV, LA CORDE PUIS LA MANILLE), 40e DISPOSITION LE CALVAIRE (4-08 ET 7-03), RÉPARATIONS ; AUCUNE TRAME REMESURÉE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V174.resume}
          </p>
          <p>
            <b>LA BRIDE :</b> {DESIGN_V174.bride}
          </p>
          <p>
            <b>CERCLE VERROUILLÉ ET DASH :</b> {DESIGN_V174.brideCercle}
          </p>
          <p>
            <b>LA CHAPELLE :</b> {DESIGN_V174.chapelle}
          </p>
          <p>
            <b>GRAND CERCLE ET REFUGE :</b> {DESIGN_V174.chapelleCercles}
          </p>
          <p>
            <b>LE TREUIL :</b> {DESIGN_V174.treuil}
          </p>
          <p>
            <b>LA CORDE ET LA MANILLE :</b> {DESIGN_V174.treuilMotif}
          </p>
          <p>
            <b>LE CALVAIRE :</b> {DESIGN_V174.calvaire}
          </p>
          <p>
            <b>RÉPARATIONS :</b> {DESIGN_V174.reparations}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V174.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V174.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V174.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V174.perf}
          </p>
          <p className="grn-note" data-perf-v174-note="true">
            <b>AUCUNE TRAME REMESURÉE :</b> {RENDER_PERF_V174.note}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V174.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V174.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v173" data-design-v173="true">
          <h5>LECTURE v1.73 — 22e GARDIEN DE SALLE LE BATTANT (7-04 LE PONT DE LAMES, 295 PV, DEUX TEMPS), 97e ESPÈCE L’ENTONNOIR (FRONT DE 9,0 À 2,4 m), 96e ESPÈCE LE CRIBLE (GRILLE DE HUIT CERCLES, UNE CASE CREUSE), 39e DISPOSITION LE PEIGNE (2-10 ET 6-10), TRAME 6-06 HAUTE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V173.resume}
          </p>
          <p>
            <b>LE CRIBLE :</b> {DESIGN_V173.crible}
          </p>
          <p>
            <b>GRILLE ET CASE CREUSE :</b> {DESIGN_V173.cribleGrille}
          </p>
          <p>
            <b>L’ENTONNOIR :</b> {DESIGN_V173.entonnoir}
          </p>
          <p>
            <b>CERCLE ET FRONT :</b> {DESIGN_V173.entonnoirFront}
          </p>
          <p>
            <b>LE BATTANT :</b> {DESIGN_V173.battant}
          </p>
          <p>
            <b>LA LAME ET LE BATTANT :</b> {DESIGN_V173.battantMotif}
          </p>
          <p>
            <b>LE PEIGNE :</b> {DESIGN_V173.peigne}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V173.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V173.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V173.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V173.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V173.captures}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V173.limites}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v173-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, deux passes en v1.73.0 ; référence v1.69.0 sur la même salle et le même protocole (budget 13 ms en médiane).
              </caption>
              <thead>
                <tr>
                  <th scope="col">PASSE</th>
                  <th scope="col">v1.69 — MÉDIANE / P95</th>
                  <th scope="col">v1.73 — MÉDIANE / P95</th>
                  <th scope="col">BUDGET</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V173.passes.map((pass, index) => (
                  <tr key={pass.label} data-perf-pass={index + 1}>
                    <th scope="row">{pass.label}</th>
                    <td data-label="v1.69">
                      {RENDER_PERF_V173.refV169[index]?.median} / {RENDER_PERF_V173.refV169[index]?.p95}
                    </td>
                    <td data-label="v1.73">
                      {pass.median} / {pass.p95}
                    </td>
                    <td data-label="BUDGET">{RENDER_PERF_V173.budget} ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V173.protocol}
          </p>
          <p>
            <b>RÉFÉRENCE v1.69.0 (6-06 LE CARILLON, 2 PASSES) :</b>{' '}
            {RENDER_PERF_V173.refV169
              .map(
                (pass) =>
                  `${pass.pass} : ${pass.calls} appels, ${pass.tris} triangles, ${pass.programs} programmes, ${pass.lights} lumières`,
              )
              .join(' ; ')}
            .
          </p>
          <p className="grn-note" data-perf-v173-note="true">
            {RENDER_PERF_V173.note}
          </p>
          <p className="grn-note" data-perf-v173-caveat="true">
            <b>ÉCART NON CONCLUANT :</b> {RENDER_PERF_V173.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v171" data-design-v171="true" data-design-v171-perf="false">
          <h5>LECTURE v1.71 — CORRECTIONS COOP : TÉLÉGRAPHES tg DE L’ÉQUERRE (10 → 18 CERCLES), FLAQUES DE LA GLU ET DES PILES DANS LE SNAPSHOT (CHAMP pu), SOIN +40 PV DU GARDIEN DE SALLE REVERSÉ À L’INVITÉ ; SESSION RÉELLE À DEUX PAGES ; AUCUNE MESURE DE TRAME NOUVELLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V171.resume}
          </p>
          <p>
            <b>TÉLÉGRAPHES tg DE L’ÉQUERRE :</b> {DESIGN_V171.tg}
          </p>
          <p>
            <b>FLAQUES DE LA GLU (CHAMP pu) :</b> {DESIGN_V171.pu}
          </p>
          <p>
            <b>SOIN +40 PV COOP :</b> {DESIGN_V171.heal}
          </p>
          <p>
            <b>SESSION À DEUX PAGES :</b> {DESIGN_V171.session}
          </p>
          <p>
            <b>RELEVÉ DES DEUX CÔTÉS :</b> {DESIGN_V171.observed}
          </p>
          <p>
            <b>ÉCARTS SIGNALÉS, NON CORRIGÉS :</b> {DESIGN_V171.gaps}
          </p>
          <p>
            <b>NON TESTÉ :</b> {DESIGN_V171.notTested}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V171.perf}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V171.version}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V171.captures}
          </p>
        </div>
        <div className="grn-v124" id="design-v170" data-design-v170="true">
          <h5>LECTURE v1.70 — 20e GARDIEN DE SALLE L’ÉQUERRE (6-02 LES GRANDS ROUAGES, 305 PV, AXE ET DIAGONALE), 93e ESPÈCE LA GLU (FLAQUE QUI RALENTIT), 37e DISPOSITION LE CLOÎTRE (1-09 ASCENSEUR ZÉRO, 6-09 LE VERROU), AUDIT DES APPARITIONS FORCÉES v1.66–v1.70</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V170.resume}
          </p>
          <p>
            <b>L’ÉQUERRE :</b> {DESIGN_V170.equerre}
          </p>
          <p>
            <b>AXE ET DIAGONALE :</b> {DESIGN_V170.equerreMotif}
          </p>
          <p>
            <b>LA GLU :</b> {DESIGN_V170.glu}
          </p>
          <p>
            <b>CERCLE ET FLAQUE :</b> {DESIGN_V170.gluFlaque}
          </p>
          <p>
            <b>LE CLOÎTRE :</b> {DESIGN_V170.cloitre}
          </p>
          <p>
            <b>AUDIT DES APPARITIONS FORCÉES :</b> {DESIGN_V170.audit}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V170.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V170.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V170.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V170.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V170.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v170-table">
              <caption>
                Trame 6-02 LES GRANDS ROUAGES en HAUTE, profile(24, 6), deux passes en v1.70.0 ; référence v1.69.0 sur 6-06 LE CARILLON (autre salle, sans gardien). Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.69.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.69 (6-06, 2 PASSES)</th>
                  <th scope="col">HAUT v1.70 (6-02, 2 PASSES)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                <tr data-level="6-02">
                  <th scope="row">
                    6-02<small className="grn-perf-mark"> LES GRANDS ROUAGES</small>
                  </th>
                  <td data-label="v1.69">
                    {RENDER_PERF_V170.refV169.map((pass, index) => (
                      <span key={index} style={{ display: 'block' }}>
                        {pass.median} / {pass.p95}
                      </span>
                    ))}
                  </td>
                  <td data-label="v1.70">
                    {RENDER_PERF_V170.passes.map((pass, index) => (
                      <span key={index} style={{ display: 'block' }}>
                        {pass.median} / {pass.p95}
                      </span>
                    ))}
                  </td>
                  <td data-label="APPELS">
                    {RENDER_PERF_V170.refV169.map((pass) => pass.calls).join(' / ')} →{' '}
                    {RENDER_PERF_V170.passes.map((pass) => pass.calls).join(' / ')}
                  </td>
                  <td data-label="PROGRAMMES">
                    {RENDER_PERF_V170.refV169.map((pass) => pass.programs).join(' / ')} →{' '}
                    {RENDER_PERF_V170.passes.map((pass) => pass.programs).join(' / ')}
                  </td>
                  <td data-label="LUMIÈRES">
                    {RENDER_PERF_V170.refV169.map((pass) => pass.lights).join(' / ')} →{' '}
                    {RENDER_PERF_V170.passes.map((pass) => pass.lights).join(' / ')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V170.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V170.protocol}
          </p>
          <p className="grn-note" data-perf-v170-before="true">
            <b>AVANT (v1.69.0, 6-06 LE CARILLON) :</b> {RENDER_PERF_V170.before}
          </p>
          <p className="grn-note" data-perf-v170-after="true">
            <b>APRÈS (v1.70.0, 6-02 LES GRANDS ROUAGES) :</b> {RENDER_PERF_V170.after}
          </p>
          <p className="grn-note" data-perf-v170-note="true">
            {RENDER_PERF_V170.note}
          </p>
          <p className="grn-note" data-perf-v170-caveat="true">
            {RENDER_PERF_V170.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v169" data-design-v169="true">
          <h5>LECTURE v1.69 — DEUX ESPÈCES NEUVES (90 → 92 : LA TRAPPE ET LE TOURNIQUET), 36e DISPOSITION LA CAGE (4-05 LE LABYRINTHE, 6-03 LA CHAUDIÈRE), FORME DE 5-09 LE SANCTUAIRE (NIVEAU 48, RENDU SEUL)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V169.resume}
          </p>
          <p>
            <b>LA TRAPPE :</b> {DESIGN_V169.trappe}
          </p>
          <p>
            <b>CERCLE DE LA TRAPPE :</b> {DESIGN_V169.trappeCercle}
          </p>
          <p>
            <b>LE TOURNIQUET :</b> {DESIGN_V169.tourniquet}
          </p>
          <p>
            <b>BOUCLIER ET RIPOSTE :</b> {DESIGN_V169.tourniquetBoucle}
          </p>
          <p>
            <b>LA CAGE :</b> {DESIGN_V169.cage}
          </p>
          <p>
            <b>FORME — 5-09 LE SANCTUAIRE :</b> {DESIGN_V169.sanctuaire}
          </p>
          <div
            style={{
              display: 'grid',
              gap: '10px',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              margin: '10px 0 14px',
            }}
            data-form-v169="true"
          >
            <figure style={{ margin: 0 }}>
              <img
                src={V169_FORM_ROOM.before}
                alt="Avant la v1.69 : salle de 5-09 LE SANCTUAIRE depuis le point de départ, murs de panneaux sombres avec un éclat bleu en haut à gauche et un reflet gris-or à droite, portail rouge au fond, disque rouge au sol."
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}
              />
              <figcaption>AVANT (v1.68.0) — 5-09 LE SANCTUAIRE, point de départ (4392 ; 9), 1440×900.</figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <img
                src={V169_FORM_ROOM.after}
                alt="Après la v1.69 : même salle de 5-09 LE SANCTUAIRE depuis le même point, mur gauche éclairé en bleu, mur droit en or chaud, reflet ambre au sol à gauche et cyan à droite, disque rouge plus vif devant le portail rouge ; pilastres et arches non distinctement visibles depuis ce point."
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}
              />
              <figcaption>APRÈS (v1.69.0) — 5-09 LE SANCTUAIRE, même point de départ, 1440×900.</figcaption>
            </figure>
          </div>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V169.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V169.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V169.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V169.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V169.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V169.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V169.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v169-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), deux passes en v1.69.0 contre une en v1.68.0 : v1.68.0 → v1.69.0. Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.68.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.68 (1 PASSE)</th>
                  <th scope="col">HAUT v1.69 (2 PASSES)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V169.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.68">
                      {formatMs(row.v168.median)} ms / {formatMs(row.v168.p95)} ms
                    </td>
                    <td data-label="v1.69">
                      {row.v169.map((pass, index) => (
                        <span key={index} style={{ display: 'block' }}>
                          {formatMs(pass.median)} ms / {formatMs(pass.p95)} ms
                        </span>
                      ))}
                    </td>
                    <td data-label="APPELS">
                      {row.v168.calls} → {row.v169.map((pass) => pass.calls).join(' / ')}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v168.programs} → {row.v169.map((pass) => pass.programs).join(' / ')}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v168.lights} → {row.v169.map((pass) => pass.lights).join(' / ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V169.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V169.protocol}
          </p>
          <p className="grn-note" data-perf-v169-before="true">
            <b>AVANT :</b> {RENDER_PERF_V169.before}
          </p>
          <p className="grn-note" data-perf-v169-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V169.after}
          </p>
          <p className="grn-note" data-perf-v169-note="true">
            {RENDER_PERF_V169.note}
          </p>
          <p className="grn-note" data-perf-v169-caveat="true">
            {RENDER_PERF_V169.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v168" data-design-v168="true">
          <h5>LECTURE v1.68 — DEUX ESPÈCES NEUVES (88 → 90 : LE BÛCHER ET LE DÉDOUBLÉ), 35e DISPOSITION L’ENCLUME (2-07 CHAMBRE 404, 7-02 LES PASSAGES), CORRECTIF COOP DE LE RODEUR (CHAMP hd)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V168.resume}
          </p>
          <p>
            <b>LE BÛCHER :</b> {DESIGN_V168.bucher}
          </p>
          <p>
            <b>MUR DE FEU DU BÛCHER :</b> {DESIGN_V168.bucherMur}
          </p>
          <p>
            <b>LE DÉDOUBLÉ :</b> {DESIGN_V168.dedouble}
          </p>
          <p>
            <b>ATTAQUE ET DÉDOUBLEMENT :</b> {DESIGN_V168.dedoubleBoucle}
          </p>
          <p>
            <b>L’ENCLUME :</b> {DESIGN_V168.enclume}
          </p>
          <p>
            <b>COOP — LE RODEUR :</b> {DESIGN_V168.rodeur}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V168.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V168.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V168.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V168.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V168.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V168.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V168.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v168-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.67.0 → v1.68.0. Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.67.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.67 (1 PASSE)</th>
                  <th scope="col">HAUT v1.68 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V168.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.67">
                      {formatMs(row.v167.median)} ms / {formatMs(row.v167.p95)} ms
                    </td>
                    <td data-label="v1.68">
                      {formatMs(row.v168.median)} ms / {formatMs(row.v168.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v167.calls} → {row.v168.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v167.programs} → {row.v168.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v167.lights} → {row.v168.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V168.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V168.protocol}
          </p>
          <p className="grn-note" data-perf-v168-before="true">
            <b>AVANT :</b> {RENDER_PERF_V168.before}
          </p>
          <p className="grn-note" data-perf-v168-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V168.after}
          </p>
          <p className="grn-note" data-perf-v168-note="true">
            {RENDER_PERF_V168.note}
          </p>
          <p className="grn-note" data-perf-v168-caveat="true">
            {RENDER_PERF_V168.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v166" data-design-v166="true">
          <h5>LECTURE v1.66 — DEUX ESPÈCES NEUVES (84 → 86 : L’AURÉOLE ET LE DEVIN), 33e DISPOSITION LE DÉDALE, CORRECTIONS DE TEXTE DU ROSTER</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V166.resume}
          </p>
          <p>
            <b>L’AURÉOLE :</b> {DESIGN_V166.aureole}
          </p>
          <p>
            <b>COURONNE DE L’AURÉOLE :</b> {DESIGN_V166.aureoleCouronne}
          </p>
          <p>
            <b>LE DEVIN :</b> {DESIGN_V166.devin}
          </p>
          <p>
            <b>CERCLE DU DEVIN :</b> {DESIGN_V166.devinCercle}
          </p>
          <p>
            <b>LE DÉDALE :</b> {DESIGN_V166.dedale}
          </p>
          <p>
            <b>CORRECTIONS DE TEXTE :</b> {DESIGN_V166.corrections}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V166.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V166.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V166.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V166.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V166.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V166.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V166.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v166-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.65.0 → v1.66.0. Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.65.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.65 (1 PASSE)</th>
                  <th scope="col">HAUT v1.66 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V166.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.65">
                      {formatMs(row.v165.median)} ms / {formatMs(row.v165.p95)} ms
                    </td>
                    <td data-label="v1.66">
                      {formatMs(row.v166.median)} ms / {formatMs(row.v166.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v165.calls} → {row.v166.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v165.programs} → {row.v166.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v165.lights} → {row.v166.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V166.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V166.protocol}
          </p>
          <p className="grn-note" data-perf-v166-before="true">
            <b>AVANT :</b> {RENDER_PERF_V166.before}
          </p>
          <p className="grn-note" data-perf-v166-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V166.after}
          </p>
          <p className="grn-note" data-perf-v166-note="true">
            {RENDER_PERF_V166.note}
          </p>
          <p className="grn-note" data-perf-v166-caveat="true">
            {RENDER_PERF_V166.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V166.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v165" data-design-v165="true">
          <h5>LECTURE v1.65 — DEUX ESPÈCES NEUVES (82 → 84 : LE PISTEUR ET L’ÉVENTAIL) ET 32e DISPOSITION LE BASTION</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V165.resume}
          </p>
          <p>
            <b>LE PISTEUR :</b> {DESIGN_V165.pisteur}
          </p>
          <p>
            <b>CERCLE DU PISTEUR :</b> {DESIGN_V165.pisteurCercle}
          </p>
          <p>
            <b>L’ÉVENTAIL :</b> {DESIGN_V165.eventail}
          </p>
          <p>
            <b>CINQ CERCLES DE L’ÉVENTAIL :</b> {DESIGN_V165.eventailCercles}
          </p>
          <p>
            <b>LE BASTION :</b> {DESIGN_V165.bastion}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V165.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V165.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V165.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V165.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V165.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V165.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V165.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v165-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.64.0 → v1.65.0. Environnement : navigateur cloud Chromium, 1440×900, même protocole que la v1.64.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.64 (1 PASSE)</th>
                  <th scope="col">HAUT v1.65 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V165.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.64">
                      {formatMs(row.v164.median)} ms / {formatMs(row.v164.p95)} ms
                    </td>
                    <td data-label="v1.65">
                      {formatMs(row.v165.median)} ms / {formatMs(row.v165.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v164.calls} → {row.v165.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v164.programs} → {row.v165.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v164.lights} → {row.v165.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V165.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V165.protocol}
          </p>
          <p className="grn-note" data-perf-v165-before="true">
            <b>AVANT :</b> {RENDER_PERF_V165.before}
          </p>
          <p className="grn-note" data-perf-v165-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V165.after}
          </p>
          <p className="grn-note" data-perf-v165-note="true">
            {RENDER_PERF_V165.note}
          </p>
          <p className="grn-note" data-perf-v165-caveat="true">
            {RENDER_PERF_V165.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V165.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v164" data-design-v164="true">
          <h5>LECTURE v1.64 — DEUX ESPÈCES NEUVES (80 → 82 : L’ÉCHO, 44 PV, 3,4 m/s, TÉLÉGRAPHE 1,0 s, CERCLE CYAN 0x36c8b8 DE 1,6 À 2,7 m VERROUILLÉ SUR LE JOUEUR, 5 DÉGÂTS NON PARABLES ET CHANGEMENT DE CÔTÉ, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s, FORCÉ EN 2-05, 3-08, 4-09, 6-08 ; L’ÉCUEIL, 56 PV, 2,8 m/s, TÉLÉGRAPHE 1,0 s, CERCLE ARDOISE 0x7a9ab8 DE 1,8 À 3,0 m, 4 DÉGÂTS NON PARABLES ET CERCLE SOLIDE 3,0 s AU POINT VERROUILLÉ, RAYON 3,0 m, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s, FORCÉ EN 1-05, 3-02, 5-03, 7-02 ; TOUTES DEUX SURVIE DÈS LA VAGUE 12, 1 JUSQU’À LA VAGUE 15, 2 DÈS LA VAGUE 16, télégraphes EN COOP PAR LE CHAMP tg) ET 31e DISPOSITION L’AMPHITHÉÂTRE EN 2-05 ARCHIVES FROIDES ET 3-02 LES BRAISES (SIX BLOCS SOLIDES : GRADIN BAS 0,95 m, GRADIN MOYEN 1,6 m, GRADIN HAUT 2,3 m, PILIER 2,3 m, DEUX COUVERTS 0,95 m) — 82 ESPÈCES, 31 DISPOSITIONS, 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 70 BOSS DE NIVEAU, 88 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 18/18 — TRAME 6-06 HAUTE 13,3 ms / 18,2 ms (MÉDIANE ET p95 AU-DESSUS DU BUDGET DE 13 ms, SALLE NON TOUCHÉE, NON-RÉGRESSION DU CONTENU, PAS UN GAIN)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V164.resume}
          </p>
          <p>
            <b>L’ÉCHO :</b> {DESIGN_V164.echo}
          </p>
          <p>
            <b>ATTAQUE DE L’ÉCHO :</b> {DESIGN_V164.echoAttaque}
          </p>
          <p>
            <b>L’ÉCUEIL :</b> {DESIGN_V164.ecueil}
          </p>
          <p>
            <b>CERCLE SOLIDE DE L’ÉCUEIL :</b> {DESIGN_V164.ecueilCercle}
          </p>
          <p>
            <b>L’AMPHITHÉÂTRE :</b> {DESIGN_V164.amphitheatre}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V164.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V164.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V164.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V164.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V164.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V164.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V164.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v164-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.63.0 → v1.64.0. Vivants : 12 au départ et 10 à la fin en v1.63, 12 au départ et 11 à la fin en v1.64. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Médiane et p95 au-dessus du budget de 13 ms ; non-régression du contenu, pas un gain : la 6-06 n’est pas touchée par la v1.64.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.63 (1 PASSE)</th>
                  <th scope="col">HAUT v1.64 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V164.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.63">
                      {formatMs(row.v163.median)} ms / {formatMs(row.v163.p95)} ms
                    </td>
                    <td data-label="v1.64">
                      {formatMs(row.v164.median)} ms / {formatMs(row.v164.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v163.calls} → {row.v164.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v163.programs} → {row.v164.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v163.lights} → {row.v164.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V164.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V164.protocol}
          </p>
          <p className="grn-note" data-perf-v164-before="true">
            <b>AVANT :</b> {RENDER_PERF_V164.before}
          </p>
          <p className="grn-note" data-perf-v164-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V164.after}
          </p>
          <p className="grn-note" data-perf-v164-note="true">
            {RENDER_PERF_V164.note}
          </p>
          <p className="grn-note" data-perf-v164-caveat="true">
            {RENDER_PERF_V164.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V164.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v163">
          <h5>LECTURE v1.63 — DEUX ESPÈCES NEUVES (78 → 80 : LE PIVOT, 46 PV, 4,2 m/s, TÉLÉGRAPHE 1,0 s, CERCLE MAGENTA 0xe060ff DE 1,7 À 2,9 m VERROUILLÉ SUR LE JOUEUR, 6 DÉGÂTS NON PARABLES ET ÉCHANGE DE PLACE, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s, FORCÉ EN 2-03, 3-03, 4-03, 7-05 ; L’ENTRAVE, 50 PV, 3,6 m/s, TÉLÉGRAPHE 1,0 s, CERCLE VERT 0x6aff9a DE 1,6 À 2,6 m, 5 DÉGÂTS NON PARABLES ET CHAÎNE DE 2,0 s AU POINT VERROUILLÉ, RAYON 2,6 m, RÉCUPÉRATION 0,8 s, RECHARGE 3,0 À 3,8 s, FORCÉE EN 1-08, 2-06, 3-07, 5-07 ; TOUTES DEUX SURVIE DÈS LA VAGUE 12, 1 JUSQU’À LA VAGUE 15, 2 DÈS LA VAGUE 16, télégraphes EN COOP PAR LE CHAMP tg) ET 30e DISPOSITION BELVÉDÈRE SUR PILOTIS EN 1-08 LE VENTRE ET 2-03 COFFRE-FORT 02 (SEPT BLOCS SOLIDES : TOUR 2,3 m, PROMENADE 1,1 m, RETOUR SUR PILOTIS 1,1 m, DEUX DEGRÉS 0,72 m ET 0,36 m, DEUX COUVERTS 0,95 m) — 80 ESPÈCES, 30 DISPOSITIONS, 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 70 BOSS DE NIVEAU, 88 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 18/18 — TRAME 6-06 HAUTE 11,2 ms / 16,7 ms (MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS, SALLE NON TOUCHÉE, NON-RÉGRESSION DU CONTENU, PAS UN GAIN)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V163.resume}
          </p>
          <p>
            <b>LE PIVOT :</b> {DESIGN_V163.pivot}
          </p>
          <p>
            <b>ATTAQUE DU PIVOT :</b> {DESIGN_V163.attaque}
          </p>
          <p>
            <b>L’ENTRAVE :</b> {DESIGN_V163.entrave}
          </p>
          <p>
            <b>CHAÎNE DE L’ENTRAVE :</b> {DESIGN_V163.chaine}
          </p>
          <p>
            <b>BELVÉDÈRE SUR PILOTIS :</b> {DESIGN_V163.belvedere}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V163.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V163.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V163.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V163.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V163.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V163.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V163.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v163-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.62.0 → v1.63.0. Vivants : 12 au départ et 10 à la fin dans les deux passes. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Médiane sous le budget de 13 ms, p95 au-dessus ; passe plus basse que la v1.62 mais non-régression du contenu, pas un gain : la 6-06 n’est pas touchée par la v1.63.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.62 (1 PASSE)</th>
                  <th scope="col">HAUT v1.63 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V163.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.62">
                      {formatMs(row.v162.median)} ms / {formatMs(row.v162.p95)} ms
                    </td>
                    <td data-label="v1.63">
                      {formatMs(row.v163.median)} ms / {formatMs(row.v163.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v162.calls} → {row.v163.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v162.programs} → {row.v163.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v162.lights} → {row.v163.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V163.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V163.protocol}
          </p>
          <p className="grn-note" data-perf-v163-before="true">
            <b>AVANT :</b> {RENDER_PERF_V163.before}
          </p>
          <p className="grn-note" data-perf-v163-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V163.after}
          </p>
          <p className="grn-note" data-perf-v163-note="true">
            {RENDER_PERF_V163.note}
          </p>
          <p className="grn-note" data-perf-v163-caveat="true">
            {RENDER_PERF_V163.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V163.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v162">
          <h5>LECTURE v1.62 — 18e GARDIEN DE SALLE LE FOURCHEUR EN 1-06 LES FOURCHES (LE PRÉLUDE, 285 PV, TYPE ZONE, FOURCHE 1,0 s / 13 DÉGÂTS, POINTE 0,95 s / 12 DÉGÂTS, RÉCUPÉRATION 1,4 s À ×1,5, SOIN +40 PV, CODE COOP 18) ET 8e TYPE DE DANGER DALLES À POINTES DÉCLENCHÉ AU PASSAGE (1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE ; RAYON 1,9 m, DÉCLENCHEMENT 2,6 m, 1,0 s / 0,8 s / 1,2 s, 7 DÉGÂTS TOUTES LES 0,4 s, ÉTEINT EN BAS) — 18 GARDIENS, 8 DANGERS, 70 BOSS DE NIVEAU, 88 BOSS, 78 ESPÈCES, 29 DISPOSITIONS, 70 NIVEAUX, 57 CRÂNES, 10 AMBIANCES, MUSÉE 18/18 — TRAME 6-06 HAUTE 27,6 ms / 35,5 ms (SALLE NON TOUCHÉE : NON-RÉGRESSION DU CONTENU, PAS UN GAIN ; BUDGET DE 13 ms NON TENU : MÉDIANE ET p95 AU-DESSUS)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V162.resume}
          </p>
          <p>
            <b>LE FOURCHEUR :</b> {DESIGN_V162.fourcheur}
          </p>
          <p>
            <b>FOURCHE ET POINTE :</b> {DESIGN_V162.attaques}
          </p>
          <p>
            <b>DALLES À POINTES :</b> {DESIGN_V162.pointes}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V162.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V162.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V162.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V162.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V162.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V162.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V162.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v162-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.61.0 → v1.62.0. Vivants : 12 au départ et 10 à la fin dans les deux passes. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Salle non touchée par la v1.62 (non-régression du contenu), pas un gain ; budget de 13 ms non tenu : médiane et p95 au-dessus.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.61 (1 PASSE)</th>
                  <th scope="col">HAUT v1.62 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V162.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.61">
                      {formatMs(row.v161.median)} ms / {formatMs(row.v161.p95)} ms
                    </td>
                    <td data-label="v1.62">
                      {formatMs(row.v162.median)} ms / {formatMs(row.v162.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v161.calls} → {row.v162.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v161.programs} → {row.v162.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v161.lights} → {row.v162.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V162.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V162.protocol}
          </p>
          <p className="grn-note" data-perf-v162-before="true">
            <b>AVANT :</b> {RENDER_PERF_V162.before}
          </p>
          <p className="grn-note" data-perf-v162-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V162.after}
          </p>
          <p className="grn-note" data-perf-v162-note="true">
            {RENDER_PERF_V162.note}
          </p>
          <p className="grn-note" data-perf-v162-caveat="true">
            {RENDER_PERF_V162.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V162.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v161">
          <h5>LECTURE v1.61 — DEUX ESPÈCES NEUVES (76 → 78 : LE RODEUR EN 2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE, 40 PV, INVISIBLE EN APPROCHE, CERCLE VIOLET 0x9a8cff DE 1,6 À 2,8 m, TÉLÉGRAPHE 1,0 s, JUSQU’À 14 DÉGÂTS ; LE PHARE EN 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE, 46 PV, CINQ CERCLES CYAN 0x38d8e8, TÉLÉGRAPHE 1,0 s, RAYON CONTINU DE 16 m PENDANT 2,2 s, 6 DÉGÂTS TOUTES LES 0,7 s, 18 AU PLUS) ET 29e DISPOSITION REMPARTS CROISÉS EN 3-05 LA COULÉE ET 3-07 LE MARTEAU (REMPART BAS 0,95 m, REMPART HAUT 1,60 m, MUR CENTRAL 2,4 m, DEUX COUVERTS 0,95 m, DIX BLOCS SOLIDES) — 78 ESPÈCES, 29 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 17 GARDIENS, 87 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 17/17 — TRAME 6-06 HAUTE 12,0 ms / 16,0 ms (MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS, SALLE NON TOUCHÉE, PAS UN GAIN) — ERRATA v1.60 : INDEX 3 = CHAPITRE 4 L’ABÎME</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V161.resume}
          </p>
          <p>
            <b>LE RODEUR :</b> {DESIGN_V161.rodeur}
          </p>
          <p>
            <b>LE PHARE :</b> {DESIGN_V161.phare}
          </p>
          <p>
            <b>REMPARTS CROISÉS :</b> {DESIGN_V161.remparts}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V161.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V161.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V161.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V161.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V161.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V161.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V161.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v161-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.60.0 → v1.61.0. Vivants : 12 au départ et 11 à la fin en v1.60, 12 au départ et 10 à la fin en v1.61. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Médiane sous le budget de 13 ms, p95 au-dessus, pas un gain : la 6-06 n’est pas touchée par la v1.61.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.60 (1 PASSE)</th>
                  <th scope="col">HAUT v1.61 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V161.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.60">
                      {formatMs(row.v160.median)} ms / {formatMs(row.v160.p95)} ms
                    </td>
                    <td data-label="v1.61">
                      {formatMs(row.v161.median)} ms / {formatMs(row.v161.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v160.calls} → {row.v161.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v160.programs} → {row.v161.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v160.lights} → {row.v161.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V161.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V161.protocol}
          </p>
          <p className="grn-note" data-perf-v161-before="true">
            <b>AVANT :</b> {RENDER_PERF_V161.before}
          </p>
          <p className="grn-note" data-perf-v161-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V161.after}
          </p>
          <p className="grn-note" data-perf-v161-note="true">
            {RENDER_PERF_V161.note}
          </p>
          <p className="grn-note" data-perf-v161-caveat="true">
            {RENDER_PERF_V161.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V161.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v160">
          <h5>LECTURE v1.60 — DEUX ESPÈCES NEUVES (74 → 76 : LE MORTIER EN 4-02 4-03 4-06 4-09, 44 PV, OBUS EN CLOCHE 16 DÉGÂTS, TÉLÉGRAPHE 1,05 s ; LE CHANTRE EN 5-02 5-04 5-07 5-08, 42 PV, RENFORT 24 POINTS PENDANT 6,0 s SUR QUATRE ALLIÉS, TÉLÉGRAPHE 1,0 s) ET 17e GARDIEN DE SALLE LE NOYEUR EN 4-07 LE SILENCE (L’ABÎME, 325 PV, MARÉE, BOURBIER, CRUE À 50 % PUIS NOYADE, SOIN +40 PV, COOP 17) — 76 ESPÈCES, 28 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 17 GARDIENS, 87 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 17/17 — TRAME 6-06 HAUTE 7,2 ms / 8,8 ms (NON-RÉGRESSION SOUS LE BUDGET DE 13 ms, SALLE NON TOUCHÉE, PAS UN GAIN)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V160.resume}
          </p>
          <p>
            <b>LE MORTIER :</b> {DESIGN_V160.mortier}
          </p>
          <p>
            <b>LE CHANTRE :</b> {DESIGN_V160.chantre}
          </p>
          <p>
            <b>LE NOYEUR :</b> {DESIGN_V160.noyeur}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V160.placement}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V160.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V160.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V160.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V160.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V160.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V160.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v160-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.59.0 → v1.60.0. Vivants : 12 au départ et 10 à la fin en v1.59, 12 au départ et 11 à la fin en v1.60. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Non-régression sous le budget de 13 ms, pas un gain : la 6-06 n’est pas touchée par la v1.60.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.59 (1 PASSE)</th>
                  <th scope="col">HAUT v1.60 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V160.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.59">
                      {formatMs(row.v159.median)} ms / {formatMs(row.v159.p95)} ms
                    </td>
                    <td data-label="v1.60">
                      {formatMs(row.v160.median)} ms / {formatMs(row.v160.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v159.calls} → {row.v160.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v159.programs} → {row.v160.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v159.lights} → {row.v160.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V160.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V160.protocol}
          </p>
          <p className="grn-note" data-perf-v160-before="true">
            <b>AVANT :</b> {RENDER_PERF_V160.before}
          </p>
          <p className="grn-note" data-perf-v160-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V160.after}
          </p>
          <p className="grn-note" data-perf-v160-note="true">
            {RENDER_PERF_V160.note}
          </p>
          <p className="grn-note" data-perf-v160-caveat="true">
            {RENDER_PERF_V160.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V160.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v159">
          <h5>LECTURE v1.59 — DEUX ESPÈCES NEUVES (72 → 74 : LE BOUTOIR EN 3-03 3-05 3-07 3-08, 52 PV, COULOIR ROUGE 0,95 s / 15 DÉGÂTS / CHARGE 19 m/s SUR 16 m ; LA RONDE EN 6-02 6-04 6-05 6-08, 44 PV, TROIS CERCLES VIOLETS 0,95 s / 8 DÉGÂTS CHACUN), 28e DISPOSITION COULOIR DES MARTYRS (5-02, 5-06) — 74 ESPÈCES, 28 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 16 GARDIENS, 86 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 16/16 — TRAME 6-06 HAUTE 11,4 ms / 16,0 ms (NON-RÉGRESSION, BUDGET 13 ms)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V159.resume}
          </p>
          <p>
            <b>LE BOUTOIR :</b> {DESIGN_V159.boutoir}
          </p>
          <p>
            <b>LA RONDE :</b> {DESIGN_V159.ronde}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V159.placement}
          </p>
          <p>
            <b>COULOIR DES MARTYRS :</b> {DESIGN_V159.martyrs}
          </p>
          <p>
            <b>VÉRIFIÉ EN JEU :</b> {DESIGN_V159.verif}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V159.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V159.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V159.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V159.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V159.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v159-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.58.0 → v1.59.0. Vivants : 12 au départ et 11 à la fin en v1.58, 12 au départ et 10 à la fin en v1.59. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Non-régression sous le budget de 13 ms, pas un gain ; le pool du chapitre 6 reçoit LA RONDE.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.58 (1 PASSE)</th>
                  <th scope="col">HAUT v1.59 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V159.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.58">
                      {formatMs(row.v158.median)} ms / {formatMs(row.v158.p95)} ms
                    </td>
                    <td data-label="v1.59">
                      {formatMs(row.v159.median)} ms / {formatMs(row.v159.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v158.calls} → {row.v159.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v158.programs} → {row.v159.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v158.lights} → {row.v159.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V159.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V159.protocol}
          </p>
          <p className="grn-note" data-perf-v159-before="true">
            <b>AVANT :</b> {RENDER_PERF_V159.before}
          </p>
          <p className="grn-note" data-perf-v159-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V159.after}
          </p>
          <p className="grn-note" data-perf-v159-note="true">
            {RENDER_PERF_V159.note}
          </p>
          <p className="grn-note" data-perf-v159-caveat="true">
            {RENDER_PERF_V159.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V159.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v158">
          <h5>LECTURE v1.58 — ERRATA (NIVEAU 23 = 3-04 SOUFFLET 03 ; markTree REVÉRIFIÉ SUR 2-02, 3-02, 5-04, 7-02 ET LE PRÉLUDE), DEUX ESPÈCES NEUVES (70 → 72 : L’ENRAYEUR EN 7-02 7-05 7-08 7-09, 40 PV, CERCLE BLEU 0,95 s / 8 DÉGÂTS / ×0,45 PENDANT 3,0 s ; LE SUINTEMENT EN 4-02 4-03 4-06 4-09, 48 PV, FLAQUE 2,4 m PENDANT 4,5 s / 8 DÉGÂTS TOUTES LES 0,6 s), 27e DISPOSITION ESTRADE DES NOYÉS (4-02, 4-06) — 72 ESPÈCES, 27 DISPOSITIONS, 86 BOSS, 16 GARDIENS, MUSÉE 16/16 — TRAME 6-06 HAUTE 9,1 ms / 19,2 ms</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V158.resume}
          </p>
          <p>
            <b>ERRATA — NOM DU NIVEAU 23 :</b> {DESIGN_V158.errataNom}
          </p>
          <p>
            <b>ERRATA — MATRICES (markTree) :</b> {DESIGN_V158.errataMatrices}
          </p>
          <p>
            <b>L’ENRAYEUR :</b> {DESIGN_V158.enrayeur}
          </p>
          <p>
            <b>LE SUINTEMENT :</b> {DESIGN_V158.suintement}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V158.placement}
          </p>
          <p>
            <b>ESTRADE DES NOYÉS :</b> {DESIGN_V158.estrade}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V158.equilibrage}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V158.coop}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V158.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V158.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V158.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v158-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe chacun : v1.57.0 → v1.58.0. Mêmes vivants (12 au départ, 11 à la fin). Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900. Non-régression mesurée, pas un gain.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.57 (1 PASSE)</th>
                  <th scope="col">HAUT v1.58 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V158.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.57">
                      {formatMs(row.v157.median)} ms / {formatMs(row.v157.p95)} ms
                    </td>
                    <td data-label="v1.58">
                      {formatMs(row.v158.median)} ms / {formatMs(row.v158.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v157.calls} → {row.v158.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v157.programs} → {row.v158.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v157.lights} → {row.v158.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V158.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V158.protocol}
          </p>
          <p className="grn-note" data-perf-v158-before="true">
            <b>AVANT :</b> {RENDER_PERF_V158.before}
          </p>
          <p className="grn-note" data-perf-v158-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V158.after}
          </p>
          <p className="grn-note" data-perf-v158-note="true">
            {RENDER_PERF_V158.note}
          </p>
          <p className="grn-note" data-perf-v158-caveat="true">
            {RENDER_PERF_V158.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V158.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v157">
          <h5>LECTURE v1.57 — CORRECTIF DES CRÂNES D’OR ET DE L’OBJET DE LORE (mark → markTree, level.ts) ET 16e GARDIEN DE SALLE LE TAMBOUR EN 3-04 SOUFFLET 03 (315 PV, TYPE ZONE, BATTUE 1,0 s / 15 DÉGÂTS, BANDE 0,95 s / 12 DÉGÂTS, SOIN +40 PV, COOP 16, ÉCARTÉ : « 3-04 LES CLOCHES » EST FAUX, C’EST 4-04) — 16 GARDIENS, 86 BOSS, MUSÉE 16/16 — TRAME 6-06 HAUTE 14,7 ms / 18,9 ms</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V157.resume}
          </p>
          <p>
            <b>CORRECTIF :</b> {DESIGN_V157.correctif}
          </p>
          <p>
            <b>GARDIEN :</b> {DESIGN_V157.gardien}
          </p>
          <p>
            <b>TÉLÉGRAPHES :</b> {DESIGN_V157.telegraphes}
          </p>
          <p>
            <b>HERSE ET MUSÉE :</b> {DESIGN_V157.herse}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V157.coop}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V157.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V157.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V157.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V157.captures}
          </p>
          <div className="grn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v157-table">
              <caption>
                Trame 6-06 LE CARILLON en HAUTE, profile(24, 6) : v1.56.0 appariée (4 passes) → v1.57.0 (1 passe). Mêmes vivants (12 au départ, 11 à la fin). Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.56 APPARIÉE (4 PASSES)</th>
                  <th scope="col">HAUT v1.57 (1 PASSE)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V157.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.56">
                      {formatMs(row.v156.median)} ms / {formatMs(row.v156.p95)} ms
                    </td>
                    <td data-label="v1.57">
                      {formatMs(row.v157.median)} ms / {formatMs(row.v157.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v156.calls} → {row.v157.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v156.programs} → {row.v157.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v156.lights} → {row.v157.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V157.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V157.protocol}
          </p>
          <p className="grn-note" data-perf-v157-before="true">
            <b>AVANT :</b> {RENDER_PERF_V157.before}
          </p>
          <p className="grn-note" data-perf-v157-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V157.after}
          </p>
          <p className="grn-note" data-perf-v157-note="true">
            {RENDER_PERF_V157.note}
          </p>
          <p className="grn-note" data-perf-v157-caveat="true">
            {RENDER_PERF_V157.caveat}
          </p>
          <p className="grn-note">
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V157.limites}
          </p>
        </div>
        <div className="grn-v124" id="design-v156">
          <h5>LECTURE v1.56 — PERFORMANCE SEULE : GEL DES MATRICES STATIQUES DU NIVEAU, ENNEMIS, PARTICULES, INDEX PAR NIVEAU — TRAME 6-06 HAUTE APPARIÉE DE 15,1 ms / 19,5 ms (v1.55.0) À 12,3 ms / 20,4 ms (v1.56.0), MÉDIANE SOUS 13 ms SANS MARGE NETTE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V156.resume}
          </p>
          <p>
            <b>CE QUI A ÉTÉ MESURÉ :</b> {DESIGN_V156.mesure}
          </p>
          <p>
            <b>OPTIMISÉ :</b> {DESIGN_V156.optimisation}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V156.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V156.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V156.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V156.captures}
          </p>
          <div className="v137-shots">
            {V156_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V156.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v156-table">
              <caption>
                Trame HAUTE de la salle 6-06 LE CARILLON (ms, médiane / p95), appels de dessin, programmes et lumières : v1.55.0 (60be8ec) comparée à v1.56.0, mesure APPARIÉE (même graine 20261227, mêmes vivants : 12 au départ, 11 à la fin, même méthode, même machine, en alternance). 3 passes avant, 4 passes après ; valeurs = médiane des passes ; p95 = médiane des p95 des passes. Budget de 13 ms : médiane tenue (12,3 ms) sans marge nette (une passe à 14,9 ms), p95 au-dessus. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6) par onglet neuf.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.55 APPARIÉE (3 PASSES)</th>
                  <th scope="col">HAUT v1.56 APPARIÉE (4 PASSES)</th>
                  <th scope="col">APPELS</th>
                  <th scope="col">PROGRAMMES</th>
                  <th scope="col">LUMIÈRES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V156.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.55">
                      {formatMs(row.v155.median)} ms / {formatMs(row.v155.p95)} ms
                    </td>
                    <td data-label="v1.56">
                      {formatMs(row.v156.median)} ms / {formatMs(row.v156.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v155.calls} → {row.v156.calls}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v155.programs} → {row.v156.programs}
                    </td>
                    <td data-label="LUMIÈRES">
                      {row.v155.lights} → {row.v156.lights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V156.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V156.protocol}
          </p>
          <p className="grn-note" data-perf-v156-before="true">
            <b>AVANT :</b> {RENDER_PERF_V156.before}
          </p>
          <p className="grn-note" data-perf-v156-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V156.after}
          </p>
          <p className="grn-note" data-perf-v156-note="true">
            {RENDER_PERF_V156.note}
          </p>
          <p className="grn-note" data-perf-v156-caveat="true">
            {RENDER_PERF_V156.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v155">
          <h5>LECTURE v1.55 — DEUX ESPÈCES NEUVES (68 → 70) : LE PESE-OR (5-03, LE PANTHÉON ; RESTER OU RECULER COÛTE 12 DÉGÂTS, AVANCER OU SE DÉCALER DE PLUS DE 2,0 m T’EN SORT) ET LA SOUPAPE (6-02, LA MACHINE-MONDE ; CERCLE DE 3,2 m AU SOL, 12 DÉGÂTS AU SOL DEDANS, SAUT, DASH OU BLOC À 0,6 m T’EN SORT), 26e DISPOSITION TERRASSES DE MARBRE EN 5-03 — TRAME 6-06 HAUTE À 14,7 ms DE MÉDIANE / 27,5 ms DE p95</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V155.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V155.especes}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V155.placement}
          </p>
          <p>
            <b>26e DISPOSITION :</b> {DESIGN_V155.disposition}
          </p>
          <p>
            <b>SURVIE :</b> {DESIGN_V155.survie}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V155.telegraphes}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V155.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V155.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V155.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V155.captures}
          </p>
          <div className="v137-shots">
            {V155_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V155.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v155-table">
              <caption>
                Trame HAUTE de la salle 6-06 LE CARILLON (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.55.0 comparé à la référence publiée v1.54.0 (même salle, même disposition, même ambiance, même espèce imposée ; pool du chapitre 6 changé par LA SOUPAPE, scène non appariée : 12 vivants au départ, 11 à la fin du profil). RÉGRESSION : médiane (14,7 ms) et p95 (27,5 ms) au-dessus du budget de 13 ms et au-dessus de la v1.54 (11,6 ms / 17,0 ms) ; mesure unique dans un navigateur cloud, non appariée. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.54 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.55</th>
                  <th scope="col">APPELS v1.54 → v1.55</th>
                  <th scope="col">TRIANGLES v1.54 → v1.55</th>
                  <th scope="col">PROGRAMMES v1.54 → v1.55</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V155.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.54">
                      {formatMs(row.v154.median)} ms / {formatMs(row.v154.p95)} ms
                    </td>
                    <td data-label="v1.55">
                      {formatMs(row.v155.median)} ms / {formatMs(row.v155.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v154.calls} → {row.v155.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v154.tris)} → {formatCount(row.v155.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v154.programs} → {row.v155.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V155.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V155.protocol}
          </p>
          <p className="grn-note" data-perf-v155-before="true">
            <b>AVANT :</b> {RENDER_PERF_V155.before}
          </p>
          <p className="grn-note" data-perf-v155-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V155.after}
          </p>
          <p className="grn-note" data-perf-v155-note="true">
            {RENDER_PERF_V155.note}
          </p>
          <p className="grn-note" data-perf-v155-caveat="true">
            {RENDER_PERF_V155.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v154">
          <h5>LECTURE v1.54 — DEUX ESPÈCES NEUVES (66 → 68) : LE MIROIR (2-03, LE COFFRE ; GLACE LEVÉE 1,3 s, TIRS LÉGERS RENVOYÉS EN ORBE PARABLE DE 7 DÉGÂTS) ET LA LOUPE (3-02, LA FOURNAISE ; FOYER DE 2,4 m SOUS LE JOUEUR, 12 DÉGÂTS SI TU RESTES, ÉTEINT SI TU SORS) — TRAME 6-06 HAUTE À 11,6 ms DE MÉDIANE / 17,0 ms DE p95</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V154.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V154.especes}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V154.placement}
          </p>
          <p>
            <b>SURVIE :</b> {DESIGN_V154.survie}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V154.telegraphes}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V154.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V154.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V154.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V154.captures}
          </p>
          <div className="v137-shots">
            {V154_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V154.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v154-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.54.0 comparé à la référence publiée v1.53.0 (même salle, pool du chapitre 6 inchangé ; scène non appariée : les 12 vivants relevés à la fin du profil diffèrent de ceux de la v1.53). Budget de 13 ms : médiane respectée, p95 au-dessus. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.53 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.54</th>
                  <th scope="col">APPELS v1.53 → v1.54</th>
                  <th scope="col">TRIANGLES v1.53 → v1.54</th>
                  <th scope="col">PROGRAMMES v1.53 → v1.54</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V154.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.53">
                      {formatMs(row.v153.median)} ms / {formatMs(row.v153.p95)} ms
                    </td>
                    <td data-label="v1.54">
                      {formatMs(row.v154.median)} ms / {formatMs(row.v154.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v153.calls} → {row.v154.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v153.tris)} → {formatCount(row.v154.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v153.programs} → {row.v154.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V154.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V154.protocol}
          </p>
          <p className="grn-note" data-perf-v154-before="true">
            <b>AVANT :</b> {RENDER_PERF_V154.before}
          </p>
          <p className="grn-note" data-perf-v154-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V154.after}
          </p>
          <p className="grn-note" data-perf-v154-note="true">
            {RENDER_PERF_V154.note}
          </p>
          <p className="grn-note" data-perf-v154-caveat="true">
            {RENDER_PERF_V154.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v153">
          <h5>LECTURE v1.53 — DEUX ESPÈCES NEUVES (64 → 66) : LE BALAYEUR (6-02, LA MACHINE-MONDE ; RIDEAU DE COURANT DE 28 m, 12 DÉGÂTS, DASH) ET LA CLOISON (7-02, LA PORTE DE CUIVRE ; CLOISON DE CUIVRE 2,6 × 1,9 × 0,3 m, 6 s, LIGNE DE VUE COUPÉE) — TRAME 6-06 HAUTE À 10,7 ms DE MÉDIANE / 15,3 ms DE p95</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V153.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V153.especes}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V153.placement}
          </p>
          <p>
            <b>SURVIE :</b> {DESIGN_V153.survie}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V153.telegraphes}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V153.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V153.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V153.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V153.captures}
          </p>
          <div className="v137-shots">
            {V153_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V153.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v153-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.53.0 comparé à la référence publiée v1.52.0 (même salle, tirage différent : 12 vivants au lieu de 9). Budget de 13 ms : médiane respectée, p95 au-dessus. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.52 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.53</th>
                  <th scope="col">APPELS v1.52 → v1.53</th>
                  <th scope="col">TRIANGLES v1.52 → v1.53</th>
                  <th scope="col">PROGRAMMES v1.52 → v1.53</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V153.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.52">
                      {formatMs(row.v152.median)} ms / {formatMs(row.v152.p95)} ms
                    </td>
                    <td data-label="v1.53">
                      {formatMs(row.v153.median)} ms / {formatMs(row.v153.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v152.calls} → {row.v153.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v152.tris)} → {formatCount(row.v153.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v152.programs} → {row.v153.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V153.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V153.protocol}
          </p>
          <p className="grn-note" data-perf-v153-before="true">
            <b>AVANT :</b> {RENDER_PERF_V153.before}
          </p>
          <p className="grn-note" data-perf-v153-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V153.after}
          </p>
          <p className="grn-note" data-perf-v153-note="true">
            {RENDER_PERF_V153.note}
          </p>
          <p className="grn-note" data-perf-v153-caveat="true">
            {RENDER_PERF_V153.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v152">
          <h5>LECTURE v1.52 — LE SONNEUR, QUINZIÈME GARDIEN DE SALLE (4-04, 320 PV, TYPE ZONE) : VOLÉE DE CLOCHE, GLAS DES QUATRE CLOCHES, RÉCUPÉRATION 1,5 s À ×1,5 ; CLOCHES DE BASALTE (24 → 25) — 85 BOSS, 15 GARDIENS, MUSÉE 15/15</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V152.resume}
          </p>
          <p>
            <b>GARDIEN :</b> {DESIGN_V152.gardien}
          </p>
          <p>
            <b>MÉCANIQUE :</b> {DESIGN_V152.mecanique}
          </p>
          <p>
            <b>DISPOSITION CLOCHES DE BASALTE :</b> {DESIGN_V152.disposition}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V152.telegraphes}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V152.coop}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V152.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V152.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V152.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V152.captures}
          </p>
          <div className="v137-shots">
            {V152_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V152.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v152-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.52.0 comparé à la référence publiée v1.51.0 (même scène). Budget de 13 ms : médiane respectée, p95 au-dessus. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.51 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.52</th>
                  <th scope="col">APPELS v1.51 → v1.52</th>
                  <th scope="col">TRIANGLES v1.51 → v1.52</th>
                  <th scope="col">PROGRAMMES v1.51 → v1.52</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V152.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.51">
                      {formatMs(row.v151.median)} ms / {formatMs(row.v151.p95)} ms
                    </td>
                    <td data-label="v1.52">
                      {formatMs(row.v152.median)} ms / {formatMs(row.v152.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v151.calls} → {row.v152.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v151.tris)} → {formatCount(row.v152.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v151.programs} → {row.v152.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V152.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V152.protocol}
          </p>
          <p className="grn-note" data-perf-v152-before="true">
            <b>AVANT :</b> {RENDER_PERF_V152.before}
          </p>
          <p className="grn-note" data-perf-v152-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V152.after}
          </p>
          <p className="grn-note" data-perf-v152-note="true">
            {RENDER_PERF_V152.note}
          </p>
          <p className="grn-note" data-perf-v152-caveat="true">
            {RENDER_PERF_V152.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v151">
          <h5>LECTURE v1.51 — QUATRE ESPÈCES NEUVES POUR LES CHAPITRES 4 À 7 : LE RÉPÉTEUR (4-02), LE PERFORATEUR (5-02), L’ACCUMULATEUR (6-02), LE GRAVEUR (7-04) — 64 ESPÈCES, TRAME 6-06 HAUTE À 12,7 ms DE MÉDIANE / 16,6 ms DE p95</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V151.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V151.especes}
          </p>
          <p>
            <b>PLACEMENT :</b> {DESIGN_V151.placement}
          </p>
          <p>
            <b>SURVIE :</b> {DESIGN_V151.survie}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V151.telegraphes}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V151.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V151.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V151.captures}
          </p>
          <div className="v137-shots">
            {V151_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V151.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v151-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.51.0 (mesure unique) comparé à la v1.50.0 (vague 63). Médiane sous le budget de 13 ms (12,7 ms, contre 10,3 ms en v1.50) ; p95 au-dessus du budget (16,6 ms, contre 12,6 ms en v1.50). Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.50</th>
                  <th scope="col">HAUT v1.51</th>
                  <th scope="col">APPELS v1.50 → v1.51</th>
                  <th scope="col">TRIANGLES v1.50 → v1.51</th>
                  <th scope="col">PROGRAMMES v1.50 → v1.51</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V151.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.50">
                      {formatMs(row.v150.median)} ms / {formatMs(row.v150.p95)} ms
                    </td>
                    <td data-label="v1.51">
                      {formatMs(row.v151.median)} ms / {formatMs(row.v151.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v150.calls} → {row.v151.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v150.tris)} → {formatCount(row.v151.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v150.programs} → {row.v151.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V151.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V151.protocol}
          </p>
          <p className="grn-note" data-perf-v151-before="true">
            <b>AVANT :</b> {RENDER_PERF_V151.before}
          </p>
          <p className="grn-note" data-perf-v151-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V151.after}
          </p>
          <p className="grn-note" data-perf-v151-note="true">
            {RENDER_PERF_V151.note}
          </p>
          <p className="grn-note" data-perf-v151-caveat="true">
            {RENDER_PERF_V151.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v150">
          <h5>LECTURE v1.50 — LES SALLES : TROIS DISPOSITIONS NEUVES (JUBÉ DES ORANTS EN 5-07, TRÉMIE DES ROUAGES EN 6-02, PONT DE CUIVRE EN 7-09), DIXIÈME AMBIANCE REFLUX DE CUIVRE (CHAPITRE 7) — 24 DISPOSITIONS, 10 AMBIANCES, TRAME 6-06 INCHANGÉE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V150.resume}
          </p>
          <p>
            <b>SALLES :</b> {DESIGN_V150.salles}
          </p>
          <p>
            <b>AMBIANCE :</b> {DESIGN_V150.ambiance}
          </p>
          <p>
            <b>RENDU :</b> {DESIGN_V150.rendu}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V150.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V150.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V150.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V150.captures}
          </p>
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V150.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v150-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.50.0 (mesure unique, 6-06 inchangée) comparé à la v1.49.0 (vague 62) et à la référence publiée v1.47.0 (lot 4). Budget de 13 ms respecté. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.47 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.49</th>
                  <th scope="col">HAUT v1.50</th>
                  <th scope="col">APPELS v1.49 → v1.50</th>
                  <th scope="col">TRIANGLES v1.49 → v1.50</th>
                  <th scope="col">PROGRAMMES v1.49 → v1.50</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V150.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.47">
                      {formatMs(row.v147.median)} ms / {formatMs(row.v147.p95)} ms
                    </td>
                    <td data-label="v1.49">
                      {formatMs(row.v149.median)} ms / {formatMs(row.v149.p95)} ms
                    </td>
                    <td data-label="v1.50">
                      {formatMs(row.v150.median)} ms / {formatMs(row.v150.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v149.calls} → {row.v150.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v149.tris)} → {formatCount(row.v150.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v149.programs} → {row.v150.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V150.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V150.protocol}
          </p>
          <p className="grn-note" data-perf-v150-before="true">
            <b>AVANT :</b> {RENDER_PERF_V150.before}
          </p>
          <p className="grn-note" data-perf-v150-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V150.after}
          </p>
          <p className="grn-note" data-perf-v150-note="true">
            {RENDER_PERF_V150.note}
          </p>
          <p className="grn-note" data-perf-v150-caveat="true">
            {RENDER_PERF_V150.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v149">
          <h5>LECTURE v1.49 — LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE (3-06, 320 PV, TYPE ZONE) : JET DE FONTE, BAIN DE FONTE ET PLAQUES FROIDES, RÉCUPÉRATION 1,6 s À ×1,5 — 84 BOSS, 14 GARDIENS, MUSÉE 14/14</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V149.resume}
          </p>
          <p>
            <b>GARDIEN :</b> {DESIGN_V149.gardien}
          </p>
          <p>
            <b>MÉCANIQUE :</b> {DESIGN_V149.mecanique}
          </p>
          <p>
            <b>TÉLÉGRAPHES HÔTE ET INVITÉ :</b> {DESIGN_V149.telegraphes}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V149.coop}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V149.equilibrage}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V149.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V149.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V149.captures}
          </p>
          <div className="v137-shots">
            {V149_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V149.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v149-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.49.0 (mesure propre rejouée) comparé à la référence publiée v1.47.0 (lot 4) et à la passe unique v1.48.0. Budget de 13 ms respecté. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.47 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.48</th>
                  <th scope="col">HAUT v1.49</th>
                  <th scope="col">APPELS v1.47 → v1.49</th>
                  <th scope="col">TRIANGLES v1.47 → v1.49</th>
                  <th scope="col">PROGRAMMES v1.47 → v1.49</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V149.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.47">
                      {formatMs(row.v147.median)} ms / {formatMs(row.v147.p95)} ms
                    </td>
                    <td data-label="v1.48">
                      {formatMs(row.v148.median)} ms / {formatMs(row.v148.p95)} ms
                    </td>
                    <td data-label="v1.49">
                      {formatMs(row.v149.median)} ms / {formatMs(row.v149.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v147.calls} → {row.v149.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v147.tris)} → {formatCount(row.v149.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v147.programs} → {row.v149.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V149.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V149.protocol}
          </p>
          <p className="grn-note" data-perf-v149-before="true">
            <b>AVANT :</b> {RENDER_PERF_V149.before}
          </p>
          <p className="grn-note" data-perf-v149-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V149.after}
          </p>
          <p className="grn-note" data-perf-v149-note="true">
            {RENDER_PERF_V149.note}
          </p>
          <p className="grn-note" data-perf-v149-caveat="true">
            {RENDER_PERF_V149.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v148">
          <h5>LECTURE v1.48 — QUATRE NOUVELLES ESPÈCES (56 → 60) : LA PRIEURE (CHAPITRE 5), LE VOLANT (CHAPITRE 6), LE SCELLEUR (CHAPITRE 7), LA COULÉE (CHAPITRES 5 À 7) — 60 ESPÈCES, 83 BOSS, 13 GARDIENS, 21 DISPOSITIONS, 9 AMBIANCES</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V148.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V148.especes}
          </p>
          <p>
            <b>PLACEMENT, POOLS :</b> {DESIGN_V148.placement}
          </p>
          <p>
            <b>SURVIE, CARNET :</b> {DESIGN_V148.survie}
          </p>
          <p>
            <b>TÉLÉGRAPHES :</b> {DESIGN_V148.telegraphes}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V148.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V148.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V148.captures}
          </p>
          <div className="v137-shots">
            {V148_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V148.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v148-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.48.0 comparé à la mesure publiée v1.47.0 (lot 4). Budget de 13 ms dépassé. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.47 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.48</th>
                  <th scope="col">APPELS v1.47 → v1.48</th>
                  <th scope="col">TRIANGLES v1.47 → v1.48</th>
                  <th scope="col">PROGRAMMES v1.47 → v1.48</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V148.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.47">
                      {formatMs(row.v147.median)} ms / {formatMs(row.v147.p95)} ms
                    </td>
                    <td data-label="v1.48">
                      {formatMs(row.v148.median)} ms / {formatMs(row.v148.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v147.calls} → {row.v148.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v147.tris)} → {formatCount(row.v148.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v147.programs} → {row.v148.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V148.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V148.protocol}
          </p>
          <p className="grn-note" data-perf-v148-before="true">
            <b>AVANT :</b> {RENDER_PERF_V148.before}
          </p>
          <p className="grn-note" data-perf-v148-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V148.after}
          </p>
          <p className="grn-note" data-perf-v148-note="true">
            {RENDER_PERF_V148.note}
          </p>
          <p className="grn-note" data-perf-v148-caveat="true">
            {RENDER_PERF_V148.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v147">
          <h5>LECTURE v1.47 — LE SOUPIRAIL TREIZIÈME GARDIEN DE SALLE (2-09, 300 PV), QUATRE NOUVELLES ESPÈCES (56 AU ROSTER), QUATRE SALLES NEUVES POUR LES CHAPITRES 1 À 4, DEUX AMBIANCES NEUVES ET DEUX SALLES NEUVES POUR LES CHAPITRES 5 À 7 (21 DISPOSITIONS, 9 AMBIANCES, 83 BOSS, MUSÉE 13/13)</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V147.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V147.especes}
          </p>
          <p>
            <b>BOSS DE SALLE :</b> {DESIGN_V147.boss}
          </p>
          <p>
            <b>SALLES, CHAPITRES 1 À 4 :</b> {DESIGN_V147.salles14}
          </p>
          <p>
            <b>SALLES, CHAPITRES 5 À 7 :</b> {DESIGN_V147.salles57}
          </p>
          <p>
            <b>AMBIANCES :</b> {DESIGN_V147.ambiances}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V147.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V147.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V147.captures}
          </p>
          <div className="v137-shots">
            {V147_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V147.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v147-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.47.0 (lots 3 et 4) comparé à la mesure publiée v1.46.0. Environnement : navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.46 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.47 LOT 3</th>
                  <th scope="col">HAUT v1.47 LOT 4</th>
                  <th scope="col">APPELS v1.46 → v1.47</th>
                  <th scope="col">TRIANGLES v1.46 → v1.47</th>
                  <th scope="col">PROGRAMMES v1.46 → v1.47</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V147.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.46">
                      {formatMs(row.v146.median)} ms / {formatMs(row.v146.p95)} ms
                    </td>
                    <td data-label="v1.47 lot 3">
                      {formatMs(row.v147a.median)} ms / {formatMs(row.v147a.p95)} ms
                    </td>
                    <td data-label="v1.47 lot 4">
                      {formatMs(row.v147b.median)} ms / {formatMs(row.v147b.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v146.calls} → {row.v147b.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v146.tris)} → {formatCount(row.v147b.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v146.programs} → {row.v147b.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V147.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V147.protocol}
          </p>
          <p className="grn-note" data-perf-v147-before="true">
            <b>AVANT :</b> {RENDER_PERF_V147.before}
          </p>
          <p className="grn-note" data-perf-v147-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V147.after}
          </p>
          <p className="grn-note" data-perf-v147-note="true">
            {RENDER_PERF_V147.note}
          </p>
          <p className="grn-note" data-perf-v147-caveat="true">
            {RENDER_PERF_V147.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v146">
          <h5>LECTURE v1.46 — QUATRE NOUVELLES ESPÈCES (RIVETEUR, PORTE-SCEAU, BASCULEUR, CLAIRON), LE CONTREPOIDS DOUZIÈME GARDIEN DE SALLE (6-09, 315 PV), LE MÉTAL DES ARMES ET LA VIE DANS L’AIR, TABLEAU TRAME 6-06 HAUTE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V146.resume}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V146.especes}
          </p>
          <p>
            <b>BOSS DE SALLE :</b> {DESIGN_V146.boss}
          </p>
          <p>
            <b>ARMES :</b> {DESIGN_V146.armes}
          </p>
          <p>
            <b>AIR :</b> {DESIGN_V146.air}
          </p>
          <p>
            <b>VERSION ET SITE :</b> {DESIGN_V146.version}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V146.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V146.captures}
          </p>
          <div className="v137-shots">
            {V146_SHOTS.map((shot) => (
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
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V146.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v146-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.46.0 comparé au chiffre publié v1.45.0. Environnement : navigateur cloud Chromium, chaîne gl ANGLE Metal Apple M4 Pro, canvas et rendu interne 1440×900, profile(16, 6), vague d’ennemis réveillée (12 vivants) — deux passes distinctes, pas une comparaison de machines.
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.45 (PUBLIÉ)</th>
                  <th scope="col">HAUT v1.46 (VAGUE 58)</th>
                  <th scope="col">APPELS v1.45 → v1.46</th>
                  <th scope="col">TRIANGLES v1.45 → v1.46</th>
                  <th scope="col">PROGRAMMES v1.45 → v1.46</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V146.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.45">
                      {formatMs(row.v145.median)} ms / {formatMs(row.v145.p95)} ms
                    </td>
                    <td data-label="v1.46">
                      {formatMs(row.v146.median)} ms / {formatMs(row.v146.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v145.calls} → {row.v146.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v145.tris)} → {formatCount(row.v146.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v145.programs} → {row.v146.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V146.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V146.protocol}
          </p>
          <p className="grn-note" data-perf-v146-before="true">
            <b>AVANT :</b> {RENDER_PERF_V146.before}
          </p>
          <p className="grn-note" data-perf-v146-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V146.after}
          </p>
          <p className="grn-note" data-perf-v146-note="true">
            {RENDER_PERF_V146.note}
          </p>
          <p className="grn-note" data-perf-v146-caveat="true">
            {RENDER_PERF_V146.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v145">
          <h5>LECTURE v1.45 — LUMIÈRE DES MODÈLES CLAIRS (BLOOM, TONE MAPPING, HALATION, HALO DE PROXIMITÉ), DEUX NOUVELLES DISPOSITIONS DE SALLE (TURBINES JUMELLES 6-05, ENGRENAGES DE CUIVRE 7-05) ET TÉLÉGRAPHES AU SOL DES ONZE GARDIENS DE SALLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V145.resume}
          </p>
          <p>
            <b>LUMIÈRE :</b> {DESIGN_V145.lumiere}
          </p>
          <p>
            <b>DISPOSITIONS :</b> {DESIGN_V145.dispositions}
          </p>
          <p>
            <b>TÉLÉGRAPHES :</b> {DESIGN_V145.telegraphes}
          </p>
          <p>
            <b>COOP :</b> {DESIGN_V145.coop}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V145.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V145.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V145.captures}
          </p>
          <div className="grn-v137-shots">
            {V145_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V145.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v145-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : builds v1.44.0 et v1.45.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), vague d’ennemis réveillée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.44 (VAGUE RÉVEILLÉE)</th>
                  <th scope="col">HAUT v1.45 (VAGUE RÉVEILLÉE)</th>
                  <th scope="col">APPELS v1.44 → v1.45</th>
                  <th scope="col">TRIANGLES v1.44 → v1.45</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V145.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.44">
                      {formatMs(row.v144.median)} ms / {formatMs(row.v144.p95)} ms
                    </td>
                    <td data-label="v1.45">
                      {formatMs(row.v145.median)} ms / {formatMs(row.v145.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v144.calls} → {row.v145.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v144.tris)} → {formatCount(row.v145.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v144.programs} → {row.v145.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V145.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V145.protocol}
          </p>
          <p className="grn-note" data-perf-v145-before="true">
            <b>AVANT :</b> {RENDER_PERF_V145.before}
          </p>
          <p className="grn-note" data-perf-v145-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V145.after}
          </p>
          <p className="grn-note" data-perf-v145-note="true">
            {RENDER_PERF_V145.note}
          </p>
          <p className="grn-note" data-perf-v145-caveat="true">
            {RENDER_PERF_V145.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v144">
          <h5>LECTURE v1.44 — RELIEF PROPRE AUX CHAPITRES 4 À 7 (PASSERELLES ET BALCONS DE FONTE, ARCUTURES ET STATUES EN NICHE, CONDUITES ET PASSERELLES TECHNIQUES, LINTEAUX ET GRILLES DE CUIVRE), TROIS NOUVELLES ESPÈCES (GUETTEUR, BOURRON, CROCHETEUR), LE RÉGULATEUR ONZIÈME BOSS DE SALLE ET SÉQUENCE DE VICTOIRE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V144.resume}
          </p>
          <p>
            <b>RELIEF :</b> {DESIGN_V144.relief}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V144.especes}
          </p>
          <p>
            <b>BOSS DE SALLE :</b> {DESIGN_V144.boss}
          </p>
          <p>
            <b>FIN DE PARTIE :</b> {DESIGN_V144.victoire}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V144.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V144.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V144.captures}
          </p>
          <div className="grn-v137-shots">
            {V144_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V144.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v144-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.42.0 et build v1.44.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), vague d’ennemis réveillée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.42 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.44 (VAGUE RÉVEILLÉE)</th>
                  <th scope="col">APPELS v1.42 → v1.44</th>
                  <th scope="col">TRIANGLES v1.42 → v1.44</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V144.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.42">
                      {formatMs(row.v142.median)} ms / {formatMs(row.v142.p95)} ms
                    </td>
                    <td data-label="v1.44">
                      {formatMs(row.v144.median)} ms / {formatMs(row.v144.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v142.calls} → {row.v144.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v142.tris)} → {formatCount(row.v144.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v142.programs} → {row.v144.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V144.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V144.protocol}
          </p>
          <p className="grn-note" data-perf-v144-before="true">
            <b>AVANT :</b> {RENDER_PERF_V144.before}
          </p>
          <p className="grn-note" data-perf-v144-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V144.after}
          </p>
          <p className="grn-note" data-perf-v144-note="true">
            {RENDER_PERF_V144.note}
          </p>
          <p className="grn-note" data-perf-v144-caveat="true">
            {RENDER_PERF_V144.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v143">
          <h5>LECTURE v1.43 — RELIEF RÉEL DANS LES CHAPITRES 1 À 3 (CORNICHES, TUYAUX, NICHES À LAMPE, SEUILS, GRILLES, POUTRES), TROIS NOUVELLES ESPÈCES (BONDISSEUR, LUCARNE, TENAILLE), LA COURONNE DIXIÈME BOSS DE SALLE, BRUME VOLUMÉTRIQUE LÉGÈRE ET HALO DE POUSSIÈRE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V143.resume}
          </p>
          <p>
            <b>RELIEF :</b> {DESIGN_V143.relief}
          </p>
          <p>
            <b>ESPÈCES :</b> {DESIGN_V143.especes}
          </p>
          <p>
            <b>BOSS DE SALLE :</b> {DESIGN_V143.boss}
          </p>
          <p>
            <b>PROFONDEUR :</b> {DESIGN_V143.profondeur}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V143.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V143.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V143.captures}
          </p>
          <div className="grn-v137-shots">
            {V143_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V143.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v143-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.42.0 et build v1.43.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.42 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.43</th>
                  <th scope="col">APPELS v1.42 → v1.43</th>
                  <th scope="col">TRIANGLES v1.42 → v1.43</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V143.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.42">
                      {formatMs(row.v142.median)} ms / {formatMs(row.v142.p95)} ms
                    </td>
                    <td data-label="v1.43">
                      {formatMs(row.v143.median)} ms / {formatMs(row.v143.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v142.calls} → {row.v143.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v142.tris)} → {formatCount(row.v143.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v142.programs} → {row.v143.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V143.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V143.protocol}
          </p>
          <p className="grn-note" data-perf-v143-before="true">
            <b>AVANT :</b> {RENDER_PERF_V143.before}
          </p>
          <p className="grn-note" data-perf-v143-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V143.after}
          </p>
          <p className="grn-note" data-perf-v143-note="true">
            {RENDER_PERF_V143.note}
          </p>
          <p className="grn-note" data-perf-v143-caveat="true">
            {RENDER_PERF_V143.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v142">
          <h5>LECTURE v1.42 — CONTENU ET DÉCORS : CHAPITRES 4 À 7 ENRICHIS (OBSIDIENNE, TÔLES, MARBRE, LAITON), OBJETS ANIMÉS PAR CHAPITRE, MISE EN SCÈNE D’ENTRÉE DE CHAPITRE, SOUDEUR ET MARTELEUR, LE PILON NEUVIÈME BOSS DE SALLE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V142.resume}
          </p>
          <p>
            <b>DÉCORS :</b> {DESIGN_V142.decors}
          </p>
          <p>
            <b>OBJETS ANIMÉS :</b> {DESIGN_V142.lumiere}
          </p>
          <p>
            <b>MISE EN SCÈNE D’ENTRÉE :</b> {DESIGN_V142.atmosphere}
          </p>
          <p>
            <b>ENNEMIS ET BOSS :</b> {DESIGN_V142.ennemis}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V142.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V142.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V142.captures}
          </p>
          <div className="grn-v137-shots">
            {V142_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V142.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v142-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.41.0 et build v1.42.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.41 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.42</th>
                  <th scope="col">APPELS v1.41 → v1.42</th>
                  <th scope="col">TRIANGLES v1.41 → v1.42</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V142.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.41">
                      {formatMs(row.v141.median)} ms / {formatMs(row.v141.p95)} ms
                    </td>
                    <td data-label="v1.42">
                      {formatMs(row.v142.median)} ms / {formatMs(row.v142.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v141.calls} → {row.v142.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v141.tris)} → {formatCount(row.v142.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v141.programs} → {row.v142.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V142.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V142.protocol}
          </p>
          <p className="grn-note" data-perf-v142-before="true">
            <b>AVANT :</b> {RENDER_PERF_V142.before}
          </p>
          <p className="grn-note" data-perf-v142-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V142.after}
          </p>
          <p className="grn-note" data-perf-v142-note="true">
            {RENDER_PERF_V142.note}
          </p>
          <p className="grn-note" data-perf-v142-caveat="true">
            {RENDER_PERF_V142.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v140">
          <h5>LECTURE v1.40 — FINITION VISUELLE : REFLET ANIMÉ SUR LES ARMES, REFLETS PBR QUI RESPIRENT, HALO DES LAMPES PLUS DOUX, FONDU D’ENTRÉE DE NIVEAU, ABERRATION ET VIGNETTE AJUSTÉES, PARTICULES D’AIR QUI SCINTILLENT, MORT DE BOSS ET ENRAGE PLUS SPECTACULAIRES</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V140.resume}
          </p>
          <p>
            <b>REFLETS :</b> {DESIGN_V140.reflets}
          </p>
          <p>
            <b>ÉCRAN :</b> {DESIGN_V140.ecran}
          </p>
          <p>
            <b>ATMOSPHÈRE :</b> {DESIGN_V140.atmosphere}
          </p>
          <p>
            <b>ENNEMIS ET BOSS :</b> {DESIGN_V140.ennemis}
          </p>
          <p>
            <b>ÉQUILIBRAGE :</b> {DESIGN_V140.equilibrage}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V140.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V140.captures}
          </p>
          <div className="grn-v137-shots">
            {V140_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V140.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v140-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.39.0 et build v1.40.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.39 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.40</th>
                  <th scope="col">APPELS v1.39 → v1.40</th>
                  <th scope="col">TRIANGLES v1.39 → v1.40</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V140.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.39">
                      {formatMs(row.v139.median)} ms / {formatMs(row.v139.p95)} ms
                    </td>
                    <td data-label="v1.40">
                      {formatMs(row.v140.median)} ms / {formatMs(row.v140.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v139.calls} → {row.v140.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {formatCount(row.v139.tris)} → {formatCount(row.v140.tris)}
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v139.programs} → {row.v140.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V140.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V140.protocol}
          </p>
          <p className="grn-note" data-perf-v140-before="true">
            <b>AVANT :</b> {RENDER_PERF_V140.before}
          </p>
          <p className="grn-note" data-perf-v140-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V140.after}
          </p>
          <p className="grn-note" data-perf-v140-note="true">
            {RENDER_PERF_V140.note}
          </p>
          <p className="grn-note" data-perf-v140-caveat="true">
            {RENDER_PERF_V140.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v139">
          <h5>LECTURE v1.39 — MARCHE VISUELLE : DÉCORS ANIMÉS (CHAÎNES, BANNIÈRES, PISTONS, POUSSIÈRE DES FAISCEAUX, LAVE QUI ONDULE, BRAISES MONTANTES, LAMPES QUI VACILLENT), ARMES PLUS VIVANTES ET PLUS LISIBLES, ENNEMIS ET BOSS DE SALLE PLUS EXPRESSIFS, FINITIONS D’OMBRE, DE LUMIÈRE ET D’ÉCRAN</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V139.resume}
          </p>
          <p>
            <b>DÉCORS :</b> {DESIGN_V139.decors}
          </p>
          <p>
            <b>ARMES :</b> {DESIGN_V139.armes}
          </p>
          <p>
            <b>ENNEMIS ET BOSS :</b> {DESIGN_V139.ennemis}
          </p>
          <p>
            <b>FINITIONS :</b> {DESIGN_V139.finitions}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V139.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V139.captures}
          </p>
          <div className="grn-v137-shots">
            {V139_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V139.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v139-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.38.0 et build v1.39.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6)
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.38 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.39</th>
                  <th scope="col">APPELS v1.38 → v1.39</th>
                  <th scope="col">TRIANGLES v1.38 → v1.39</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V139.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.38">
                      {renderNumber(row.v138.median)} ms / {renderNumber(row.v138.p95)} ms
                    </td>
                    <td data-label="v1.39">
                      {renderNumber(row.v139.median)} ms / {renderNumber(row.v139.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v138.calls} → {row.v139.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.v138.tris / 1000)} k → {Math.round(row.v139.tris / 1000)} k
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v138.programs} → {row.v139.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V139.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V139.protocol}
          </p>
          <p className="grn-note" data-perf-v139-before="true">
            <b>AVANT :</b> {RENDER_PERF_V139.before}
          </p>
          <p className="grn-note" data-perf-v139-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V139.after}
          </p>
          <p className="grn-note" data-perf-v139-note="true">
            {RENDER_PERF_V139.note}
          </p>
          <p className="grn-note" data-perf-v139-caveat="true">
            {RENDER_PERF_V139.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v138">
          <h5>LECTURE v1.38 — MARCHE VISUELLE : ÉTALONNAGE PAR CHAPITRE (VIRAGE OMBRES / HAUTES LUMIÈRES, COURBE EN S, HALO TEINTÉ), TRAÎNÉE ANAMORPHIQUE, MARQUES D’IMPACT ET FUMÉE, TOUCHE DES ENNEMIS ET POINTS FAIBLES DES BOSS PLUS LISIBLES</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V138.resume}
          </p>
          <p>
            <b>ÉTALONNAGE :</b> {DESIGN_V138.etalonnage}
          </p>
          <p>
            <b>TRAÎNÉE ANAMORPHIQUE :</b> {DESIGN_V138.trainee}
          </p>
          <p>
            <b>IMPACTS :</b> {DESIGN_V138.impacts}
          </p>
          <p>
            <b>ENNEMIS :</b> {DESIGN_V138.silhouettes}
          </p>
          <p>
            <b>BOSS :</b> {DESIGN_V138.bosses}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V138.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V138.captures}
          </p>
          <div className="grn-v137-shots">
            {V138_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V138.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v138-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.37.0 et build v1.38.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6)
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.37 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.38</th>
                  <th scope="col">APPELS v1.37 → v1.38</th>
                  <th scope="col">TRIANGLES v1.37 → v1.38</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V138.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.37">
                      {renderNumber(row.v137.median)} ms / {renderNumber(row.v137.p95)} ms
                    </td>
                    <td data-label="v1.38">
                      {renderNumber(row.v138.median)} ms / {renderNumber(row.v138.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v137.calls} → {row.v138.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.v137.tris / 1000)} k → {Math.round(row.v138.tris / 1000)} k
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v137.programs} → {row.v138.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V138.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V138.protocol}
          </p>
          <p className="grn-note" data-perf-v138-before="true">
            <b>AVANT :</b> {RENDER_PERF_V138.before}
          </p>
          <p className="grn-note" data-perf-v138-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V138.after}
          </p>
          <p className="grn-note" data-perf-v138-note="true">
            {RENDER_PERF_V138.note}
          </p>
          <p className="grn-note" data-perf-v138-caveat="true">
            {RENDER_PERF_V138.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v137">
          <h5>LECTURE v1.37 — MARCHE VISUELLE : RELIEF RÉEL SUR LES DÉCORS (CARTES DE NORMALES), CONTRE-JOUR COLORÉ PAR CHAPITRE, BRUME AU SOL, BORD DE CHAMP ADOUCI ET VIRAGE COULEUR, HUD PLUS AFFIRMÉ</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V137.resume}
          </p>
          <p>
            <b>RELIEF DES DÉCORS :</b> {DESIGN_V137.relief}
          </p>
          <p>
            <b>LUMIÈRES :</b> {DESIGN_V137.lumieres}
          </p>
          <p>
            <b>AMBIANCE :</b> {DESIGN_V137.ambiance}
          </p>
          <p>
            <b>POST-TRAITEMENT :</b> {DESIGN_V137.post}
          </p>
          <p>
            <b>HUD :</b> {DESIGN_V137.hud}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V137.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V137.captures}
          </p>
          <div className="grn-v137-shots">
            {V137_SHOTS.map((shot) => (
              <figure className="grn-v137-shot" key={shot.id}>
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
                <figcaption>
                  <b>{shot.title}</b>
                  {shot.legend}
                </figcaption>
              </figure>
            ))}
          </div>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V137.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v137-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : mesure publiée v1.36.0 et build v1.37.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6)
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.36 (MESURE PUBLIÉE)</th>
                  <th scope="col">HAUT v1.37</th>
                  <th scope="col">APPELS v1.36 → v1.37</th>
                  <th scope="col">TRIANGLES v1.36 → v1.37</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V137.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.36">
                      {renderNumber(row.v136.median)} ms / {renderNumber(row.v136.p95)} ms
                    </td>
                    <td data-label="v1.37">
                      {renderNumber(row.v137.median)} ms / {renderNumber(row.v137.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v136.calls} → {row.v137.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.v136.tris / 1000)} k → {Math.round(row.v137.tris / 1000)} k
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v136.programs} → {row.v137.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V137.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V137.protocol}
          </p>
          <p className="grn-note" data-perf-v137-before="true">
            <b>AVANT :</b> {RENDER_PERF_V137.before}
          </p>
          <p className="grn-note" data-perf-v137-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V137.after}
          </p>
          <p className="grn-note" data-perf-v137-note="true">
            {RENDER_PERF_V137.note}
          </p>
          <p className="grn-note" data-perf-v137-caveat="true">
            {RENDER_PERF_V137.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v136">
          <h5>LECTURE v1.36 — REFONTE VISUELLE : ÉCLAIRAGE ET MATIÈRES, EFFETS DE TIR ET D’IMPACT, SILHOUETTES, HUD, CIEL, HALOS ET PARTICULES D’AIR PAR CHAPITRE</h5>
          <p>
            <b>CHANTIER :</b> {DESIGN_V136.resume}
          </p>
          <p>
            <b>LUMIÈRES ET MATIÈRES :</b> {DESIGN_V136.lumieres}
          </p>
          <p>
            <b>EFFETS :</b> {DESIGN_V136.effets}
          </p>
          <p>
            <b>SILHOUETTES :</b> {DESIGN_V136.silhouettes}
          </p>
          <p>
            <b>HUD :</b> {DESIGN_V136.hud}
          </p>
          <p>
            <b>CIEL ET AMBIANCE :</b> {DESIGN_V136.ciel}
          </p>
          <p>
            <b>TRAME :</b> {DESIGN_V136.perf}
          </p>
          <p>
            <b>CAPTURES :</b> {DESIGN_V136.captures}
          </p>
          <p>
            <b>À VOIR EN JEU MANUEL :</b> {DESIGN_V136.limites}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v136-table">
              <caption>
                Trame HAUTE de la salle 6-06 (ms, médiane / p95), appels de dessin, triangles et programmes : build v1.35.0 remesuré et build v1.36.0, même poste (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.35 REMESURÉ</th>
                  <th scope="col">HAUT v1.36</th>
                  <th scope="col">APPELS v1.35 → v1.36</th>
                  <th scope="col">TRIANGLES v1.35 → v1.36</th>
                  <th scope="col">PROGRAMMES</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V136.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.35">
                      {renderNumber(row.v135.median)} ms / {renderNumber(row.v135.p95)} ms
                    </td>
                    <td data-label="v1.36">
                      {renderNumber(row.v136.median)} ms / {renderNumber(row.v136.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.v135.calls} → {row.v136.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.v135.tris / 1000)} k → {Math.round(row.v136.tris / 1000)} k
                    </td>
                    <td data-label="PROGRAMMES">
                      {row.v135.programs} → {row.v136.programs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V136.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V136.protocol}
          </p>
          <p className="grn-note" data-perf-v136-before="true">
            <b>AVANT :</b> {RENDER_PERF_V136.before}
          </p>
          <p className="grn-note" data-perf-v136-after="true">
            <b>APRÈS :</b> {RENDER_PERF_V136.after}
          </p>
          <p className="grn-note" data-perf-v136-note="true">
            {RENDER_PERF_V136.note}
          </p>
          <p className="grn-note" data-perf-v136-caveat="true">
            {RENDER_PERF_V136.caveat}
          </p>
        </div>
        <div className="grn-v124" id="design-v135">
          <h5>LECTURE v1.35 — TRAME DE LA SALLE 6-06 EN QUALITÉ HAUTE : BARRES LUMINEUSES FUSIONNÉES PAR TEINTE ET OPACITÉ, CARTE D’OMBRE CUITE UNE FOIS, DÉCOR INCHANGÉ</h5>
          <p>
            <b>SALLE :</b> {DESIGN_V135.salle}
          </p>
          <p>
            <b>CHANGEMENT :</b> {DESIGN_V135.change}
          </p>
          <p>
            <b>PISTES :</b> {DESIGN_V135.pistes}
          </p>
          <p>
            <b>RENDU :</b> {DESIGN_V135.rendu}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v135-table">
              <caption>
                Trame HAUTE (ms, médiane / p95), appels de dessin et triangles avant / après, Chromium 158 du cloud
                (chaîne gl ANGLE Metal Apple M4 Pro, pas un GPU physique), canvas et rendu interne 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT v1.32 MÉD. / P95</th>
                  <th scope="col">HAUT v1.34 REMESURÉ</th>
                  <th scope="col">HAUT v1.35 MÉD. / P95</th>
                  <th scope="col">APPELS v1.32 → v1.35</th>
                  <th scope="col">TRIANGLES v1.32 → v1.35</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V135.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="v1.32">
                      {renderNumber(row.v132.median)} ms / {renderNumber(row.v132.p95)} ms
                    </td>
                    <td data-label="v1.34">
                      {row.v134 ? `${renderNumber(row.v134.median)} ms / ${renderNumber(row.v134.p95)} ms` : 'non remesuré'}
                    </td>
                    <td data-label="v1.35">
                      {row.v135 ? (row.v135.median !== null && row.v135.p95 !== null ? `${renderNumber(row.v135.median)} ms / ${renderNumber(row.v135.p95)} ms` : 'non retenu (hôte saturé)') : 'non remesuré'}
                    </td>
                    <td data-label="APPELS">
                      {row.v132.calls} → {row.v135 ? row.v135.calls : '—'}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.v132.tris / 1000)} k → {row.v135 ? `${Math.round(row.v135.tris / 1000)} k` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V135.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V135.protocol}
          </p>
          <p className="grn-note" data-perf-v135-before="true">
            <b>AVANT :</b> {RENDER_PERF_V135.before.v132} {RENDER_PERF_V135.before.v134}
          </p>
          <p className="grn-note" data-perf-v135-note="true">
            {RENDER_PERF_V135.note}
          </p>
          <p className="grn-note" data-perf-v135-caveat="true">
            {RENDER_PERF_V135.caveat}
          </p>
        </div>
        <div className="grn-v124" id="render-perf-v132">
          <h5>LECTURE v1.32 — TRAME HAUT / MOYEN / BAS SUR 4-03, 5-06, 6-06 ET 7-05 (RENDU DANS LE NAVIGATEUR CLOUD, PAS UN GPU PHYSIQUE)</h5>
          <p>
            <b>MACHINE :</b> {RENDER_PERF_V132.machine}
          </p>
          <p>
            <b>PROTOCOLE :</b> {RENDER_PERF_V132.protocol}
          </p>
          <div className="gsn-table-wrap">
            <table className="gsn-table grn-table" id="render-perf-v132-table">
              <caption>
                Temps de trame v1.32 en ms (médiane / p95), appels de dessin et triangles, Chromium 158 du cloud
                (chaîne gl ANGLE Metal Apple M4 Pro, pas un GPU physique), canvas 1440×900, profile(16, 6), boucle rAF coupée
              </caption>
              <thead>
                <tr>
                  <th scope="col">NIVEAU</th>
                  <th scope="col">HAUT MÉD. / P95</th>
                  <th scope="col">MOYEN MÉD. / P95</th>
                  <th scope="col">BAS MÉD. / P95</th>
                  <th scope="col">APPELS H / M / B</th>
                  <th scope="col">TRIANGLES H / M / B</th>
                </tr>
              </thead>
              <tbody>
                {RENDER_PERF_V132.levels.map((row) => (
                  <tr key={row.code} data-level={row.code}>
                    <th scope="row">
                      {row.code}
                      {row.mark ? <small className="grn-perf-mark"> {row.mark}</small> : null}
                    </th>
                    <td data-label="HAUT">
                      {renderNumber(row.high.median)} ms / {renderNumber(row.high.p95)} ms
                    </td>
                    <td data-label="MOYEN">
                      {renderNumber(row.medium.median)} ms / {renderNumber(row.medium.p95)} ms
                    </td>
                    <td data-label="BAS">
                      {renderNumber(row.low.median)} ms / {renderNumber(row.low.p95)} ms
                    </td>
                    <td data-label="APPELS">
                      {row.high.calls} / {row.medium.calls} / {row.low.calls}
                    </td>
                    <td data-label="TRIANGLES">
                      {Math.round(row.high.tris / 1000)} k / {Math.round(row.medium.tris / 1000)} k / {Math.round(row.low.tris / 1000)} k
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="grn-note" data-perf-v132-note="true">
            {RENDER_PERF_V132.note}
          </p>
          <p className="grn-note" data-perf-v132-caveat="true">
            {RENDER_PERF_V132.caveat}
          </p>
        </div>
      </div>

      <div className="grn-block" id="sim-rendu-dispositions">
        <p className="kicker">DISPOSITIONS DE SALLE — {GAME_LAYOUTS.length} DISPOSITIONS</p>
        <h4 className="subhead">UNE SALLE PAR CHAPITRE : 1-03 À 5-10, MACHINERIE EN 6-06, PASSAGES ET HERSES DE CUIVRE AU 7</h4>
        <p className="grn-note" data-rendu-gardien="pene">
          Gardien de salle du chapitre 7 : LE PÊNE en 7-05 LA SALLE DES SERRURES (315 PV, soin +40 PV, 28e gardien) →{' '}
          <a href="#gardien-pene" onClick={() => audio.click()}>
            FICHE #gardien-pene
          </a>
          . La 45e disposition, LE RÂTELIER (3-09 LA CHEMINÉE et 7-06 LES GOULOTTES) →{' '}
          <a href="#disposition-ratelier" onClick={() => audio.click()}>
            FICHE #disposition-ratelier
          </a>
          .
        </p>
        <p className="grn-note" data-rendu-gardien="massicot">
          Gardien de salle du chapitre 3 : LE MASSICOT en 3-05 LA COULÉE (310 PV, type Zone, soin +40 PV, 29e gardien) →{' '}
          <a href="#gardien-massicot" onClick={() => audio.click()}>
            FICHE #gardien-massicot
          </a>
          . La 46e disposition, LE CROISILLON (5-09 LE SANCTUAIRE et 7-10 LA PORTE DE CUIVRE) →{' '}
          <a href="#disposition-croisillon" onClick={() => audio.click()}>
            FICHE #disposition-croisillon
          </a>
          .
        </p>
        <p className="grn-note">
          Chaque zone procédurale prend la disposition rendue par <code>roomLayoutFor</code> (lus dans{' '}
          <code>game-src/src/game/level/level.ts</code>, hors salle historique du slot 0) : salle ouverte, piliers, couloir
          central et galeries surélevées pour la base, puis une disposition dédiée par chapitre en v1.21 (CHICANE DES
          CÂBLES, SALLE DES COFFRES, LIGNE DES FORGES, ÎLOTS SÉPARÉS, COLONNADE CENTRALE), la MACHINERIE CENTRALE du
          chapitre 6, depuis la v1.24 les PASSAGES DE CUIVRE et les HERSES DE CUIVRE du chapitre 7 et, depuis la v1.30, les
          MÂCHOIRES DE PIERRE (1-07 et 2-04 : deux rangées de crocs de pierre bas en quinconce, passages en zigzag). Chacune
          change la couverture, les lignes de tir, les apparitions et les secrets.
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
                  <th scope="row">
                    <a href={`#disposition-${layout.id}`} onClick={() => audio.click()}>
                      {layout.name}
                    </a>
                  </th>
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
        <p className="kicker">AMBIANCES : SEPT PAR CHAPITRE + DEUX NEUVES (v1.47, CHAPITRES 1 À 4)</p>
        <h4 className="subhead">LUMIÈRES, BROUILLARD, DÔME CÉLESTE, PMREM ET ÉTALONNAGE</h4>
        <p className="grn-note">
          Chaque niveau applique l’ambiance de son chapitre (<code>Math.floor(niveau / {RENDER_LEVELS_PER_CHAPTER})</code>
          ) : lumières, brouillard exponentiel, dôme céleste visible par les oculus des plafonds, environnement PBR
          régénéré (PMREM) et étalonnage de la passe de composition.
        </p>
        <div className="grn-chapters">
          {[...RENDER_CHAPTERS, ...RENDER_EXTRA_AMBIENCES].map((ch) => (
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
