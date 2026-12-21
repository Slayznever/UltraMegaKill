/**
 * Original vector portraits for the nine ordinary enemies that have no painted
 * WebP yet. Same visual language as the painted cards: cracked gilt canvas,
 * deep crimson halo, ivory bone, dark iron and ember eyes.
 *
 * Usage: node scripts/vector-portraits.mjs
 * Writes public/img/bestiary/<id>.svg (720x540).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'public', 'img', 'bestiary');

const COMMON_DEFS = `
<radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#3b2820"/><stop offset=".55" stop-color="#1a1311"/><stop offset="1" stop-color="#060505"/></radialGradient>
<radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#c02a22" stop-opacity=".55"/><stop offset=".5" stop-color="#7a1216" stop-opacity=".24"/><stop offset="1" stop-color="#7a1216" stop-opacity="0"/></radialGradient>
<radialGradient id="haloGold" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f0bd45" stop-opacity=".5"/><stop offset=".5" stop-color="#b8802a" stop-opacity=".2"/><stop offset="1" stop-color="#b8802a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="46%" r="72%"><stop offset=".48" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
<linearGradient id="bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6eedf"/><stop offset=".55" stop-color="#cebfa5"/><stop offset="1" stop-color="#82735e"/></linearGradient>
<linearGradient id="boneD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6c8b0"/><stop offset=".55" stop-color="#988972"/><stop offset="1" stop-color="#5f5343"/></linearGradient>
<linearGradient id="iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a8379"/><stop offset=".5" stop-color="#4a4540"/><stop offset="1" stop-color="#1c1a18"/></linearGradient>
<linearGradient id="ironD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c4741"/><stop offset="1" stop-color="#0f0e0d"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8b2b7"/><stop offset=".5" stop-color="#525b60"/><stop offset="1" stop-color="#1c2125"/></linearGradient>
<linearGradient id="olive" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a8a6c"/><stop offset=".5" stop-color="#4a4b3a"/><stop offset="1" stop-color="#1a1b15"/></linearGradient>
<linearGradient id="flesh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b25a4e"/><stop offset=".55" stop-color="#6f2c27"/><stop offset="1" stop-color="#341312"/></linearGradient>
<linearGradient id="fleshD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f382f"/><stop offset="1" stop-color="#200b0b"/></linearGradient>
<linearGradient id="porcelain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7ef"/><stop offset=".6" stop-color="#d9cdbb"/><stop offset="1" stop-color="#9a8c7a"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe19a"/><stop offset=".5" stop-color="#e0a83a"/><stop offset="1" stop-color="#8c5a1b"/></linearGradient>
<linearGradient id="cape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c1822"/><stop offset=".6" stop-color="#5c0e16"/><stop offset="1" stop-color="#2a070b"/></linearGradient>
<radialGradient id="eye" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".45" stop-color="#ffb347"/><stop offset="1" stop-color="#ff3b2e"/></radialGradient>
<radialGradient id="lens" cx="42%" cy="40%" r="60%"><stop offset="0" stop-color="#fff1d0"/><stop offset=".3" stop-color="#ff7a4d"/><stop offset=".7" stop-color="#b3161c"/><stop offset="1" stop-color="#300608"/></radialGradient>
<radialGradient id="fire" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ffb02e"/><stop offset=".75" stop-color="#e2401f"/><stop offset="1" stop-color="#7a1216" stop-opacity="0"/></radialGradient>
<radialGradient id="light" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fffbe8"/><stop offset=".4" stop-color="#ffe39a" stop-opacity=".9"/><stop offset="1" stop-color="#f0bd45" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a5a" stop-opacity=".5"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></linearGradient>
<linearGradient id="blade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#ffe29a"/><stop offset="1" stop-color="#ff9a4d"/></linearGradient>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .95  0 0 0 0 .85  0 0 0 0 .7  0 0 0 .16 0"/></filter>
<filter id="softGlow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
`;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function cracks(seed, count = 8) {
  const rand = rng(seed);
  let out = '<g fill="none" stroke="#f0bd45" stroke-linecap="round" stroke-linejoin="round">';
  for (let i = 0; i < count; i++) {
    let x = 40 + rand() * 640;
    let y = rand() < 0.5 ? 10 + rand() * 50 : 480 + rand() * 50;
    if (rand() < 0.4) {
      x = rand() < 0.5 ? 10 + rand() * 60 : 650 + rand() * 60;
      y = 60 + rand() * 420;
    }
    let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    let ang = rand() * Math.PI * 2;
    const segs = 4 + Math.floor(rand() * 4);
    for (let j = 0; j < segs; j++) {
      ang += (rand() - 0.5) * 1.3;
      const len = 22 + rand() * 48;
      x += Math.cos(ang) * len;
      y += Math.sin(ang) * len;
      d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    out += `<path d="${d}" stroke-width="${(0.9 + rand() * 0.9).toFixed(2)}" opacity="${(0.16 + rand() * 0.16).toFixed(2)}"/>`;
    if (rand() < 0.65) {
      const bx = x - Math.cos(ang) * 35;
      const by = y - Math.sin(ang) * 35;
      const a2 = ang + (rand() < 0.5 ? 1 : -1) * (0.7 + rand() * 0.5);
      const l2 = 18 + rand() * 34;
      out += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx + Math.cos(a2) * l2).toFixed(1)} ${(by + Math.sin(a2) * l2).toFixed(1)}" stroke-width=".9" opacity=".2"/>`;
    }
  }
  return `${out}</g>`;
}

function embers(seed, count = 26, box = [30, 80, 690, 500]) {
  const rand = rng(seed);
  const colors = ['#ffb347', '#f0bd45', '#e2401f', '#ffd27a'];
  let out = '<g filter="url(#softGlow)">';
  for (let i = 0; i < count; i++) {
    const x = box[0] + rand() * (box[2] - box[0]);
    const y = box[1] + rand() * (box[3] - box[1]);
    out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1.2 + rand() * 2.6).toFixed(1)}" fill="${colors[Math.floor(rand() * colors.length)]}" opacity="${(0.35 + rand() * 0.55).toFixed(2)}"/>`;
  }
  return `${out}</g>`;
}

function frame(seed, subject, opts = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540" width="720" height="540">
<defs>${COMMON_DEFS}${opts.defs ?? ''}</defs>
<rect width="720" height="540" fill="url(#bg)"/>
<ellipse cx="360" cy="252" rx="260" ry="230" fill="url(#${opts.halo ?? 'halo'})"/>
${opts.backdrop ?? ''}
${subject}
<rect width="720" height="540" filter="url(#grain)" opacity=".6"/>
${cracks(seed, opts.cracks ?? 8)}
<rect width="720" height="540" fill="url(#vig)"/>
</svg>
`;
}

function rivets(points, r = 3) {
  return points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#14110f" stroke="#8d857a" stroke-width="1"/>`).join('');
}

/* ------------------------------------------------------------------ GUTTERMAN */
const gutterman = () =>
  frame(
    101,
    `
<ellipse cx="365" cy="480" rx="250" ry="30" fill="#000" opacity=".55"/>
<g stroke="#0c0a09" stroke-width="8" opacity=".85"><path d="M36 470V140M92 470V176M636 470V132M692 470V170"/></g>
<g stroke="#4a3c31" stroke-width="2" fill="none" opacity=".75"><path d="M0 188Q60 204 122 184T246 194M492 178Q580 200 650 174T720 188M0 214Q70 228 142 208M556 204Q640 220 720 198"/></g>
<g fill="#b9ada0" opacity=".1"><ellipse cx="650" cy="130" rx="90" ry="30"/><ellipse cx="110" cy="90" rx="110" ry="30"/><ellipse cx="610" cy="440" rx="100" ry="26"/></g>
<path d="M262 352L332 352L324 468L236 468Z" fill="url(#ironD)" stroke="#080706" stroke-width="4"/>
<path d="M398 352L468 352L494 468L406 468Z" fill="url(#ironD)" stroke="#080706" stroke-width="4"/>
<path d="M236 466L330 466L340 492L218 492Z" fill="url(#iron)" stroke="#080706" stroke-width="4"/>
<path d="M400 466L494 466L510 492L392 492Z" fill="url(#iron)" stroke="#080706" stroke-width="4"/>
<path d="M268 390H326M268 426H322M404 390H464M408 426H468" stroke="#6b635a" stroke-width="3" opacity=".65"/>
<path d="M254 332L340 332L334 366L260 366Z" fill="url(#boneD)" stroke="#161210" stroke-width="3"/>
<path d="M400 332L486 332L480 366L406 366Z" fill="url(#boneD)" stroke="#161210" stroke-width="3"/>
<path d="M228 232C224 186 286 160 360 160C434 160 496 186 492 232L508 372C470 402 420 412 360 412C300 412 250 402 212 372Z" fill="url(#iron)" stroke="#080706" stroke-width="5"/>
<path d="M238 248C300 274 420 274 482 248M228 320C300 344 420 344 492 320" stroke="#15120f" stroke-width="5" fill="none" opacity=".8"/>
${rivets([[246, 234], [284, 258], [330, 268], [390, 268], [436, 258], [474, 234], [240, 300], [300, 316], [360, 320], [420, 316], [480, 300], [238, 356], [300, 374], [360, 380], [420, 374], [482, 356]], 3.5)}
<path d="M300 242H420L406 350H314Z" fill="url(#boneD)" stroke="#17120f" stroke-width="4"/>
<path d="M360 248V340M324 286H396" stroke="#5a421f" stroke-width="6"/>
<circle cx="360" cy="286" r="17" fill="url(#eye)" filter="url(#softGlow)"/>
<g fill="#ff8a3d" filter="url(#softGlow)"><rect x="326" y="366" width="17" height="26" rx="3"/><rect x="351" y="366" width="17" height="26" rx="3"/><rect x="376" y="366" width="17" height="26" rx="3"/></g>
<path d="M158 240C150 190 204 164 262 176L274 246C232 268 178 272 158 240Z" fill="url(#iron)" stroke="#080706" stroke-width="5"/>
<path d="M562 240C570 190 516 164 458 176L446 246C488 268 542 272 562 240Z" fill="url(#iron)" stroke="#080706" stroke-width="5"/>
${rivets([[180, 214], [212, 192], [244, 196], [176, 244], [226, 250], [540, 214], [508, 192], [476, 196], [544, 244], [494, 250]], 3)}
<path d="M402 150C442 140 454 116 448 88" stroke="#2b2622" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M318 150C278 140 266 116 272 88" stroke="#2b2622" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M402 150C442 140 454 116 448 88" stroke="#6f665c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
<path d="M320 170C318 120 334 98 360 98C386 98 402 120 400 170L398 196C386 210 334 210 322 196Z" fill="url(#steel)" stroke="#080706" stroke-width="5"/>
<path d="M326 106C340 96 380 96 394 106" stroke="#f0bd45" stroke-width="2.5" fill="none" opacity=".55"/>
<path d="M322 148H398L392 166H328Z" fill="#120f0d"/>
<path d="M336 153L352 153L348 162H337Z" fill="url(#eye)" filter="url(#softGlow)"/>
<path d="M368 153L384 153L382 162H371Z" fill="url(#eye)" filter="url(#softGlow)"/>
<g stroke="#0c0a09" stroke-width="3"><path d="M336 178V196M347 178V196M359 178V196M371 178V196M382 178V196"/></g>
<path d="M84 170C84 144 102 132 126 132H194C220 132 236 148 236 172V448C236 470 224 482 202 482H118C96 482 84 470 84 448Z" fill="url(#iron)" stroke="#070605" stroke-width="5"/>
<path d="M102 168C102 154 112 146 126 146H194C208 146 218 154 218 170V444C218 456 212 464 200 464H120C108 464 102 456 102 444Z" fill="url(#ironD)" stroke="#9a8f80" stroke-width="3" opacity=".85"/>
${rivets([[112, 160], [160, 146], [208, 160], [112, 260], [208, 260], [112, 380], [208, 380], [112, 448], [160, 458], [208, 448]], 3.5)}
<circle cx="160" cy="270" r="40" fill="none" stroke="url(#gold)" stroke-width="7"/>
<path d="M160 220V320M118 270H202M131 241L189 299M189 241L131 299" stroke="url(#gold)" stroke-width="5" opacity=".92"/>
<path d="M520 244C566 252 584 286 578 322L552 338C548 302 528 280 506 268Z" fill="url(#ironD)" stroke="#080706" stroke-width="4"/>
<path d="M548 288L598 276L616 310L562 328Z" fill="url(#iron)" stroke="#080706" stroke-width="4"/>
<g stroke="#090807" stroke-width="12" stroke-linecap="round"><path d="M566 306L664 388M584 294L684 370M592 318L650 404"/></g>
<g stroke="#8d857a" stroke-width="4" stroke-linecap="round"><path d="M570 308L662 386M586 296L682 368M595 318L651 400"/></g>
<circle cx="672" cy="392" r="30" fill="url(#fire)" filter="url(#softGlow)"/>
${embers(11, 20)}
`,
    { cracks: 9 }
  );

