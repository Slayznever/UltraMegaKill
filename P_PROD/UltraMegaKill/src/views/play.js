import '../styles/game.css';
import { createGame } from '../game/game.js';

export async function mount(root) {
  root.innerHTML = `
    <div class="page play-page">
      <div class="play-head">
        <div>
          <div class="kicker" style="margin-bottom:10px">SIMULATION // 06 — PROTOCOLE V1</div>
          <h1 class="play-head__title">THE BLOOD <span>SIMULATOR</span></h1>
        </div>
        <div class="play-head__meta">
          ARÈNE : CATHÉDRALE VII<br />
          VAGUES : 06 · MENACE : HUSKS<br />
          <span style="color:#ff2020">SANGLAGE AUTORISÉ</span>
        </div>
      </div>

      <div class="game-shell" id="game-shell">
        <div id="game-mount" aria-label="Simulateur de combat ULTRAKILL"></div>
      </div>

      <dl class="play-brief">
        <div>
          <dt>OBJECTIF</dt>
          <dd>Survivre aux six vagues. Le score dépend du combo et des exécutions.</dd>
        </div>
        <div>
          <dt>MÉCANIQUE DE SANG</dt>
          <dd>Le punch au corps à corps vole la vie. Chaque mort libère des orbes qui reviennent vers vous.</dd>
        </div>
        <div>
          <dt>ARSENAL</dt>
          <dd>Revolver (précis), Shotgun (8 projectiles), Nailgun (tir rapide). R pour recharger.</dd>
        </div>
        <div>
          <dt>CONTRAINTE</dt>
          <dd>Le dash consomme la stamina. ESC libère la souris et met la simulation en pause.</dd>
        </div>
      </dl>
    </div>
  `;

  const mountEl = root.querySelector('#game-mount');
  let game;
  try {
    game = createGame(mountEl);
  } catch (err) {
    console.error(err);
    mountEl.innerHTML = `<div style="position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-family:var(--font-mono);font-size:11px;color:#d8d3ca">
      SIMULATION HORS LIGNE.<br /><span style="color:#8b0000;margin-top:10px;display:block">${String(err?.message || err)}</span>
    </div>`;
  }

  return () => {
    try {
      game?.dispose();
    } catch (err) {
      console.error(err);
    }
  };
}
