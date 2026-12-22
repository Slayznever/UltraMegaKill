import { MUTATORS, type MutatorDef, type MutatorId } from '../../../game-src/src/game/challenges';
import { DAILY_MODS } from '../../../game-src/src/game/dailyMods';
import { NG_PLUS } from '../../../game-src/src/game/ranking';
import { RIFT_TIERS, riftTierHint, type RiftTierDef } from '../../../game-src/src/game/riftRules';
import { SCORE_PRESETS, roundScoreGain, type ScorePreset } from '../../../game-src/src/game/scoreRules';
import { fr, nb } from '../../lib/format';
import {
  MODES,
  parseScore,
  type GainRow,
  type ParsedGain,
  type RankMode,
  type RankModeDef,
  type ScoreKind,
} from '../../lib/rankCalculator';

export interface RankFormProps {
  mode: RankMode;
  scoreKind: ScoreKind;
  finalText: string;
  timeText: string;
  selected: Set<MutatorId>;
  ngPlus: boolean;
  dailyModId: string;
  riftTierId: number;
  gains: GainRow[];
  gainDraft: string;
  parsedGains: ParsedGain[];
  invalidGains: number;
  appliedMult: number;
  modeInfo: RankModeDef;
  isRift: boolean;
  riftDef: RiftTierDef;
  ignoredInMode: boolean;
  presetBase: (preset: ScorePreset) => number;
  presetLabel: (preset: ScorePreset) => string;
  modeMultFor: (def: MutatorDef) => number;
  onModeChange: (mode: RankMode) => void;
  onScoreKindChange: (kind: ScoreKind) => void;
  onDailyModChange: (id: string) => void;
  onFinalTextChange: (value: string) => void;
  onTimeTextChange: (value: string) => void;
  onToggleNgPlus: () => void;
  onRiftTierChange: (tier: number) => void;
  onGainDraftChange: (value: string) => void;
  onUpdateGain: (id: number, baseText: string) => void;
  onRemoveGain: (id: number) => void;
  onAddPreset: (preset: ScorePreset) => void;
  onAddCustomGain: () => void;
  onSubmitBase: () => void;
  onToggleMutator: (id: MutatorId) => void;
  onReset: () => void;
}