/* ---------------------------------------------------------------- HIDEOUS MASS */
const hideousMass = () =>
  frame(
    202,
    `
<ellipse cx="360" cy="482" rx="270" ry="32" fill="#000" opacity=".58"/>
<g fill="#2a2320" opacity=".85"><path d="M92 480V70H160V480ZM560 480V96H628V480Z"/></g>
<g stroke="#3f342c" stroke-width="3" opacity=".7"><path d="M112 110H142M112 150H142M576 132H608M576 172H608"/></g>
<path d="M282 214L240 118L268 108L314 198Z" fill="url(#fleshD)" stroke="#100707" stroke-width="4"/>
<path d="M438 214L482 108L510 120L466 200Z" fill="url(#fleshD)" stroke="#100707" stroke-width="4"/>
<path d="M236 124L244 98L274 104L268 130Z" fill="url(#boneD)" stroke="#17100d" stroke-width="3"/>
<path d="M480 118L488 92L518 98L512 124Z" fill="url(#boneD)" stroke="#17100d" stroke-width="3"/>
<circle cx="240" cy="114" r="7" fill="#ff8a3d" filter="url(#softGlow)"/>
<circle cx="484" cy="108" r="7" fill="#ff8a3d" filter="url(#softGlow)"/>
<g fill="#b9ada0" opacity=".12"><ellipse cx="212" cy="74" rx="60" ry="24"/><ellipse cx="520" cy="58" rx="66" ry="24"/></g>
<!-- back arms -->
<path d="M258 312C190 286 150 246 118 210" stroke="#5c2420" stroke-width="30" fill="none" stroke-linecap="round"/>
<path d="M258 312C190 286 150 246 118 210" stroke="#8a3a30" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>
<g fill="url(#bone)" stroke="#1a0d0a" stroke-width="2"><path d="M118 210L84 194L108 220L78 226L112 230Z"/><path d="M124 186L100 158L122 188Z"/></g>
<path d="M462 312C532 288 574 250 606 214" stroke="#5c2420" stroke-width="30" fill="none" stroke-linecap="round"/>
<path d="M462 312C532 288 574 250 606 214" stroke="#8a3a30" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>
<g fill="url(#bone)" stroke="#1a0d0a" stroke-width="2"><path d="M606 214L640 198L616 224L646 230L612 234Z"/><path d="M600 190L624 162L602 192Z"/></g>
<!-- mound -->
<path d="M150 470C160 396 196 314 258 246C304 194 356 158 410 166C478 176 538 250 566 330C586 386 590 436 588 470Z" fill="url(#flesh)" stroke="#140808" stroke-width="5"/>
<path d="M206 420C210 344 258 268 326 236C300 292 292 358 300 420Z" fill="url(#fleshD)" opacity=".8"/>
<path d="M520 420C512 342 472 272 414 236C442 292 450 356 446 420Z" fill="url(#fleshD)" opacity=".8"/>
<path d="M226 388C244 330 282 286 318 268M498 388C482 330 448 290 414 270" stroke="#c97a6d" stroke-width="5" fill="none" opacity=".35"/>
<path d="M242 360C296 332 424 332 478 360M228 414C296 388 424 388 492 414" stroke="#2a0f0d" stroke-width="6" fill="none" opacity=".55"/>
<g stroke="#e2c9a0" stroke-width="3" opacity=".6"><path d="M248 342L258 352M270 332L278 344M452 344L444 356M472 352L464 364M262 430L272 420M460 430L450 420"/></g>
<!-- ribs -->
<g fill="url(#bone)" stroke="#1c0e0b" stroke-width="3">
<path d="M276 250C232 268 214 310 226 352C242 322 262 304 292 296Z"/>
<path d="M272 330C236 352 228 392 244 432C256 400 274 380 300 372Z"/>
<path d="M444 250C488 268 506 310 494 352C478 322 458 304 428 296Z"/>
<path d="M448 330C484 352 492 392 476 432C464 400 446 380 420 372Z"/>
</g>
<path d="M310 230C330 206 390 206 410 230C420 256 414 292 400 316C380 336 340 336 320 316C306 292 300 256 310 230Z" fill="url(#bone)" stroke="#1c0e0b" stroke-width="4"/>
<!-- maw -->
<ellipse cx="360" cy="362" rx="64" ry="106" fill="#1a0606" stroke="#160908" stroke-width="5"/>
<ellipse cx="360" cy="380" rx="44" ry="74" fill="url(#flesh)" opacity=".75"/>
<ellipse cx="360" cy="418" rx="30" ry="42" fill="#c92f2f" opacity=".5" filter="url(#softGlow)"/>
<g fill="url(#bone)" stroke="#1b0d0b" stroke-width="2">
<path d="M304 292L322 328L336 286L352 324L366 282L382 324L398 286L412 328L420 294L404 268L318 268Z"/>
<path d="M302 432L320 396L336 438L352 400L366 444L382 400L398 438L414 396L420 430L402 462L320 462Z"/>
</g>
<g fill="url(#bone)" stroke="#1b0d0b" stroke-width="2"><path d="M300 332L322 344L298 356Z"/><path d="M420 332L398 344L422 356Z"/><path d="M304 380L324 388L302 398Z"/><path d="M416 380L396 388L418 398Z"/></g>
<!-- front low arms -->
<path d="M212 384C160 404 132 436 108 470" stroke="#5c2420" stroke-width="26" fill="none" stroke-linecap="round"/>
<g fill="url(#bone)" stroke="#1a0d0a" stroke-width="2"><path d="M108 470L72 464L96 484L74 496L110 488Z"/></g>
<path d="M508 384C560 404 590 436 614 470" stroke="#5c2420" stroke-width="26" fill="none" stroke-linecap="round"/>
<g fill="url(#bone)" stroke="#1a0d0a" stroke-width="2"><path d="M614 470L650 464L626 484L648 496L612 488Z"/></g>
${embers(22, 28)}
`,
    { cracks: 10 }
  );

