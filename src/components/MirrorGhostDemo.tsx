import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MIRROR_ACT,
  MirrorTracker,
  ghostFrameAt,
  mirrorDeltaInfo,
  type GhostFrame,
} from '../../game-src/src/game/mirror';
import {
  MIRROR_ACTIONS,
  MIRROR_DEMO_DOORS,
  MIRROR_DEMO_DURATION,
  MIRROR_DEMO_GHOST,
  MIRROR_DEMO_LOOP,
  MIRROR_DEMO_PACES,
  MIRROR_DEMO_TRACK,
  MIRROR_DUEL,
  MIRROR_FAMILY_COLORS,
  MIRROR_FAMILY_NAMES,
  MIRROR_GHOST_COLOR,
  MIRROR_GHOST_COLORS,
  MIRROR_LABELS,
  MIRROR_RIVAL_COLORS,
  MIRROR_STATE_COLORS,
  mirrorDoorText,
  mirrorDuelBarLabel,
  mirrorDuelOptionLabel,
  mirrorHudText,
  type MirrorDemoPaceId,
} from '../data/gameMirror';
import { audio } from '../lib/audio';
import { fr } from '../lib/format';
import { useUI } from '../lib/ui';

interface DemoSnapshot {
  elapsed: number;
  delta: number;
  offPath: boolean;
  ghostIndex: number;
  ghost: GhostFrame;
  player: { x: number; y: number; z: number };
}

const VIEW = { w: 520, h: 212 };
const LANE = { left: 14, top: 46, width: 492, height: 138 };
const GROUND_Y = 114;

const scaleX = (x: number): number => 24 + (x / MIRROR_DEMO_TRACK.maxX) * 470;
const scaleY = (z: number, y = 0): number => GROUND_Y + z * 15 - y * 20;

const paceOf = (id: MirrorDemoPaceId) => MIRROR_DEMO_PACES.find((item) => item.id === id) ?? MIRROR_DEMO_PACES[0];

/** Durée d'affichage du bandeau d'écart à une porte dans la démo (secondes). */
const DOOR_BANNER_SECONDS = 1.6;

