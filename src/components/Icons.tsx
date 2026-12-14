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
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (type === 'revolver') {
    return (
      <svg {...common}>
        <path d="M30 26h58l8 6v6H40l-10 8v-8h-6z" />
        <path d="M38 38l-6 14 10 2 10-12" />
        <circle cx="52" cy="31" r="6" />
        <circle cx="58" cy="31" r="1.6" fill="currentColor" />
        <path d="M92 26v-6h10v8" />
      </svg>
    );
  }
  if (type === 'shotgun') {
    return (
      <svg {...common}>
        <path d="M14 34h20l8-6h54v8H46l-8 8H14z" />
        <path d="M44 42v12h14l8-10" />
        <path d="M72 42h26" />
        <circle cx="52" cy="45" r="2" />
      </svg>
    );
  }
  if (type === 'nailgun') {
    return (
      <svg {...common}>
        <path d="M22 24h48l10 8H30z" />
        <path d="M32 32v14l8 4h16l-4-18" />
        <path d="M78 32h22M86 26v10" />
        <path d="M96 22l8 4-8 4" />
      </svg>
    );
  }
  if (type === 'railcannon') {
    return (
      <svg {...common}>
        <path d="M12 28h84l12 4-12 4H20z" />
        <path d="M28 36v12h16l4-10" />
        <circle cx="40" cy="20" r="8" />
        <path d="M72 28v14M80 28v14M88 28v14" />
      </svg>
    );
  }
  if (type === 'rocket') {
    return (
      <svg {...common}>
        <path d="M26 24h54l18 7-18 7H26z" />
        <path d="M26 24l-8 8 8 6" />
        <path d="M22 38v10h10" />
        <path d="M62 24V18h10v6M62 38v6h10v-6" />
      </svg>
    );
  }
  if (type === 'arm') {
    return (
      <svg {...common}>
        <path d="M36 14v16l-8 8v12l10 6h30l8-10V34l-8-8H56V14" />
        <path d="M44 30h26v12H44z" />
        <path d="M36 44h30" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M22 30h56l16-8v10l-12 6H30z" />
      <path d="M38 38v12h12l8-12" />
      <circle cx="42" cy="20" r="5" />
      <path d="M82 18l8 8M90 18l-8 8" />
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
  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 12v12l8 6" />
      <path d="M24 4v4M24 40v4" />
    </svg>
  );
}
