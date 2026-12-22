import type { RiftTierDef } from '../../../game-src/src/game/riftRules';
import { roundScoreGain, type GainsScore } from '../../../game-src/src/game/scoreRules';
import { fm, nb } from '../../lib/format';
import type { RankModeDef, RankNext, ScoreKind, ValidGain } from '../../lib/rankCalculator';

export interface RankResultProps {
  ready: boolean;
  rank: string | null;
  finalScore: number;
  singleRound: number;
  roundDiff: number;
  next: RankNext | null;
  ratio: number;
  timeText: string;
  timeDisplay: string;
  timeSeconds: number | null;
  appliedMult: number;
  scoreKind: ScoreKind;
  gainsScore: GainsScore;
  validGains: ValidGain[];
  multDetail: string;
  bThreshold: number;
  pThreshold: number;
  thresholdOf: (letter: string) => number;
  modeInfo: RankModeDef;
  isRift: boolean;
  riftDef: RiftTierDef;
}

export function RankResult({
  ready,
  rank,
  finalScore,
  singleRound,
  roundDiff,
  next,
  ratio,
  timeText,
  timeDisplay,
  timeSeconds,
  appliedMult,
  scoreKind,
  gainsScore,
  validGains,
  multDetail,
  bThreshold,
  pThreshold,
  thresholdOf,
  modeInfo,
  isRift,
  riftDef,
}: RankResultProps) {
  return (
    <div
      className="grk-result"
      id="rank-result"
      role="region"
      aria-label="Résultat du calculateur de rang"
      aria-live="polite"
    >
      {ready && rank ? (
        <>
          <div className="grk-result__top">
            <div>
              <span className="grk-result__kicker">
                RANG OBTENU · {modeInfo.label}
                {isRift ? ` · ${riftDef.label}` : ''}
              </span>
              <p className="grk-result__line">
                {scoreKind === 'base' ? 'SCORE FINAL (SOMME DES GAINS ARRONDIS)' : 'SCORE FINAL'}{' '}
                <b id="rank-final-score">{nb(finalScore)} PTS</b>
              </p>
            </div>
            <b
              className={`grk-letter grk-letter--${rank.toLowerCase()}`}
              id="rank-letter"
              data-rank={rank}
              aria-label={`Rang ${rank}`}
            >
              {rank}
            </b>
          </div>
          <div className="grk-progress" aria-hidden="true">
            <i style={{ width: `${Math.round(ratio * 100)}%` }} />
          </div>
          <p className="grk-next" id="rank-next">
            {next ? (
              <>
                IL TE RESTE <b>{next.points === 1 ? '1 PT' : `${nb(next.points)} PTS`}</b> POUR LE RANG{' '}
                <b>{next.rank}</b> <small>(SEUIL {nb(next.min)} PTS)</small>.
              </>
            ) : (
              <>RANG MAXIMAL ATTEINT — AUCUN RANG AU-DESSUS DE {nb(pThreshold)} PTS.</>
            )}
          </p>
          <dl className="grk-recap">
            <div>
              <dt>TEMPS DU RUN</dt>
              <dd id="rank-time-value">{timeDisplay}</dd>
            </div>
            <div>
              <dt>MULTIPLICATEUR APPLIQUÉ</dt>
              <dd id="rank-mult">×{fm(appliedMult)}</dd>
            </div>
            <div>
              <dt>SEUIL DU RANG {rank}</dt>
              <dd>{rank === 'C' ? `MOINS DE ${nb(bThreshold)} PTS` : `≥ ${nb(thresholdOf(rank))} PTS`}</dd>
            </div>
            {scoreKind === 'base' ? (
              <div>
                <dt>SOMME DES GAINS DE BASE</dt>
                <dd id="rank-base-total">{nb(gainsScore.baseTotal)} PTS</dd>
              </div>
            ) : null}
          </dl>

          {scoreKind === 'base' ? (
            <>
              <div className="grk-round" id="rank-round-compare">
                <p>
                  <b>ARRONDI UNIQUE DU TOTAL</b> (comparaison) : <span>{nb(singleRound)} PTS</span> · écart{' '}
                  <b id="rank-round-diff">
                    {roundDiff > 0 ? '+' : ''}
                    {nb(roundDiff)} PT{Math.abs(roundDiff) > 1 ? 'S' : ''}
                  </b>
                  .
                </p>
                <p>
                  Le jeu arrondit chaque gain séparément : <b id="rank-exact-total">{nb(finalScore)} PTS</b> au total,
                  sans réarrondir.
                </p>
              </div>
              <ol className="grk-gains-detail" id="rank-gains-detail" aria-label="Détail des gains arrondis">
                {validGains.map((gain, index) => {
                  const points = roundScoreGain(gain.base, appliedMult);
                  return (
                    <li key={gain.id} data-detail-id={gain.id}>
                      <span className="grk-gains-detail__label">
                        {index + 1}. {gain.label}
                      </span>
                      <span className="grk-gains-detail__calc">
                        {nb(gain.base)} × {fm(appliedMult)} → <b>{nb(points)} pts</b>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </>
          ) : null}

          <p className="grk-detail" id="rank-mult-detail">
            {multDetail}
          </p>
          {timeText.trim() !== '' && timeSeconds === null ? (
            <p className="grk-warn" role="status">
              TEMPS ILLISIBLE : écris MM:SS (exemple 08:00) ou un nombre de secondes.
            </p>
          ) : null}
        </>
      ) : (
        <>
          <p className="grk-empty" id="rank-empty">
            {scoreKind === 'final'
              ? 'Entre un score positif pour obtenir ton rang et les points restants jusqu’au rang suivant.'
              : 'Ajoute au moins un gain de base valide pour obtenir ton rang et les points restants jusqu’au rang suivant.'}
          </p>
          {timeText.trim() !== '' && timeSeconds === null ? (
            <p className="grk-warn" role="status">
              TEMPS ILLISIBLE : écris MM:SS (exemple 08:00) ou un nombre de secondes.
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}