/* --------------------------------------------------------------------- SENTRY */
const sentry = () =>
  frame(
    303,
    `
<ellipse cx="366" cy="482" rx="180" ry="24" fill="#000" opacity=".55"/>
<g fill="#221d19" opacity=".9"><path d="M468 482V300L492 282L512 300V482ZM530 482V348L548 334L566 348V482Z"/></g>
<g stroke="#4a3d32" stroke-width="2" opacity=".7"><path d="M482 318H506M482 336H506M540 362H556M540 380H556"/></g>
<g fill="#b9ada0" opacity=".09"><ellipse cx="150" cy="120" rx="120" ry="42"/><ellipse cx="600" cy="200" rx="80" ry="30"/></g>
<!-- laser sight -->
<path d="M392 154L720 132" stroke="#ff4d4d" stroke-width="2" opacity=".85" filter="url(#softGlow)"/>
<path d="M392 154L720 150" stroke="#ff8a8a" stroke-width="1" opacity=".4"/>
<!-- legs -->
<path d="M336 322L384 322L372 348L344 348Z" fill="url(#olive)" stroke="#121310" stroke-width="4"/>
<path d="M338 344L322 398L336 402L356 352Z" fill="url(#steel)" stroke="#0c0d0e" stroke-width="4"/>
<path d="M382 344L400 398L386 402L366 352Z" fill="url(#steel)" stroke="#0c0d0e" stroke-width="4"/>
<circle cx="326" cy="400" r="11" fill="url(#iron)" stroke="#0c0d0e" stroke-width="3"/>
<circle cx="396" cy="400" r="11" fill="url(#iron)" stroke="#0c0d0e" stroke-width="3"/>
<path d="M326 408L300 462L316 468L340 414Z" fill="url(#olive)" stroke="#121310" stroke-width="4"/>
<path d="M396 408L422 462L406 468L382 414Z" fill="url(#olive)" stroke="#121310" stroke-width="4"/>
<path d="M286 466L320 466L326 484L276 484Z" fill="url(#iron)" stroke="#0b0b0a" stroke-width="3"/>
<path d="M402 466L436 466L448 484L398 484Z" fill="url(#iron)" stroke="#0b0b0a" stroke-width="3"/>
<path d="M340 380H380M336 396H386" stroke="#93876f" stroke-width="3" opacity=".5"/>
<!-- torso -->
<path d="M322 208L398 208L410 268L392 322L328 322L310 268Z" fill="url(#olive)" stroke="#0f100d" stroke-width="5"/>
<path d="M328 236H392M322 266H398M330 296H390" stroke="#171811" stroke-width="4" opacity=".8"/>
<path d="M360 222L374 252L360 284L346 252Z" fill="url(#boneD)" stroke="#17130f" stroke-width="3"/>
<circle cx="360" cy="252" r="8" fill="url(#eye)" filter="url(#softGlow)"/>
${rivets([[330, 220], [390, 220], [320, 282], [400, 282], [336, 310], [384, 310]], 2.6)}
<!-- backpack cable -->
<path d="M310 230C282 238 270 262 276 290" stroke="#221e1b" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M310 230C282 238 270 262 276 290" stroke="#6b6258" stroke-width="2" fill="none" opacity=".6"/>
<path d="M398 292C438 300 468 270 470 236" stroke="#221e1b" stroke-width="8" fill="none" stroke-linecap="round"/>
<!-- rifle -->
<g transform="rotate(8 470 280)">
<path d="M462 128L474 128L476 408L460 408Z" fill="url(#steel)" stroke="#0a0b0c" stroke-width="4"/>
<path d="M466 96L470 96L470 132L466 132Z" fill="url(#steel)" stroke="#0a0b0c" stroke-width="3"/>
<path d="M452 210H486V250H452Z" fill="url(#olive)" stroke="#0c0d0c" stroke-width="3"/>
<circle cx="469" cy="186" r="12" fill="url(#ironD)" stroke="#0a0b0c" stroke-width="3"/>
<circle cx="469" cy="186" r="5" fill="url(#lens)"/>
<path d="M454 360H486L500 440L466 452L444 420Z" fill="url(#olive)" stroke="#0c0d0c" stroke-width="4"/>
<path d="M456 392H484" stroke="#f0bd45" stroke-width="3" opacity=".7"/>
</g>
<!-- arms -->
<path d="M398 222C430 232 456 250 462 276" stroke="#3a3d31" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M398 222C430 232 456 250 462 276" stroke="#8b8a6c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
<circle cx="462" cy="280" r="13" fill="url(#iron)" stroke="#0b0b0a" stroke-width="3"/>
<path d="M312 226C282 244 264 272 258 306" stroke="#3a3d31" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M312 226C282 244 264 272 258 306" stroke="#8b8a6c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
<circle cx="258" cy="310" r="12" fill="url(#iron)" stroke="#0b0b0a" stroke-width="3"/>
<g fill="url(#steel)" stroke="#0b0b0a" stroke-width="2"><path d="M252 320L236 352L246 356L260 326ZM260 322L252 360L262 362L270 328ZM268 324L274 352L284 350L274 322Z"/></g>
<!-- neck & head -->
<path d="M346 208L374 208L370 186L350 186Z" fill="url(#ironD)" stroke="#0b0b0a" stroke-width="3"/>
<path d="M322 160L334 132L386 126L404 148L398 184L342 190Z" fill="url(#steel)" stroke="#090a0b" stroke-width="5"/>
<path d="M322 160L342 166L398 162" stroke="#101214" stroke-width="4" opacity=".8"/>
<circle cx="382" cy="146" r="14" fill="#160707" stroke="#0c0d0e" stroke-width="3"/>
<circle cx="382" cy="146" r="10" fill="url(#lens)" filter="url(#softGlow)"/>
<circle cx="386" cy="142" r="3" fill="#fff4d8"/>
<path d="M334 132L330 100L336 100L342 130Z" fill="url(#steel)" stroke="#0a0b0c" stroke-width="2"/>
<circle cx="333" cy="98" r="4" fill="url(#eye)" filter="url(#softGlow)"/>
<path d="M350 136L388 130" stroke="#f0bd45" stroke-width="2" opacity=".5"/>
<path d="M398 184L412 192L399 196Z" fill="url(#boneD)" stroke="#0b0b0a" stroke-width="2"/>
${embers(33, 12)}
`,
    { cracks: 8 }
  );

