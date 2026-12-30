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
  V127_ENEMY_TYPES,
  V129_ENEMY_TYPES,
  V131_ENEMY_TYPES,
  V132_ENEMY_TYPES,
  V142_ENEMY_TYPES,
  V143_ENEMY_TYPES,
  V144_ENEMY_TYPES,
  V146_ENEMY_TYPES,
  V147_ENEMY_TYPES,
  V148_ENEMY_TYPES,
  V151_ENEMY_TYPES,
  V153_ENEMY_TYPES,
  V154_ENEMY_TYPES,
  V155_ENEMY_TYPES,
  V158_ENEMY_TYPES,
  V159_ENEMY_TYPES,
  V160_ENEMY_TYPES,
  V161_ENEMY_TYPES,
  V163_ENEMY_TYPES,
  V164_ENEMY_TYPES,
  V165_ENEMY_TYPES,
  V166_ENEMY_TYPES,
  V167_ENEMY_TYPES,
  V168_ENEMY_TYPES,
  V169_ENEMY_TYPES,
  V170_ENEMY_TYPES,
  V172_ENEMY_TYPES,
  V173_ENEMY_TYPES,
  V174_ENEMY_TYPES,
  V175_ENEMY_TYPES,
  V176_ENEMY_TYPES,
  V177_ENEMY_TYPES,
  V178_ENEMY_TYPES,
  V179_ENEMY_TYPES,
  V180_ENEMY_TYPES,
  V186_ENEMY_TYPES,
  V189_ENEMY_TYPES,
  V190_ENEMY_TYPES,
  V191_ENEMY_TYPES,
  V192_ENEMY_TYPES,
  V193_ENEMY_TYPES,
  V194_ENEMY_TYPES,
  V195_ENEMY_TYPES,
  V196_ENEMY_TYPES,
  V188_ENEMY_TYPES,
  V187_ENEMY_TYPES,
  V185_ENEMY_TYPES,
  V184_ENEMY_TYPES,
  V183_ENEMY_TYPES,
  V182_ENEMY_TYPES,
  V181_ENEMY_TYPES,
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

type RosterFilter = 'all' | 'classic' | 'new';

const LATER_ENEMY_LISTS = [
  V118_ENEMY_TYPES,
  V121_ENEMY_TYPES,
  V122_ENEMY_TYPES,
  V124_ENEMY_TYPES,
  V126_ENEMY_TYPES,
  V127_ENEMY_TYPES,
  V129_ENEMY_TYPES,
  V131_ENEMY_TYPES,
  V132_ENEMY_TYPES,
  V142_ENEMY_TYPES,
  V143_ENEMY_TYPES,
  V144_ENEMY_TYPES,
  V146_ENEMY_TYPES,
  V147_ENEMY_TYPES,
  V148_ENEMY_TYPES,
  V151_ENEMY_TYPES,
  V153_ENEMY_TYPES,
  V154_ENEMY_TYPES,
  V155_ENEMY_TYPES,
  V158_ENEMY_TYPES,
  V159_ENEMY_TYPES,
  V160_ENEMY_TYPES,
  V161_ENEMY_TYPES,
  V163_ENEMY_TYPES,
  V164_ENEMY_TYPES,
  V165_ENEMY_TYPES,
  V166_ENEMY_TYPES,
  V167_ENEMY_TYPES,
  V168_ENEMY_TYPES,
  V169_ENEMY_TYPES,
  V170_ENEMY_TYPES,
  V172_ENEMY_TYPES,
  V173_ENEMY_TYPES,
  V174_ENEMY_TYPES,
  V175_ENEMY_TYPES,
  V176_ENEMY_TYPES,
  V177_ENEMY_TYPES,
  V178_ENEMY_TYPES,
  V179_ENEMY_TYPES,
  V180_ENEMY_TYPES,
  V186_ENEMY_TYPES,
  V189_ENEMY_TYPES,
  V190_ENEMY_TYPES,
  V191_ENEMY_TYPES,
  V192_ENEMY_TYPES,
  V193_ENEMY_TYPES,
  V194_ENEMY_TYPES,
  V195_ENEMY_TYPES,
  V188_ENEMY_TYPES,
  V187_ENEMY_TYPES,
  V185_ENEMY_TYPES,
  V184_ENEMY_TYPES,
  V183_ENEMY_TYPES,
  V182_ENEMY_TYPES,
  V181_ENEMY_TYPES,
];
const V116_ENEMY_TYPES = NEW_ENEMY_TYPES.filter((type) => !LATER_ENEMY_LISTS.some((list) => list.includes(type)));
const V116_NAMES = V116_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V118_NAMES = V118_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V121_NAMES = V121_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V122_NAMES = V122_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V124_NAMES = V124_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V126_NAMES = V126_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V127_NAMES = V127_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V129_NAMES = V129_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V131_NAMES = V131_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V132_NAMES = V132_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V142_NAMES = V142_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V143_NAMES = V143_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V144_NAMES = V144_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V146_NAMES = V146_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V147_NAMES = V147_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V148_NAMES = V148_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V151_NAMES = V151_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V153_NAMES = V153_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V154_NAMES = V154_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V155_NAMES = V155_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V158_NAMES = V158_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V159_NAMES = V159_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V160_NAMES = V160_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V161_NAMES = V161_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V163_NAMES = V163_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V164_NAMES = V164_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V165_NAMES = V165_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V166_NAMES = V166_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V167_NAMES = V167_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V168_NAMES = V168_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V169_NAMES = V169_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V170_NAMES = V170_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V172_NAMES = V172_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V173_NAMES = V173_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V174_NAMES = V174_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V175_NAMES = V175_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V176_NAMES = V176_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V177_NAMES = V177_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V178_NAMES = V178_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V179_NAMES = V179_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V180_NAMES = V180_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V184_NAMES = V184_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V186_NAMES = V186_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V187_NAMES = V187_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V188_NAMES = V188_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V189_NAMES = V189_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V190_NAMES = V190_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V191_NAMES = V191_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V192_NAMES = V192_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V193_NAMES = V193_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V194_NAMES = V194_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V195_NAMES = V195_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V196_NAMES = V196_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V185_NAMES = V185_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V183_NAMES = V183_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V182_NAMES = V182_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V181_NAMES = V181_ENEMY_TYPES.map((type) => ENEMY_ROSTER.find((entry) => entry.type === type)?.name ?? type).join(' ');
const V119_ARCHETYPES = V119_BOSS_KINDS.map(
  (kind) => `${BOSS_DEFS[kind].name} (${BOSS_PATTERNS[kind].label})`,
).join(' et ');

