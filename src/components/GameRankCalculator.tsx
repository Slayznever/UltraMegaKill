import { useMemo, useRef, useState } from 'react';
import { MUTATORS, mutatorMultiplier, type MutatorDef, type MutatorId } from '../../game-src/src/game/challenges';
import { DAILY_MODS } from '../../game-src/src/game/dailyMods';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { NG_PLUS, nextRushRank, rushGrade } from '../../game-src/src/game/ranking';
import { nextRiftRank, riftGrade, riftTier } from '../../game-src/src/game/riftRules';
import { riftBossBonus, scoreGains, type GainsScore, type ScorePreset } from '../../game-src/src/game/scoreRules';
import { audio } from '../lib/audio';
import { fm, fr } from '../lib/format';
import {
  DEFAULT_GAINS,
  MODES,
  parseScore,
  parseTime,
  scaleForMode,
  thresholdIn,
  thresholdsForMode,
  effectiveMutatorMult,
  type GainRow,
  type ParsedGain,
  type RankMode,
  type RankNext,
  type ScoreKind,
  type ValidGain,
} from '../lib/rankCalculator';
import { RankForm } from './rank/RankForm';
import { RankReference } from './rank/RankReference';
import { RankResult } from './rank/RankResult';

export function GameRankCalculator() {
  const [mode, setMode] = useState<RankMode>('rush');
  const [scoreKind, setScoreKind] = useState<ScoreKind>('base');
  const [finalText, setFinalText] = useState('30000');
  const [timeText, setTimeText] = useState('08:00');
  const [selected, setSelected] = useState<Set<MutatorId>>(() => new Set());
  const [ngPlus, setNgPlus] = useState(false);
  const [dailyModId, setDailyModId] = useState(DAILY_MODS[0]!.id);
  const [riftTierId, setRiftTierId] = useState(1);
  const [gains, setGains] = useState<GainRow[]>(() => DEFAULT_GAINS.map((gain, index) => ({ id: index + 1, ...gain })));
  const [gainDraft, setGainDraft] = useState('');
  const nextGainId = useRef(DEFAULT_GAINS.length + 1);

  const modeInfo = MODES.find((item) => item.id === mode) ?? MODES[0]!;
  const isRift = mode === 'rift';
  const riftDef = riftTier(riftTierId);
  const thresholds = thresholdsForMode(isRift, riftDef);
  const scale = scaleForMode(isRift, riftDef);
  const bThreshold = thresholds.b;
  const pThreshold = thresholds.p;
  const thresholdOf = (letter: string): number => thresholdIn(thresholds, letter);
  const timeSeconds = parseTime(timeText);
  const timeDisplay = timeText.trim() === '' ? '—' : timeSeconds === null ? 'INVALIDE' : fmtTime(timeSeconds);

  const dailyMod = DAILY_MODS.find((item) => item.id === dailyModId) ?? DAILY_MODS[0]!;
  const activeIds = useMemo(
    () =>
      mode === 'daily' || mode === 'rift'
        ? []
        : MUTATORS.filter((item) => selected.has(item.id)).map((item) => item.id),
    [mode, selected],
  );

  const modeMultFor = (def: MutatorDef): number => effectiveMutatorMult(def, mode);

  const mutMult =
    mode === 'daily' || mode === 'rift' ? 1 : mutatorMultiplier(activeIds, mode === 'rush', mode === 'survival');
  const ngMult = mode === 'daily' || mode === 'rift' || !ngPlus ? 1 : NG_PLUS.score;
  const configuredMult = mode === 'daily' ? dailyMod.score : mode === 'rift' ? 1 : ngMult * mutMult;
  const appliedMult = scoreKind === 'final' ? 1 : configuredMult;

  const parsedFinal = scoreKind === 'final' ? parseScore(finalText) : null;
  const parsedGains: ParsedGain[] = gains.map((gain) => ({ ...gain, base: parseScore(gain.baseText) }));
  const validGains = parsedGains.filter((gain): gain is ValidGain => gain.base !== null);
  const invalidGains = parsedGains.length - validGains.length;
  const gainsScore: GainsScore = useMemo(
    () => scoreGains(validGains.map((gain) => gain.base), appliedMult),
    [gains, appliedMult], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const ready = scoreKind === 'final' ? parsedFinal !== null : validGains.length > 0;
  const finalScore = scoreKind === 'final' ? (parsedFinal ?? 0) : gainsScore.total;
  const singleRound = scoreKind === 'final' ? (parsedFinal ?? 0) : gainsScore.singleRound;
  const roundDiff = finalScore - singleRound;
  const rank = ready ? (isRift ? riftGrade(finalScore, riftDef.tier) : rushGrade(finalScore)) : null;
  const next: RankNext | null = ready
    ? isRift
      ? nextRiftRank(finalScore, riftDef.tier)
      : nextRushRank(finalScore)
    : null;

  const lower = rank === null || rank === 'C' ? 0 : thresholdOf(rank);
  const ratio = !ready
    ? 0
    : next === null
      ? 1
      : Math.max(0, Math.min(1, (finalScore - lower) / Math.max(1, next.min - lower)));

  const activeDetails: string[] = [];
  if (mode === 'daily') {
    activeDetails.push(`${dailyMod.name} (score ×${fr(dailyMod.score)})`);
  } else if (mode !== 'rift') {
    if (ngPlus) activeDetails.push(`Nouveau Jeu + ×${fr(NG_PLUS.score)}`);
    for (const def of MUTATORS) {
      if (!selected.has(def.id)) continue;
      const effective = modeMultFor(def);
      activeDetails.push(
        effective === 1 ? `${def.name} (sans effet dans ce mode)` : `${def.name} ×${fr(effective)}`,
      );
    }
  }
  const ignoredInMode =
    mode !== 'daily' &&
    mode !== 'rift' &&
    MUTATORS.some((def) => selected.has(def.id) && modeMultFor(def) === 1);

  const multDetail =
    mode === 'rift'
      ? `Aucun multiplicateur en FAILLE : score ×1, sans mutateurs ni Nouveau Jeu +. Palier ${riftDef.label.replace('PALIER ', '')} : bonus de secteur et de boss ×${fr(riftDef.bonusMul)} avant arrondi.`
      : scoreKind === 'final'
        ? `Score final saisi : ×1 appliqué (multiplicateurs configurés : ×${fm(configuredMult)}).`
        : activeDetails.length
          ? `Multiplicateur ×${fm(configuredMult)} appliqué à chaque gain = ${activeDetails.join(' × ')}.`
          : 'Aucun multiplicateur actif : ×1 appliqué à chaque gain.';

  const addGain = (label: string, baseText: string): void => {
    const id = nextGainId.current++;
    setGains((previous) => [...previous, { id, label, baseText }]);
  };

  // En FAILLE, le bonus du boss est déjà multiplié par le palier dans game.ts avant awardPoints().
  const presetBase = (preset: ScorePreset): number =>
    preset.id === 'rift' ? riftBossBonus(isRift ? riftDef.bonusMul : 1) : preset.base;
  const presetLabel = (preset: ScorePreset): string =>
    preset.id === 'rift' && isRift ? `${preset.label} · ${riftDef.label}` : preset.label;

  const addPreset = (preset: ScorePreset): void => {
    audio.click();
    addGain(presetLabel(preset), String(presetBase(preset)));
  };

  const addCustomGain = (): void => {
    const parsed = parseScore(gainDraft);
    if (parsed === null) return;
    audio.click();
    addGain('GAIN PERSONNALISÉ', gainDraft.trim());
    setGainDraft('');
  };

  const removeGain = (id: number): void => {
    audio.click();
    setGains((previous) => previous.filter((gain) => gain.id !== id));
  };

  const updateGain = (id: number, baseText: string): void => {
    setGains((previous) => previous.map((gain) => (gain.id === id ? { ...gain, baseText } : gain)));
  };

  const toggleMutator = (id: MutatorId): void => {
    audio.click();
    setSelected((previous) => {
      const nextSet = new Set(previous);
      if (nextSet.has(id)) nextSet.delete(id);
      else nextSet.add(id);
      return nextSet;
    });
  };

  const changeMode = (nextMode: RankMode): void => {
    setMode(nextMode);
    audio.click();
  };

  const changeScoreKind = (nextKind: ScoreKind): void => {
    setScoreKind(nextKind);
    audio.click();
  };

  const changeDailyMod = (id: string): void => {
    setDailyModId(id);
    audio.click();
  };

  const toggleNgPlus = (): void => {
    setNgPlus((value) => !value);
    audio.click();
  };

  const changeRiftTier = (tier: number): void => {
    setRiftTierId(tier);
    audio.click();
  };

  const submitBase = (): void => {
    if (scoreKind === 'base') addCustomGain();
  };

  const reset = (): void => {
    audio.click();
    setMode('rush');
    setScoreKind('base');
    setFinalText('30000');
    setTimeText('08:00');
    setSelected(new Set());
    setNgPlus(false);
    setDailyModId(DAILY_MODS[0]!.id);
    setRiftTierId(1);
    setGainDraft('');
    setGains(DEFAULT_GAINS.map((gain) => ({ id: nextGainId.current++, ...gain })));
  };

  return (
    <div className="grk" id="calculateur-rang" role="region" aria-labelledby="grk-title">
      <div className="grk__head">
        <p className="kicker">RANGS // CALCULATEUR GAME-SRC</p>
        <h3 className="grk__title" id="grk-title">
          TON SCORE.
          <br />
          <span className="is-blood">TON RANG RÉEL.</span>
        </h3>
        <p className="grk__lead">
          Entre le détail des gains de ta run (boss, niveau, crâne, énigme…) : chaque gain est arrondi séparément
          comme dans <code>awardPoints()</code> (<code>roundScoreGain(base, multiplicateur)</code>), puis les points
          sont additionnés. Le rang obtenu (C, B, A, S ou P) et les points restants pour le rang suivant utilisent les
          vrais seuils de <code>game-src/src/game/ranking.ts</code> (<code>RUSH_GRADES</code> et{' '}
          <code>rushGrade</code>) et, en FAILLE, ceux de <code>riftRules.ts</code> (<code>RIFT_TIERS</code> et{' '}
          <code>riftGrade</code> selon le palier I, II ou III), ainsi que les multiplicateurs réels des mutateurs (
          <code>challenges.ts</code>), du Nouveau Jeu + (<code>NG_PLUS.score</code>) et du Défi du jour (
          <code>dailyMods.ts</code>). Le mode « score final » reste disponible si tu connais déjà le score affiché à
          la fin du run.
        </p>
      </div>

      <div className="grk__grid">
        <RankForm
          mode={mode}
          scoreKind={scoreKind}
          finalText={finalText}
          timeText={timeText}
          selected={selected}
          ngPlus={ngPlus}
          dailyModId={dailyModId}
          riftTierId={riftTierId}
          gains={gains}
          gainDraft={gainDraft}
          parsedGains={parsedGains}
          invalidGains={invalidGains}
          appliedMult={appliedMult}
          modeInfo={modeInfo}
          isRift={isRift}
          riftDef={riftDef}
          ignoredInMode={ignoredInMode}
          presetBase={presetBase}
          presetLabel={presetLabel}
          modeMultFor={modeMultFor}
          onModeChange={changeMode}
          onScoreKindChange={changeScoreKind}
          onDailyModChange={changeDailyMod}
          onFinalTextChange={setFinalText}
          onTimeTextChange={setTimeText}
          onToggleNgPlus={toggleNgPlus}
          onRiftTierChange={changeRiftTier}
          onGainDraftChange={setGainDraft}
          onUpdateGain={updateGain}
          onRemoveGain={removeGain}
          onAddPreset={addPreset}
          onAddCustomGain={addCustomGain}
          onSubmitBase={submitBase}
          onToggleMutator={toggleMutator}
          onReset={reset}
        />
        <RankResult
          ready={ready}
          rank={rank}
          finalScore={finalScore}
          singleRound={singleRound}
          roundDiff={roundDiff}
          next={next}
          ratio={ratio}
          timeText={timeText}
          timeDisplay={timeDisplay}
          timeSeconds={timeSeconds}
          appliedMult={appliedMult}
          scoreKind={scoreKind}
          gainsScore={gainsScore}
          validGains={validGains}
          multDetail={multDetail}
          bThreshold={bThreshold}
          pThreshold={pThreshold}
          thresholdOf={thresholdOf}
          modeInfo={modeInfo}
          isRift={isRift}
          riftDef={riftDef}
        />
      </div>

      <RankReference
        rank={rank}
        scale={scale}
        bThreshold={bThreshold}
        thresholds={thresholds}
        isRift={isRift}
        riftDef={riftDef}
      />
    </div>
  );
}
