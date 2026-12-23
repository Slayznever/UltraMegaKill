import { useMemo, useState } from 'react';
import {
  ENEMY_ROSTER,
  ENEMY_ROSTER_STATS,
  NEW_ENEMY_TYPES,
  V118_ENEMY_TYPES,
  V121_ENEMY_TYPES,
  V122_ENEMY_TYPES,
  V124_ENEMY_TYPES,
  V126_ENEMY_TYPES,
  ROSTER_SOURCE,
  rosterChapters,
  rosterSinceLabel,
  rosterSurvivalLabel,
  type EnemyRosterEntry,
} from '../data/gameRoster';
import { BOSS_DEFS, BOSS_PATTERNS } from '../../game-src/src/game/bossData';
import { V119_BOSS_KINDS } from '../../game-src/src/game/bossRoster';
import { audio } from '../lib/audio';
import { SENTINEL_NOTE, SENTINEL_SOURCE, SENTINEL_STATS, SENTINEL_VARIANTS } from '../data/gameSentinels';
import { ATTACK_TYPE_LABELS, ROOM_BOSSES, ROOM_BOSS_SOURCE, roomBossLevelCode } from '../data/gameRoomBosses';

type RosterFilter = 'all' | 'classic' | 'new';

const V116_ENEMY_TYPES = NEW_ENEMY_TYPES.filter((type) => !V118_ENEMY_TYPES.includes(type) && !V121_ENEMY_TYPES.includes(type) && !V122_ENEMY_TYPES.includes(type) && !V124_ENEMY_TYPES.includes(type) && !V126_ENEMY_TYPES.includes(type));
const V116_NAMES = V116_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V118_NAMES = V118_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V121_NAMES = V121_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V122_NAMES = V122_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V124_NAMES = V124_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V126_NAMES = V126_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V119_ARCHETYPES = V119_BOSS_KINDS.map(
  (kind) => `${BOSS_DEFS[kind].name} (${BOSS_PATTERNS[kind].label})`,
).join(' et ');