/** Bestiaire du module de jeu (v1.16, v1.18, v1.21, v1.22, v1.24, v1.26, v1.27, v1.29, v1.31, v1.32, v1.42, v1.43, v1.44, v1.46, v1.47, v1.48, v1.51, v1.53, v1.54, v1.55, v1.58, v1.59, v1.60, v1.61 et v1.63, v1.64, v1.65, v1.66, v1.67, v1.68, v1.69, v1.70, v1.72, v1.73, v1.74, v1.75 et v1.76, v1.77, v1.78, v1.79, v1.80, v1.81, v1.82, v1.83, v1.84, v1.85, v1.86, v1.87, v1.88, v1.89, v1.90, v1.91, v1.92, v1.93, v1.94, v1.95, v1.96) : les 157 espèces lues dans enemyRoster.ts, avec filtre. Les archétypes de boss v1.19 et v1.24 sont signalés à part. */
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
          ajoutées en v1.16 — {V116_NAMES} —, en v1.18 — {V118_NAMES} —, en v1.21 — {V121_NAMES} —, en v1.22 — {V122_NAMES} —, en v1.24 — {V124_NAMES} —, en v1.26 — {V126_NAMES} —, en v1.27 — {V127_NAMES} —, en v1.29 — {V129_NAMES} — et en v1.31 — {V131_NAMES} —, en v1.32 — {V132_NAMES} —, en v1.42 — {V142_NAMES} —, en v1.43 — {V143_NAMES} —, en v1.44 — {V144_NAMES} — et en v1.46 — {V146_NAMES} —, en v1.47 — {V147_NAMES} —, en v1.48 — {V148_NAMES} —, en v1.51 — {V151_NAMES} —, en v1.53 — {V153_NAMES} —, en v1.54 — {V154_NAMES} —, en v1.55 — {V155_NAMES} —, en v1.58 — {V158_NAMES} —, en v1.59 — {V159_NAMES} —, en v1.60 — {V160_NAMES} —, en v1.61 — {V161_NAMES} —, en v1.63 — {V163_NAMES} —, en v1.64 — {V164_NAMES} —, en v1.65 — {V165_NAMES} —, en v1.66 — {V166_NAMES} —, en v1.67 — {V167_NAMES} —, en v1.68 — {V168_NAMES} —, en v1.69 — {V169_NAMES} —, en v1.70 — {V170_NAMES} —, en v1.72 — {V172_NAMES} —, en v1.73 — {V173_NAMES} —, en v1.74 — {V174_NAMES} —, en v1.75 — {V175_NAMES} —, en v1.76 — {V176_NAMES} —, en v1.77 — {V177_NAMES} —, en v1.78 — {V178_NAMES} — et en v1.79 — {V179_NAMES} — et en v1.80 — {V180_NAMES} —, en v1.81 — {V181_NAMES} —, en v1.82 — {V182_NAMES} —, en v1.83 — {V183_NAMES} —, en v1.84 — {V184_NAMES} —, en v1.85 — {V185_NAMES} — en v1.86 — {V186_NAMES} —, en v1.87 — {V187_NAMES} — et en v1.88 — {V188_NAMES} —, en v1.89 — {V189_NAMES} —, en v1.90 — {V190_NAMES} —, en v1.91 — {V191_NAMES} —, en v1.92 — {V192_NAMES} —, en v1.93 — {V193_NAMES} —, en v1.94 — {V194_NAMES} —, en v1.95 — {V195_NAMES} — et en v1.96 — {V196_NAMES} — entrent progressivement dans les
          pas des espèces : leurs fiches sont dans la grille des boss du module, pas dans ce bestiaire.
        </p>
        <p className="grn-note">
          Les BOSS DE SALLE (LE BRASIER 1-09 en v1.30, LE VERROU 2-07 et LE VEILLEUR 3-09 en v1.27, LE BRISEUR 4-05, L’ŒIL DE SALLE 5-09, LA FORGE 6-07, LE LIEN 7-06, L’ŒIL DE LA FAILLE 4-08 en v1.34, LE PILON 7-03 en v1.42, LA COURONNE 5-05 en v1.43, LE RÉGULATEUR 6-03 en v1.44, LE CONTREPOIDS 6-09 en v1.46 et LE SOUPIRAIL 2-09 en v1.47, LE FONDEUR 3-06 en v1.49, LE NOYEUR 4-07 en v1.60, LE TAMBOUR 3-04 en v1.57, LE FOURCHEUR 1-06 en v1.62, LE CARROUSEL 5-08 en v1.67, L’ÉQUERRE 6-02 en v1.70, LE MOULIN 2-06 en v1.72, LE BATTANT 7-04 en v1.73, LE TREUIL 1-03 en v1.74, LE LINGOT 3-08 en v1.75, LE RESSORT 2-08 en v1.76, LE RELIQUAIRE 5-04 en v1.77, LE PISTON 1-04 en v1.78, LE PÊNE 7-05 en v1.79, LE MASSICOT 3-05 en v1.80, LE GOUFFRE 4-06 en v1.81, LE BALANCIER 6-04 en v1.82, LE VANTAIL 7-08 en v1.83, LE LUSTRE 5-06 en v1.84, LE NOYAU 6-10 en v1.85, LE LOQUET 7-09 en v1.86, LE PIGNON 7-07 en v1.87, LE MANDAT 7-10 en v1.88, LE TAMPON 2-04 en v1.90, LA TUYÈRE 3-10 en v1.91, LE HUBLOT 7-01 en v1.92, L’ALTERNATEUR 6-08 en v1.93, LE LAMPADAIRE 1-10 en v1.94, LE REMOUS 4-09 en v1.95, LE CIBOIRE 7-01 en v1.96 (qui surgit avant LE HUBLOT dans la même salle) et LA PRIEURE, LE VOLANT, LE SCELLEUR et LA COULÉE en v1.48) ne sont pas des espèces du roster : ils ont leur propre section,{' '}
          <a href="#sim-boss-room" onClick={() => audio.click()}>
            BOSS DE SALLE — LA SALLE QUI SE FERME
          </a>
          , avec la herse, les récompenses, la mort et le musée. Chaque gardien a sa fiche (chapitre, niveau et nom du niveau, PV, type d’attaque, télégraphes, dégâts, récompense) dans la page{' '}
          <a href="#gardiens-salle" onClick={() => audio.click()}>
            LES 45 GARDIENS DE SALLE
          </a>
          .
        </p>
        <p className="grn-note">
          Où trouver chaque espèce, niveau par niveau (placement forcé, présence en dur, pool de niveau, liste réelle tirée par le code et vague de Survie) :{' '}
          <a href="#trouver-especes" onClick={() => audio.click()}>
            OÙ TROUVER CHAQUE ESPÈCE
          </a>
          .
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
          NOUVEAUTÉS v1.16–v1.96 <span>{ENEMY_ROSTER_STATS.newcomers}</span>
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

    </div>
  );
}
