import type { CSSProperties } from 'react';
import {
  COPPER_AMBIENCE,
  COPPER_CHAPTER_INFO,
  COPPER_DECOR_V126,
  COPPER_FONDEUR,
  COPPER_HAZARD,
  COPPER_HIDDEN_ROOM,
  COPPER_INVOCATEUR,
  COPPER_INVOCATEUR_RULE,
  COPPER_LEVELS,
  COPPER_METAMORPHE,
  COPPER_METAMORPHE_RULE,
  COPPER_SECRET,
  COPPER_SENTINEL_LEVELS,
  COPPER_SKULL_ROWS,
  COPPER_STATS,
  SENTINEL_LOCATIONS,
  type CopperLevel,
} from '../data/gameChapter7';
import { GAME_LAYOUTS } from '../data/gameLayouts';
import { ROOM_BOSSES } from '../data/gameRoomBosses';
import { renderNumber } from '../data/gameRender';
import { audio } from '../lib/audio';

const layoutIds = new Set(GAME_LAYOUTS.map((layout) => layout.id));

const layoutGlyph = (id: string): string => {
  if (id === 'croisillon') return '✚';
  if (id === 'passages') return '▥▥';
  if (id === 'herses') return '≡≡≡';
  if (id === 'piliers') return '┃ ┃';
  if (id === 'couloir') return '▭';
  if (id === 'galerie') return '⌒⌒';
  if (id === 'standard') return '▢';
  return '◆';
};