/* ------------------------------------------------------------------- MINDFLAYER */
const mindflayer = () =>
  frame(
    404,
    `
<ellipse cx="360" cy="486" rx="150" ry="20" fill="#000" opacity=".45"/>
<g fill="none" stroke="#f0bd45" opacity=".75">
<ellipse cx="360" cy="150" rx="118" ry="36" stroke-width="5"/>
<ellipse cx="360" cy="150" rx="96" ry="26" stroke-width="2" opacity=".7"/>
</g>
<g stroke="#f0bd45" stroke-width="3" opacity=".7"><path d="M360 106V94M300 112L292 102M420 112L428 102M250 142H238M470 142H482"/></g>
<rect x="330" y="184" width="60" height="150" fill="url(#light)" opacity=".35"/>
<ellipse cx="360" cy="150" rx="150" ry="130" fill="url(#haloGold)"/>
<!-- beams from third eye -->
<g stroke="#ff5d5d" filter="url(#softGlow)" opacity=".8"><path d="M360 128L222 470M360 128L300 484M360 128L420 484M360 128L498 470" stroke-width="3"/></g>
<g stroke="#ffd0c0" opacity=".6"><path d="M360 128L222 470M360 128L498 470" stroke-width="1"/></g>
<!-- trailing tendrils -->
<g fill="none" stroke-linecap="round">
<path d="M330 318C300 360 288 412 256 456" stroke="#26201d" stroke-width="20"/>
<path d="M390 318C424 358 444 408 474 452" stroke="#26201d" stroke-width="20"/>
<path d="M346 324C336 380 348 430 320 482" stroke="#3c332d" stroke-width="12"/>
<path d="M374 324C388 378 380 434 410 480" stroke="#3c332d" stroke-width="12"/>
<path d="M330 318C300 360 288 412 256 456" stroke="#f0bd45" stroke-width="2.5" opacity=".55"/>
<path d="M390 318C424 358 444 408 474 452" stroke="#f0bd45" stroke-width="2.5" opacity=".55"/>
</g>
<g fill="url(#eye)" filter="url(#softGlow)"><circle cx="256" cy="456" r="6"/><circle cx="474" cy="452" r="6"/><circle cx="320" cy="482" r="5"/><circle cx="410" cy="480" r="5"/></g>
<!-- arms -->
<path d="M322 236C270 220 224 236 196 282" stroke="#2a2421" stroke-width="20" fill="none" stroke-linecap="round"/>
<path d="M322 236C270 220 224 236 196 282" stroke="url(#porcelain)" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M398 236C450 220 496 236 524 282" stroke="#2a2421" stroke-width="20" fill="none" stroke-linecap="round"/>
<path d="M398 236C450 220 496 236 524 282" stroke="url(#porcelain)" stroke-width="8" fill="none" stroke-linecap="round"/>
<g fill="url(#porcelain)" stroke="#161210" stroke-width="2"><path d="M196 282L168 300L182 308L206 290ZM170 300L146 328L158 332L184 310ZM184 306L170 338L182 340L198 310Z"/></g>
<g fill="url(#porcelain)" stroke="#161210" stroke-width="2"><path d="M524 282L552 300L538 308L514 290ZM550 300L574 328L562 332L536 310ZM536 306L550 338L538 340L522 310Z"/></g>
<g stroke="#ffb347" stroke-width="2" opacity=".8" filter="url(#softGlow)"><path d="M168 300L120 356M150 328L118 396M552 300L604 352M570 328L606 390"/></g>
<!-- torso -->
<path d="M322 224C334 208 386 208 398 224L410 268L392 326L328 326L310 268Z" fill="#241f1c" stroke="#0c0a09" stroke-width="4"/>
<path d="M322 224C336 210 384 210 398 224L406 258C380 272 340 272 314 258Z" fill="url(#porcelain)" stroke="#17130f" stroke-width="3"/>
<path d="M334 250C350 262 370 262 386 250M360 264V320" stroke="url(#gold)" stroke-width="3" fill="none"/>
<path d="M328 292H392M332 308H388" stroke="url(#gold)" stroke-width="3" opacity=".8"/>
<circle cx="360" cy="292" r="10" fill="url(#eye)" filter="url(#softGlow)"/>
<!-- shoulder ornaments -->
<g fill="url(#porcelain)" stroke="#161210" stroke-width="2"><path d="M296 216C284 204 286 188 300 182C314 188 316 204 304 216Z"/><path d="M424 216C436 204 434 188 420 182C406 188 404 204 416 216Z"/></g>
<circle cx="300" cy="198" r="5" fill="url(#eye)"/><circle cx="420" cy="198" r="5" fill="url(#eye)"/>
<!-- neck & head -->
<path d="M350 210L370 210L366 194L354 194Z" fill="url(#porcelain)" stroke="#17130f" stroke-width="3"/>
<path d="M360 106C336 106 326 126 328 150C330 176 344 198 360 202C376 198 390 176 392 150C394 126 384 106 360 106Z" fill="url(#porcelain)" stroke="#17130f" stroke-width="4"/>
<path d="M338 148C344 154 352 154 356 148M364 148C368 154 376 154 382 148" stroke="#3a2f28" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M334 136C344 130 352 130 358 134M362 134C370 130 378 130 386 136" stroke="#f0bd45" stroke-width="2.5" fill="none" opacity=".85"/>
<path d="M360 116L366 132L360 146L354 132Z" fill="url(#lens)" stroke="#5a1010" stroke-width="2" filter="url(#softGlow)"/>
<path d="M340 112C348 98 372 98 380 112" stroke="url(#gold)" stroke-width="3" fill="none"/>
<path d="M360 202C356 210 364 210 360 202Z" fill="#5a1010"/>
<!-- floating shards -->
<g fill="url(#gold)" opacity=".85"><path d="M150 150L164 138L170 156L154 164Z"/><path d="M566 144L580 154L572 170L558 160Z"/><path d="M204 392L214 380L222 394L212 402Z"/><path d="M518 388L530 396L522 410L510 400Z"/></g>
${embers(44, 22)}
`,
    { cracks: 9, halo: 'haloGold' }
  );

