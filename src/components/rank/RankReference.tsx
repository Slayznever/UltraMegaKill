import type { RiftTierDef } from '../../../game-src/src/game/riftRules';
import { nb } from '../../lib/format';
import type { RankScaleItem, RankThresholds } from '../../lib/rankCalculator';

export interface RankReferenceProps {
  rank: string | null;
  scale: RankScaleItem[];
  bThreshold: number;
  thresholds: RankThresholds;
  isRift: boolean;
  riftDef: RiftTierDef;
}

export function RankReference({ rank, scale, bThreshold, thresholds, isRift, riftDef }: RankReferenceProps) {
  return (
    <div className="grk-ref">
      <div>
        <h4>ÉCHELLE DES RANGS</h4>
        <ol className="grk-scale" aria-label="Seuils de score des rangs">
          {scale.map((item) => (
            <li key={item.rank} className={rank === item.rank ? 'is-active' : ''}>
              <b>{item.rank}</b>
              <span>{item.rank === 'C' ? `MOINS DE ${nb(bThreshold)} PTS` : `≥ ${nb(item.min)} PTS`}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="grk-notes">
        <p>
          <b>FORMULE DU JEU</b> chaque gain = <code>round(gain de base × multiplicateur)</code>, score final = somme
          de ces gains arrondis, puis rang ={' '}
          {isRift ? (
            <>
              <code>riftGrade(score, palier)</code> — {riftDef.label} : C &lt; {nb(bThreshold)} · B ≥{' '}
              {nb(thresholds.b)} · A ≥ {nb(thresholds.a)} · S ≥ {nb(thresholds.s)} · P ≥ {nb(thresholds.p)} points.
            </>
          ) : (
            <>
              <code>rushGrade(score)</code> : C &lt; {nb(bThreshold)} · B ≥ {nb(thresholds.b)} · A ≥{' '}
              {nb(thresholds.a)} · S ≥ {nb(thresholds.s)} · P ≥ {nb(thresholds.p)} points.
            </>
          )}
        </p>
        <p>
          <b>ARRONDI PAR GAIN</b> le jeu arrondit chaque gain séparément dans <code>awardPoints()</code> et additionne
          les points déjà arrondis. Le bloc « arrondi unique du total » n’est qu’une comparaison : il peut différer de
          quelques points, le score réel est toujours la somme des gains arrondis.
        </p>
        <p>
          <b>LE TEMPS</b> n’entre pas dans le rang du Boss Rush, de la Survie, du Défi du jour ni de la FAILLE. Il ne
          sert qu’aux départages des classements locaux : au Boss Rush, score puis temps ; en Survie, score, vagues
          puis temps ; en FAILLE, meilleur score par graine avec faille scellée, secteurs puis temps. Le Défi du jour
          n’a pas de classement de runs, seulement le meilleur score du jour. La note des niveaux est une autre
          formule (temps, kills, morts, et style au Prélude), détaillée dans le panneau suivant.
        </p>
        <p>
          <b>MUTATEURS</b> le multiplicateur est le produit des coefficients actifs, arrondi à deux décimales (
          <code>challenges.ts</code>) : « Une seule vie » ne compte pas en Boss Rush ni en Survie, « Boss enragés » ne
          compte pas en Survie ; le Défi du jour et la FAILLE ignorent mutateurs et Nouveau Jeu + (score ×1).
        </p>
        <p className="grk-source">
          Valeurs lues dans game-src : <code>scoreRules.ts</code> (constantes des gains, bonus de palier, vague,
          secteur et boss de FAILLE, <code>roundScoreGain</code>), <code>ranking.ts</code> (RUSH_GRADES, rushGrade,
          nextRushRank, NG_PLUS.score), <code>riftRules.ts</code> (RIFT_TIERS, riftTier, riftGrade),{' '}
          <code>challenges.ts</code> (MUTATORS, mutatorMultiplier), <code>dailyMods.ts</code> (DAILY_MODS). Le jeu et
          le guide partagent les mêmes modules d’arrondi et de paliers.
        </p>
      </div>
    </div>
  );
}
