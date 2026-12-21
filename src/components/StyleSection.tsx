import { useEffect, useRef, useState } from 'react';
import { pRank, simulatorActions, styleBonuses, styleRanks } from '../data/style';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';
import { SectionHead } from './ui';

export function StyleSection() {
  const { reduced } = useUI();
  const [points, setPoints] = useState(0);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [log, setLog] = useState<{ id: number; label: string; points: number }[]>([]);
  const counter = useRef(0);
  const total = simulatorActions.reduce((sum, action) => sum + action.points, 0);

  const rank = styleRanks.reduce((best, item) => (points >= item.points ? item : best), styleRanks[0]);

  useEffect(() => {
    if (!running) return;
    if (index >= simulatorActions.length) {
      setRunning(false);
      setFinished(true);
      return;
    }
    const action = simulatorActions[index];
    const delay = reduced ? 240 : 620;
    const timer = window.setTimeout(() => {
      setPoints((p) => p + action.points);
      setLog((prev) => [...prev, { id: counter.current++, label: action.label, points: action.points }].slice(-6));
      audio.play(action.sound);
      setIndex((i) => i + 1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [running, index, reduced]);

  const start = () => {
    if (running) return;
    setPoints(0);
    setIndex(0);
    setLog([]);
    setFinished(false);
    setRunning(true);
    audio.click();
  };

  const reset = () => {
    setRunning(false);
    setPoints(0);
    setIndex(0);
    setLog([]);
    setFinished(false);
    audio.click();
  };

  return (
    <section id="style" className="guide-section" aria-labelledby="style-title">
      <SectionHead
        id="style"
        kicker="08 // LE SYSTÈME DE STYLE"
        title={
          <>
            SOIS RAPIDE.
            <br />
            <span className="is-blood">SOIS IMPOLI.</span>
          </>
        }
        intro="Le style est une note de performance et une mécanique de survie. Plus ton rang est haut, plus les dégâts résiduels disparaissent vite. Rester prudent, ici, c'est mourir proprement."
        tag="FAIT"
      />

      <div className="style-lab">
        <div className="sim">
          <div className="sim__head">
            <div>
              <span className="kicker">SIMULATEUR DE COMBO</span>
              <p>Un enchaînement factice. Les points sont ceux du jeu, l'ordre est une démonstration.</p>
            </div>
            <div className="sim__buttons">
              <button type="button" className="btn btn--red btn--sm" onClick={start} disabled={running}>
                {running ? 'SIMULATION…' : finished ? 'REJOUER' : 'SIMULER UN COMBO'}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset} disabled={!points && !finished}>
                RÉINITIALISER
              </button>
            </div>
          </div>

          <div className="sim__screen" style={{ '--rank-color': rank.color } as React.CSSProperties}>
            <div className="sim__meter" aria-hidden="true">
              <i style={{ width: `${Math.min(100, (points / 1500) * 100)}%` }} />
            </div>
            <div className="sim__rank">
              <span className="sim__letter">{rank.letter}</span>
              <span className="sim__name">{rank.name}</span>
              <span className="sim__points">
                {points.toLocaleString('fr-FR')} <small>PTS</small>
              </span>
            </div>
            <div className="sim__log" aria-hidden="true">
              {log.map((entry) => (
                <span key={entry.id} className="sim__pop">
                  {entry.label} {entry.points ? `+${entry.points}` : ''}
                </span>
              ))}
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {running
                ? `Simulation en cours. ${points} points. Rang ${rank.name}.`
                : finished
                  ? `Combo terminé. ${points} points. Rang ${rank.name}.`
                  : 'Simulateur prêt.'}
            </p>
          </div>

          <div className="sim__foot">
            <p>
              Décroissance : <b>{rank.decay}</b>. Prendre un coup vide une partie de la jauge ; sous le seuil, le rang tombe. La note finale du niveau combine les rangs temps / kills / style, et chaque mort la fait baisser.
            </p>
            <span className="sim__total">TOTAL DU COMBO : {total} PTS</span>
          </div>
        </div>

        <aside className="rank-panel">
          <h3 className="subhead">
            <span>LES RANGS</span>
            <span className="subhead__note">D → ULTRAKILL</span>
          </h3>
          <table className="rank-table">
            <thead>
              <tr>
                <th scope="col">RANG</th>
                <th scope="col">SEUIL</th>
                <th scope="col">DÉCROISSANCE</th>
              </tr>
            </thead>
            <tbody>
              {styleRanks.map((r) => (
                <tr key={r.name} className={points >= r.points ? 'is-reached' : ''}>
                  <th scope="row">
                    <span style={{ color: r.color }}>{r.letter}</span> {r.name}
                  </th>
                  <td>{r.points}</td>
                  <td>{r.decay}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="rank-panel__note">
            Les seuils se cumulent. Le rang monte avec les points, redescend avec l'inactivité, et perd des points à chaque coup reçu.
          </p>
        </aside>
      </div>

      <div className="style-grid">
        <div>
          <h3 className="subhead">
            <span>ACTIONS ET POINTS</span>
            <span className="subhead__note">EXTRAIT</span>
          </h3>
          <table className="bonus-table">
            <thead>
              <tr>
                <th scope="col">BONUS</th>
                <th scope="col">POINTS</th>
                <th scope="col">COMMENT</th>
              </tr>
            </thead>
            <tbody>
              {styleBonuses.map((bonus) => (
                <tr key={bonus.name}>
                  <th scope="row">{bonus.name}</th>
                  <td>{bonus.points}</td>
                  <td>{bonus.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="prank">
          <span className="kicker">LA NOTE P</span>
          <h3>LE RANG PARFAIT</h3>
          <p>
            Le rang P n'est pas une moyenne. C'est une exigence : S en temps, en kills et en style, sans mourir, sans respawn et sans assistance majeure.
          </p>
          <ul>
            {pRank.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="prank__why">
            Pourquoi c'est brillant : le jeu te demande d'être rapide, complet et élégant en même temps. La prudence coûte des points. La folie coûte des vies. Le bon joueur est les deux à la fois.
          </p>
        </aside>
      </div>
    </section>
  );
}