/* ---------------------------------------------------------------------- DRONE */
const drone = () =>
  frame(
    505,
    `
<ellipse cx="360" cy="474" rx="120" ry="18" fill="#000" opacity=".5"/>
<path d="M322 292L398 292L496 486L224 486Z" fill="url(#beam)" opacity=".85"/>
<g fill="#14110f" opacity=".7">
<path d="M120 170C136 158 156 158 172 170C156 178 136 178 120 170ZM562 128C578 118 596 118 612 128C596 136 578 136 562 128ZM86 330C100 320 118 320 132 330C118 338 100 338 86 330Z"/>
</g>
<g stroke="#8d857a" stroke-width="2" fill="none" opacity=".6"><path d="M98 168H106M110 168H118M142 168H150M154 168H162M570 126H578M590 126H598M94 328H102M106 328H114M114 328H122"/></g>
<!-- rotor arms -->
<path d="M300 250L250 226M420 250L470 226" stroke="#2a2521" stroke-width="14" stroke-linecap="round"/>
<g fill="url(#steel)" stroke="#090a0b" stroke-width="3"><ellipse cx="246" cy="222" rx="46" ry="12"/><ellipse cx="474" cy="222" rx="46" ry="12"/></g>
<g fill="none" stroke="#b9ada0" stroke-width="2" opacity=".5"><ellipse cx="246" cy="212" rx="56" ry="9"/><ellipse cx="474" cy="212" rx="56" ry="9"/></g>
<g stroke="#6f665c" stroke-width="5" stroke-linecap="round"><path d="M204 246L200 268M288 246L292 268M432 246L428 268M516 246L520 268"/></g>
<!-- body -->
<circle cx="360" cy="256" r="76" fill="url(#steel)" stroke="#08090a" stroke-width="5"/>
<path d="M290 236C310 204 346 186 386 190" stroke="#d7dee1" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M288 280C316 318 392 328 432 286" stroke="#121416" stroke-width="5" fill="none" opacity=".8"/>
<path d="M300 220L320 292M420 220L400 292M296 254H424" stroke="#121416" stroke-width="3" opacity=".65"/>
<g fill="url(#eye)" filter="url(#softGlow)"><circle cx="360" cy="172" r="5"/><circle cx="300" cy="312" r="4"/><circle cx="420" cy="312" r="4"/></g>
<path d="M360 180V132" stroke="#2a2521" stroke-width="6" stroke-linecap="round"/>
<circle cx="360" cy="128" r="8" fill="url(#eye)" filter="url(#softGlow)"/>
<!-- eye lens -->
<circle cx="360" cy="252" r="38" fill="#0d0808" stroke="#0a0b0c" stroke-width="5"/>
<circle cx="360" cy="252" r="30" fill="url(#lens)" filter="url(#softGlow)"/>
<circle cx="360" cy="252" r="20" fill="none" stroke="#3d0a0a" stroke-width="3" opacity=".8"/>
<circle cx="360" cy="252" r="9" fill="#1a0505"/>
<circle cx="370" cy="242" r="4" fill="#fff4d8"/>
<!-- vents & hazard -->
<g stroke="#f0bd45" stroke-width="4" opacity=".75"><path d="M322 322L336 334M334 316L348 328M346 312L360 324M398 322L384 334M386 316L372 328M374 312L360 324"/></g>
${embers(55, 16, [60, 120, 660, 500])}
`,
    { cracks: 7 }
  );

