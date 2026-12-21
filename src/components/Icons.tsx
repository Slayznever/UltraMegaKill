interface IconProps {
  className?: string;
}

export function BrandSigil({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      <path d="M24 3v42M3 24h42" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <path d="M24 12l7 12-7 12-7-12 7-12z" stroke="currentColor" strokeWidth="1" />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function WeaponIcon({ type, className }: IconProps & { type: string }) {
  const common = {
    className,
    viewBox: '0 0 120 60',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (type === 'revolver') {
    return (
      <svg {...common}>
        <path d="M16 27h64l10 4v8H44l-9 7H16z" fill="currentColor" fillOpacity="0.08" />
        <path d="M16 27h64l10 4v8H44l-9 7H16z" />
        <path d="M43 39l-7 15 12 2 9-14" />
        <circle cx="58" cy="32" r="7" />
        <circle cx="58" cy="32" r="2" fill="currentColor" />
        <path d="M88 27v-5h8v7M24 27v-3h10v3M72 27v-3h8v3" />
      </svg>
    );
  }
  if (type === 'shotgun') {
    return (
      <svg {...common}>
        <path d="M8 32h24l8-6h62v9H42l-8 8H8z" fill="currentColor" fillOpacity="0.08" />
        <path d="M8 32h24l8-6h62v9H42l-8 8H8z" />
        <path d="M40 43v10h16l8-10" />
        <path d="M64 43h34M70 35h20" />
        <circle cx="48" cy="47" r="2" fill="currentColor" />
        <path d="M16 32v-4h12v4" />
      </svg>
    );
  }
  if (type === 'nailgun') {
    return (
      <svg {...common}>
        <path d="M18 24h48l12 7v8H30l-12 7z" fill="currentColor" fillOpacity="0.08" />
        <path d="M18 24h48l12 7v8H30l-12 7z" />
        <path d="M30 39v13l9 4h20l-5-17" />
        <path d="M78 31h26M86 25v12M96 25v12M106 25v12" />
        <circle cx="42" cy="31" r="5" />
        <path d="M38 31h8M42 27v8" />
      </svg>
    );
  }
  if (type === 'railcannon') {
    return (
      <svg {...common}>
        <path d="M8 29h78l14 4-14 5H18z" fill="currentColor" fillOpacity="0.08" />
        <path d="M8 29h78l14 4-14 5H18z" />
        <path d="M22 38v12h18l5-11" />
        <path d="M54 22h26v7H54zM58 18h18v4H58z" />
        <path d="M70 29v13M78 29v13M86 29v13" />
        <circle cx="34" cy="22" r="6" />
        <path d="M34 16v12M28 22h12" />
      </svg>
    );
  }
  if (type === 'rocket') {
    return (
      <svg {...common}>
        <path d="M14 25h62l20 5-20 6H14z" fill="currentColor" fillOpacity="0.08" />
        <path d="M14 25h62l20 5-20 6H14z" />
        <path d="M14 25l-8 5 8 6" />
        <path d="M18 36v10h12l4-10" />
        <path d="M58 25v-7h12v7M58 36v7h12v-7" />
        <path d="M84 30h10M88 26v8" />
      </svg>
    );
  }
  if (type === 'arm') {
    return (
      <svg {...common}>
        <path d="M28 12v18l-8 8v14l10 6h30l10-10V32l-10-8H54V12" fill="currentColor" fillOpacity="0.08" />
        <path d="M28 12v18l-8 8v14l10 6h30l10-10V32l-10-8H54V12" />
        <path d="M38 32h28v14H38z" />
        <path d="M38 46h28M44 32v14M52 32v14M60 32v14" />
        <circle cx="40" cy="18" r="4" />
        <path d="M36 18h8M40 14v8" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 30h52l10-8h20v10l-12 6H30z" fill="currentColor" fillOpacity="0.08" />
      <path d="M12 30h52l10-8h20v10l-12 6H30z" />
      <path d="M30 38v12h14l6-12" />
      <circle cx="44" cy="20" r="8" />
      <path d="M44 12v16M36 20h16" />
      <path d="M82 18l10 10M92 18L82 28" />
    </svg>
  );
}

type SpriteKind = 'husk' | 'demon' | 'machine' | 'angel' | 'boss';
type EyeKind = 'one' | 'two' | 'many' | 'none';

interface SpriteDef {
  kind: SpriteKind;
  body: string;
  dark: string;
  accent: string;
  eye: string;
  eyes: EyeKind;
  horns?: boolean;
  halo?: boolean;
  wings?: boolean;
  gun?: boolean;
  shield?: boolean;
  saw?: boolean;
  crown?: boolean;
  mask?: boolean;
}

const ENEMY_SPRITES: Record<string, SpriteDef> = {
  filth: { kind: 'husk', body: '#8a4a3a', dark: '#4a241c', accent: '#c86a4a', eye: '#ffd0a0', eyes: 'two' },
  stray: { kind: 'husk', body: '#6a7078', dark: '#343a40', accent: '#9aa0aa', eye: '#ff7a3a', eyes: 'one', gun: true },
  schism: { kind: 'husk', body: '#7a4a3a', dark: '#3a2018', accent: '#d8a050', eye: '#ffe27a', eyes: 'two', horns: true },
  soldier: { kind: 'husk', body: '#5a5a50', dark: '#2a2a24', accent: '#b0a070', eye: '#ff5030', eyes: 'two', gun: true },
  ferryman: { kind: 'husk', body: '#3a4a50', dark: '#1a2428', accent: '#70a0b0', eye: '#a0e0ff', eyes: 'one', horns: true },
  idol: { kind: 'demon', body: '#b0a090', dark: '#5a5048', accent: '#e0d0b0', eye: '#ff2010', eyes: 'many', halo: true },
  mannequin: { kind: 'demon', body: '#c8b8a8', dark: '#6a5a50', accent: '#e8d8c8', eye: '#ff6a30', eyes: 'two', mask: true },
  gutterman: { kind: 'machine', body: '#5a6a50', dark: '#2a3428', accent: '#90a070', eye: '#ff3020', eyes: 'one', shield: true, gun: true },
  guttertank: { kind: 'machine', body: '#6a5a40', dark: '#342a1c', accent: '#c09050', eye: '#ffb020', eyes: 'two', gun: true, shield: true },
  'malicious-face': { kind: 'demon', body: '#b8a890', dark: '#5a4a3a', accent: '#ff7a48', eye: '#ff3a20', eyes: 'many', horns: true },
  cerberus: { kind: 'demon', body: '#7a4a38', dark: '#3a2018', accent: '#d08050', eye: '#ffd040', eyes: 'two', horns: true },
  'hideous-mass': { kind: 'demon', body: '#8a5a48', dark: '#4a2a20', accent: '#c08060', eye: '#ff4020', eyes: 'many', horns: true },
  sentry: { kind: 'machine', body: '#4a5a60', dark: '#202a2e', accent: '#80c0d0', eye: '#ff3020', eyes: 'one', gun: true },
  swordsmachine: { kind: 'machine', body: '#6a6a70', dark: '#303034', accent: '#c0c0d0', eye: '#ff5030', eyes: 'two', saw: true, gun: true },
  mindflayer: { kind: 'machine', body: '#5a4a6a', dark: '#2a2034', accent: '#b090d0', eye: '#ff40a0', eyes: 'many', halo: true },
  drone: { kind: 'machine', body: '#4a5a50', dark: '#202a24', accent: '#80c080', eye: '#ff3020', eyes: 'one', wings: true },
  streetcleaner: { kind: 'machine', body: '#4a5a40', dark: '#202a1c', accent: '#80a060', eye: '#ffb020', eyes: 'two', gun: true },
  v2: { kind: 'machine', body: '#7a7a80', dark: '#343438', accent: '#c0c0c8', eye: '#ff3020', eyes: 'two', gun: true, saw: true },
  virtue: { kind: 'angel', body: '#c8c0b0', dark: '#6a6050', accent: '#e8e0c0', eye: '#ffd040', eyes: 'one', halo: true, wings: true },
  providence: { kind: 'angel', body: '#b0b8c8', dark: '#505868', accent: '#d0d8e8', eye: '#80c0ff', eyes: 'two', halo: true, wings: true },
  power: { kind: 'angel', body: '#c0b0a0', dark: '#605040', accent: '#e0c080', eye: '#ff8020', eyes: 'two', halo: true, wings: true, crown: true },
  gabriel: { kind: 'angel', body: '#d8cdb4', dark: '#6a6050', accent: '#ffe0a0', eye: '#ff3020', eyes: 'two', halo: true, wings: true, crown: true, mask: true },
  leviathan: { kind: 'boss', body: '#7a3a30', dark: '#3a1814', accent: '#c05040', eye: '#ffd040', eyes: 'many', horns: true },
  'minos-prime': { kind: 'boss', body: '#8a7a60', dark: '#40382a', accent: '#d0b080', eye: '#ff3020', eyes: 'two', horns: true, crown: true },
};

function EnemyEyes({ eyes, color, y }: { eyes: EyeKind; color: string; y: number }) {
  if (eyes === 'none') return null;
  if (eyes === 'one') return <rect x="30" y={y} width="4" height="3" fill={color} />;
  if (eyes === 'many') {
    return (
      <g fill={color}>
        <rect x="25" y={y} width="2" height="2" />
        <rect x="29" y={y - 2} width="2" height="2" />
        <rect x="33" y={y} width="2" height="2" />
        <rect x="37" y={y - 2} width="2" height="2" />
        <rect x="31" y={y + 4} width="2" height="2" />
      </g>
    );
  }
  return (
    <g fill={color}>
      <rect x="27" y={y} width="3" height="3" />
      <rect x="34" y={y} width="3" height="3" />
    </g>
  );
}

export function EnemySprite({ id, className }: IconProps & { id: string }) {
  const s = ENEMY_SPRITES[id] ?? ENEMY_SPRITES.filth!;
  const eyeY = s.kind === 'boss' ? 18 : s.kind === 'machine' ? 20 : 22;
  return (
    <svg
      className={className}
      viewBox="0 0 64 80"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {s.wings ? (
        <g fill={s.dark} opacity="0.9">
          <path d="M18 30L4 18l4 18-8 8 18-2z" />
          <path d="M46 30l14-12-4 18 8 8-18-2z" />
        </g>
      ) : null}
      {s.halo ? <ellipse cx="32" cy="10" rx="12" ry="3" stroke={s.accent} strokeWidth="2" /> : null}
      {s.kind === 'husk' ? (
        <g>
          <rect x="22" y="58" width="8" height="16" fill={s.dark} />
          <rect x="34" y="58" width="8" height="16" fill={s.dark} />
          <rect x="20" y="30" width="24" height="30" fill={s.body} />
          <rect x="10" y="34" width="7" height="24" fill={s.dark} />
          <rect x="47" y="34" width="7" height="24" fill={s.dark} />
          <rect x="24" y="18" width="16" height="14" fill={s.body} />
          <rect x="24" y="18" width="16" height="4" fill={s.accent} />
        </g>
      ) : null}
      {s.kind === 'demon' ? (
        <g>
          <rect x="18" y="30" width="28" height="32" fill={s.body} />
          <rect x="22" y="18" width="20" height="16" fill={s.body} />
          <rect x="8" y="36" width="8" height="18" fill={s.dark} />
          <rect x="48" y="36" width="8" height="18" fill={s.dark} />
          <rect x="20" y="62" width="8" height="10" fill={s.dark} />
          <rect x="36" y="62" width="8" height="10" fill={s.dark} />
          <rect x="18" y="30" width="28" height="4" fill={s.accent} />
        </g>
      ) : null}
      {s.kind === 'machine' ? (
        <g>
          <rect x="16" y="28" width="32" height="28" fill={s.body} />
          <rect x="22" y="16" width="20" height="12" fill={s.body} />
          <rect x="20" y="56" width="8" height="18" fill={s.dark} />
          <rect x="36" y="56" width="8" height="18" fill={s.dark} />
          <rect x="48" y="34" width="12" height="6" fill={s.dark} />
          <rect x="16" y="28" width="32" height="4" fill={s.accent} />
        </g>
      ) : null}
      {s.kind === 'angel' ? (
        <g>
          <path d="M22 30h20l4 38H18z" fill={s.body} />
          <rect x="26" y="16" width="12" height="12" fill={s.body} />
          <rect x="24" y="28" width="16" height="4" fill={s.accent} />
          <rect x="20" y="68" width="24" height="4" fill={s.dark} />
        </g>
      ) : null}
      {s.kind === 'boss' ? (
        <g>
          <rect x="14" y="26" width="36" height="36" fill={s.body} />
          <rect x="22" y="12" width="20" height="16" fill={s.body} />
          <rect x="10" y="34" width="6" height="24" fill={s.dark} />
          <rect x="48" y="34" width="6" height="24" fill={s.dark} />
          <rect x="18" y="62" width="10" height="12" fill={s.dark} />
          <rect x="36" y="62" width="10" height="12" fill={s.dark} />
          <rect x="14" y="26" width="36" height="5" fill={s.accent} />
        </g>
      ) : null}
      <EnemyEyes eyes={s.eyes} color={s.eye} y={eyeY} />
      {s.horns ? (
        <g fill={s.accent}>
          <path d="M24 18l-6-10 10 6z" />
          <path d="M40 18l6-10-10 6z" />
        </g>
      ) : null}
      {s.crown ? <path d="M22 12l4-8 6 6 6-6 4 8z" fill={s.accent} /> : null}
      {s.mask ? (
        <g>
          <rect x="26" y="20" width="12" height="8" fill={s.dark} />
          <rect x="28" y="22" width="3" height="2" fill={s.eye} />
          <rect x="34" y="22" width="3" height="2" fill={s.eye} />
        </g>
      ) : null}
      {s.gun ? (
        <g fill={s.dark}>
          <rect x="48" y="34" width="14" height="5" />
          <rect x="56" y="39" width="4" height="8" />
        </g>
      ) : null}
      {s.shield ? <path d="M8 30h10v24H8z" fill={s.accent} opacity="0.7" /> : null}
      {s.saw ? (
        <g stroke={s.accent} strokeWidth="2">
          <circle cx="54" cy="46" r="7" strokeWidth="3" />
          <path d="M54 37v-4M54 55v4M45 46h-4M63 46h4" />
        </g>
      ) : null}
    </svg>
  );
}

export function TimelineIcon({ type, className }: IconProps & { type: string }) {
  const common = {
    className,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    'aria-hidden': true,
  };
  if (type === 'humanity') {
    return (
      <svg {...common}>
        <path d="M24 6v36M10 18h28" />
        <circle cx="24" cy="12" r="3" />
        <path d="M16 34h16l4 8H12z" />
      </svg>
    );
  }
  if (type === 'god') {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="12" />
        <path d="M24 4v6M24 38v6M4 24h6M38 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4" />
      </svg>
    );
  }
  if (type === 'death') {
    return (
      <svg {...common}>
        <path d="M14 38V22a10 10 0 0120 0v16l-4-4-4 4-4-4-4 4z" />
        <circle cx="20" cy="20" r="1.6" fill="currentColor" />
        <circle cx="28" cy="20" r="1.6" fill="currentColor" />
        <path d="M20 28h8M36 10l4 4" />
      </svg>
    );
  }
  if (type === 'descent') {
    return (
      <svg {...common}>
        <path d="M16 6h16v20l6 6-6 6v4H16v-4l-6-6 6-6z" />
        <path d="M24 12v20M20 28l4 4 4-4" />
      </svg>
    );
  }
  if (type === 'duel') {
    return (
      <svg {...common}>
        <path d="M10 12l26 26M38 12L12 38" />
        <path d="M8 34l6-6M34 40l6-6M40 34l-6-6" />
      </svg>
    );
  }
  if (type === 'betrayal') {
    return (
      <svg {...common}>
        <path d="M24 6l12 7v12c0 8-5 13-12 17-7-4-12-9-12-17V13z" />
        <path d="M18 24l6 6 8-12" />
      </svg>
    );
  }
  if (type === 'crown') {
    return (
      <svg {...common}>
        <path d="M8 34h32l-2-18-9 7-5-11-5 11-9-7z" />
        <path d="M10 40h28" />
      </svg>
    );
  }
  if (type === 'prime') {
    return (
      <svg {...common}>
        <path d="M24 5c6 8 12 12 12 22a12 12 0 01-24 0c0-5 2-8 5-11 0 4 2 6 4 7-1-6 1-12 3-18z" />
        <path d="M24 42v-8" />
      </svg>
    );
  }
  if (type === 'mirror') {
    return (
      <svg {...common}>
        <ellipse cx="24" cy="18" rx="10" ry="13" />
        <path d="M24 31v9M15 42h18" />
        <path d="M20 12l8 12M28 12l-8 12" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 12v12l8 6" />
      <path d="M24 4v4M24 40v4" />
    </svg>
  );
}
