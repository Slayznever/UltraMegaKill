import { useState } from 'react';
import {
  ATTACK_TYPES,
  BOSS_ARCHETYPE_GROUPS,
  BOSS_ARCHETYPE_STATS,
  BOSS_ATTACK_TYPE_GROUPS,
  BOSS_ATTACK_TYPE_STATS,
  BOSS_ATTACK_TYPES_NOTE,
  type BossAttackTypeGroup,
} from '../data/gameBossArchetypes';
import { ATTACK_TYPE_LABELS } from '../data/gameBossArchetypes';
import { ROOM_BOSSES, roomBossLevelCode } from '../data/gameRoomBosses';
import { audio } from '../lib/audio';

/** Filtre de type d'attaque : « tous » ou l'un des six types résumé de bossData.ts. */
type TypeFilter = 'all' | BossAttackTypeGroup['type'];

const pct = (value: number): string => `${Math.round(value * 100)} %`;

/** Boss par type d'attaque réel (v1.25) et par archétype : les 70 boss de niveau + les 12 boss de salle (v1.26–v1.46) triés sur attackType puis kind. */
export function GameBossArchetypes() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const shownGroups = BOSS_ATTACK_TYPE_GROUPS.filter(
    (group) => (typeFilter === 'all' || group.type === typeFilter) && group.count > 0,
  );
  const shownCount = shownGroups.reduce((sum, group) => sum + group.count, 0);
  const selectedTypeLabel =
    typeFilter === 'all'
      ? null
      : BOSS_ATTACK_TYPE_GROUPS.find((group) => group.type === typeFilter)?.label.toUpperCase() ?? typeFilter.toUpperCase();

  return (
    <div className="gba" id="sim-boss-archetypes" role="region" aria-labelledby="gba-title">
      <div className="glv__head">
        <p className="kicker">BOSS PAR TYPE D’ATTAQUE // {BOSS_ATTACK_TYPE_STATS.levelBosses} BOSS DE NIVEAU + {BOSS_ATTACK_TYPE_STATS.roomBosses} BOSS DE SALLE = {BOSS_ATTACK_TYPE_STATS.bosses} BOSS</p>
        <h3 className="glv__title" id="gba-title">
          {BOSS_ATTACK_TYPE_STATS.bosses} BOSS, UN TYPE RÉEL CHACUN.
          <br />
          <span className="is-blood">{ATTACK_TYPES.length} TYPES, UN TRI HONNÊTE.</span>
        </h3>
        <p className="glv__lead">
          Tri des {BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau et des {BOSS_ATTACK_TYPE_STATS.roomBosses} boss de salle
          (v1.26–v1.46) sur leur champ <code>attackType</code> lu dans <code>bossData.ts</code> :{' '}
          {ATTACK_TYPES.filter((type) => type !== 'mixte').map((type) => `${type} ${BOSS_ATTACK_TYPE_STATS.counts[type]}`).join(' · ')} · mixte{' '}
          {BOSS_ATTACK_TYPE_STATS.counts.mixte}. Le type d’attaque vient du code de combat du boss (boucle commune, motif
          propre de l’archétype, phase 2, invocations, ou pour les boss de salle leur attaque propre : mêlée, tir, zone,
          contrôle), pas de son apparence. Chaque nom de boss de niveau ouvre la fiche détaillée (PV, attaques, phase 2,
          type d’attaque) dans la table des niveaux ; chaque boss de salle ouvre sa fiche dans la section{' '}
          <a href="#sim-boss-room" onClick={() => audio.click()}>
            BOSS DE SALLE
          </a>
          . Le musée du jeu affiche le même libellé sous le nom de chaque boss rencontré.
        </p>
        <p className="grn-note" id="boss-archetype-note">
          <b>TYPE D’ATTAQUE :</b> {BOSS_ATTACK_TYPES_NOTE}
        </p>
      </div>

      <div className="glv-boss-tools" id="sim-boss-types">
        <div className="filters filters--small" role="group" aria-label="Filtrer les boss par type d’attaque">
          <button
            type="button"
            data-boss-type="all"
            aria-pressed={typeFilter === 'all'}
            className={typeFilter === 'all' ? 'is-active' : ''}
            onClick={() => setTypeFilter('all')}
          >
            TOUS <span>{BOSS_ATTACK_TYPE_STATS.bosses}</span>
          </button>
          {BOSS_ATTACK_TYPE_GROUPS.map((group) => (
            <button
              key={group.type}
              type="button"
              data-boss-type={group.type}
              aria-pressed={typeFilter === group.type}
              className={typeFilter === group.type ? 'is-active' : ''}
              onClick={() => setTypeFilter(group.type)}
            >
              {group.label.toUpperCase()} <span>{group.count}</span>
            </button>
          ))}
        </div>
        <p className="result-count" id="gba-type-count" aria-live="polite">
          {shownCount} BOSS AFFICHÉ{shownCount > 1 ? 'S' : ''} ·{' '}
          {typeFilter === 'all' ? 'TOUS TYPES' : `${selectedTypeLabel} COMME TYPE RÉSUMÉ`}
        </p>
      </div>

      <p className="grn-note" id="gba-type-controle">
        <b>CONTRÔLE :</b> dans les {BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau seuls, aucun n’a « Contrôle » comme
        type résumé ({BOSS_ATTACK_TYPE_STATS.levelControleAsMain} boss) : la téléportation autour du joueur y est un
        complément exécuté chez les {BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau ({BOSS_ATTACK_TYPE_STATS.levelCategoryCounts.controle}{' '}
        boss), elle apparaît dans leurs catégories secondaires. Avec les boss de salle, « Contrôle » devient le type résumé de{' '}
        {BOSS_ATTACK_TYPE_STATS.counts.controle} boss : LE LIEN (7-06). La zone est le type résumé de{' '}
        {BOSS_ATTACK_TYPE_STATS.counts.zone} boss (dont LA FORGE 6-07), l’invocation celui de{' '}
        {BOSS_ATTACK_TYPE_STATS.counts.invocation} (les trois Invocateurs du chapitre 7).
      </p>

      <dl className="gcu__stats" aria-label="Les boss par type d’attaque en chiffres">
        <div>
          <dt>BOSS (NIVEAU + SALLE)</dt>
          <dd data-stat="bosses">{BOSS_ATTACK_TYPE_STATS.bosses}</dd>
        </div>
        <div>
          <dt>BOSS DE NIVEAU</dt>
          <dd data-stat="level-bosses">{BOSS_ATTACK_TYPE_STATS.levelBosses}</dd>
        </div>
        <div>
          <dt>BOSS DE SALLE</dt>
          <dd data-stat="room-bosses">{BOSS_ATTACK_TYPE_STATS.roomBosses}</dd>
        </div>
        <div>
          <dt>TIR</dt>
          <dd data-stat="tir">{BOSS_ATTACK_TYPE_STATS.counts.tir}</dd>
        </div>
        <div>
          <dt>MÊLÉE</dt>
          <dd data-stat="melee">{BOSS_ATTACK_TYPE_STATS.counts.melee}</dd>
        </div>
        <div>
          <dt>ZONE</dt>
          <dd data-stat="zone">{BOSS_ATTACK_TYPE_STATS.counts.zone}</dd>
        </div>
        <div>
          <dt>INVOCATION</dt>
          <dd data-stat="invocation">{BOSS_ATTACK_TYPE_STATS.counts.invocation}</dd>
        </div>
        <div>
          <dt>CONTRÔLE</dt>
          <dd data-stat="controle">{BOSS_ATTACK_TYPE_STATS.counts.controle}</dd>
        </div>
        <div>
          <dt>MIXTE</dt>
          <dd data-stat="mixte">{BOSS_ATTACK_TYPE_STATS.counts.mixte}</dd>
        </div>
      </dl>
      <p className="grn-note" id="gba-type-sum" data-type-sum={BOSS_ATTACK_TYPE_STATS.sum} data-level-sum={BOSS_ATTACK_TYPE_STATS.levelBosses} data-room-sum={BOSS_ATTACK_TYPE_STATS.roomBosses}>
        <b>SOMME :</b>{' '}
        {ATTACK_TYPES.map(
          (type) =>
            `${BOSS_ATTACK_TYPE_GROUPS.find((group) => group.type === type)?.label.toLowerCase() ?? type} ${
              BOSS_ATTACK_TYPE_STATS.counts[type]
            }`,
        ).join(' + ')}{' '}
        = {BOSS_ATTACK_TYPE_STATS.sum} boss ({BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau +{' '}
        {BOSS_ATTACK_TYPE_STATS.roomBosses} boss de salle).
      </p>
      <p className="grn-note" id="gba-type-room-sum" data-room-type-sum="true">
        <b>BOSS DE SALLE AJOUTÉS :</b>{' '}
        {ATTACK_TYPES.filter((type) => BOSS_ATTACK_TYPE_STATS.roomCounts[type] > 0)
          .map((type) => {
            const names = ROOM_BOSSES.filter((def) => def.attackType === type)
              .map((def) => `${def.name} ${roomBossLevelCode(def.level)}`)
              .join(', ');
            return `${ATTACK_TYPE_LABELS[type].toLowerCase()} ${BOSS_ATTACK_TYPE_STATS.roomCounts[type]} (${names})`;
          })
          .join(' · ')}
        . Les {BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau gardent leurs comptes d’origine (
        {ATTACK_TYPES.map((type) => `${ATTACK_TYPE_LABELS[type].toLowerCase()} ${BOSS_ATTACK_TYPE_STATS.levelCounts[type]}`).join(' · ')}).
      </p>

      <div className="gba__grid" id="sim-boss-types-grid">
        {shownGroups.map((group) => (
          <article
            key={group.type}
            className={`gba-group${group.type === 'invocation' || group.type === 'zone' ? ' gba-group--new' : ''}`}
            data-attack-type={group.type}
            data-count={group.count}
          >
            <header className="gba-group__head">
              <h4>{group.label.toUpperCase()}</h4>
              <span className="gba-group__count">{group.count}</span>
            </header>
            <p className="gba-group__pattern">{group.hint}</p>
            <ul className="gba-group__list">
              {group.bosses.map((boss) => (
                <li key={boss.slug} data-boss={boss.slug} data-attack-type={boss.attackType}>
                  <a href={`#sim-boss-${boss.slug}`} title={boss.attackSummary}>
                    <span className="gba-boss__code">{boss.levelCode}</span>
                    <b>{boss.name}</b>
                    <small>
                      {boss.hp} PV · {boss.attackTypeLabel} · {boss.attackTypeLabels.join(', ')}
                      <span className="gba-boss__odds">
                        tir {pct(boss.attackOdds.tir)} · mêlée {pct(boss.attackOdds.melee)} · contrôle{' '}
                        {pct(boss.attackOdds.controle)}
                      </span>
                    </small>
                  </a>
                </li>
              ))}
              {group.roomBosses.map((def) => (
                <li key={`room-${def.id}`} data-boss={`room-${def.id}`} data-room-boss={def.id} data-attack-type={def.attackType}>
                  <a href={`#sim-room-boss-${def.id}`} title={def.attackSummary}>
                    <span className="gba-boss__code">{roomBossLevelCode(def.level)}</span>
                    <b>{def.name}</b>
                    <small>
                      {def.hp} PV · BOSS DE SALLE · {def.attackTypes.map((type) => ATTACK_TYPE_LABELS[type]).join(', ')}
                      <span className="gba-boss__odds">Récompense : {def.rewardText}</span>
                    </small>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="glv__head" style={{ marginTop: '2.2rem' }}>
        <p className="kicker">
          ANCIEN CLASSEMENT PAR ARCHÉTYPE — LECTURE COMPLÉMENTAIRE, PAS LE TYPE D’ATTAQUE // LES{' '}
          {BOSS_ARCHETYPE_STATS.bosses} BOSS DE NIVEAU DU MODULE
        </p>
        <h4 className="subhead" id="gba-archetypes-title">
          {BOSS_ARCHETYPE_STATS.kinds} ARCHÉTYPES RÉELS — {BOSS_ARCHETYPE_STATS.metamorphs} MÉTAMORPHE,{' '}
          {BOSS_ARCHETYPE_STATS.invokers} INVOCATEUR
        </h4>
        <p className="grn-note">
          Ce n’est pas le même tri que ci-dessus : l’ancien classement par archétype lit le champ <code>kind</code> de{' '}
          <code>bossRoster.ts</code> ({BOSS_ARCHETYPE_STATS.kinds} archétypes, dont {BOSS_ARCHETYPE_STATS.metamorphs}{' '}
          MÉTAMORPHE et {BOSS_ARCHETYPE_STATS.invokers} INVOCATEUR au chapitre 7), qui dit l’identité du boss et son
          motif propre de phase 2 ; il ne couvre que les {BOSS_ARCHETYPE_STATS.bosses} boss de niveau, pas les{' '}
          {BOSS_ATTACK_TYPE_STATS.roomBosses} boss de salle. Le type d’attaque (<code>attackType</code>,{' '}
          <code>bossData.ts</code>) est une donnée distincte, renseignée pour les {BOSS_ATTACK_TYPE_STATS.levelBosses} boss de niveau et les {BOSS_ATTACK_TYPE_STATS.roomBosses} boss de
          salle : il dit comment le boss attaque réellement en combat (tir, mêlée, zone, invocation, contrôle ou mixte).
        </p>
      </div>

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
              {group.bosses.map((boss) => (
                <li key={boss.slug} data-boss={boss.slug}>
                  <a href={`#sim-boss-${boss.slug}`} onClick={() => audio.click()}>
                    <span className="gba-boss__code">{boss.levelCode}</span>
                    <b>{boss.name}</b>
                    <small>
                      {boss.hp} PV · {boss.attackTypeLabel}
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