/* --------------------------------------------------------------- STREETCLEANER */
const streetcleaner = () =>
  frame(
    606,
    `
<ellipse cx="372" cy="482" rx="235" ry="28" fill="#000" opacity=".55"/>
<g fill="#b9ada0" opacity=".1"><ellipse cx="150" cy="180" rx="120" ry="80"/><ellipse cx="90" cy="330" rx="90" ry="60"/></g>
<!-- tanks on back -->
<g stroke="#12100f" stroke-width="4">
<rect x="238" y="200" width="62" height="210" rx="28" fill="url(#cape)"/>
<rect x="432" y="190" width="62" height="214" rx="28" fill="url(#cape)"/>
</g>
<g fill="none" stroke="#e0a83a" stroke-width="5" opacity=".7"><path d="M241 246H297M241 300H297M241 354H297M435 238H491M435 292H491M435 346H491"/></g>
<path d="M256 214C262 204 276 204 282 214" stroke="#f0bd45" stroke-width="3" fill="none" opacity=".6"/>
<path d="M450 204C456 194 470 194 476 204" stroke="#f0bd45" stroke-width="3" fill="none" opacity=".6"/>
<!-- legs crouched -->
<path d="M300 362L382 362L372 422L258 452L232 430L286 398Z" fill="url(#olive)" stroke="#0c0d0a" stroke-width="5"/>
<path d="M380 362L464 362L482 408L446 440L438 468L390 468L398 420L360 396Z" fill="url(#ironD)" stroke="#0c0d0a" stroke-width="5"/>
<path d="M230 430L282 452L272 482L214 470Z" fill="url(#iron)" stroke="#0a0a09" stroke-width="4"/>
<path d="M384 466H452L462 488H376Z" fill="url(#iron)" stroke="#0a0a09" stroke-width="4"/>
<path d="M276 418L330 392M414 406L448 388" stroke="#e0a83a" stroke-width="5" opacity=".65"/>
<g stroke="#f0bd45" stroke-width="4" opacity=".7"><path d="M250 442L260 456M262 436L272 450M274 430L284 444"/></g>
<!-- torso hunched -->
<path d="M292 236C314 204 404 198 446 228L462 348C422 388 350 396 300 372L276 300Z" fill="url(#olive)" stroke="#0b0c09" stroke-width="5"/>
<path d="M310 262C350 280 408 278 448 258M300 310C346 330 412 328 456 306" stroke="#191b14" stroke-width="5" fill="none" opacity=".8"/>
${rivets([[314, 242], [358, 234], [406, 236], [440, 250], [292, 296], [310, 350], [360, 366], [414, 362], [452, 334]], 3)}
<!-- hoses -->
<path d="M300 246C262 252 250 270 258 290" stroke="#181513" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M404 216C430 222 448 238 450 260" stroke="#181513" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M300 246C262 252 250 270 258 290" stroke="#6d645a" stroke-width="2.5" fill="none" opacity=".6"/>
<!-- flamethrower arm -->
<path d="M302 286C258 292 216 304 180 322" stroke="#2a2521" stroke-width="26" fill="none" stroke-linecap="round"/>
<path d="M302 286C258 292 216 304 180 322" stroke="url(#iron)" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M186 306L146 320L138 344L190 338Z" fill="url(#steel)" stroke="#090a0b" stroke-width="4"/>
<circle cx="152" cy="330" r="9" fill="#1a0808" stroke="#f0bd45" stroke-width="3"/>
<!-- flame -->
<g filter="url(#softGlow)">
<path d="M146 330C112 306 70 314 44 338C74 336 92 350 72 376C104 370 118 390 98 416C134 398 150 368 142 344Z" fill="#e2401f" opacity=".9"/>
<path d="M142 332C114 318 84 326 64 344C88 344 100 360 86 382C110 370 128 384 116 404C138 384 146 358 142 332Z" fill="#ffb02e" opacity=".92"/>
<path d="M138 332C120 326 100 334 88 346C104 348 112 362 104 378C120 366 134 352 138 332Z" fill="#fff3b0"/>
</g>
${embers(66, 24, [20, 260, 240, 480])}
<!-- right arm braced -->
<path d="M440 262C474 286 486 326 470 366" stroke="#2a2521" stroke-width="24" fill="none" stroke-linecap="round"/>
<path d="M440 262C474 286 486 326 470 366" stroke="url(#iron)" stroke-width="11" fill="none" stroke-linecap="round"/>
<circle cx="470" cy="370" r="14" fill="url(#steel)" stroke="#090a0b" stroke-width="4"/>
<!-- head gas mask -->
<path d="M326 212C318 160 336 132 362 132C390 132 406 160 398 212C386 232 340 232 326 212Z" fill="url(#olive)" stroke="#0a0b09" stroke-width="5"/>
<circle cx="342" cy="176" r="17" fill="#0c0909" stroke="#090a09" stroke-width="4"/>
<circle cx="342" cy="176" r="11" fill="url(#lens)" filter="url(#softGlow)"/>
<circle cx="382" cy="176" r="17" fill="#0c0909" stroke="#090a09" stroke-width="4"/>
<circle cx="382" cy="176" r="11" fill="#2a221d"/>
<path d="M388 168L398 186M398 168L388 186" stroke="#6d645a" stroke-width="3"/>
<circle cx="362" cy="208" r="19" fill="url(#steel)" stroke="#090a09" stroke-width="4"/>
<g stroke="#15120f" stroke-width="3"><path d="M350 202H374M348 208H376M350 214H374"/></g>
<path d="M336 142C346 130 378 130 390 142" stroke="#f0bd45" stroke-width="3" fill="none" opacity=".65"/>
<path d="M330 158C318 150 306 150 298 158" stroke="#181513" stroke-width="7" fill="none" stroke-linecap="round"/>
${embers(67, 12, [260, 90, 460, 230])}
`,
    { cracks: 9 }
  );

/* --------------------------------------------------------------------- VIRTUE */
const virtue = () =>
  frame(
    707,
    `
<ellipse cx="360" cy="482" rx="190" ry="24" fill="#000" opacity=".45"/>
<!-- wings -->
<g fill="url(#boneD)" stroke="#1c1712" stroke-width="4">
<path d="M330 190C260 150 214 92 200 40C250 66 300 118 344 178Z"/>
<path d="M390 190C460 150 506 92 520 40C470 66 420 118 376 178Z"/>
</g>
<g fill="url(#bone)" stroke="#1c1712" stroke-width="3">
<path d="M322 204C250 176 196 128 160 76C214 96 268 136 330 192Z"/>
<path d="M398 204C470 176 524 128 560 76C506 96 452 136 390 192Z"/>
<path d="M318 226C240 212 180 178 132 134C190 144 254 170 326 212Z"/>
<path d="M402 226C480 212 540 178 588 134C530 144 466 170 394 212Z"/>
</g>
<g stroke="#8c7d68" stroke-width="2" fill="none" opacity=".75"><path d="M238 164C236 132 226 100 212 74M280 190C272 158 258 128 240 106M482 164C484 132 494 100 508 74M440 190C448 158 462 128 480 106M208 190C200 170 186 152 168 138M512 190C520 170 534 152 552 138"/></g>
<!-- sigil -->
<g filter="url(#softGlow)">
<circle cx="512" cy="236" r="54" fill="none" stroke="url(#gold)" stroke-width="5"/>
<circle cx="512" cy="236" r="40" fill="none" stroke="#ffb347" stroke-width="2.5" opacity=".9"/>
<path d="M512 182L559 264H465ZM512 218L534 254H490Z" fill="none" stroke="url(#gold)" stroke-width="4"/>
</g>
<g fill="url(#eye)" filter="url(#softGlow)"><circle cx="512" cy="236" r="8"/><circle cx="512" cy="182" r="4"/><circle cx="559" cy="264" r="4"/><circle cx="465" cy="264" r="4"/></g>
<!-- robe -->
<path d="M316 212C336 196 384 196 404 212L448 404C468 442 478 468 484 480L236 480C242 466 252 442 272 404Z" fill="url(#porcelain)" stroke="#191410" stroke-width="5"/>
<path d="M322 230C338 262 382 262 398 230" stroke="url(#gold)" stroke-width="5" fill="none"/>
<path d="M360 252V478M322 300C310 356 300 420 278 476M398 300C410 356 420 420 442 476" stroke="#a69882" stroke-width="3" fill="none" opacity=".75"/>
<path d="M258 454H460M246 476H472" stroke="url(#gold)" stroke-width="5" opacity=".85"/>
<path d="M330 340H390M326 382H394" stroke="url(#gold)" stroke-width="3" opacity=".65"/>
<!-- arms -->
<path d="M404 220C438 224 466 216 486 196" stroke="url(#porcelain)" stroke-width="17" fill="none" stroke-linecap="round"/>
<path d="M404 220C438 224 466 216 486 196" stroke="#191410" stroke-width="3" fill="none" opacity=".25"/>
<path d="M486 196L504 186L510 198L496 208Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M316 220C282 244 254 284 238 330" stroke="url(#porcelain)" stroke-width="17" fill="none" stroke-linecap="round"/>
<path d="M238 330L228 354L244 360L254 338Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M466 252L486 196" stroke="url(#gold)" stroke-width="2" opacity=".7"/>
<!-- neck & head -->
<path d="M350 198L370 198L366 182L354 182Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M360 102C338 102 328 122 330 148C332 176 346 196 360 200C374 196 388 176 390 148C392 122 382 102 360 102Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M332 142C346 136 374 136 388 142L388 156C374 150 346 150 332 156Z" fill="#241c17" stroke="url(#gold)" stroke-width="2.5"/>
<path d="M346 180C354 184 366 184 374 180" stroke="#8c7d68" stroke-width="2.5" fill="none"/>
<g fill="none" stroke="url(#gold)"><ellipse cx="360" cy="82" rx="62" ry="16" stroke-width="5"/><ellipse cx="360" cy="82" rx="48" ry="11" stroke-width="2" opacity=".75"/></g>
<g stroke="url(#gold)" stroke-width="3" opacity=".8"><path d="M360 56V42M318 64L308 52M402 64L412 52M298 82H284M422 82H436"/></g>
<path d="M330 128C338 112 350 106 360 104C370 106 382 112 390 128" stroke="#f0bd45" stroke-width="2.5" fill="none" opacity=".7"/>
${embers(77, 22, [140, 60, 640, 420])}
`,
    { cracks: 8, halo: 'haloGold' }
  );