export function RankForm({
  mode,
  scoreKind,
  finalText,
  timeText,
  selected,
  ngPlus,
  dailyModId,
  riftTierId,
  gains,
  gainDraft,
  parsedGains,
  invalidGains,
  appliedMult,
  modeInfo,
  isRift,
  riftDef,
  ignoredInMode,
  presetBase,
  presetLabel,
  modeMultFor,
  onModeChange,
  onScoreKindChange,
  onDailyModChange,
  onFinalTextChange,
  onTimeTextChange,
  onToggleNgPlus,
  onRiftTierChange,
  onGainDraftChange,
  onUpdateGain,
  onRemoveGain,
  onAddPreset,
  onAddCustomGain,
  onSubmitBase,
  onToggleMutator,
  onReset,
}: RankFormProps) {
  return (
    <form
      className="grk-form"
      aria-label="Paramètres du calculateur de rang"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmitBase();
      }}
    >
      <fieldset className="grk-fieldset">
        <legend>MODE DE JEU</legend>
        <div className="grk-chips" role="group" aria-label="Mode de jeu">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`grk-chip${mode === item.id ? ' is-active' : ''}`}
              aria-pressed={mode === item.id}
              onClick={() => onModeChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="grk-hint">{modeInfo.note}</p>
      </fieldset>

      <fieldset className="grk-fieldset">
        <legend>SCORE SAISI</legend>
        <div className="grk-chips" role="group" aria-label="Type de score saisi">
          <button
            type="button"
            className={`grk-chip${scoreKind === 'base' ? ' is-active' : ''}`}
            aria-pressed={scoreKind === 'base'}
            onClick={() => onScoreKindChange('base')}
          >
            DÉTAIL DES GAINS
          </button>
          <button
            type="button"
            className={`grk-chip${scoreKind === 'final' ? ' is-active' : ''}`}
            aria-pressed={scoreKind === 'final'}
            onClick={() => onScoreKindChange('final')}
          >
            SCORE FINAL
          </button>
        </div>
        <p className="grk-hint">
          {mode === 'rift'
            ? 'En FAILLE, le score reste ×1 et les bonus de palier sont déjà compris dans les gains de base : « détail des gains » et « score final » donnent le même total.'
            : mode === 'daily'
              ? 'En Défi du jour, « détail des gains » applique le multiplicateur du modificateur choisi (×1 ou ×2) à chaque gain ; « score final » prend le score affiché à la fin du run sans le réappliquer.'
              : '« Détail des gains » applique les multiplicateurs à chaque gain de base, arrondi par arrondi. « Score final » prend le score tel qu’affiché à la fin du run, sans le multiplier.'}
        </p>
      </fieldset>

      {mode === 'daily' ? (
        <div className="grk-field grk-field--select">
          <label htmlFor="rank-daily-mod">MODIFICATEUR DU JOUR</label>
          <select
            id="rank-daily-mod"
            name="rank-daily-mod"
            value={dailyModId}
            disabled={scoreKind === 'final'}
            onChange={(event) => onDailyModChange(event.target.value)}
          >
            {DAILY_MODS.map((mod) => (
              <option key={mod.id} value={mod.id}>
                {mod.name} · score ×{fr(mod.score)}
              </option>
            ))}
          </select>
          <p className="grk-hint">
            Le Défi du jour ignore les mutateurs et le Nouveau Jeu + : seul ce modificateur multiplie le score (×2
            pour Ruée d’or).
          </p>
        </div>
      ) : null}

      <div className="grk-inputs">
        <label className="grk-field" htmlFor="rank-time">
          <span>TEMPS DU RUN (MM:SS)</span>
          <input
            id="rank-time"
            name="rank-time"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="08:00"
            value={timeText}
            onChange={(event) => onTimeTextChange(event.target.value)}
            aria-describedby="rank-time-hint"
          />
        </label>
        {scoreKind === 'final' ? (
          <label className="grk-field" htmlFor="rank-score">
            <span>SCORE FINAL (POINTS)</span>
            <input
              id="rank-score"
              name="rank-score"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="30 000"
              value={finalText}
              onChange={(event) => onFinalTextChange(event.target.value)}
              aria-describedby="rank-score-hint"
            />
          </label>
        ) : null}
      </div>
      <p className="grk-hint" id="rank-time-hint">
        MM:SS ou secondes. Le temps est affiché dans le récapitulatif et n’entre pas dans le rang ; il sert aux
        départages des classements locaux (voir la note).
      </p>
      {scoreKind === 'final' ? (
        <p className="grk-hint" id="rank-score-hint">
          Score affiché à la fin du run : aucun multiplicateur n’est réappliqué. Repasse en « détail des gains » pour
          simuler les gains arrondis un par un.
        </p>
      ) : null}

      {scoreKind === 'base' ? (
        <fieldset className="grk-fieldset grk-gains">
          <legend>GAINS DE BASE DE LA RUN (ARRONDIS UN PAR UN)</legend>
          {gains.length > 0 ? (
            <ul className="grk-gain-list" id="rank-gain-list">
              {parsedGains.map((row, index) => {
                const points = row.base === null ? null : roundScoreGain(row.base, appliedMult);
                return (
                  <li key={row.id} className={`grk-gain${row.base === null ? ' is-invalid' : ''}`} data-gain-id={row.id}>
                    <span className="grk-gain__label">{row.label}</span>
                    <input
                      className="grk-gain__base"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={row.baseText}
                      aria-label={`Gain de base ${index + 1} : ${row.label}`}
                      onChange={(event) => onUpdateGain(row.id, event.target.value)}
                    />
                    <span className="grk-gain__arrow" aria-hidden="true">
                      →
                    </span>
                    <span className="grk-gain__pts" data-pts={points ?? ''}>
                      {points === null ? '—' : `${nb(points)} PTS`}
                    </span>
                    <button
                      type="button"
                      className="grk-gain__remove"
                      aria-label={`Retirer le gain ${index + 1} (${row.label})`}
                      onClick={() => onRemoveGain(row.id)}
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="grk-empty" id="rank-gain-empty">
              Aucun gain dans la liste : clique un préréglage du jeu ou ajoute un gain personnalisé.
            </p>
          )}
          {invalidGains > 0 ? (
            <p className="grk-warn" id="rank-gain-warn" role="status">
              {invalidGains} gain{invalidGains > 1 ? 's' : ''} ignoré{invalidGains > 1 ? 's' : ''} : saisis un nombre
              positif dans chaque ligne.
            </p>
          ) : null}

          <div className="grk-presets">
            <span className="grk-presets__label">AJOUTER UN GAIN DU JEU</span>
            <div className="grk-presets__list" role="group" aria-label="Préréglages de gains du jeu">
              {SCORE_PRESETS.map((preset) => {
                const base = presetBase(preset);
                const label = presetLabel(preset);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className="grk-preset"
                    data-preset={preset.id}
                    data-base={base}
                    onClick={() => onAddPreset(preset)}
                  >
                    <b>{label}</b>
                    <span>+{nb(base)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grk-gain-add">
            <label className="grk-field" htmlFor="rank-gain-add">
              <span>GAIN PERSONNALISÉ (POINTS)</span>
              <input
                id="rank-gain-add"
                name="rank-gain-add"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="Ex. 2500"
                value={gainDraft}
                onChange={(event) => onGainDraftChange(event.target.value)}
              />
            </label>
            <button
              type="button"
              className="grk-add"
              id="rank-gain-add-btn"
              disabled={parseScore(gainDraft) === null}
              onClick={onAddCustomGain}
            >
              AJOUTER
            </button>
          </div>
          <p className="grk-hint">
            Chaque ligne est un gain de base arrondi séparément : <code>Math.round(base × multiplicateur)</code>, puis
            le jeu additionne les points arrondis. Aucun arrondi n’est refait sur le total.
          </p>
        </fieldset>
      ) : null}

      {mode !== 'daily' && mode !== 'rift' ? (
        <fieldset className="grk-fieldset">
          <legend>MUTATEURS ET NOUVEAU JEU +</legend>
          <ul className="grk-muts">
            {MUTATORS.map((def) => {
              const effective = modeMultFor(def);
              return (
                <li key={def.id}>
                  <label className={`grk-check${effective === 1 ? ' is-inert' : ''}`}>
                    <input
                      type="checkbox"
                      checked={selected.has(def.id)}
                      disabled={scoreKind === 'final'}
                      onChange={() => onToggleMutator(def.id)}
                    />
                    <span>
                      <b>{def.name}</b>
                      <small>
                        {def.short} · score ×{fr(effective)}
                        {effective === 1 ? ' (sans effet dans ce mode)' : ''}
                      </small>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          <label className="grk-check grk-check--ng">
            <input
              id="rank-ngplus"
              type="checkbox"
              checked={ngPlus}
              disabled={scoreKind === 'final'}
              onChange={onToggleNgPlus}
            />
            <span>
              <b>NOUVEAU JEU +</b>
              <small>Score ×{fr(NG_PLUS.score)}</small>
            </span>
          </label>
        </fieldset>
      ) : mode === 'rift' ? (
        <div className="grk-field grk-field--select">
          <label htmlFor="rank-rift-tier">PALIER DE LA FAILLE</label>
          <select
            id="rank-rift-tier"
            name="rank-rift-tier"
            value={riftTierId}
            onChange={(event) => onRiftTierChange(Number(event.target.value))}
          >
            {RIFT_TIERS.map((tier) => (
              <option key={tier.tier} value={tier.tier}>
                {tier.label} · bonus ×{fr(tier.bonusMul)}
              </option>
            ))}
          </select>
          <p className="grk-hint">
            {riftTierHint(riftDef.tier)}. La FAILLE joue sans mutateurs ni Nouveau Jeu + (score ×1) : le palier
            multiplie seulement les bonus de secteur et de boss avant arrondi et fixe les seuils de rang. Le
            préréglage BOSS FAILLE ajoute le bonus du palier actif ; une ligne déjà ajoutée garde son montant. Le
            classement local garde le meilleur score par graine et par palier.
          </p>
        </div>
      ) : null}

      {scoreKind === 'final' ? (
        <p className="grk-hint grk-hint--strong">
          Score final saisi : aucun multiplicateur n’est réappliqué. Repasse en « détail des gains » pour simuler les
          gains de base un par un.
        </p>
      ) : null}
      {ignoredInMode && scoreKind === 'base' ? (
        <p className="grk-hint">Un mutateur coché est sans effet dans ce mode : il compte ×1.</p>
      ) : null}

      <button type="button" className="grk-reset" onClick={onReset}>
        RÉINITIALISER L’EXEMPLE
      </button>
    </form>
  );
}
