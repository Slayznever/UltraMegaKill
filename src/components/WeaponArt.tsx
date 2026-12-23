import { useId } from 'react';

const ACCENTS: Record<string, string> = {
  blue: '#6ab8f2',
  green: '#86d873',
  red: '#ff5d5d',
  copper: '#e0904a',
};

export function accentFor(color: string) {
  return ACCENTS[color] ?? ACCENTS.red;
}

interface WeaponArtProps {
  type: string;
  variantId?: string;
  color?: string;
  className?: string;
}

/**
 * Side-view technical art for the arsenal.
 * The revolver, shotgun and nailgun follow the 3D viewmodels of the
 * linked web simulator: long barrel + cylinder + red sight, under-barrel
 * pump + stock, boxy body + drum + glowing rail.
 */
export function WeaponArt({ type, variantId = '', color = 'red', className }: WeaponArtProps) {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, '');
  const accent = accentFor(color);
  const alt = type === 'alt';
  const base = alt
    ? variantId === 'slab'
      ? 'revolver'
      : variantId === 'jackhammer'
        ? 'shotgun'
        : 'nailgun'
    : type;

  const S = `url(#${uid}s)`;
  const D = `url(#${uid}d)`;
  const P = `url(#${uid}p)`;
  const W = `url(#${uid}w)`;
  const BRASS = `url(#${uid}b)`;
  const GLOW = `url(#${uid}g)`;
  const HATCH = `url(#${uid}h)`;

  const sawTeeth = (() => {
    const pts: string[] = [];
    const n = 30;
    for (let i = 0; i < n; i += 1) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 0.55) / n) * Math.PI * 2;
      pts.push(`${(Math.cos(a0) * 66).toFixed(1)},${(Math.sin(a0) * 66).toFixed(1)}`);
      pts.push(`${(Math.cos(a1) * 52).toFixed(1)},${(Math.sin(a1) * 52).toFixed(1)}`);
    }
    return `M${pts.join(' L')} Z`;
  })();

  const revolver = () => {
    const isSlab = alt;
    const scope = variantId === 'sharpshooter';
    const coin = variantId === 'marksman';
    const piercer = variantId === 'piercer' || (!alt && !scope && !coin);
    return (
      <g>
        <circle cx="596" cy="150" r="58" fill={GLOW} />
        <path d="M196 178 L232 180 L208 286 Q182 292 154 278 Z" fill={P} stroke="#090807" strokeWidth="2" />
        <path d="M198 184 L226 186 L214 240 L176 234 Z" fill={W} opacity="0.85" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={186 + i * 5} y1={206 + i * 11} x2={210 + i * 5} y2={202 + i * 11} stroke="#d8c5aa" strokeWidth="1" opacity="0.35" />
        ))}
        <circle cx="192" cy="256" r="8" fill={BRASS} stroke="#3b2a10" />
        <rect x="310" y="166" width={isSlab ? 190 : 178} height="9" rx="4" fill={D} stroke="#090807" />
        <rect x="478" y="166" width="18" height="9" rx="2" fill={S} />
        <rect x="300" y={isSlab ? 126 : 136} width={isSlab ? 248 : 250} height={isSlab ? 38 : 26} rx="3" fill={S} stroke="#090807" strokeWidth="1.6" />
        <rect x="302" y={isSlab ? 129 : 139} width={isSlab ? 240 : 242} height="5" fill="#ffffff" opacity="0.35" />
        <rect x="300" y="156" width="226" height="6" fill={D} opacity="0.8" />
        {isSlab ? <rect x="332" y="132" width="190" height="26" fill={HATCH} opacity="0.55" stroke="#090807" /> : null}
        <path d="M548 128 H600 L612 140 V164 L600 176 H548 Z" fill={D} stroke="#090807" strokeWidth="1.6" />
        {[556, 570, 584].map((x) => (
          <rect key={x} x={x} y="143" width="9" height="18" rx="2" fill="#070606" />
        ))}
        <rect x="548" y="128" width="6" height="48" fill={S} />
        <path d="M300 136 L326 122 H524 L548 136 Z" fill={S} opacity="0.85" stroke="#090807" />
        <circle cx="543" cy="108" r="18" fill="#ff4a36" opacity="0.2" />
        <path d="M532 122 L538 102 H548 L554 122 Z" fill={D} />
        <rect x="538" y="104" width="10" height="9" rx="1.5" fill="#ff4a36" />
        <rect x="540" y="106" width="6" height="4" rx="1" fill="#ffd2b0" opacity="0.85" />
        <rect x="206" y="118" width="22" height="9" rx="1" fill={D} />
        <rect x="212" y="120" width="4" height="5" fill={accent} />
        <rect x="190" y="132" width="116" height="48" rx="4" fill={S} stroke="#090807" strokeWidth="1.6" />
        <path d="M196 138 H300 V146 H196 Z" fill="#ffffff" opacity="0.28" />
        <path d="M204 170 H282" stroke="#090807" strokeWidth="1.2" opacity="0.7" />
        <circle cx="292" cy="140" r="3" fill={D} />
        <circle cx="204" cy="170" r="3" fill={D} />
        <circle cx="236" cy="158" r={isSlab ? 45 : 40} fill={D} stroke="#090807" strokeWidth="2.4" />
        <circle cx="236" cy="158" r={isSlab ? 38 : 33} fill={S} opacity="0.95" stroke="#090807" />
        <circle cx="236" cy="158" r="9" fill={D} stroke="#090807" />
        <circle cx="236" cy="158" r="3.5" fill={S} />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const x = 236 + Math.cos((a * Math.PI) / 180) * 22;
          const y = 158 + Math.sin((a * Math.PI) / 180) * 22;
          return <circle key={a} cx={x.toFixed(1)} cy={y.toFixed(1)} r="5" fill="#070606" stroke="#000" />;
        })}
        <path d="M202 132 L188 110 L174 112 L186 130 L196 146 Z" fill={S} stroke="#090807" />
        <path d="M236 194 C240 226 282 226 288 198" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" />
        <path d="M236 194 C240 226 282 226 288 198" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
        <path d="M258 194 Q254 210 244 216" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
        {piercer && !isSlab ? (
          <>
            <rect x="352" y="132" width="10" height="34" rx="2" fill={accent} opacity="0.85" />
            <rect x="478" y="132" width="10" height="34" rx="2" fill={accent} opacity="0.85" />
            <path d="M470 136 H482" stroke={accent} strokeWidth="2" />
          </>
        ) : null}
        {coin ? (
          <>
            <path d="M320 170 H500" stroke={S} strokeWidth="5" strokeLinecap="round" />
            <circle cx="366" cy="92" r="20" fill={GLOW} />
            <circle cx="366" cy="92" r="15" fill={BRASS} stroke="#3b2a10" strokeWidth="2" />
            <circle cx="366" cy="92" r="10" fill="none" stroke="#fff3c4" strokeWidth="1.2" opacity="0.7" />
            <path d="M366 84 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1z" fill="#fff3c4" opacity="0.85" />
            <path d="M330 104 Q344 112 352 108 M386 78 Q396 72 408 74" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.6" />
          </>
        ) : null}
        {scope ? (
          <>
            <rect x="226" y="90" width="168" height="20" rx="10" fill={D} stroke="#090807" strokeWidth="1.6" />
            <rect x="242" y="94" width="136" height="5" rx="2" fill="#ffffff" opacity="0.22" />
            <circle cx="228" cy="100" r="11" fill={S} stroke="#090807" />
            <circle cx="228" cy="100" r="6" fill={accent} opacity="0.75" />
            <circle cx="392" cy="100" r="12" fill={S} stroke="#090807" />
            <circle cx="392" cy="100" r="5" fill="#0a0908" />
            <rect x="262" y="108" width="10" height="12" fill={D} />
            <rect x="348" y="108" width="10" height="12" fill={D} />
            <rect x="300" y="108" width="14" height="10" rx="2" fill={accent} opacity="0.8" />
          </>
        ) : null}
        {isSlab ? (
          <>
            <rect x="322" y="122" width="228" height="46" rx="4" fill={D} opacity="0.35" stroke="#090807" strokeWidth="2" />
            {[344, 404, 464, 520].map((x) => (
              <circle key={x} cx={x} cy="128" r="3" fill={S} />
            ))}
            <rect x="300" y="122" width="8" height="46" fill={accent} opacity="0.7" />
            <circle cx="236" cy="158" r="46" fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
          </>
        ) : null}
      </g>
    );
  };

  const shotgun = () => {
    const sawed = variantId === 'sawed-on';
    const core = variantId === 'core-eject';
    const pump = variantId === 'pump-charge';
    const jack = alt;
    return (
      <g>
        <circle cx="606" cy="150" r="54" fill={GLOW} />
        {!sawed ? (
          <>
            <path d="M58 158 L196 128 L214 190 L154 214 L100 260 L60 252 Z" fill={P} stroke="#090807" strokeWidth="2" />
            <path d="M108 176 L188 152 L196 184 L136 204 Z" fill={W} opacity="0.85" />
            <path d="M58 158 L74 154 L88 258 L60 252 Z" fill={S} opacity="0.65" stroke="#090807" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${100 + i * 16} ${190 - i * 5}) rotate(-14)`}>
                <rect x="0" y="0" width="12" height="30" rx="2" fill="#b3211e" stroke="#3a0b0a" />
                <rect x="0" y="24" width="12" height="8" rx="1" fill={BRASS} />
              </g>
            ))}
          </>
        ) : (
          <>
            <path d="M196 180 L236 176 L212 280 Q182 286 156 274 Z" fill={P} stroke="#090807" strokeWidth="2" />
            <path d="M198 186 L228 184 L214 246 L176 238 Z" fill={W} opacity="0.8" />
          </>
        )}
        <rect x="310" y="134" width="286" height="22" rx="3" fill={S} stroke="#090807" strokeWidth="1.6" />
        <rect x="312" y="137" width="278" height="4" fill="#ffffff" opacity="0.35" />
        <rect x="310" y="150" width="250" height="6" fill={D} opacity="0.85" />
        <rect x="506" y="132" width="16" height="50" rx="3" fill={D} stroke="#090807" />
        <circle cx="514" cy="144" r="3" fill={S} />
        <circle cx="514" cy="170" r="3" fill={S} />
        <rect x="326" y="164" width="238" height="14" rx="7" fill={D} stroke="#090807" strokeWidth="1.4" />
        <rect x="330" y="167" width="220" height="4" rx="2" fill="#ffffff" opacity="0.2" />
        <rect x="556" y="162" width="14" height="18" rx="3" fill={S} />
        {!sawed && !jack ? (
          <>
            <rect x="384" y="124" width="108" height="10" rx="4" fill={D} stroke="#090807" />
            {[398, 420, 442, 464].map((x) => (
              <rect key={x} x={x} y="128" width="12" height="3" rx="1.5" fill="#070606" />
            ))}
          </>
        ) : null}
        <path d="M340 156 L468 156 L458 206 L352 206 Z" fill={P} stroke="#090807" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={356 + i * 14} y="162" width="5" height="38" rx="2.5" fill="#0a0908" opacity="0.75" />
        ))}
        <rect x="340" y="158" width="128" height="5" fill="#ffffff" opacity="0.16" />
        <rect x="298" y="170" width="52" height="7" rx="2" fill={S} opacity="0.8" />
        <path d="M186 128 H316 V188 H282 L268 202 H226 L212 188 H186 Z" fill={S} stroke="#090807" strokeWidth="1.8" />
        <path d="M192 134 H310 V142 H192 Z" fill="#ffffff" opacity="0.28" />
        <rect x="270" y="146" width="38" height="18" rx="2" fill="#080706" stroke="#090807" />
        <rect x="292" y="146" width="6" height="18" fill={S} opacity="0.7" />
        <circle cx="204" cy="170" r="4" fill={D} />
        <circle cx="258" cy="180" r="3" fill={D} />
        <circle cx="300" cy="180" r="3" fill={D} />
        <path d="M214 150 H260" stroke="#090807" strokeWidth="1.2" opacity="0.7" />
        <path d="M228 200 C232 232 274 232 280 204" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" />
        <path d="M228 200 C232 232 274 232 280 204" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
        <path d="M250 200 Q246 214 236 220" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
        <circle cx="588" cy="130" r="4.5" fill={accent} />
        <circle cx="588" cy="130" r="9" fill={GLOW} />
        {core ? (
          <>
            <circle cx="484" cy="148" r="30" fill={GLOW} />
            <circle cx="484" cy="148" r="15" fill={accent} stroke="#1a0808" strokeWidth="2" />
            <path d="M474 148 Q484 136 494 148 Q484 162 474 148 Z" fill="#2a0a0a" opacity="0.55" />
            <path d="M462 132 L474 140 M506 132 L494 140 M462 166 L474 156 M506 166 L494 156" stroke={accent} strokeWidth="2" opacity="0.75" />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={398 + i * 20} y="132" width="8" height="4" fill={accent} opacity="0.9" />
            ))}
          </>
        ) : null}
        {pump ? (
          <>
            <rect x="258" y="96" width="40" height="26" rx="4" fill={D} stroke="#090807" />
            <circle cx="278" cy="109" r="9" fill="#0a0908" stroke={accent} strokeWidth="2" />
            <path d="M278 109 L284 103" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <rect x="442" y="116" width="74" height="9" rx="3" fill={accent} opacity="0.9" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${456 + i * 20} 130 l8 8 l-8 8`} fill="none" stroke={accent} strokeWidth="2.5" opacity="0.7" />
            ))}
            <rect x="364" y="162" width="13" height="38" rx="2" fill={accent} opacity="0.65" />
          </>
        ) : null}
        {sawed ? (
          <>
            <rect x="462" y="184" width="162" height="18" rx="5" fill={S} stroke="#090807" strokeWidth="1.8" />
            <rect x="420" y="182" width="50" height="24" rx="5" fill={D} stroke="#090807" strokeWidth="2" />
            <circle cx="444" cy="194" r="6" fill={S} />
            <circle cx="444" cy="194" r="2.5" fill="#070606" />
            {Array.from({ length: 20 }).map((_, i) => (
              <path key={i} d={`M${468 + i * 7.8} 202 l4 9 l4 -9 z`} fill={S} stroke="#090807" strokeWidth="0.8" />
            ))}
            <path d="M528 176 v32 M540 176 v32" stroke={accent} strokeWidth="2" opacity="0.6" />
          </>
        ) : null}
        {jack ? (
          <>
            <rect x="520" y="120" width="76" height="50" rx="6" fill={D} stroke="#090807" strokeWidth="2" />
            <rect x="588" y="134" width="42" height="22" rx="4" fill={S} stroke="#090807" strokeWidth="1.5" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={596 + i * 8} y="130" width="4" height="30" fill="#0a0908" />
            ))}
            <rect x="448" y="116" width="74" height="10" rx="3" fill={accent} opacity="0.85" />
            <path d="M470 100 L520 100 M496 92 V108" stroke={S} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : null}
      </g>
    );
  };

  const nailgun = () => {
    const attractor = variantId === 'attractor';
    const overheat = variantId === 'overheat';
    const jump = variantId === 'jumpstart';
    const blade = variantId === 'sawblade';
    return (
      <g>
        <circle cx="606" cy="148" r="54" fill={GLOW} />
        <path d="M146 168 C96 156 90 100 128 78" fill="none" stroke={D} strokeWidth="10" strokeLinecap="round" />
        <path d="M146 168 C96 156 90 100 128 78" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <rect x="164" y="82" width="92" height="44" rx="4" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="172" y="90" width="76" height="28" rx="2" fill="#0a0908" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={180 + i * 14} y1="92" x2={180 + i * 14} y2="118" stroke={S} strokeWidth="2.2" opacity="0.85" />
        ))}
        <rect x="206" y="126" width="8" height="10" fill={S} />
        <path d="M146 186 L202 188 L178 288 Q150 292 126 280 Z" fill={P} stroke="#090807" strokeWidth="2" />
        <path d="M150 192 L194 194 L184 244 L146 238 Z" fill="#4a3c32" opacity="0.8" />
        <path d="M136 118 H362 L384 140 V178 L362 200 H136 Z" fill={S} stroke="#090807" strokeWidth="2" />
        <path d="M140 122 H358 L372 138 H140 Z" fill="#ffffff" opacity="0.26" />
        <rect x="172" y="130" width="168" height="7" rx="3.5" fill={accent} />
        <rect x="176" y="130" width="160" height="3" rx="1.5" fill="#ffffff" opacity="0.4" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={176 + i * 44} y="148" width="28" height="8" rx="2" fill={D} opacity="0.85" />
        ))}
        <circle cx="352" cy="172" r="4" fill={D} />
        <circle cx="158" cy="180" r="4" fill={D} />
        <rect x="380" y="136" width="222" height="9" rx="3" fill={S} stroke="#090807" />
        <rect x="380" y="152" width="222" height="9" rx="3" fill={S} stroke="#090807" />
        <rect x="380" y="146" width="222" height="5" fill="#070606" />
        {[412, 446, 480, 514, 548].map((x) => (
          <circle key={x} cx={x} cy="140" r="3" fill="#070606" />
        ))}
        {[430, 464, 498, 532].map((x) => (
          <circle key={x} cx={x} cy="156" r="3" fill="#070606" />
        ))}
        <path d="M596 124 H620 V176 H596 L586 162 V138 Z" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="600" y="134" width="8" height="32" rx="3" fill="#070606" />
        <rect x="596" y="124" width="5" height="52" fill={S} />
        <path d="M424 162 H462 L454 246 H420 Z" fill={P} stroke="#090807" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x="428" y={172 + i * 13} width="26" height="5" rx="2.5" fill="#0a0908" opacity="0.75" />
        ))}
        <circle cx="286" cy="216" r="56" fill={D} stroke="#090807" strokeWidth="2.5" />
        <circle cx="286" cy="216" r="46" fill={S} opacity="0.9" stroke="#090807" strokeWidth="1.6" />
        <circle cx="286" cy="216" r="34" fill="none" stroke="#090807" strokeWidth="1.2" opacity="0.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const x = 286 + Math.cos((a * Math.PI) / 180) * 36;
          const y = 216 + Math.sin((a * Math.PI) / 180) * 36;
          return <circle key={a} cx={x.toFixed(1)} cy={y.toFixed(1)} r="6" fill="#090807" stroke="#000" />;
        })}
        <circle cx="286" cy="216" r="14" fill={D} stroke="#090807" />
        <circle cx="286" cy="216" r="6" fill={accent} />
        <path d="M252 178 L286 194 L310 178 L326 190 L286 206 L236 190 Z" fill={D} stroke="#090807" />
        <path d="M196 204 C200 234 240 234 246 206" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" />
        <path d="M196 204 C200 234 240 234 246 206" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
        <path d="M218 204 Q214 218 204 224" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
        {attractor ? (
          <>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={540 + i * 16} cy="148" rx="7" ry="30" fill="none" stroke={accent} strokeWidth="3" opacity={0.9 - i * 0.2} />
            ))}
            <path d="M546 108 Q566 92 586 108 M552 190 Q570 206 590 190" fill="none" stroke={accent} strokeWidth="2" opacity="0.65" />
          </>
        ) : null}
        {overheat ? (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x={392 + i * 17} y="116" width="7" height="18" rx="2" fill={D} stroke="#090807" />
            ))}
            <rect x="176" y="112" width="30" height="6" rx="3" fill={accent} opacity="0.85" />
            <circle cx="222" cy="176" r="13" fill="#0a0908" stroke={accent} strokeWidth="2" />
            <path d="M222 176 L222 167 M222 176 L229 180" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${560 - i * 8} 122 q8 -10 16 0`} fill="none" stroke={accent} strokeWidth="2" opacity={0.4 + i * 0.2} />
            ))}
          </>
        ) : null}
        {jump ? (
          <>
            <rect x="152" y="188" width="54" height="26" rx="4" fill={D} stroke="#090807" strokeWidth="2" />
            <path d="M176 192 l-8 10 h7 l-4 9 12 -13 h-8 z" fill={accent} />
            <path d="M140 196 C60 210 84 282 190 286 C300 290 470 300 560 240" fill="none" stroke={accent} strokeWidth="3" opacity="0.8" />
            <path d="M556 238 l18 -4 l-8 16 z" fill={accent} />
            <circle cx="606" cy="148" r="18" fill="none" stroke={accent} strokeWidth="2" opacity="0.7" />
          </>
        ) : null}
        {blade ? (
          <>
            <circle cx="490" cy="212" r="72" fill={D} opacity="0.5" />
            <path d={sawTeeth} fill={S} stroke="#090807" strokeWidth="1.6" transform="translate(490 212)" />
            <circle cx="490" cy="212" r="30" fill={D} stroke="#090807" strokeWidth="2" />
            <circle cx="490" cy="212" r="12" fill={S} stroke="#090807" />
            <circle cx="490" cy="212" r="4" fill={accent} />
            <path d="M420 138 Q490 120 560 138" fill="none" stroke={accent} strokeWidth="4" opacity="0.65" />
            <path d="M452 148 L438 268 M528 148 L542 268" stroke={D} strokeWidth="6" strokeLinecap="round" />
          </>
        ) : null}
      </g>
    );
  };

  const railcannon = () => {
    const electric = variantId === 'electric';
    const screw = variantId === 'screwdriver';
    const malicious = variantId === 'malicious';
    return (
      <g>
        <circle cx="610" cy="152" r="54" fill={GLOW} />
        <path d="M70 142 H150 V226 H84 L66 206 Z" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="70" y="142" width="12" height="84" fill={S} opacity="0.55" />
        <path d="M170 186 L224 188 L202 290 Q172 296 146 282 Z" fill={P} stroke="#090807" strokeWidth="2" />
        <path d="M174 192 L216 194 L206 246 L168 238 Z" fill="#4a3c32" opacity="0.8" />
        <rect x="208" y="86" width="150" height="34" rx="10" fill={S} stroke="#090807" strokeWidth="2" />
        <rect x="214" y="91" width="138" height="6" rx="3" fill="#ffffff" opacity="0.3" />
        {[242, 282, 322].map((x) => (
          <rect key={x} x={x} y="84" width="9" height="38" rx="2" fill={D} stroke="#090807" />
        ))}
        <path d="M330 104 C352 110 356 126 346 136" fill="none" stroke={D} strokeWidth="7" strokeLinecap="round" />
        <path d="M120 128 H332 L354 150 V190 L330 208 H120 Z" fill={S} stroke="#090807" strokeWidth="2" />
        <path d="M126 133 H328 L342 148 H126 Z" fill="#ffffff" opacity="0.25" />
        <rect x="140" y="154" width="70" height="34" rx="3" fill={D} opacity="0.8" />
        {[150, 166, 182, 198].map((x) => (
          <rect key={x} x={x} y="160" width="6" height="22" rx="2" fill="#070606" />
        ))}
        <circle cx="320" cy="176" r="4" fill={D} />
        <circle cx="232" cy="196" r="3" fill={D} />
        <rect x="152" y="98" width="44" height="26" rx="4" fill={D} stroke="#090807" strokeWidth="2" />
        <circle cx="198" cy="111" r="8" fill={accent} opacity="0.85" />
        <rect x="334" y="136" width={screw ? 246 : 270} height="14" rx="3" fill={S} stroke="#090807" strokeWidth="1.5" />
        <rect x="334" y="164" width={screw ? 246 : 270} height="14" rx="3" fill={S} stroke="#090807" strokeWidth="1.5" />
        <rect x="340" y="139" width={screw ? 234 : 258} height="4" fill="#ffffff" opacity="0.3" />
        <rect x="354" y="151" width={screw ? 214 : 240} height="12" fill="#070606" />
        <path d={`M358 157 H${screw ? 560 : 590}`} stroke={accent} strokeWidth="3" strokeDasharray="28 10" opacity="0.9" />
        <circle cx="380" cy="157" r="22" fill={GLOW} opacity="0.6" />
        {[398, 452, 506, 560].map((x) => (
          <rect key={x} x={x} y="132" width="9" height="50" rx="2" fill={D} stroke="#090807" />
        ))}
        <rect x="366" y="180" width="92" height="24" rx="5" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="376" y="186" width="52" height="5" rx="2.5" fill={accent} opacity="0.8" />
        {[446, 460].map((x) => (
          <circle key={x} cx={x} cy="192" r="4" fill={S} />
        ))}
        <path d="M220 204 C224 236 266 236 272 206" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" />
        <path d="M220 204 C224 236 266 236 272 206" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
        <path d="M244 204 Q240 218 230 224" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
        {!screw ? (
          <>
            <path d="M598 124 H624 V186 H598 L586 170 V140 Z" fill={D} stroke="#090807" strokeWidth="2" />
            <rect x="604" y="134" width="9" height="42" rx="3" fill="#070606" />
          </>
        ) : null}
        {electric ? (
          <>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={430 + i * 60} cy="157" rx="12" ry="40" fill="none" stroke={accent} strokeWidth="4" opacity={0.85 - i * 0.18} />
            ))}
            <path d="M372 128 l14 18 l-12 10 l16 14 l-10 16 l18 14" fill="none" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M596 140 l-14 16 l12 12 l-14 16" fill="none" stroke={accent} strokeWidth="2.5" />
          </>
        ) : null}
        {screw ? (
          <>
            <path d="M580 142 L628 152 L634 157 L628 162 L580 172 Z" fill={S} stroke="#090807" strokeWidth="2" />
            <path d="M586 143 L594 171 M596 145 L604 169 M606 147 L614 167 M616 149 L624 165" stroke="#090807" strokeWidth="2.2" />
            <path d="M628 152 L636 157 L628 162 Z" fill={accent} />
            <ellipse cx="574" cy="157" rx="8" ry="30" fill={D} stroke="#090807" strokeWidth="2" />
          </>
        ) : null}
        {malicious ? (
          <>
            <rect x="430" y="118" width="76" height="78" rx="10" fill={D} opacity="0.92" stroke="#090807" strokeWidth="2.5" />
            <rect x="438" y="126" width="60" height="62" rx="6" fill="#070606" />
            <circle cx="468" cy="157" r="32" fill={GLOW} />
            <circle cx="468" cy="157" r="13" fill={accent} />
            <path d="M446 128 V188 M490 128 V188 M436 140 H502 M436 174 H502" stroke={S} strokeWidth="3" opacity="0.85" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={558 + i * 10} y="132" width="5" height="50" fill={accent} opacity={0.35 + i * 0.14} />
            ))}
          </>
        ) : null}
      </g>
    );
  };

  const rocket = () => {
    const freeze = variantId === 'freezeframe';
    const srs = variantId === 'srs';
    const fire = variantId === 'firestarter';
    return (
      <g>
        <circle cx="628" cy="152" r="46" fill={GLOW} />
        <path d="M112 116 L174 132 V176 L112 194 L124 154 Z" fill={D} stroke="#090807" strokeWidth="2" />
        <ellipse cx="122" cy="154" rx="10" ry="38" fill="#070606" stroke={S} strokeWidth="2" />
        <path d="M142 180 H176 V246 H150 Z" fill={P} stroke="#090807" strokeWidth="2" />
        <rect x="170" y="128" width="430" height="52" rx="14" fill={S} stroke="#090807" strokeWidth="2.2" />
        <rect x="176" y="133" width="416" height="7" rx="3.5" fill="#ffffff" opacity="0.3" />
        <rect x="176" y="166" width="416" height="9" fill={D} opacity="0.8" />
        {[250, 470].map((x) => (
          <rect key={x} x={x} y="124" width="12" height="60" rx="3" fill={D} stroke="#090807" />
        ))}
        {[290, 320, 350].map((x) => (
          <circle key={x} cx={x} cy="148" r="4" fill="#070606" />
        ))}
        <rect x="500" y="132" width="62" height="44" fill={HATCH} opacity="0.65" />
        <path d="M594 122 H614 V186 H594 L586 168 V140 Z" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="600" y="130" width="10" height="48" rx="3" fill="#070606" />
        <path d="M614 138 L636 152 L614 166 Z" fill={accent} stroke="#090807" strokeWidth="1.5" />
        <rect x="222" y="112" width="150" height="10" rx="3" fill={D} stroke="#090807" />
        <path d="M300 112 V100 H330 V112" fill="none" stroke={S} strokeWidth="4" />
        <rect x="336" y="92" width="26" height="20" rx="3" fill={D} stroke="#090807" />
        <circle cx="349" cy="102" r="5" fill={accent} opacity="0.85" />
        <path d="M528 122 V100 H542 V122 Z" fill={D} />
        <rect x="530" y="98" width="10" height="8" rx="1.5" fill={accent} />
        <path d="M296 180 H336 L326 252 H288 Z" fill={P} stroke="#090807" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="296" y={188 + i * 13} width="28" height="5" rx="2.5" fill="#0a0908" opacity="0.75" />
        ))}
        <path d="M190 180 L236 180 L214 282 Q184 288 158 276 Z" fill={P} stroke="#090807" strokeWidth="2" />
        <path d="M194 186 L228 186 L218 240 L178 232 Z" fill="#4a3c32" opacity="0.8" />
        <path d="M240 198 C244 230 282 230 288 200" fill="none" stroke={D} strokeWidth="8" strokeLinecap="round" />
        <path d="M240 198 C244 230 282 230 288 200" fill="none" stroke={S} strokeWidth="3" strokeLinecap="round" />
        <path d="M262 198 Q258 212 248 218" fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
        {freeze ? (
          <>
            <rect x="392" y="76" width="112" height="42" rx="12" fill={D} stroke="#090807" strokeWidth="2" />
            <rect x="400" y="82" width="96" height="6" rx="3" fill={accent} opacity="0.8" />
            <path d="M448 86 V110 M434 92 L462 104 M462 92 L434 104" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            {[408, 486].map((x) => (
              <rect key={x} x={x} y="72" width="8" height="50" rx="2" fill={S} />
            ))}
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${600 + i * 8} ${168 + i * 6} l6 6 l-5 7`} fill="none" stroke={accent} strokeWidth="2" opacity="0.7" />
            ))}
          </>
        ) : null}
        {srs ? (
          <>
            <path d="M270 112 V86 M242 80 Q270 58 298 80" fill="none" stroke={S} strokeWidth="4" strokeLinecap="round" />
            <circle cx="270" cy="72" r="6" fill={accent} />
            <rect x="452" y="182" width="38" height="14" rx="4" fill={D} stroke="#090807" />
            <path d="M490 189 H636" stroke={accent} strokeWidth="2.5" opacity="0.85" />
            <circle cx="632" cy="189" r="8" fill={GLOW} />
          </>
        ) : null}
        {fire ? (
          <>
            <rect x="392" y="76" width="112" height="42" rx="12" fill={D} stroke="#090807" strokeWidth="2" />
            <path d="M448 82 C436 94 442 106 448 112 C454 106 460 94 448 82 Z" fill={accent} opacity="0.9" />
            <path d="M460 92 C454 100 456 106 460 110 C464 106 466 100 460 92 Z" fill="#ffd08a" opacity="0.85" />
            {[408, 486].map((x) => (
              <rect key={x} x={x} y="72" width="8" height="50" rx="2" fill={S} />
            ))}
            <rect x="522" y="180" width="72" height="14" rx="6" fill={D} stroke="#090807" />
            <path d="M594 186 l14 4 l-14 6 z" fill={accent} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${520 - i * 16} ${200 + i * 7} q4 8 0 12`} fill="none" stroke={accent} strokeWidth="2" opacity={0.8 - i * 0.2} />
            ))}
          </>
        ) : null}
      </g>
    );
  };

  const arm = () => {
    const feedback = variantId === 'feedbacker';
    const knuckle = variantId === 'knuckleblaster';
    const whip = variantId === 'whiplash';
    return (
      <g>
        {whip ? (
          <>
            <path d="M180 126 C300 40 470 36 572 104" fill="none" stroke={accent} strokeWidth="3" opacity="0.8" />
            <path d="M566 100 l22 2 l-10 18 l-4 -12 z" fill={accent} stroke="#090807" />
          </>
        ) : null}
        <rect x="44" y="128" width="44" height="72" rx="10" fill={D} stroke="#090807" strokeWidth="2" />
        <rect x="50" y="136" width="30" height="8" rx="3" fill={S} opacity="0.6" />
        <path d="M82 124 H326 L350 144 V182 L326 204 H82 L64 176 V146 Z" fill={S} stroke="#090807" strokeWidth="2.2" />
        <path d="M88 130 H320 L338 146 H92 Z" fill="#ffffff" opacity="0.28" />
        <rect x="92" y="164" width="224" height="10" fill={D} opacity="0.75" />
        <path d="M108 186 H312" stroke="#090807" strokeWidth="1.2" opacity="0.7" />
        {[104, 146, 238, 300].map((x) => (
          <circle key={x} cx={x} cy="148" r="4" fill={D} />
        ))}
        <rect x="120" y="112" width="98" height="11" rx="5" fill={D} stroke="#090807" />
        <rect x="206" y="114" width="46" height="7" rx="3" fill={S} />
        <rect x="150" y="196" width="84" height="10" rx="5" fill={D} stroke="#090807" />
        <rect x="326" y="134" width="38" height="60" rx="8" fill={D} stroke="#090807" strokeWidth="2" />
        {[338, 350].map((x) => (
          <g key={x}>
            <circle cx={x} cy="146" r="3.5" fill={S} />
            <circle cx={x} cy="182" r="3.5" fill={S} />
          </g>
        ))}
        <path d="M362 118 L492 108 L528 132 L532 196 L492 222 L362 206 Z" fill={S} stroke="#090807" strokeWidth="2.2" />
        <path d="M368 124 L488 114 L514 134 L370 142 Z" fill="#ffffff" opacity="0.26" />
        <path d="M376 174 L514 178" stroke="#090807" strokeWidth="1.4" opacity="0.7" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="516" y={116 + i * 24} width="40" height="21" rx="6" fill={i % 2 ? D : S} stroke="#090807" strokeWidth="1.8" />
            <rect x="548" y={120 + i * 24} width="12" height="13" rx="5" fill={P} stroke="#090807" />
          </g>
        ))}
        <rect x="440" y="196" width="58" height="22" rx="10" fill={D} stroke="#090807" strokeWidth="1.8" />
        <rect x="470" y="206" width="46" height="18" rx="8" fill={S} stroke="#090807" strokeWidth="1.8" />
        <path d="M540 128 L568 136 L568 176 L540 188 L532 158 Z" fill={D} stroke="#090807" strokeWidth="2" />
        <path d="M544 136 L560 141 L560 172 L544 179 Z" fill={accent} opacity="0.9" />
        <circle cx="570" cy="156" r="30" fill={GLOW} />
        {feedback ? (
          <>
            <circle cx="570" cy="156" r="24" fill="none" stroke={accent} strokeWidth="4" />
            <circle cx="570" cy="156" r="12" fill="none" stroke={accent} strokeWidth="3" opacity="0.8" />
            <path d="M588 116 Q606 140 592 166 M600 102 Q624 138 604 178" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M236 126 H300" stroke={accent} strokeWidth="3" opacity="0.8" />
          </>
        ) : null}
        {knuckle ? (
          <>
            <path d="M84 126 L156 126 L144 204 L82 204 L64 176 Z" fill="#3a1512" opacity="0.75" stroke="#090807" />
            <rect x="128" y="118" width="16" height="94" rx="3" fill={accent} opacity="0.85" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M556 ${128 + i * 17} l22 6 l-22 7 z`} fill={S} stroke="#090807" strokeWidth="1.5" />
            ))}
            <path d="M180 100 V122 M214 96 V122 M248 98 V124" stroke={D} strokeWidth="8" strokeLinecap="round" />
            <path d="M588 114 Q606 132 600 154 M600 104 Q622 130 612 162" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            <rect x="362" y="106" width="130" height="12" rx="5" fill="#3a1512" stroke="#090807" />
          </>
        ) : null}
        {whip ? (
          <>
            <circle cx="230" cy="160" r="38" fill={D} stroke="#090807" strokeWidth="2.4" />
            <circle cx="230" cy="160" r="26" fill={S} stroke="#090807" />
            <circle cx="230" cy="160" r="10" fill={D} stroke="#090807" />
            <circle cx="230" cy="160" r="4" fill={accent} />
            {[0, 45, 90, 135].map((a) => (
              <line
                key={a}
                x1={230 - Math.cos((a * Math.PI) / 180) * 24}
                y1={160 - Math.sin((a * Math.PI) / 180) * 24}
                x2={230 + Math.cos((a * Math.PI) / 180) * 24}
                y2={160 + Math.sin((a * Math.PI) / 180) * 24}
                stroke={accent}
                strokeWidth="2"
                opacity="0.7"
              />
            ))}
            <path d="M566 100 l24 4 l-12 16 l-2 -12 M568 104 l-20 -8" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          </>
        ) : null}
      </g>
    );
  };

  return (
    <svg
      className={`weapon-art${className ? ` ${className}` : ''}`}
      viewBox="0 0 640 320"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f1ea" />
          <stop offset="0.2" stopColor="#c3beb3" />
          <stop offset="0.5" stopColor="#76726b" />
          <stop offset="0.78" stopColor="#3a3733" />
          <stop offset="1" stopColor="#171513" />
        </linearGradient>
        <linearGradient id={`${uid}d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e5952" />
          <stop offset="0.5" stopColor="#2a2623" />
          <stop offset="1" stopColor="#0b0a09" />
        </linearGradient>
        <linearGradient id={`${uid}p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3c332d" />
          <stop offset="1" stopColor="#110e0c" />
        </linearGradient>
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6243" />
          <stop offset="0.55" stopColor="#553925" />
          <stop offset="1" stopColor="#2a1a10" />
        </linearGradient>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe39a" />
          <stop offset="0.55" stopColor="#d5a336" />
          <stop offset="1" stopColor="#6f4c12" />
        </linearGradient>
        <radialGradient id={`${uid}g`}>
          <stop offset="0" stopColor={accent} stopOpacity="0.55" />
          <stop offset="0.45" stopColor={accent} stopOpacity="0.18" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}h`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke={accent} strokeWidth="1.4" opacity="0.55" />
        </pattern>
      </defs>
      {base === 'revolver' ? revolver() : null}
      {base === 'shotgun' ? shotgun() : null}
      {base === 'nailgun' ? nailgun() : null}
      {base === 'railcannon' ? railcannon() : null}
      {base === 'rocket' ? rocket() : null}
      {base === 'arm' ? arm() : null}
    </svg>
  );
}
