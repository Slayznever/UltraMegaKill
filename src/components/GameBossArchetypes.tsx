import {
  BOSS_ARCHETYPE_GROUPS,
  BOSS_ARCHETYPE_STATS,
  BOSS_ATTACK_TYPES_NOTE,
} from '../data/gameBossArchetypes';
import { audio } from '../lib/audio';

/** Boss par archétype : les 70 boss triés par `kind` réel, avec compte et lien vers la fiche. */
export function GameBossArchetypes() {
  return (
    <div className="gba" id="sim-boss-archetypes" role="region" aria-labelledby="gba-title">
      <div className="glv__head">
        <p className="kicker">BOSS PAR ARCHÉTYPE // LES {BOSS_ARCHETYPE_STATS.bosses} BOSS DU MODULE</p>
        <h3 className="glv__title" id="gba-title">
          {BOSS_ARCHETYPE_STATS.kinds} ARCHÉTYPES RÉELS.
          <br />
          <span className="is-blood">{BOSS_ARCHETYPE_STATS.bosses} BOSS, UN PAR NIVEAU.</span>
        </h3>
        <p className="glv__lead">
          Tri des {BOSS_ARCHETYPE_STATS.bosses} boss par leur champ <code>kind</code> lu dans{' '}
          <code>bossRoster.ts</code> et <code>bossData.ts</code> : {BOSS_ARCHETYPE_STATS.metamorphs} MÉTAMORPHE
          (chapitre 7), {BOSS_ARCHETYPE_STATS.invokers} INVOCATEUR (chapitre 7), et les archétypes historiques du
          module. Chaque nom ouvre la fiche détaillée du boss (PV, attaques, phase 2) dans la table des niveaux.
        </p>
        <p className="grn-note" id="boss-archetype-note">
          <b>DONNÉE ABSENTE, PAS DEVINÉE :</b> {BOSS_ATTACK_TYPES_NOTE}
        </p>
      </div>

      <dl className="gcu__stats" aria-label="Les boss par archétype en chiffres">
        <div>
          <dt>BOSS</dt>
          <dd data-stat="bosses">{BOSS_ARCHETYPE_STATS.bosses}</dd>
        </div>
        <div>
          <dt>ARCHÉTYPES</dt>
          <dd data-stat="kinds">{BOSS_ARCHETYPE_STATS.kinds}</dd>
        </div>
        <div>
          <dt>MÉTAMORPHE</dt>
          <dd data-stat="metamorphes">{BOSS_ARCHETYPE_STATS.metamorphs}</dd>
        </div>
        <div>
          <dt>INVOCATEUR</dt>
          <dd data-stat="invocateurs">{BOSS_ARCHETYPE_STATS.invokers}</dd>
        </div>
        <div>
          <dt>TIR / MÊLÉE / ZONE</dt>
          <dd data-stat="missing">NON RENSEIGNÉ DANS GAME-SRC</dd>
        </div>
      </dl>

      <div className="gba__grid">
        {BOSS_ARCHETYPE_GROUPS.map((group) => (
          <article
            key={group.kind}
            className={`gba-group${group.kind === 'metamorphe' || group.kind === 'invocateur' ? ' gba-group--new' : ''}`}
            data-archetype={group.kind}
            data-count={group.count}
          >
            <header className="gba-group__head">
              <h4>{group.label}</h4>
              <span className="gba-group__count">{group.count}</span>
            </header>
            <p className="gba-group__pattern">
              {group.patternLabel} — {group.patternSummary}
            </p>
            <ul className="gba-group__list">
              {group.bosses.map((boss, index) => (
                <li key={boss.slug} data-boss={boss.slug}>
                  <a href={`#sim-boss-${boss.slug}`} onClick={() => audio.click()}>
                    <span className="gba-boss__code">{boss.levelCode}</span>
                    <b>{boss.name}</b>
                    <small>
                      {boss.hp} PV
                      {index === 0 && group.count > 1 ? '' : ''}
                    </small>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