/** Bestiaire du module de jeu (v1.16, v1.18, v1.21, v1.22, v1.24 et v1.26) : les 28 espèces lues dans enemyRoster.ts, avec filtre. Les archétypes de boss v1.19 et v1.24 sont signalés vers la grille des fiches ; les boss de salle v1.26 ont leur tableau dédié. */
export function GameRosterSection() {
  const [filter, setFilter] = useState<RosterFilter>('all');
  const list = useMemo(
    () =>
      ENEMY_ROSTER.filter((entry) =>
        filter === 'all' ? true : filter === 'new' ? entry.newcomer === true : entry.newcomer !== true,
      ),
    [filter],
  );

  const pick = (next: RosterFilter): void => {
    setFilter(next);
    audio.click();
  };

  return (
    <div className="gro" id="sim-roster" role="region" aria-labelledby="gro-title">
      <div className="glv__head">
        <p className="kicker">BESTIAIRE DU MODULE // ROSTER GAME-SRC</p>
        <h3 className="glv__title" id="gro-title">
          {ENEMY_ROSTER_STATS.total} ESPÈCES DANS LES SALLES.
          <br />
          <span className="is-blood">{ENEMY_ROSTER_STATS.newcomers} NOUVELLES DEPUIS LA v1.16.</span>
        </h3>
        <p className="glv__lead">
          Rôle, comportement, contre et statistiques de base : chaque fiche est lue dans <code>{ROSTER_SOURCE}</code>,
          le module pur partagé par le jeu (table de stats, IA, fiche d’espèce, musée) et par le guide. Les espèces
          ajoutées en v1.16 — {V116_NAMES} —, en v1.18 — {V118_NAMES} —, en v1.21 — {V121_NAMES} —, en v1.22 — {V122_NAMES} —, en v1.24 — {V124_NAMES} — et en v1.26 — {V126_NAMES} — entrent progressivement dans les
          salles au fil des chapitres et dans les vagues de la Survie. Les SENTINELLES, mini-boss de salle des chapitres 3 à 7, et les quatre BOSS DE SALLE de la v1.26 ne sont pas des espèces du roster : ils ne sont pas comptés dans les {ENEMY_ROSTER_STATS.total}. Il en existe trois types : la SENTINELLE brute de mêlée (3-03, 3-07, 4-04, 4-08, 5-04, 5-08, 6-04, 6-08 ; FRAPPE SISMIQUE et SALVE EN ÉVENTAIL), la SENTINELLE TIREUSE à distance (3-06, 4-06, 5-06, 6-05 ; VISÉE PERFORANTE et PLUIE DE BOULETS) et, depuis la v1.24, la SENTINELLE ZONE (6-03, 6-09, 7-02, 7-05, 7-08, 7-10) : elle télégraphie puis pose un champ de force temporaire de 2,6 m qui blesse et ralentit sans jamais bloquer le portail. Les trois portent une barre de vie nommée, des attaques télégraphiées, donnent 4 éclats de sanctuaire et un soin de +40 PV, avec une chance de crâne d’or — sans réserve de munitions. Les archétypes de boss de la v1.19 — {V119_ARCHETYPES} — et de la v1.24 — le MÉTAMORPHE et l’INVOCATEUR — ne sont
          pas des espèces : leurs fiches sont dans la grille des boss du module, pas dans ce bestiaire.
        </p>
      </div>

      <div className="filters filters--small gro__filters" role="group" aria-label="Filtrer les espèces">
        <button type="button" aria-pressed={filter === 'all'} className={filter === 'all' ? 'is-active' : ''} onClick={() => pick('all')}>
          TOUTES <span>{ENEMY_ROSTER_STATS.total}</span>
        </button>
        <button
          type="button"
          aria-pressed={filter === 'classic'}
          className={filter === 'classic' ? 'is-active' : ''}
          onClick={() => pick('classic')}
        >
          HISTORIQUES <span>{ENEMY_ROSTER_STATS.classic}</span>
        </button>
        <button type="button" aria-pressed={filter === 'new'} className={filter === 'new' ? 'is-active' : ''} onClick={() => pick('new')}>
          NOUVEAUTÉS v1.16–v1.26 <span>{ENEMY_ROSTER_STATS.newcomers}</span>
        </button>
      </div>

      <ul className="gro__grid">
        {list.map((entry: EnemyRosterEntry) => (
          <li
            key={entry.type}
            className={`gro-card${entry.newcomer ? ' gro-card--new' : ''}`}
            data-type={entry.type}
            data-newcomer={entry.newcomer ? 'true' : 'false'}
            data-hp={entry.hp}
            data-since={entry.since}
          >
            <div className="gro-card__top">
              <h4>{entry.name}</h4>
              {entry.newcomer ? <span className="gro-card__badge">NOUVEAU · {entry.wave ?? 'v1.16'}</span> : null}
            </div>
            <p className="gro-card__role">{entry.role}</p>
            <p className="gro-card__tag">{entry.tag}</p>
            <p className="gro-card__line">
              <b>COMPORTEMENT</b>
              <span>{entry.behavior}</span>
            </p>
            <p className="gro-card__line">
              <b>CONTRE</b>
              <span>{entry.counter}</span>
            </p>
            <dl className="gro-card__stats">
              <div>
                <dt>PV</dt>
                <dd>{entry.hp}</dd>
              </div>
              <div>
                <dt>VITESSE</dt>
                <dd>{entry.speed}</dd>
              </div>
              <div>
                <dt>SOIN</dt>
                <dd>{entry.heal}</dd>
              </div>
              <div>
                <dt>POINTS</dt>
                <dd>{entry.points}</dd>
              </div>
              <div>
                <dt>APPARITION</dt>
                <dd>{rosterSinceLabel(entry)}</dd>
              </div>
              <div>
                <dt>SURVIE</dt>
                <dd>{rosterSurvivalLabel(entry)}</dd>
              </div>
            </dl>
            <p className="gro-card__chapters">
              <b>CHAPITRES</b>
              {rosterChapters(entry).map((name) => (
                <span key={name}>{name}</span>
              ))}
            </p>
          </li>
        ))}
      </ul>

      <div className="grn-block" id="sim-roster-sentinelles">
        <p className="kicker">SENTINELLES — MINI-BOSS DE SALLE, HORS DES {ENEMY_ROSTER_STATS.total} ESPÈCES</p>
        <h4 className="subhead">
          {SENTINEL_STATS.hp} PV, UNE BARRE DE VIE À LEUR NOM, DES ATTAQUES TÉLÉGRAPHIÉES
        </h4>
        <p className="grn-note">{SENTINEL_NOTE}</p>
        <dl className="gro-card__stats" id="roster-sentinels-stats">
          <div>
            <dt>PV</dt>
            <dd>{SENTINEL_STATS.hp}</dd>
          </div>
          <div>
            <dt>VITESSE</dt>
            <dd>{SENTINEL_STATS.speed}</dd>
          </div>
          <div>
            <dt>POINTS</dt>
            <dd>{SENTINEL_STATS.points}</dd>
          </div>
          <div>
            <dt>ÉCLATS</dt>
            <dd>+{SENTINEL_STATS.shards}</dd>
          </div>
          <div>
            <dt>SOIN</dt>
            <dd>+{SENTINEL_STATS.heal} PV</dd>
          </div>
          <div>
            <dt>CARNET</dt>
            <dd>BRISE-SENTINELLE (6)</dd>
          </div>
        </dl>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="roster-sentinels-table">
            <caption>Sentinelles lues dans {SENTINEL_SOURCE} et game.ts (SENTINEL_LEVELS, onSentinelleKilled)</caption>
            <thead>
              <tr>
                <th scope="col">TYPE</th>
                <th scope="col">NIVEAUX</th>
                <th scope="col">DEUX ATTAQUES TÉLÉGRAPHIÉES</th>
              </tr>
            </thead>
            <tbody>
              {SENTINEL_VARIANTS.map((variant) => (
                <tr key={variant.id} data-sentinel={variant.id}>
                  <th scope="row">
                    {variant.name} <span className="gro-card__badge">{variant.wave}</span>
                  </th>
                  <td data-label="NIVEAUX">
                    {variant.levels.join(', ')}
                    <br />
                    <small>{variant.rule}</small>
                  </td>
                  <td data-label="ATTAQUES">
                    <ul className="gro-card__line">
                      {variant.attacks.map((attack) => (
                        <li key={attack.name}>
                          <b>
                            {attack.name} — télégraphe {attack.windup}
                          </b>{' '}
                          <span>{attack.text}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grn-block" id="roster-room-bosses">
        <p className="kicker">BOSS DE SALLE (v1.26) // HORS BESTIAIRE</p>
        <h4 className="subhead">QUATRE GARDIENS COURTS, UN PAR CHAPITRE 4 À 7</h4>
        <p className="grn-note">
          Chaque boss de salle garde une salle intermédiaire d’un niveau : quand le joueur avance devant la herse, la
          porte tombe et le gardien surgit ; à sa mort la herse se relève et la récompense est donnée (soin, munitions ou
          crâne d’or). 250 à 350 PV, attaques télégraphiées, type d’attaque rempli dans <code>bossData.ts</code>, compté
          au musée (section BOSS DE SALLE, 0/4 à 4/4) et diffusé en coop (variante, nom, PV, télégraphes au sol et
          herse synchronisée). Source : <code>{ROOM_BOSS_SOURCE}</code>.
        </p>
        <div className="gsn-table-wrap">
          <table className="gsn-table grn-room-table" id="roster-room-bosses-table">
            <caption>Boss de salle lus dans ROOM_BOSSES (bossData.ts)</caption>
            <thead>
              <tr>
                <th scope="col">BOSS</th>
                <th scope="col">NIVEAU</th>
                <th scope="col">PV</th>
                <th scope="col">TYPE</th>
                <th scope="col">ATTAQUES TÉLÉGRAPHIÉES</th>
                <th scope="col">RÉCOMPENSE</th>
              </tr>
            </thead>
            <tbody>
              {ROOM_BOSSES.map((def) => (
                <tr key={def.id} data-room-boss={def.id}>
                  <th scope="row">
                    {def.name} <span className="gro-card__badge">v1.26</span>
                    <br />
                    <small>{def.subtitle}</small>
                  </th>
                  <td data-label="NIVEAU">{roomBossLevelCode(def.level)}</td>
                  <td data-label="PV">{def.hp}</td>
                  <td data-label="TYPE">
                    {ATTACK_TYPE_LABELS[def.attackType]} <small>({def.attackTypes.map((t) => ATTACK_TYPE_LABELS[t]).join(', ')})</small>
                  </td>
                  <td data-label="ATTAQUES">
                    <ul className="gro-card__line">
                      {def.attacks.map((attack) => (
                        <li key={attack.name}>
                          <b>
                            {attack.name} — télégraphe {attack.windup} s, {attack.damage} dégâts
                          </b>{' '}
                          <span>{attack.text}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td data-label="RÉCOMPENSE">{def.rewardText}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