/* ----------------------------------------------------------------- PROVIDENCE */
const providence = () =>
  frame(
    808,
    `
<ellipse cx="360" cy="486" rx="210" ry="24" fill="#000" opacity=".45"/>
<g fill="url(#light)" opacity=".45"><circle cx="360" cy="140" r="150"/></g>
<g stroke="url(#gold)" stroke-width="2" opacity=".45">
<path d="M360 20V74M300 34L318 86M420 34L402 86M244 70L282 104M476 70L438 104M198 120H252M468 120H522"/>
</g>
<!-- six wings -->
<g fill="url(#boneD)" stroke="#1b1611" stroke-width="4">
<path d="M326 248C240 214 152 154 100 84C154 92 212 112 272 144C250 110 226 82 196 62C250 72 300 108 340 172Z"/>
<path d="M394 248C480 214 568 154 620 84C566 92 508 112 448 144C470 110 494 82 524 62C470 72 420 108 380 172Z"/>
</g>
<g fill="url(#bone)" stroke="#1b1611" stroke-width="3">
<path d="M322 280C230 268 140 230 70 176C126 172 190 180 254 200C224 180 194 166 164 156C222 152 286 176 336 222Z"/>
<path d="M398 280C490 268 580 230 650 176C594 172 530 180 466 200C496 180 526 166 556 156C498 152 434 176 384 222Z"/>
<path d="M318 312C236 316 152 300 86 264C138 250 200 248 262 258C232 246 204 240 176 238C230 222 288 232 334 260Z"/>
<path d="M402 312C484 316 568 300 634 264C582 250 520 248 458 258C488 246 516 240 544 238C490 222 432 232 386 260Z"/>
</g>
<g stroke="#8a7b66" stroke-width="2" fill="none" opacity=".7">
<path d="M300 190C250 158 196 120 150 88M276 232C214 204 152 172 104 140M286 264C220 258 156 242 100 218M292 300C224 300 158 290 104 272"/>
<path d="M420 190C470 158 524 120 570 88M444 232C506 204 568 172 616 140M434 264C500 258 564 242 620 218M428 300C496 300 562 290 616 272"/>
</g>
<!-- rays from hands -->
<g stroke="url(#gold)" stroke-linecap="round" filter="url(#softGlow)"><path d="M236 186L112 96M236 186L150 60M236 186L76 176" stroke-width="5"/><path d="M480 290L586 382M480 290L644 396M480 290L520 440" stroke-width="4"/></g>
<g fill="url(#eye)" filter="url(#softGlow)"><circle cx="204" cy="160" r="6"/><circle cx="520" cy="330" r="6"/><circle cx="560" cy="356" r="5"/><circle cx="594" cy="380" r="4"/></g>
<!-- legs -->
<path d="M322 356L372 356L364 486L292 486Z" fill="url(#ironD)" stroke="#0b0a09" stroke-width="5"/>
<path d="M380 356L432 356L460 486L390 486Z" fill="url(#ironD)" stroke="#0b0a09" stroke-width="5"/>
<path d="M308 388H360M318 434H356M394 388H446M402 434H448" stroke="url(#gold)" stroke-width="4" opacity=".75"/>
<path d="M286 486H370L378 498H274Z" fill="url(#gold)" stroke="#1a1208" stroke-width="3"/>
<path d="M388 486H466L480 498H382Z" fill="url(#gold)" stroke="#1a1208" stroke-width="3"/>
<!-- tassets & tabard -->
<path d="M318 340L400 340L410 382L344 398L312 372Z" fill="url(#boneD)" stroke="#1a140f" stroke-width="4"/>
<path d="M344 382L372 382L386 470L360 492L336 470Z" fill="url(#cape)" stroke="#1c0b0c" stroke-width="4"/>
<path d="M352 396H368M356 420H372" stroke="url(#gold)" stroke-width="3"/>
<!-- torso -->
<path d="M316 226C336 210 384 210 404 226L410 320L392 356L328 356L310 320Z" fill="url(#porcelain)" stroke="#191410" stroke-width="5"/>
<path d="M322 228C350 246 370 246 398 228" stroke="url(#gold)" stroke-width="6" fill="none"/>
<path d="M360 236L384 262L360 292L336 262Z" fill="url(#gold)" stroke="#3e290d" stroke-width="3"/>
<circle cx="360" cy="262" r="8" fill="url(#eye)" filter="url(#softGlow)"/>
<path d="M310 300L406 276M322 326H398" stroke="#b9a88e" stroke-width="4" opacity=".75"/>
<path d="M398 226C438 250 474 272 498 288L484 312C448 292 418 274 398 256Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M484 300L512 314L500 334L472 318Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M322 228C282 220 242 204 218 180L236 158C262 180 290 196 326 206Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M236 170L208 162L204 184L228 194Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<circle cx="212" cy="172" r="14" fill="url(#light)" filter="url(#softGlow)"/>
<circle cx="500" cy="312" r="14" fill="url(#light)" filter="url(#softGlow)"/>
<!-- head & crown -->
<path d="M348 214L372 214L368 194L352 194Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M360 104C338 104 328 124 330 150C332 176 346 194 360 198C374 194 388 176 390 150C392 124 382 104 360 104Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M334 146L354 152L336 160ZM386 146L366 152L384 160Z" fill="#fff3c4" filter="url(#softGlow)"/>
<path d="M342 174H378M336 132L360 120L384 132" stroke="url(#gold)" stroke-width="3" fill="none"/>
<path d="M326 116L340 84L352 108L360 74L368 108L380 84L394 116Z" fill="url(#gold)" stroke="#3b270c" stroke-width="3"/>
<circle cx="360" cy="100" r="7" fill="url(#eye)" filter="url(#softGlow)"/>
${embers(88, 26, [80, 60, 660, 440])}
`,
    { cracks: 7, halo: 'haloGold' }
  );