const bossHref = (level: CopperLevel): string => `#sim-boss-${slugOf(level.bossName)}`;
const guardianOf = (level: CopperLevel) => {
  const index = 60 + Number(level.code.slice(-2)) - 1;
  return ROOM_BOSSES.find((def) => def.level === index);
};
const slugOf = (name: string): string =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Chapitre 7 — La Porte de Cuivre (v1.24) et atlas de la descente. */
export function GameCopperChapter() {
  const color = `#${COPPER_CHAPTER_INFO.color.toString(16).padStart(6, '0')}`;
  const herses = COPPER_LEVELS.filter((level) => level.layoutId === 'herses').map((level) => level.code);
  const chapterLayouts = GAME_LAYOUTS.filter((layout) => COPPER_LEVELS.some((level) => level.layoutId === layout.id));

  return (
    <div className="gcu" id="sim-porte-cuivre" role="region" aria-labelledby="gcu-title">
      <div className="glv__head">
        <p className="kicker">CHAPITRE 7 // LA PORTE DE CUIVRE — GAME-SRC v1.26</p>
        <h3 className="glv__title" id="gcu-title">
          {COPPER_STATS.levels} NIVEAUX. {COPPER_STATS.bosses} BOSS.
          <br />
          <span className="is-blood">UNE PORTE DE CUIVRE.</span>
        </h3>
        <p className="glv__lead">
          Le septième chapitre du module, débloqué après les dix niveaux de la Machine-Monde : niveaux 7-01 à 7-10,
          dix boss de {COPPER_STATS.hpMin} à {COPPER_STATS.hpMax} PV, {COPPER_STATS.metamorphs} métamorphes,{' '}
          {COPPER_STATS.invokers} invocateurs, {COPPER_STATS.skulls} crânes d’or, la sentinelle ZONE dans{' '}
          {COPPER_STATS.sentinels} salles, le danger COURANT, l’ambiance {COPPER_AMBIENCE.title} et, depuis la v1.26, un décor de
          cuivre enrichi et fusionné (plaques, chaînes, câbles, poussière dorée). Tout est lu dans{' '}
          <code>levels.ts</code>, <code>bossRoster.ts</code>, <code>bossData.ts</code>,{' '}
          <code>level/level.ts</code> (dispositions), <code>enemyRoster.ts</code>, <code>engine/renderData.ts</code> et{' '}
          <code>game.ts</code>.
        </p>
      </div>

      <dl className="gcu__stats" aria-label="La Porte de Cuivre en chiffres">
        <div>
          <dt>NIVEAUX</dt>
          <dd data-stat="levels">{COPPER_STATS.levels}</dd>
        </div>
        <div>
          <dt>BOSS</dt>
          <dd data-stat="bosses">{COPPER_STATS.bosses}</dd>
        </div>
        <div>
          <dt>PV DES BOSS</dt>
          <dd data-stat="hp">
            {COPPER_STATS.hpMin} → {COPPER_STATS.hpMax}
          </dd>
        </div>
        <div>
          <dt>CRÂNES D’OR</dt>
          <dd data-stat="skulls">{COPPER_STATS.skulls}</dd>
        </div>
        <div>
          <dt>MÉTAMORPHES</dt>
          <dd data-stat="metamorphs">{COPPER_STATS.metamorphs}</dd>
        </div>
        <div>
          <dt>INVOCATEURS</dt>
          <dd data-stat="invokers">{COPPER_STATS.invokers}</dd>
        </div>
        <div>
          <dt>SENTINELLES (ZONE)</dt>
          <dd data-stat="sentinels">{COPPER_STATS.sentinels}</dd>
        </div>
        <div>
          <dt>DISPOSITIONS PROPRES</dt>
          <dd data-stat="layouts">
            {chapterLayouts.length} DISPOSITIONS · {herses.length} HERSES
          </dd>
        </div>
      </dl>

      <div className="gsn-table-wrap">
        <table className="gsn-table gcu-table" id="copper-levels-table">
          <caption>Les dix niveaux 7-01 à 7-10 : disposition de salle, boss (PV réels de bossForLevel), crâne et sentinelle</caption>
          <thead>
            <tr>
              <th scope="col">N°</th>
              <th scope="col">NIVEAU</th>
              <th scope="col">DISPOSITION</th>
              <th scope="col">BOSS</th>
              <th scope="col">PV</th>
              <th scope="col">MOTIF</th>
              <th scope="col">GARDIEN</th>
              <th scope="col">CRÂNE</th>
              <th scope="col">SENTINELLE</th>
            </tr>
          </thead>
          <tbody>
            {COPPER_LEVELS.map((level) => (
              <tr key={level.code} data-level={level.code} data-layout={level.layoutId}>
                <td data-label="N°" className="glv-code">
                  {level.code}
                </td>
                <th scope="row" data-label="NIVEAU">
                  <b>{level.name}</b>
                  <small>{level.subtitle}</small>
                </th>
                <td data-label="DISPOSITION">
                  {layoutIds.has(level.layoutId) ? (
                    <a
                      className="gcu-layout"
                      data-layout={level.layoutId}
                      href={`#disposition-${level.layoutId}`}
                      onClick={() => audio.click()}
                    >
                      {layoutGlyph(level.layoutId)} {level.layoutName}
                    </a>
                  ) : (
                    <span className="gcu-layout" data-layout={level.layoutId}>
                      {layoutGlyph(level.layoutId)} {level.layoutName}
                    </span>
                  )}
                </td>
                <td data-label="BOSS">
                  <a className="glv-boss" href={bossHref(level)} onClick={() => audio.click()}>
                    <b>{level.bossName}</b> <span aria-hidden="true">↗</span>
                  </a>
                  <small>{level.bossArchetype}</small>
                </td>
                <td data-label="PV" className="glv-time">
                  {level.bossHp} PV
                </td>
                <td data-label="MOTIF">
                  <b>{level.patternLabel}</b>
                </td>
                <td data-label="GARDIEN">
                  {(() => {
                    const guardian = guardianOf(level);
                    return guardian ? (
                      <a className="glv-boss" href={`#gardien-${guardian.id}`} onClick={() => audio.click()}>
                        <b>{guardian.name}</b> <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="glv-none">—</span>
                    );
                  })()}
                </td>
                <td data-label="CRÂNE">
                  {level.secret.has ? (
                    <>
                      <span className="glv-skull">★ {level.secret.label}</span>
                    </>
                  ) : (
                    <span className="glv-none">— AUCUN</span>
                  )}
                </td>
                <td data-label="SENTINELLE">
                  {level.sentinel ? (
                    <span className="gcu-tag gcu-tag--sentinel">{level.sentinel.name}</span>
                  ) : (
                    <span className="glv-none">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="gcu__panels">
        <article className="gcu-panel" id="copper-lance-cuivre">
          <p className="kicker">SALLE CACHÉE DU 7-01 — LE LANCE-CUIVRE (v1.25, TOUCHE 6)</p>
          <h4 className="subhead">
            UNE PORTE BASSE DE {renderNumber(COPPER_HIDDEN_ROOM.doorWidth)} M DANS LE MUR DU FOND DU SAS
          </h4>
          <p className="grn-note">{COPPER_HIDDEN_ROOM.text}</p>
          <p className="grn-note">{COPPER_HIDDEN_ROOM.unlockText}</p>
          <p className="grn-note">
            Arme : trois modes (FER CHAUD, COULÉE, MARÉE DE FONTE), six fers rechargés d’un fer toutes les 1,1 s ;
            valeurs exactes dans l’<a href="#arme-copper" onClick={() => audio.click()}>arsenal du jeu, famille LANCE-CUIVRE</a>.
          </p>
        </article>

        <article className="gcu-panel" id="copper-metamorphes">
          <p className="kicker">LES {COPPER_STATS.metamorphs} MÉTAMORPHES — MUE</p>
          <h4 className="subhead">CHANGEMENT DE PHASE À 75 %, 50 % ET 25 % DES PV</h4>
          <p className="grn-note">{COPPER_METAMORPHE_RULE.text}</p>
          <ul className="gcu__list">
            {COPPER_METAMORPHE.map((level) => (
              <li key={level.code} data-level={level.code}>
                <a href={bossHref(level)} onClick={() => audio.click()}>
                  <b>{level.bossName}</b> <span aria-hidden="true">↗</span>
                </a>
                <span>
                  {level.code} · {level.name} · {level.bossHp} PV
                </span>
              </li>
            ))}
          </ul>
          <p className="grn-note">
            Seuils : {COPPER_METAMORPHE_RULE.thresholds.join(' % · ')} % · invulnérable {renderNumber(COPPER_METAMORPHE_RULE.invulnerableS)} s
            à chaque mue · vitesse +{Math.round(COPPER_METAMORPHE_RULE.speedPerTier * 100)} % par palier · recharges{' '}
            {COPPER_METAMORPHE_RULE.patternCdS.map(renderNumber).join(' / ')} s.
          </p>
        </article>

        <article className="gcu-panel" id="copper-invocateurs">
          <p className="kicker">LES {COPPER_STATS.invokers} INVOCATEURS — APPEL DES PORTES</p>
          <h4 className="subhead">TÉLÉGRAPHE {renderNumber(COPPER_INVOCATEUR_RULE.telegraphS)} S, PUIS TROIS PORTES DE CUIVRE</h4>
          <p className="grn-note">{COPPER_INVOCATEUR_RULE.text}</p>
          <ul className="gcu__list">
            {COPPER_INVOCATEUR.map((level) => (
              <li key={level.code} data-level={level.code}>
                <a href={bossHref(level)} onClick={() => audio.click()}>
                  <b>{level.bossName}</b> <span aria-hidden="true">↗</span>
                </a>
                <span>
                  {level.code} · {level.name} · {level.bossHp} PV
                </span>
              </li>
            ))}
          </ul>
          <p className="grn-note">
            Renforts : {COPPER_INVOCATEUR_RULE.kindsPhase1.join(' + ')} en phase 1, {COPPER_INVOCATEUR_RULE.kindsPhase2.join(' + ')} en
            phase 2 · {COPPER_INVOCATEUR_RULE.maxAdds} renforts vivants au plus · {Math.round(COPPER_INVOCATEUR_RULE.addHpMul * 100)} % des
            PV · recharges {COPPER_INVOCATEUR_RULE.cooldownS.map(renderNumber).join(' s / ')} s.
          </p>
        </article>

        <article className="gcu-panel" id="copper-danger">
          <p className="kicker">DANGER DE SALLE — COURANT</p>
          <h4 className="subhead">LE {COPPER_HAZARD.row.name}, RAYON {renderNumber(COPPER_HAZARD.row.radius)} M, CYCLE COMMUN AUX SEPT DANGERS</h4>
          <p className="grn-note">{COPPER_HAZARD.text}</p>
          <dl className="gcu__kv">
            <div>
              <dt>AVERTISSEMENT</dt>
              <dd>{renderNumber(COPPER_HAZARD.timing.warnS)} s</dd>
            </div>
            <div>
              <dt>ACTIF</dt>
              <dd>{renderNumber(COPPER_HAZARD.timing.activeS)} s</dd>
            </div>
            <div>
              <dt>REPOS</dt>
              <dd>{renderNumber(COPPER_HAZARD.timing.restS)} s</dd>
            </div>
            <div>
              <dt>PÉRIODE</dt>
              <dd>{renderNumber(COPPER_HAZARD.timing.periodS)} s</dd>
            </div>
            <div>
              <dt>DÉGÂTS</dt>
              <dd>
                {COPPER_HAZARD.timing.damage} toutes les {renderNumber(COPPER_HAZARD.timing.damageTickS)} s
              </dd>
            </div>
            <div>
              <dt>PAR SALLE</dt>
              <dd>{COPPER_HAZARD.timing.perRoom}</dd>
            </div>
          </dl>
        </article>

        <article className="gcu-panel" id="copper-secret">
          <p className="kicker">NOUVEAU TYPE DE SECRET — {COPPER_SECRET.label}</p>
          <h4 className="subhead">UNE HERSE DE CUIVRE ET {COPPER_SECRET.seals} SCEAUX DORÉS</h4>
          <p className="grn-note">{COPPER_SECRET.text}</p>
          <p className="grn-note">
            Emplacement : {COPPER_SECRET.where}. Variante <code>{COPPER_SECRET.kind}</code> de <code>secretVariantFor</code> (levels.ts).
          </p>
        </article>

        <article className="gcu-panel" id="copper-decor" data-copper-decor="v1.26">
          <p className="kicker">DÉCOR DU CHAPITRE 7 — CUIVRE ENRICHI ET FUSIONNÉ (v1.26)</p>
          <h4 className="subhead">TROIS PLAQUES, DES CHAÎNES, DES CÂBLES, DE LA POUSSIÈRE DORÉE — TROIS LECTURES DE SALLE</h4>
          <p className="grn-note">{COPPER_DECOR_V126.text}</p>
          <dl className="gcu__kv">
            <div>
              <dt>OÙ</dt>
              <dd>{COPPER_DECOR_V126.where}</dd>
            </div>
            <div>
              <dt>LECTURES</dt>
              <dd>{COPPER_DECOR_V126.looks} ({COPPER_DECOR_V126.lookRule})</dd>
            </div>
            <div>
              <dt>PLAQUES</dt>
              <dd>
                {COPPER_DECOR_V126.slabsPerSide} par paroi · largeur {COPPER_DECOR_V126.slabWidthM} · hauteur {COPPER_DECOR_V126.slabHeight} ·
                longueur {renderNumber(COPPER_DECOR_V126.slabLengthM)} m
              </dd>
            </div>
            <div>
              <dt>CHAÎNES</dt>
              <dd>{COPPER_DECOR_V126.chainsPerSide}</dd>
            </div>
            <div>
              <dt>CÂBLES</dt>
              <dd>{COPPER_DECOR_V126.cables}</dd>
            </div>
            <div>
              <dt>POUSSIÈRE</dt>
              <dd>
                {COPPER_DECOR_V126.dustGlows} lueurs dorées ({COPPER_DECOR_V126.dust})
              </dd>
            </div>
            <div>
              <dt>FUSION</dt>
              <dd>{COPPER_DECOR_V126.merge}</dd>
            </div>
            <div>
              <dt>APPELS</dt>
              <dd>{COPPER_DECOR_V126.calls}</dd>
            </div>
          </dl>
          <p className="grn-alert" data-scene-caveat="not-checked-in-browser">
            <b>SCÈNE 3D NON CONTRÔLÉE À L’IMAGE DANS LE NAVIGATEUR DE TEST :</b> {COPPER_DECOR_V126.caveat}
          </p>
        </article>

        <article className="gcu-panel" id="copper-ambiance">
          <p className="kicker">AMBIANCE — {COPPER_AMBIENCE.title}</p>
          <h4 className="subhead">SEPTIÈME AMBIANCE DU JEU (CHAPTER_AMBIENCE[6])</h4>
          <div className="gcu-ambiance__swatches" aria-hidden="true">
            <span style={{ background: COPPER_AMBIENCE.fog }} title="Brouillard" />
            <span style={{ background: COPPER_AMBIENCE.domeHorizon }} title="Horizon" />
            <span style={{ background: COPPER_AMBIENCE.domeSun }} title="Soleil" />
          </div>
          <dl className="gcu__kv">
            <div>
              <dt>BROUILLARD</dt>
              <dd>{renderNumber(COPPER_AMBIENCE.fogDensity)}</dd>
            </div>
            <div>
              <dt>ÉTOILES</dt>
              <dd>{renderNumber(COPPER_AMBIENCE.domeStars)}</dd>
            </div>
            <div>
              <dt>EXPOSITION</dt>
              <dd>{renderNumber(COPPER_AMBIENCE.exposure)}</dd>
            </div>
            <div>
              <dt>CONTRASTE</dt>
              <dd>{renderNumber(COPPER_AMBIENCE.contrast)}</dd>
            </div>
            <div>
              <dt>SATURATION</dt>
              <dd>{renderNumber(COPPER_AMBIENCE.saturation)}</dd>
            </div>
            <div>
              <dt>BLOOM</dt>
              <dd>
                {renderNumber(COPPER_AMBIENCE.bloom)} · seuil {renderNumber(COPPER_AMBIENCE.bloomThreshold)}
              </dd>
            </div>
          </dl>
        </article>

        <article className="gcu-panel" id="copper-fondeur">
          <p className="kicker">24e ESPÈCE (32 ESPÈCES EN v1.28) — {COPPER_FONDEUR.name}</p>
          <h4 className="subhead">{COPPER_FONDEUR.hp} PV, {COPPER_FONDEUR.points} POINTS, DÈS {COPPER_FONDEUR.since}</h4>
          <p className="grn-note">{COPPER_FONDEUR.behavior}</p>
          <p className="grn-note">
            Rôle : {COPPER_FONDEUR.role} · vitesse {COPPER_FONDEUR.speed} · soin {COPPER_FONDEUR.heal} · Survie vague{' '}
            {COPPER_FONDEUR.survivalWave} · contre : {COPPER_FONDEUR.counter}
          </p>
        </article>
      </div>

      <div className="gcu-atlas" id="atlas-porte-cuivre" role="region" aria-labelledby="gcu-atlas-title">
        <div className="glv__head">
          <p className="kicker">ATLAS // LA DESCENTE DE LA PORTE DE CUIVRE</p>
          <h3 className="glv__title" id="gcu-atlas-title">
            DIX SALLES, UNE DESCENTE.
            <br />
            <span className="is-blood">DISPOSITIONS, GARDIENS DE SALLE, SALLE CACHÉE ET SENTINELLES.</span>
          </h3>
          <p className="glv__lead">
            Schéma de la descente du chapitre 7, construit depuis les données du jeu : 7-01 salle historique des
            portiques de cuivre avec sa salle cachée et son socle au LANCE-CUIVRE, puis 7-02 à 7-10 avec leur
            disposition réelle (<code>roomLayoutFor</code>), leur boss, leur crâne d’or (<code>levelHasSecret</code> /{' '}
            <code>secretVariantFor</code>) et leur sentinelle (<code>SENTINEL_LEVELS</code>). Les cinq crânes du chapitre
            portent chacun une variante différente.
          </p>
        </div>

        <ol className="gcu-atlas__track" id="copper-atlas-track" aria-label="Descente du chapitre 7, niveau par niveau">
          {COPPER_LEVELS.map((level, index) => (
            <li
              key={level.code}
              className={`gcu-node${level.secret.has ? ' has-skull' : ''}${level.sentinel ? ' has-sentinel' : ''}${level.code === COPPER_HIDDEN_ROOM.levelCode ? ' has-hidden' : ''}`}
              data-level={level.code}
              data-layout={level.layoutId}
              data-skull={level.secret.has ? 'true' : 'false'}
              data-skull-variant={level.secret.kind ?? ''}
              data-sentinel={level.sentinel?.id ?? ''}
              data-hidden-room={level.code === COPPER_HIDDEN_ROOM.levelCode ? 'lance-cuivre' : ''}
              style={{ '--ch': color } as CSSProperties}
            >
              <div className="gcu-node__top">
                <span className="gcu-node__code">{level.code}</span>
                <span className="gcu-node__n" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <b className="gcu-node__name">{level.name}</b>
              <span className="gcu-node__sub">{level.subtitle}</span>
              {layoutIds.has(level.layoutId) ? (
                <a
                  className="gcu-node__layout"
                  data-layout={level.layoutId}
                  href={`#disposition-${level.layoutId}`}
                  onClick={() => audio.click()}
                >
                  {layoutGlyph(level.layoutId)} {level.layoutName}
                </a>
              ) : (
                <span className="gcu-node__layout" data-layout={level.layoutId}>
                  {layoutGlyph(level.layoutId)} {level.layoutName}
                </span>
              )}
              <a className="gcu-node__boss" href={bossHref(level)} onClick={() => audio.click()}>
                {level.bossName} · {level.bossHp} PV <span aria-hidden="true">↗</span>
              </a>
              {(() => {
                const guardian = guardianOf(level);
                return guardian ? (
                  <a className="gcu-node__boss" href={`#gardien-${guardian.id}`} onClick={() => audio.click()}>
                    GARDIEN · {guardian.name} <span aria-hidden="true">↗</span>
                  </a>
                ) : null;
              })()}
              <div className="gcu-node__marks">
                {level.code === COPPER_HIDDEN_ROOM.levelCode ? (
                  <span className="gcu-tag gcu-tag--hidden" title={COPPER_HIDDEN_ROOM.found}>
                    ⌂ SALLE CACHÉE · LANCE-CUIVRE
                  </span>
                ) : null}
                {level.secret.has ? (
                  <span className="gcu-tag gcu-tag--skull" title={level.secret.label}>
                    ★ CRÂNE · {level.secret.label}
                  </span>
                ) : (
                  <span className="gcu-tag gcu-tag--none">SANS CRÂNE</span>
                )}
                {level.sentinel ? <span className="gcu-tag gcu-tag--sentinel">◈ {level.sentinel.name}</span> : null}
              </div>
              {index < COPPER_LEVELS.length - 1 ? (
                <span className="gcu-node__down" aria-hidden="true">
                  ↓
                </span>
              ) : (
                <span className="gcu-node__down gcu-node__down--end" aria-hidden="true">
                  ◆ PORTE
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="gcu-atlas__legend">
          <article className="gcu-panel" id="atlas-salle-cachee">
            <p className="kicker">SALLE CACHÉE DU 7-01 — LE LANCE-CUIVRE</p>
            <h4 className="subhead">
              UNE PORTE BASSE DE {renderNumber(COPPER_HIDDEN_ROOM.doorWidth)} M DANS LE MUR DU FOND DU SAS
            </h4>
            <p className="grn-note">{COPPER_HIDDEN_ROOM.text}</p>
            <p className="grn-note">{COPPER_HIDDEN_ROOM.found}</p>
            <p className="grn-note">
              Au ramassage : toast « LANCE-CUIVRE DÉBLOQUÉ — TOUCHE 6 », +500 points, l’arme s’équipe. Détail complet dans{' '}
              <a href="#copper-lance-cuivre" onClick={() => audio.click()}>le panneau du chapitre 7</a> et{' '}
              <a href="#arme-copper" onClick={() => audio.click()}>l’arsenal du jeu</a>.
            </p>
          </article>

          <article className="gcu-panel" id="atlas-cranes">
            <p className="kicker">LES {COPPER_STATS.skulls} CRÂNES D’OR DU CHAPITRE 7</p>
            <h4 className="subhead">UN NIVEAU SUR DEUX, UNE VARIANTE PAR CRÂNE</h4>
            <ul className="gcu__list">
              {COPPER_SKULL_ROWS.map((row) => (
                <li key={row.code} data-level={row.code} data-variant={row.variant}>
                  <b>{row.code}</b>
                  <span>
                    {row.name} — {row.label}
                  </span>
                </li>
              ))}
            </ul>
            <p className="grn-note">
              Nouveau type : la herse de cuivre ({COPPER_SECRET.label}) en {COPPER_SECRET.levelCode}. Les niveaux 7-01,
              7-03, 7-05, 7-07 et 7-09 n’ont aucun crâne.
            </p>
          </article>

          <article className="gcu-panel" id="atlas-sentinelles">
            <p className="kicker">EMPLACEMENTS DES TROIS SENTINELLES</p>
            <h4 className="subhead">UNE SEULE EST AU CHAPITRE 7 : LA ZONE</h4>
            <ul className="gcu__list">
              {SENTINEL_LOCATIONS.map((row) => (
                <li key={row.id} data-sentinel-type={row.id}>
                  <b>
                    {row.name} <small>{row.wave}</small>
                  </b>
                  <span>
                    {row.levels.join(', ')}
                    {row.inChapter7.length > 0 ? ` — chapitre 7 : ${row.inChapter7.join(', ')}` : ' — aucune salle au chapitre 7'}
                  </span>
                </li>
              ))}
            </ul>
            <p className="grn-note">
              Dans l’atlas, la sentinelle ZONE occupe {COPPER_SENTINEL_LEVELS.map((level) => level.code).join(', ')} (marque ◈).
              La brute et la TIREUSE n’apparaissent pas au chapitre 7.
            </p>
          </article>

          <article className="gcu-panel" id="atlas-dispositions">
            <p className="kicker">DISPOSITIONS DE SALLE DU CHAPITRE 7</p>
            <h4 className="subhead">
              {chapterLayouts.length} DISPOSITIONS DANS LA PORTE DE CUIVRE : {chapterLayouts.map((layout) => layout.name).join(', ')}
            </h4>
            <ul className="gcu__list">
              {chapterLayouts.map((layout) => (
                <li key={layout.id} data-layout={layout.id}>
                  <b>
                    <a href={`#disposition-${layout.id}`} onClick={() => audio.click()}>
                      {layoutGlyph(layout.id)} {layout.name}
                    </a>
                  </b>
                  <span>{layout.levels.filter((code) => code.startsWith('7-')).join(', ')}</span>
                </li>
              ))}
            </ul>
            <p className="grn-note">
              LE CROISILLON (7-10, 5-09 LE SANCTUAIRE) : croix solide de deux murs de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m
              au centre et quatre couverts bas de 1,6 × 0,95 × 1,6 m à ± 3,2 m, 6 blocs solides. LE RÂTELIER (7-06, 3-09
              LA CHEMINÉE) : sept poteaux solides de 0,5 × 0,5 × 2,4 m en deux rangées décalées derrière la herse, passages de
              1,7 m. HERSES DE CUIVRE et PASSAGES DE CUIVRE ne sont plus tirées par aucun niveau.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