export function MirrorGhostDemo() {
  const { reduced } = useUI();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackerRef = useRef<MirrorTracker | null>(null);
  if (!trackerRef.current) trackerRef.current = new MirrorTracker(MIRROR_DEMO_GHOST);
  const elapsedRef = useRef(0);
  const paceRef = useRef<MirrorDemoPaceId>('behind');

  const [paceId, setPaceId] = useState<MirrorDemoPaceId>('behind');
  const [hidden, setHidden] = useState(false);
  const [duel, setDuel] = useState(false);
  const [playing, setPlaying] = useState(!reduced);
  const [inView, setInView] = useState(true);

  // Le fantôme de démo relu par decodeGhost() : on compare le joueur à sa trajectoire réelle.
  const computeSnapshot = useCallback((elapsed: number, pace: MirrorDemoPaceId): DemoSnapshot => {
    const playerT = Math.min(MIRROR_DEMO_DURATION, elapsed * paceOf(pace).pace);
    const ghost = ghostFrameAt(MIRROR_DEMO_GHOST, elapsed);
    const player = ghostFrameAt(MIRROR_DEMO_GHOST, playerT);
    const progress = trackerRef.current!.track(elapsed, player.x, player.z);
    return {
      elapsed,
      delta: progress.delta,
      offPath: progress.offPath,
      ghostIndex: progress.index,
      ghost,
      player: { x: player.x, y: player.y, z: player.z },
    };
  }, []);

  const [snap, setSnap] = useState<DemoSnapshot>(() => computeSnapshot(0, 'behind'));

  // Mouvement réduit : la démo se met en pause ; LIRE la relance, et le retour aux animations normales la relance aussi.
  useEffect(() => {
    setPlaying(!reduced);
  }, [reduced]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '120px 0px' }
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
      if (next >= MIRROR_DEMO_LOOP) {
        next = 0;
        trackerRef.current?.reset();
      }
      elapsedRef.current = next;
      setSnap(computeSnapshot(next, paceRef.current));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [running, computeSnapshot]);

  // Touche H quand la démo est à l'écran : même raccourci qu'en jeu pour masquer le fantôme (ou le rival).
  useEffect(() => {
    if (!inView) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== 'KeyH' || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      setHidden((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inView]);

  const choosePace = (id: MirrorDemoPaceId): void => {
    const elapsed = elapsedRef.current;
    const playerT = Math.min(MIRROR_DEMO_DURATION, elapsed * paceOf(id).pace);
    const playerFrame = ghostFrameAt(MIRROR_DEMO_GHOST, playerT);
    // Repart de l'index 0 puis rapproche une première fois : le changement de vitesse fait sauter le joueur sur le parcours.
    trackerRef.current?.reset();
    trackerRef.current?.track(elapsed, playerFrame.x, playerFrame.z);
    paceRef.current = id;
    setPaceId(id);
    setSnap(computeSnapshot(elapsed, id));
    audio.click();
  };

  const toggleHidden = (): void => {
    setHidden((value) => !value);
    audio.click();
  };

  // DUEL : le fantôme devient un rival visible (palette orange) ; on le réaffiche s'il était masqué, comme en jeu.
  const toggleDuel = (): void => {
    const next = !duel;
    setDuel(next);
    if (next) setHidden(false);
    trackerRef.current?.reset();
    trackerRef.current?.track(elapsedRef.current, snap.player.x, snap.player.z);
    audio.click();
  };

  const togglePlay = (): void => {
    setPlaying((value) => !value);
    audio.click();
  };

  const restart = (): void => {
    elapsedRef.current = 0;
    trackerRef.current?.reset();
    setSnap(computeSnapshot(0, paceRef.current));
    audio.click();
  };

  const pathPoints = useMemo(
    () =>
      MIRROR_DEMO_GHOST.samples
        .map((sample) => `${scaleX(sample.x).toFixed(1)},${scaleY(sample.z).toFixed(1)}`)
        .join(' '),
    []
  );
  const startX = scaleX(MIRROR_DEMO_GHOST.samples[0]?.x ?? 0);
  const endX = scaleX(MIRROR_DEMO_GHOST.samples[MIRROR_DEMO_GHOST.samples.length - 1]?.x ?? 0);

  const pace = paceOf(paceId);
  const info = mirrorDeltaInfo(snap.delta);
  const cls = hidden ? 'hidden' : snap.offPath ? 'off' : info.cls;
  // Même fonction que le HUD du jeu (mirrorData.ts) : « ◆ MIROIR — … » ou « ◆ DUEL — … ».
  const hudText = mirrorHudText(snap.delta, { hidden, offPath: snap.offPath, duel }).text;
  const barCls: 'ahead' | 'behind' | 'even' | 'off' = snap.offPath ? 'off' : info.cls;
  const barRatio = Math.max(-1, Math.min(1, snap.delta / MIRROR_DUEL.scaleSeconds));
  const barHalf = snap.offPath ? 0 : Math.abs(barRatio) * 50;
  const barLeft = barRatio >= 0 ? 50 : 50 - barHalf;
  const barColor = MIRROR_STATE_COLORS[barCls];

  // Écart aux portes : le fantôme passe la porte à door.time, le joueur (même parcours à `pace`) à door.time / pace.
  // Écart = instant du fantôme − instant du joueur, exactement comme en jeu (delta = tFantôme − elapsed).
  let doorBanner: { label: string; delta: number; text: string; cls: string; color: string } | null = null;
  for (const door of MIRROR_DEMO_DOORS) {
    const hitAt = door.time / pace.pace;
    const since = snap.elapsed - hitAt;
    if (since >= 0 && since < DOOR_BANNER_SECONDS) {
      const delta = door.time - hitAt;
      const line = mirrorDoorText(door.label, delta, duel);
      doorBanner = { label: door.label, delta, text: line.text, cls: line.cls, color: line.color };
    }
  }

  const ghostTime = MIRROR_DEMO_GHOST.samples[snap.ghostIndex]?.t ?? 0;
  const ghostActions = MIRROR_ACTIONS.filter((action) => (snap.ghost.act & action.bit) !== 0);
  const ghostFamily = MIRROR_FAMILY_NAMES[snap.ghost.fam] ?? 'ARME';
  const ghostColor = MIRROR_FAMILY_COLORS[snap.ghost.fam] ?? MIRROR_GHOST_COLOR;
  const ghostFiring = (snap.ghost.act & MIRROR_ACT.FIRE) !== 0;
  const gx = scaleX(snap.ghost.x);
  const gy = scaleY(snap.ghost.z, snap.ghost.y);
  const px = scaleX(snap.player.x);
  const py = scaleY(snap.player.z, snap.player.y);
  // Palette partagée : bleu glacé pour le fantôme, orange chaud pour le rival du DUEL.
  const palette = duel ? MIRROR_RIVAL_COLORS : MIRROR_GHOST_COLORS;
  const ghostTag = duel ? MIRROR_DUEL.rival : 'FANTÔME';

  return (
    <div
      className={`gmi-demo${duel ? ' is-duel' : ''}`}
      id="mirror-demo"
      ref={rootRef}
      data-mirror-demo
      data-pace={paceId}
      data-hidden={hidden ? 'true' : 'false'}
      data-duel={duel ? 'true' : 'false'}
      data-playing={running ? 'true' : 'false'}
      data-elapsed={snap.elapsed.toFixed(2)}
      data-delta={snap.delta.toFixed(2)}
      data-cls={cls}
      data-ghost-x={snap.ghost.x.toFixed(2)}
      data-player-x={snap.player.x.toFixed(2)}
      data-duel-ratio={barRatio.toFixed(2)}
      data-door-label={doorBanner?.label ?? ''}
      data-door-delta={doorBanner ? doorBanner.delta.toFixed(2) : ''}
    >
      <div className="gmi-demo__head">
        <p className="kicker">DÉMO — LE FANTÔME AVANCE OU RETARDE</p>
        <h3 className="subhead" id="mirror-demo-title">
          LE MÊME PARCOURS, À DEUX VITESSES
        </h3>
      </div>

      <div className={`gmi-demo__hud is-${cls}${duel ? ' is-duel' : ''}`} data-mirror-demo-hud data-cls={cls} aria-live="off">
        <span className="gmi-demo__hud-main" id="mirror-demo-status" style={{ color: MIRROR_STATE_COLORS[cls] }}>
          {hudText}
        </span>
        {duel ? (
          <div
            className="gmi-duel"
            data-demo-duel
            data-cls={barCls}
            role="img"
            aria-label={mirrorDuelBarLabel(snap.delta, hidden, snap.offPath)}
          >
            <div className="gmi-duel__track">
              <i className="gmi-duel__fill" style={{ left: `${barLeft.toFixed(2)}%`, width: `${barHalf.toFixed(2)}%`, background: barColor }} />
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
        ) : null}
        <span className="gmi-demo__hud-sub">
          <span>TEMPS JOUÉ {fr(snap.elapsed)}&nbsp;S</span> ·{' '}
          <span>FANTÔME AU MÊME POINT {fr(ghostTime)}&nbsp;S</span> ·{' '}
          <span>
            ÉCART {snap.delta >= 0 ? '+' : '−'}
            {fr(Math.abs(snap.delta))}&nbsp;S
          </span>
        </span>
        <span
          className={`gmi-demo__door${doorBanner ? ' is-on' : ''}`}
          data-demo-door
          data-cls={doorBanner?.cls ?? ''}
          style={doorBanner ? { color: doorBanner.color } : undefined}
        >
          {doorBanner ? doorBanner.text : `◆ ${MIRROR_DEMO_DOORS.length} PORTES : L’ÉCART S’AFFICHE À CHAQUE FRANCHISSEMENT`}
        </span>
      </div>

      <svg
        className="gmi-demo__stage"
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        role="img"
        aria-labelledby="mirror-demo-title"
        aria-describedby="mirror-demo-status"
      >
        <defs>
          <linearGradient id="gmi-lane" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1418" />
            <stop offset="100%" stopColor="#120d0b" />
          </linearGradient>
        </defs>
        <rect x={LANE.left} y={LANE.top} width={LANE.width} height={LANE.height} fill="url(#gmi-lane)" className="gmi-demo__lane" />
        {[8, 16, 24, 32, 40, 48].map((meter) => (
          <line
            key={`x-${meter}`}
            x1={scaleX(meter)}
            x2={scaleX(meter)}
            y1={LANE.top + 2}
            y2={LANE.top + LANE.height - 2}
            className="gmi-demo__grid"
          />
        ))}
        {[-3, 0, 3].map((lane) => (
          <line
            key={`z-${lane}`}
            x1={LANE.left + 2}
            x2={LANE.left + LANE.width - 2}
            y1={scaleY(lane)}
            y2={scaleY(lane)}
            className="gmi-demo__grid"
          />
        ))}
        <line x1={startX} x2={startX} y1={LANE.top + 6} y2={LANE.top + LANE.height - 6} className="gmi-demo__line" />
        <line x1={endX} x2={endX} y1={LANE.top + 6} y2={LANE.top + LANE.height - 6} className="gmi-demo__line" />
        {MIRROR_DEMO_DOORS.map((door, index) => (
          <g key={door.label} data-demo-door-marker>
            <line
              x1={scaleX(door.x)}
              x2={scaleX(door.x)}
              y1={LANE.top + 10}
              y2={LANE.top + LANE.height - 10}
              stroke={doorBanner?.label === door.label ? MIRROR_RIVAL_COLORS.ring : '#ffd24a'}
              strokeWidth={doorBanner?.label === door.label ? 2.2 : 1.2}
              strokeDasharray="5 3"
              opacity="0.8"
            />
            <text x={scaleX(door.x) + 4} y={LANE.top + LANE.height - 8 - (index % 2) * 11} className="gmi-demo__tag" fill="#ffd24a">
              {door.label} · {fr(door.time)} S
            </text>
          </g>
        ))}
        <text x={startX + 4} y={LANE.top + 14} className="gmi-demo__tag" fill="#b9a48f">
          DÉPART
        </text>
        <text x={endX - 4} y={LANE.top + 14} className="gmi-demo__tag" fill="#b9a48f" textAnchor="end">
          ARRIVÉE
        </text>
        <polyline points={pathPoints} className="gmi-demo__path" />

        <g transform={`translate(${gx.toFixed(1)} ${gy.toFixed(1)})`} opacity={hidden ? 0 : 1} data-marker="ghost">
          <ellipse cx="0" cy="0" rx="15" ry="5.2" fill="none" stroke={palette.ring} strokeWidth="1.4" opacity="0.7" />
          <rect x="-5.2" y="-11" width="3.6" height="11" rx="1" fill={palette.body} opacity="0.5" />
          <rect x="1.6" y="-11" width="3.6" height="11" rx="1" fill={palette.body} opacity="0.5" />
          <path
            d="M -8 -9 Q -9.5 -20 -4 -25 L 4 -25 Q 9.5 -20 8 -9 Z"
            fill={palette.body}
            fillOpacity="0.34"
            stroke={palette.head}
            strokeWidth="0.9"
          />
          <circle cx="0" cy="-31" r="6.2" fill={palette.head} fillOpacity="0.5" stroke={palette.head} strokeWidth="0.9" />
          <rect x="-4" y="-33" width="8" height="2.2" rx="1" fill={palette.visor} opacity="0.95" />
          <rect x="6" y="-21" width="13" height="3.2" rx="0.8" fill={ghostColor} opacity="0.9" transform="rotate(6 6 -21)" />
          <circle cx="21" cy="-17.6" r="3.4" fill="#ffe8a0" opacity={ghostFiring ? 0.95 : 0} />
          <text x="0" y="-41" textAnchor="middle" className="gmi-demo__tag" fill={palette.body}>
            {ghostTag}
          </text>
        </g>

        <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)})`} data-marker="player">
          <ellipse cx="0" cy="0" rx="15" ry="5.2" fill="none" stroke="#ff6a4a" strokeWidth="1.4" opacity="0.8" />
          <rect x="-5.2" y="-11" width="3.6" height="11" rx="1" fill="#f0e6d2" opacity="0.6" />
          <rect x="1.6" y="-11" width="3.6" height="11" rx="1" fill="#f0e6d2" opacity="0.6" />
          <path
            d="M -8 -9 Q -9.5 -20 -4 -25 L 4 -25 Q 9.5 -20 8 -9 Z"
            fill="#f0e6d2"
            fillOpacity="0.42"
            stroke="#fff4e2"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="-31" r="6.2" fill="#fff4e2" fillOpacity="0.62" stroke="#fff4e2" strokeWidth="0.9" />
          <rect x="-4" y="-33" width="8" height="2.2" rx="1" fill="#1a1110" opacity="0.9" />
          <text x="0" y="18" textAnchor="middle" className="gmi-demo__tag" fill="#fff4e2">
            TOI
          </text>
        </g>
      </svg>

      <div className="gmi-demo__legend">
        <span>
          <i className="gmi-demo__dot is-ghost" style={{ background: palette.ring }} aria-hidden="true" />{' '}
          {duel ? 'RIVAL : fantôme du meilleur temps (DUEL, barre ±3 s)' : 'FANTÔME : meilleur temps enregistré (20 éch./s)'}
        </span>
        <span>
          <i className="gmi-demo__dot is-player" aria-hidden="true" /> TOI : run en cours
        </span>
        <span data-demo-family>
          <i className="gmi-demo__dot" style={{ background: ghostColor }} aria-hidden="true" /> ARME DU FANTÔME : {ghostFamily}
        </span>
      </div>

      <div className="gmi-demo__chips" aria-label="Actions du fantôme à cet instant">
        <span className="gmi-demo__chips-label">ACTIONS DU FANTÔME</span>
        {ghostActions.length === 0 ? (
          <span className="gmi-demo__chip">COURSE</span>
        ) : (
          ghostActions.map((action) => (
            <span key={action.id} className="gmi-demo__chip is-on" data-action-bit={action.bit}>
              {action.label}
            </span>
          ))
        )}
      </div>

      <div className="gmi-demo__controls">
        <div className="gmi-demo__paces" role="group" aria-label="Ta vitesse par rapport au fantôme">
          {MIRROR_DEMO_PACES.map((item) => (
            <button
              key={item.id}
              type="button"
              id={`mirror-pace-${item.id}`}
              className={paceId === item.id ? 'is-active' : ''}
              aria-pressed={paceId === item.id}
              onClick={() => choosePace(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="gmi-demo__buttons">
          <button type="button" id="mirror-duel-toggle" aria-pressed={duel} onClick={toggleDuel} className={duel ? 'is-duel' : ''}>
            {mirrorDuelOptionLabel(duel, 'normal')}
          </button>
          <button type="button" id="mirror-toggle-ghost" aria-pressed={hidden} onClick={toggleHidden}>
            {hidden ? 'AFFICHER LE FANTÔME (H)' : 'MASQUER LE FANTÔME (H)'}
          </button>
          <button type="button" id="mirror-play" aria-pressed={running} onClick={togglePlay}>
            {running ? 'PAUSE' : 'LIRE'}
          </button>
          <button type="button" id="mirror-restart" onClick={restart}>
            RECOMMENCER
          </button>
        </div>
        <p className="gmi-demo__hint">
          {pace.note}{' '}
          {hidden
            ? `Fantôme masqué : le HUD affiche « ${duel ? MIRROR_LABELS.rivalHidden : MIRROR_LABELS.hudHidden} »${
                duel ? ' (la barre du duel reste affichée)' : ''
              }, comme avec H en jeu.`
            : 'Le fantôme est visible : le HUD compare ta position à la sienne, en secondes.'}{' '}
          {duel
            ? 'DUEL activé : le fantôme devient un rival orange, la barre ±3 s suit l’écart et le bandeau de porte montre l’avance ou le retard au franchissement.'
            : 'Active le DUEL pour voir la barre ±3 s et le rival orange ; les portes de démo montrent l’écart à chaque franchissement.'}{' '}
          {reduced ? 'Mouvement réduit actif : la démo démarre en pause, LIRE la lance.' : ''} La touche H fonctionne aussi quand cette démo est à l’écran.
        </p>
      </div>
    </div>
  );
}