/* ---------------------------------------------------------------------- POWER */
const power = () =>
  frame(
    909,
    `
<ellipse cx="360" cy="486" rx="220" ry="26" fill="#000" opacity=".5"/>
<!-- broken halo -->
<g fill="none" stroke="url(#gold)" stroke-linecap="round" filter="url(#softGlow)">
<path d="M292 116A84 26 0 0 1 372 92" stroke-width="7"/>
<path d="M400 94A84 26 0 0 1 442 132" stroke-width="7"/>
<path d="M448 148A84 26 0 0 1 404 176" stroke-width="6" opacity=".8"/>
</g>
<g fill="url(#gold)" filter="url(#softGlow)"><path d="M274 142L286 134L290 150L278 156Z"/><path d="M448 84L460 90L456 104L444 98Z"/><path d="M474 158L486 164L478 176L466 170Z"/></g>
<!-- cape -->
<path d="M392 236C470 260 546 314 604 400C556 420 512 442 470 476C436 420 404 356 372 296Z" fill="url(#cape)" stroke="#1a0709" stroke-width="5"/>
<path d="M430 300C482 344 528 390 558 436M408 332C444 378 470 424 484 462" stroke="#2a070b" stroke-width="4" fill="none" opacity=".7"/>
<!-- back wing feathers of light -->
<g fill="url(#blade)" opacity=".8" filter="url(#softGlow)">
<path d="M398 232C448 200 500 150 534 92C498 110 456 144 418 188Z"/>
<path d="M412 262C474 240 536 204 588 156C544 166 490 190 430 224Z"/>
</g>
<!-- legs lunge -->
<path d="M304 356L370 366L326 414L276 468L236 452L278 402Z" fill="url(#ironD)" stroke="#0a0908" stroke-width="5"/>
<path d="M374 360L434 348L456 428L438 488L392 482L398 420L360 398Z" fill="url(#porcelain)" stroke="#191410" stroke-width="5"/>
<path d="M234 450L294 472L282 496L214 482Z" fill="url(#gold)" stroke="#2c1c08" stroke-width="4"/>
<path d="M390 480H450L462 500H382Z" fill="url(#gold)" stroke="#2c1c08" stroke-width="4"/>
<path d="M404 382H440M410 414H444" stroke="url(#gold)" stroke-width="4" opacity=".85"/>
<path d="M282 388L316 370" stroke="url(#gold)" stroke-width="4" opacity=".8"/>
<!-- torso leaning -->
<path d="M318 220C344 196 394 198 422 226L444 324L416 366L356 372L314 330L300 262Z" fill="url(#porcelain)" stroke="#191410" stroke-width="5"/>
<path d="M324 224C346 248 386 258 420 238" stroke="url(#gold)" stroke-width="6" fill="none"/>
<path d="M322 268L406 292M332 318L420 334" stroke="url(#gold)" stroke-width="4" opacity=".8"/>
<path d="M360 236L388 268L370 318L338 286Z" fill="url(#gold)" stroke="#3a270c" stroke-width="3"/>
<circle cx="366" cy="276" r="9" fill="url(#eye)" filter="url(#softGlow)"/>
<path d="M334 244L352 252L340 262M388 252L408 260L394 272" stroke="#ff8a4d" stroke-width="3" fill="none" opacity=".85"/>
<!-- light cracks on armor -->
<g stroke="#ffe6a8" stroke-width="2.5" fill="none" filter="url(#softGlow)" opacity=".9"><path d="M332 344L346 358L336 372M400 350L414 366L402 380M308 286L322 296L316 310"/></g>
<!-- left blade arm (viewer left) -->
<path d="M322 236C282 226 246 204 220 176L238 154C266 178 296 196 330 206Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M220 176L168 92L182 84L236 160Z" fill="url(#blade)" stroke="#ff9a4d" stroke-width="3" filter="url(#softGlow)"/>
<path d="M198 146L176 116" stroke="#fff" stroke-width="3" opacity=".85"/>
<path d="M210 170L246 160L252 178L220 190Z" fill="url(#gold)" stroke="#3a270c" stroke-width="3"/>
<path d="M214 180L178 218" stroke="url(#blade)" stroke-width="8" filter="url(#softGlow)"/>
<!-- right blade arm (viewer right) -->
<path d="M414 242C452 258 482 290 500 330L476 346C460 308 434 282 402 266Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M490 326L592 394L580 408L478 346Z" fill="url(#blade)" stroke="#ff9a4d" stroke-width="3" filter="url(#softGlow)"/>
<path d="M472 338L512 356L504 374L464 358Z" fill="url(#gold)" stroke="#3a270c" stroke-width="3"/>
<path d="M510 366L536 424" stroke="url(#blade)" stroke-width="8" filter="url(#softGlow)"/>
<!-- head -->
<path d="M346 212L378 218L370 196L350 194Z" fill="url(#porcelain)" stroke="#191410" stroke-width="3"/>
<path d="M360 108C338 110 326 130 330 156C334 180 350 198 366 200C384 194 398 172 398 146C398 122 384 106 360 108Z" fill="url(#porcelain)" stroke="#191410" stroke-width="4"/>
<path d="M336 140L356 148L340 156ZM388 146L368 150L384 162Z" fill="#fff3c4" filter="url(#softGlow)"/>
<path d="M332 122L314 84L340 104L352 76L362 104L388 82L384 120" fill="url(#gold)" stroke="#3b270c" stroke-width="3"/>
<path d="M362 118L374 136L362 152L352 136Z" fill="url(#lens)" stroke="#5a1010" stroke-width="2" filter="url(#softGlow)"/>
<path d="M344 174L364 180L358 190L342 186Z" fill="#241c17" stroke="url(#gold)" stroke-width="2"/>
<!-- light slashes -->
<g fill="none" stroke="url(#blade)" stroke-linecap="round" opacity=".55" filter="url(#softGlow)"><path d="M132 192C174 160 196 132 190 96" stroke-width="4"/><path d="M548 404C584 410 612 430 626 456" stroke-width="4"/></g>
${embers(99, 26, [70, 60, 660, 460])}
`,
    { cracks: 8 }
  );

const files = {
  gutterman,
  'hideous-mass': hideousMass,
  sentry,
  mindflayer,
  drone,
  streetcleaner,
  virtue,
  providence,
  power,
};

mkdirSync(OUT, { recursive: true });
for (const [id, build] of Object.entries(files)) {
  const svg = build();
  writeFileSync(join(OUT, `${id}.svg`), svg, 'utf8');
  console.log(`${id}.svg ${(svg.length / 1024).toFixed(1)} Ko`);
}
