import { useMemo, useState } from 'react';
import {
  sanctuaryEffects,
  spentOn,
  upgradeCost,
  upgradeValueText,
  type UpgradeId,
} from '../../game-src/src/game/sanctuary';
import {
  SANCTUARY_CAP,
  SANCTUARY_COSTS,
  SANCTUARY_STATS,
  SANCTUARY_UPGRADES,
  SANCTUARY_UPGRADE_BY_ID,
  SHARD_EXAMPLES,
  SHARD_FORMULA,
  SHARD_MODES,
  SHARD_RANKS,
} from '../data/gameSanctuary';
import { audio } from '../lib/audio';
import { fr, nb } from '../lib/format';
import { SectionHead } from './ui';

const LEVELS = Array.from({ length: SANCTUARY_CAP + 1 }, (_, level) => level);

export function GameSanctuary() {
  const [upgradeId, setUpgradeId] = useState<UpgradeId>(SANCTUARY_UPGRADES[0]!.id);
  const [level, setLevel] = useState(0);

  const upgrade = SANCTUARY_UPGRADE_BY_ID.get(upgradeId) ?? SANCTUARY_UPGRADES[0]!;
  const safeLevel = Math.max(0, Math.min(SANCTUARY_CAP, level));

  const calc = useMemo(() => {
    const total = spentOn(upgrade.id, SANCTUARY_CAP);
    const spent = spentOn(upgrade.id, safeLevel);
    const remaining = total - spent;
    const nextCost = upgradeCost(upgrade.id, safeLevel);
    const currentValue = upgradeValueText(upgrade.id, safeLevel);
    const maxValue = upgradeValueText(upgrade.id, SANCTUARY_CAP);
    const shardMul = sanctuaryEffects({ [upgrade.id]: safeLevel }).shardMul;
    return { total, spent, remaining, nextCost, currentValue, maxValue, shardMul };
  }, [upgrade.id, safeLevel]);

  return (
    <section id="sanctuaire" className="guide-section gsn-section" aria-labelledby="sanctuaire-title">
      <SectionHead
        id="sanctuaire"
        kicker="17 // SANCTUAIRE"
        title={
          <>
            ONZE AMÉLIORATIONS.
            <br />
            <span className="is-blood">DES ÉCLATS GAGNÉS EN JOUANT.</span>
          </>
        }
        intro="Le sanctuaire du simulateur, lu dans game-src/src/game/sanctuary.ts : les 11 améliorations permanentes avec leurs coûts et leurs effets exacts (dont LANCE-CUIVRE — DÉGÂTS, nouvelle en v1.25), le barème des éclats par mode et par rang, et une calculatrice du coût total pour monter une amélioration au niveau 5. Les éclats se gagnent uniquement en jouant."
        tag="FAIT"
      />

      <dl className="gsn__stats" aria-label="Le sanctuaire en chiffres">
        <div>
          <dt>AMÉLIORATIONS</dt>
          <dd>{SANCTUARY_STATS.count}</dd>
        </div>
        <div>
          <dt>NIVEAU MAXIMUM</dt>
          <dd>{SANCTUARY_CAP}</dd>
        </div>
        <div>
          <dt>COÛT MAX PAR AMÉLIORATION</dt>
          <dd data-value={SANCTUARY_STATS.perUpgradeMax}>{nb(SANCTUARY_STATS.perUpgradeMax)} ÉCLATS</dd>
        </div>
        <div>
          <dt>TOUT AU NIVEAU {SANCTUARY_CAP}</dt>
          <dd data-value={SANCTUARY_STATS.allMax}>{nb(SANCTUARY_STATS.allMax)} ÉCLATS</dd>
        </div>
      </dl>

      <div className="gsn-upgrades" id="sanctuary-upgrades">
        <div className="gsn-upgrades__head">
          <p className="kicker">LES 11 AMÉLIORATIONS</p>
          <h3 className="subhead">
            COÛTS ET EFFETS LUS DANS <code>sanctuary.ts</code>
          </h3>
          <p className="gsn-note">
            Chaque amélioration coûte {SANCTUARY_COSTS.map((cost) => `${cost}`).join(' + ')} ={' '}
            {SANCTUARY_STATS.perUpgradeMax} éclats pour atteindre le niveau {SANCTUARY_CAP}. Les niveaux se
            paient dans l’ordre ; les effets se cumulent.
          </p>
        </div>
        <div className="gsn-upgrades__grid">
          {SANCTUARY_UPGRADES.map((item) => (
            <article className="gsn-upgrade" key={item.id} data-upgrade={item.id} data-max-cost={item.maxCost}>
              <header>
                <h4>{item.name}</h4>
                <span>{nb(item.maxCost)} ÉCLATS</span>
              </header>
              <p className="gsn-upgrade__desc">{item.desc}</p>
              <p className="gsn-upgrade__max">NIVEAU {SANCTUARY_CAP} : {item.maxValue}</p>
              <ol className="gsn-upgrade__levels">
                {item.levels.map((step) => (
                  <li key={step.level} data-level={step.level} data-cost={step.cost}>
                    <span>N{step.level}</span>
                    <b>{step.cost} ÉCLATS</b>
                    <small>{step.value}</small>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>

      <div className="gsn-calc" id="sanctuary-calculator">
        <div className="gsn-calc__form">
          <p className="kicker">CALCULATRICE DU COÛT TOTAL — NIVEAU 5</p>
          <h3 className="subhead">CHOISIS UNE AMÉLIORATION ET SON NIVEAU ACTUEL</h3>

          <div className="gsn-calc__field">
            <label htmlFor="sanctuary-upgrade-select">AMÉLIORATION</label>
            <select
              id="sanctuary-upgrade-select"
              value={upgrade.id}
              onChange={(event) => {
                audio.click();
                setUpgradeId(event.target.value as UpgradeId);
              }}
            >
              {SANCTUARY_UPGRADES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="gsn-calc__levels">
            <legend>NIVEAU ACTUEL : {safeLevel}</legend>
            <div className="gsn-calc__level-buttons" role="group" aria-label="Niveau actuel de l’amélioration">
              {LEVELS.map((value) => (
                <button
                  key={value}
                  type="button"
                  id={`sanctuary-level-${value}`}
                  className={safeLevel === value ? 'is-active' : ''}
                  aria-pressed={safeLevel === value}
                  onClick={() => {
                    audio.click();
                    setLevel(value);
                  }}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>

          <p className="gsn-calc__hint">
            Le coût total niveau 0 → 5 est le même pour les {SANCTUARY_STATS.count} améliorations :{' '}
            <code>{SANCTUARY_COSTS.join(' + ')} = {calc.total}</code>. Choisis ton niveau actuel pour voir ce
            qu’il reste à payer.
          </p>
        </div>

        <div
          className="gsn-calc__result"
          id="sanctuary-result"
          aria-live="polite"
          data-upgrade={upgrade.id}
          data-level={safeLevel}
          data-total={calc.total}
          data-spent={calc.spent}
          data-remaining={calc.remaining}
        >
          <span className="grk-result__kicker">COÛT TOTAL NIVEAU 0 → {SANCTUARY_CAP}</span>
          <p className="gsn-calc__big" id="sanctuary-total">
            {nb(calc.total)} <small>ÉCLATS</small>
          </p>
          <div className="gsn-calc__rows">
            <div>
              <span>AMÉLIORATION</span>
              <b>{upgrade.name}</b>
            </div>
            <div>
              <span>DÉJÀ DÉPENSÉ AU NIVEAU {safeLevel}</span>
              <b id="sanctuary-spent">{nb(calc.spent)} ÉCLATS</b>
            </div>
            <div className="is-highlight">
              <span>RESTE À PAYER POUR ATTEINDRE LE NIVEAU {SANCTUARY_CAP}</span>
              <b id="sanctuary-remaining">{nb(calc.remaining)} ÉCLATS</b>
            </div>
            <div>
              <span>PROCHAIN NIVEAU</span>
              <b id="sanctuary-next">
                {calc.nextCost === null ? 'NIVEAU MAX ATTEINT' : `NIVEAU ${safeLevel + 1} : ${calc.nextCost} ÉCLATS`}
              </b>
            </div>
            <div>
              <span>EFFET ACTUEL</span>
              <b id="sanctuary-value-now">{calc.currentValue}</b>
            </div>
            <div>
              <span>EFFET AU NIVEAU {SANCTUARY_CAP}</span>
              <b id="sanctuary-value-max">{calc.maxValue}</b>
            </div>
          </div>

          <ol className="gsn-calc__breakdown" id="sanctuary-breakdown">
            {upgrade.levels.map((step) => {
              const state = step.level <= safeLevel ? 'done' : step.level === safeLevel + 1 ? 'next' : 'todo';
              const label = state === 'done' ? 'ACHETÉ' : state === 'next' ? 'PROCHAIN' : 'À VENIR';
              return (
                <li key={step.level} className={`is-${state}`} data-level={step.level} data-cost={step.cost}>
                  <span className="gsn-calc__step">NIVEAU {step.level}</span>
                  <b>{step.cost} ÉCLATS</b>
                  <small>
                    {step.value} · total {step.spent}
                  </small>
                  <em>{label}</em>
                </li>
              );
            })}
          </ol>
          <p className="gsn-calc__note">
            Calculé par <code>upgradeCost()</code>, <code>spentOn()</code> et <code>upgradeValueText()</code>{' '}
            de <code>game-src/src/game/sanctuary.ts</code>. Multiplicateur « gain d’éclats » au niveau actuel de
            cette amélioration : ×{fr(calc.shardMul)} (soit +{Math.round((calc.shardMul - 1) * 100)} %).
          </p>
        </div>
      </div>

      <div className="gsn-shards" id="sanctuary-shards">
        <div className="gsn-shards__head">
          <p className="kicker">BARÈME D’ÉCLATS</p>
          <h3 className="subhead">PAR MODE ET PAR RANG, PUIS BONUS DE PROGRESSION</h3>
          <p className="gsn-note">
            {SHARD_FORMULA.base} {SHARD_FORMULA.gain} {SHARD_FORMULA.noPlay}
          </p>
        </div>

        <div className="gsn-shards__grid">
          <div className="gsn-table-wrap">
            <table className="gsn-table" id="sanctuary-shard-modes">
              <caption className="sr-only">Base d’éclats par mode et règle de progression</caption>
              <thead>
                <tr>
                  <th scope="col">MODE</th>
                  <th scope="col">BASE</th>
                  <th scope="col">RANG</th>
                  <th scope="col">RÈGLE</th>
                </tr>
              </thead>
              <tbody>
                {SHARD_MODES.map((row) => (
                  <tr key={row.mode} data-mode={row.mode} data-base={row.base}>
                    <th scope="row">{row.label}</th>
                    <td data-label="BASE">
                      <b>{row.base}</b> ÉCLATS
                    </td>
                    <td data-label="RANG">{row.grade}</td>
                    <td data-label="RÈGLE">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="gsn-shards__side">
            <div className="gsn-panel">
              <h4 className="subhead">MULTIPLICATEUR DE RANG</h4>
              <ul className="gsn-ranks" id="sanctuary-shard-ranks">
                {SHARD_RANKS.map((rank) => (
                  <li key={rank.grade} data-grade={rank.grade} data-mult={rank.mult}>
                    <b>{rank.grade}</b>
                    <span>×{fr(rank.mult)}</span>
                  </li>
                ))}
              </ul>
              <p className="gsn-note">
                Grades spéciaux : <b>★</b> pour le boss secret (40 éclats fixes) et <b>✓ / ✗</b> pour une
                épreuve (2 éclats si réussie, 0 si échouée).
              </p>
            </div>
            <div className="gsn-panel">
              <h4 className="subhead">BONUS « GAIN D’ÉCLATS »</h4>
              <p className="gsn-note">{SHARD_FORMULA.shardUpgrade}</p>
              <p className="gsn-formula">
                <code>shardGain(run, 1,5) = round(base × 1,5)</code>
              </p>
            </div>
          </div>
        </div>

        <div className="gsn-table-wrap gsn-examples">
          <table className="gsn-table" id="sanctuary-shard-examples">
            <caption>
              Exemples calculés par shardBase() et shardGain() : base sans bonus, puis avec GAIN D’ÉCLATS au
              niveau 5 (×{fr(SANCTUARY_STATS.shardMulAtMax)})
            </caption>
            <thead>
              <tr>
                <th scope="col">EXEMPLE</th>
                <th scope="col">BASE SANS BONUS</th>
                <th scope="col">AVEC GAIN D’ÉCLATS NIVEAU {SANCTUARY_CAP}</th>
              </tr>
            </thead>
            <tbody>
              {SHARD_EXAMPLES.map((example) => (
                <tr key={example.label} data-base={example.base} data-shardmax={example.withShardMax}>
                  <th scope="row">{example.label}</th>
                  <td data-label="BASE SANS BONUS">
                    <b>{example.base}</b> ÉCLATS
                  </td>
                  <td data-label={`AVEC GAIN D’ÉCLATS NIVEAU ${SANCTUARY_CAP}`}>
                    <b>{example.withShardMax}</b> ÉCLATS
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="gsn-source">
        Sources : <code>game-src/src/game/sanctuary.ts</code> — <code>UPGRADES</code>,{' '}
        <code>UPGRADE_COSTS</code>, <code>upgradeCost()</code>, <code>spentOn()</code>,{' '}
        <code>upgradeValueText()</code>, <code>sanctuaryEffects()</code>, <code>SHARD_MODE_BASE</code>,{' '}
        <code>SHARD_RANK_MULT</code>, <code>shardBase()</code> et <code>shardGain()</code>. Aucun achat réel :
        tout est calculé dans le navigateur.
      </p>
    </section>
  );
}
