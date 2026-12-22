import { useEffect, useRef, useState } from 'react';
import {
  MIRROR_DOOR_LABELS,
  MIRROR_DUEL,
  MIRROR_STATE_COLORS,
  MIRROR_STATE_LABELS,
  mirrorDeltaInfo,
  mirrorDoorText,
  mirrorDuelBarLabel,
  mirrorHudText,
} from '../data/gameMirror';
import { audio } from '../lib/audio';
import { fr } from '../lib/format';
import { useUI } from '../lib/ui';

/** Boucle de la démo (secondes). */
const LOOP = 13.2;

/** Écart simulé (secondes) : égalité, avance, saturation à +3 s, retour, retard, saturation à −3 s, égalité. */
const KEYS: { t: number; d: number }[] = [
  { t: 0, d: 0 },
  { t: 1.2, d: 0.03 },
  { t: 2.4, d: 1.6 },
  { t: 4.0, d: 3.6 },
  { t: 5.6, d: 1.2 },
  { t: 6.8, d: 0 },
  { t: 8.4, d: -2.6 },
  { t: 10.0, d: -3.6 },
  { t: 11.6, d: -0.9 },
  { t: 12.8, d: 0 },
  { t: LOOP, d: 0 },
];

/** Deux portes réelles du jeu, franchies à un instant fixe de la démo avec l'écart correspondant. */
const DOORS: { label: string; t: number; delta: number }[] = [
  { label: MIRROR_DOOR_LABELS.sas, t: 2.4, delta: 1.6 },
  { label: MIRROR_DOOR_LABELS.scellee, t: 8.4, delta: -2.6 },
];

/** Interpolation en cosinus entre les points clés : la vitesse de la barre reste continue. */
function deltaAt(t: number): number {
  for (let i = 1; i < KEYS.length; i++) {
    const a = KEYS[i - 1]!;
    const b = KEYS[i]!;
    if (t <= b.t) {
      const u = b.t === a.t ? 0 : Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
      const k = 0.5 - 0.5 * Math.cos(Math.PI * u);
      return a.d + (b.d - a.d) * k;
    }
  }
  return 0;
}

/**
 * Démo animée de la barre du DUEL : le même calcul que le HUD du jeu (±3 s de pleine échelle,
 * demi-barre à droite en avance, à gauche en retard, couleur et libellés lus dans mirrorData.ts).
 */
export function DuelBarDemo() {
  const { reduced } = useUI();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [inView, setInView] = useState(true);

  // Mouvement réduit : la démo se met en pause ; LIRE la relance, le retour aux animations normales aussi.
  useEffect(() => {
    setPlaying(!reduced);
  }, [reduced]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '100px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.06, Math.max(0, (now - last) / 1000));
      last = now;
      let next = elapsedRef.current + dt;
      if (next >= LOOP) next -= LOOP;
      elapsedRef.current = next;
      setElapsed(next);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [running]);

  const togglePlay = (): void => {
    setPlaying((value) => !value);
    audio.click();
  };

  const delta = deltaAt(elapsed);
  const info = mirrorDeltaInfo(delta);
  const hud = mirrorHudText(delta, { duel: true });
  const ratio = Math.max(-1, Math.min(1, delta / MIRROR_DUEL.scaleSeconds));
  const half = Math.abs(ratio) * 50;
  const left = ratio >= 0 ? 50 : 50 - half;
  const color = MIRROR_STATE_COLORS[info.cls];

  let doorBanner: { label: string; text: string; color: string } | null = null;
  for (const door of DOORS) {
    const since = elapsed - door.t;
    if (since >= 0 && since < MIRROR_DUEL.doorDuration) {
      const line = mirrorDoorText(door.label, door.delta, true);
      doorBanner = { label: door.label, text: line.text, color: line.color };
    }
  }

  return (
    <div
      className="gmi-duelbar"
      id="mirror-duel-bar"
      ref={rootRef}
      data-duel-bar-demo
      data-playing={running ? 'true' : 'false'}
      data-elapsed={elapsed.toFixed(2)}
      data-delta={delta.toFixed(2)}
      data-cls={info.cls}
      data-color={color}
      data-door-label={doorBanner?.label ?? ''}
    >
      <div className="gmi-duelbar__head">
        <span className="gmi-duelbar__title">DÉMO ANIMÉE — LA BARRE DU DUEL</span>
        <button type="button" id="duel-bar-play" aria-pressed={running} onClick={togglePlay}>
          {running ? 'PAUSE' : 'LIRE'}
        </button>
      </div>
      <div className={`gmi-demo__hud is-duel is-${info.cls}`} data-duel-bar-hud data-cls={info.cls} aria-live="off">
        <span className="gmi-demo__hud-main" data-duel-bar-text style={{ color }}>
          {hud.text}
        </span>
        <div
          className="gmi-duel"
          data-duel-bar-track
          data-cls={info.cls}
          role="img"
          aria-label={mirrorDuelBarLabel(delta)}
        >
          <div className="gmi-duel__track">
            <i
              className="gmi-duel__fill"
              style={{ left: `${left.toFixed(2)}%`, width: `${half.toFixed(2)}%`, background: color }}
            />
            <span className="gmi-duel__mid" />
          </div>
          <div className="gmi-duel__legend">
            <span>{MIRROR_DUEL.barLeft}</span>
            <span className="gmi-duel__center">
              {MIRROR_DUEL.barCenter} · ±{MIRROR_DUEL.scaleSeconds} S
            </span>
            <span>{MIRROR_DUEL.barRight}</span>
          </div>
        </div>
        <span className="gmi-demo__hud-sub">
          <span>ÉCART {delta >= 0 ? '+' : '−'}{fr(Math.abs(delta))}&nbsp;S</span> ·{' '}
          <span>ÉTAT {MIRROR_STATE_LABELS[info.cls]}</span> ·{' '}
          <span>PLEINE ÉCHELLE À ±{MIRROR_DUEL.scaleSeconds}&nbsp;S</span>
        </span>
        <span
          className={`gmi-demo__door${doorBanner ? ' is-on' : ''}`}
          data-duel-bar-door
          data-label={doorBanner?.label ?? ''}
          style={doorBanner ? { color: doorBanner.color } : undefined}
        >
          {doorBanner
            ? doorBanner.text
            : `◆ ÉCARTS AUX PORTES : L’ÉCART S’AFFICHE AU FRANCHISSEMENT (${MIRROR_DUEL.doorDuration} S EN JEU)`}
        </span>
      </div>
      <p className="gmi-duelbar__hint">
        Écart simulé : la barre part du centre ({MIRROR_DUEL.barCenter}) et se remplit à droite en avance, à gauche en
        retard ; au-delà de ±{MIRROR_DUEL.scaleSeconds} s elle reste pleine (le texte continue, plafonné à 999 s). En
        jeu, H masque le rival mais la barre reste affichée.
      </p>
    </div>
  );
}
