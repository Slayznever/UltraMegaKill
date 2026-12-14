import { embers, parallax, reveal, glitchFlash } from '../lib/fx.js';
import { sound } from '../lib/audio.js';
import { LAYERS } from '../data/layers.js';

const BOOT_LINES = [
  'INITIALIZING HELL-NET TERMINAL  v.2112.08.06',
  'RESOLVING NODE ....................... HELL-07',
  'HANDSHAKE ............................ OK',
  'BLOOD PRESSURE ....................... 88 / ??',
  'SOUL COUNT ........................... 8 412 006 113',
  'ARCHIVE INTEGRITY .................... 62 %',
  'WARNING : HUMANITY NOT FOUND',
  'CONNECTING TO HELL NETWORK...',
];

export async function mount(root) {
  root.innerHTML = `
    <div class="home">
      <div class="boot" id="boot" role="status" aria-live="polite">
        <div class="boot__inner">
          <div class="boot__brand">ARCHIVE TERMINAL // NODE 07</div>
          <div class="boot__log" id="boot-log"></div>
          <div class="boot__bar"><i id="boot-fill"></i></div>
          <div class="boot__meta">
            <span id="boot-status">ESTABLISHING LINK</span>
            <span id="boot-pct">0 %</span>
          </div>
          <button class="boot__skip" id="boot-skip" type="button">SKIP TRANSMISSION [ESC]</button>
        </div>
      </div>

      <section class="hero" aria-labelledby="hero-title">
        <div class="hero__bg" id="hero-bg">
          <img src="img/hero-v1.jpg" alt="Une machine de combat blanche, visière jaune, debout sur une cathédrale en ruine au-dessus d'un Enfer rouge." />
        </div>
        <div class="hero__veil"></div>
        <canvas class="hero__particles" id="hero-particles" aria-hidden="true"></canvas>

        <div class="hero__inner">
          <div class="hero__main">
            <div class="hero__eyebrow">
              <span>HELL-NET // ARCHIVE 07</span>
              <span>CLASSIFICATION : INTERDITE</span>
              <span>2112 — 08 — 06</span>
            </div>

            <h1 class="hero__logo glitch" data-text="ULTRAKILL" id="hero-logo">ULTRAKILL</h1>
            <div class="hero__logo-sub">The Divine Machine</div>

            <h2 class="hero__title" id="hero-title">
              <span>HELL IS NOT A PLACE.</span>
              <span class="thin">IT IS WHAT <span class="blood">REMAINS.</span></span>
            </h2>

            <p class="hero__sub">
              An archive of machines, sinners, angels and the death of humanity.
            </p>

            <div class="hero__actions">
              <a class="btn btn--primary" href="#/lore" data-sound="confirm">
                <span>ENTER THE ARCHIVES</span><span class="btn__arrow">→</span>
              </a>
              <a class="btn" href="#/layers" data-sound="confirm">
                <span>DESCEND INTO HELL</span><span class="btn__arrow">↓</span>
              </a>
            </div>
          </div>

          <aside class="hero__rail" aria-label="État du réseau">
            <div class="hero__rail-row"><span>NODE</span><strong>HELL-07</strong></div>
            <div class="hero__rail-row"><span>COUCHES</span><strong>09</strong></div>
            <div class="hero__rail-row"><span>MACHINES</span><strong class="hot">INVASION</strong></div>
            <div class="hero__rail-row"><span>ANGES</span><strong>2 CONNUS</strong></div>
            <div class="hero__rail-row"><span>DIEU</span><strong class="hot">INTROUVABLE</strong></div>
            <div class="hero__rail-row"><span>SIGNAL</span><strong>60 Hz</strong></div>
          </aside>
        </div>

        <div class="hero__scroll" aria-hidden="true">
          <i></i><span>DESCEND</span>
        </div>
      </section>

      <div class="ticker" aria-hidden="true">
        <div class="ticker__track" id="ticker-a">
          <span>BLOOD IS FUEL</span><span>HELL IS FULL</span><span>THE COUNCIL IS DEAD</span>
          <span>GABRIEL AWAITS</span><span>MANKIND NOT FOUND</span><span>DO NOT PRAY</span>
          <span>SIGNAL CORRUPTED</span><span>KEEP DESCENDING</span>
        </div>
      </div>

      <section class="section" aria-labelledby="dossier-title">
        <div class="wrap">
          <div class="section__head" data-reveal>
            <div>
              <span class="kicker">DOSSIER // 04 SECTIONS</span>
              <h2 class="section__title" id="dossier-title">THE <em>ARCHIVE</em> IS OPEN</h2>
            </div>
            <p class="section__note">
              Quatre accès. Une seule descente. Chaque section est une couche de la même archive :
              les faits y sont classés, les théories isolées, les morts comptées.
            </p>
          </div>

          <div class="dossier-grid" data-reveal>
            <a class="dossier-card" href="#/lore">
              <div>
                <span class="dossier-card__num">01 / LORE</span>
                <h3 class="dossier-card__title">The History of Hell</h3>
                <p class="dossier-card__text">
                  La Guerre Finale, le sang-carburant, l'extinction, la chute des anges.
                  Neuf archives classifiées, du premier conflit au silence de Dieu.
                </p>
              </div>
              <span class="dossier-card__go">OPEN DOSSIER</span>
            </a>
            <a class="dossier-card" href="#/characters">
              <div>
                <span class="dossier-card__num">02 / CHARACTERS</span>
                <h3 class="dossier-card__title">The Damned &amp; The Divine</h3>
                <p class="dossier-card__text">
                  V1, V2, Gabriel, Minos, Sisyphus. Dossiers complets : nature,
                  histoire, capacités, relations, citations, statut final.
                </p>
              </div>
              <span class="dossier-card__go">OPEN ROSTER</span>
            </a>
            <a class="dossier-card" href="#/layers">
              <div>
                <span class="dossier-card__num">03 / LAYERS</span>
                <h3 class="dossier-card__title">Descend Into Hell</h3>
                <p class="dossier-card__text">
                  Neuf couches, neuf péchés, neuf enfers. Environnements, boss,
                  ennemis, secrets et profondeur mesurée.
                </p>
              </div>
              <span class="dossier-card__go">BEGIN DESCENT</span>
            </a>
            <a class="dossier-card" href="#/terminal">
              <div>
                <span class="dossier-card__num">04 / TERMINAL</span>
                <h3 class="dossier-card__title">The Forbidden Database</h3>
                <p class="dossier-card__text">
                  Le terminal fonctionne. Tapez HELP. Certaines commandes
                  n'existent pas. Certaines archives sont scellées.
                </p>
              </div>
              <span class="dossier-card__go">CONNECT</span>
            </a>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="teaser-title">
        <div class="wrap">
          <div class="teaser">
            <div class="teaser__art" data-reveal>
              <div class="teaser__art-img" style="background-image:url('img/earthmover.jpg')"></div>
              <span class="teaser__tag">COUCHE VII — VIOLENCE</span>
              <div class="teaser__art-label">
                <span>1000-THR « EARTHMOVER »<br /><strong>FORTESSE AMBULANTE</strong></span>
                <span>− 8 400 M</span>
              </div>
            </div>

            <div class="teaser__copy" data-reveal>
              <span class="kicker">THE DESCENT</span>
              <h2 class="section__title" id="teaser-title" style="margin:14px 0 20px">
                NINE LAYERS.<br /><em>NO WAY BACK.</em>
              </h2>
              <p>
                L'Enfer n'est pas un châtiment abstrait. C'est une architecture.
                Chaque couche impose son climat, sa faune et sa logique. On ne
                descend pas pour fuir : on descend parce que le sang est en bas.
              </p>
              <p>
                Limbo ment avec son ciel. Lust porte encore les cicatrices de son roi.
                Gluttony digère. Greed compte ses dettes. Wrath noie. Heresy juge.
                Violence se souvient de la guerre. Fraud recompose les visages.
                Treachery attend.
              </p>

              <ul class="teaser__list">
                ${['limbo', 'lust', 'glutony', 'greed']
                  .map((id, i) => {
                    const l = LAYERS.find((x) => x.id === id);
                    return `<li><b>${l.num}</b><span>${l.name} — ${l.sin}</span><span>${l.depth}</span></li>`;
                  })
                  .join('')}
              </ul>

              <a class="btn btn--sm" href="#/layers">
                <span>VIEW ALL LAYERS</span><span class="btn__arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="transmission" aria-label="Transmission interceptée">
        <div class="transmission__mark">✦</div>
        <blockquote class="transmission__quote">
          “HELL IS NOT A PLACE.<br />IT IS WHAT <em>REMAINS</em>.”
        </blockquote>
        <div class="transmission__src">TRANSMISSION INTERCEPTÉE — SOURCE INCONNUE — CANAL 07</div>
        <div class="transmission__wave" aria-hidden="true">
          ${Array.from({ length: 64 })
            .map((_, i) => `<i style="animation-delay:${(i % 12) * 0.11}s"></i>`)
            .join('')}
        </div>
      </section>

      <section class="section" aria-labelledby="access-title">
        <div class="wrap">
          <div class="section__head" data-reveal>
            <div>
              <span class="kicker">RESTRICTED ACCESS</span>
              <h2 class="section__title" id="access-title">TWO <em>DOORS</em> LEFT</h2>
            </div>
            <p class="section__note">
              L'une mène à la base de données interdite. L'autre ouvre une arène.
              Dans les deux cas, l'Enfer vous verra entrer.
            </p>
          </div>

          <div class="split-cta" data-reveal>
            <a class="split-cta__panel" href="#/terminal">
              <div>
                <span class="kicker">TERMINAL / 05</span>
                <h3>THE FORBIDDEN DATABASE</h3>
                <p>
                  Un terminal militaire abandonné, encore alimenté. Tapez des commandes.
                  Certaines répondent. Certaines débloquent des archives. Certaines ne
                  devraient pas exister.
                </p>
              </div>
              <span class="dossier-card__go">CONNECT TO NODE 07</span>
            </a>
            <a class="split-cta__panel" href="#/play">
              <div>
                <span class="kicker">SIMULATION / 06</span>
                <h3>THE BLOOD SIMULATOR</h3>
                <p>
                  Une arène, trois armes, des husks, du sang. Une version jouable
                  du protocole V1 : survivre, enchaîner, se réparer en frappant.
                </p>
              </div>
              <span class="dossier-card__go">DESCEND INTO ARENA</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  `;

  // Duplicate the ticker so the loop is seamless.
  const ticker = root.querySelector('#ticker-a');
  if (ticker) ticker.insertAdjacentHTML('afterend', ticker.outerHTML.replace('id="ticker-a"', ''));

  const cleanupFns = [];
  const cleanupParticles = embers(root.querySelector('#hero-particles'));
  cleanupFns.push(cleanupParticles);
  cleanupFns.push(parallax(root.querySelector('#hero-bg'), 16));
  cleanupFns.push(reveal(root));

  const onSound = (e) => {
    const el = e.target.closest('[data-sound]');
    if (el) sound.blip('confirm');
  };
  root.addEventListener('click', onSound);
  cleanupFns.push(() => root.removeEventListener('click', onSound));

  const logo = root.querySelector('#hero-logo');
  const glitchTimer = setInterval(() => {
    if (Math.random() > 0.72) glitchFlash(180);
    if (logo) {
      logo.style.setProperty('--gx', `${(Math.random() - 0.5) * 3}px`);
    }
  }, 6200);
  cleanupFns.push(() => clearInterval(glitchTimer));

  // Boot sequence, only once per session.
  const boot = root.querySelector('#boot');
  const log = root.querySelector('#boot-log');
  const fill = root.querySelector('#boot-fill');
  const pct = root.querySelector('#boot-pct');
  const status = root.querySelector('#boot-status');
  const skip = root.querySelector('#boot-skip');

  const timers = [];
  const bootState = { done: false, wiped: false };

  const finishBoot = () => {
    if (bootState.done) return;
    bootState.done = true;
    timers.forEach(clearTimeout);
    if (!boot) return;
    boot.classList.add('is-done');
    status && (status.textContent = 'ACCESS GRANTED');
    fill && (fill.style.width = '100%');
    pct && (pct.textContent = '100 %');
    setTimeout(() => {
      if (boot && boot.parentNode) boot.remove();
    }, 1000);
  };

  const skipBoot = (e) => {
    e?.preventDefault();
    if (!bootState.done) {
      sound.blip('tick');
      finishBoot();
    }
  };

  const seen = sessionStorage.getItem('udm-boot') === '1';
  if (seen) {
    boot?.remove();
  } else {
    sessionStorage.setItem('udm-boot', '1');
    skip?.addEventListener('click', skipBoot);
    const onKey = (e) => {
      if (e.key === 'Escape' && !bootState.done) skipBoot(e);
    };
    window.addEventListener('keydown', onKey);
    cleanupFns.push(() => window.removeEventListener('keydown', onKey));

    let step = 0;
    const total = BOOT_LINES.length;
    const runLine = () => {
      if (bootState.done) return;
      if (step >= total) {
        status && (status.textContent = 'HELL NETWORK LINKED');
        fill && (fill.style.width = '100%');
        pct && (pct.textContent = '100 %');
        const t = setTimeout(finishBoot, 700);
        timers.push(t);
        return;
      }
      const text = BOOT_LINES[step];
      const line = document.createElement('div');
      line.className = 'boot__line';
      const isWarn = /WARNING|CONNECTING/i.test(text);
      line.innerHTML = isWarn
        ? `<span style="color:#ff2020">${text}</span>`
        : `${text} <span class="ok">OK</span>`;
      log.appendChild(line);
      requestAnimationFrame(() => line.classList.add('is-in'));
      log.scrollTop = log.scrollHeight;
      step++;
      const progress = Math.round((step / total) * 100);
      fill && (fill.style.width = `${progress}%`);
      pct && (pct.textContent = `${progress} %`);
      if (step === Math.ceil(total * 0.5)) {
        status && (status.textContent = 'SOUL COUNT ANOMALY');
        sound.blip('error');
      }
      timers.push(setTimeout(runLine, isWarn ? 520 : 210 + Math.random() * 120));
    };
    timers.push(setTimeout(runLine, 420));
    cleanupFns.push(() => timers.forEach(clearTimeout));
  }

  // Small numeric flavour on the hero rail.
  const rail = root.querySelectorAll('.hero__rail-row strong');
  if (rail.length) {
    const t = setInterval(() => {
      const el = rail[5];
      if (el && !el.dataset.static) el.textContent = `60 Hz`;
    }, 4000);
    cleanupFns.push(() => clearInterval(t));
  }

  return () => {
    timers.forEach(clearTimeout);
    cleanupFns.forEach((fn) => typeof fn === 'function' && fn());
    const b = document.getElementById('boot');
    b?.remove();
  };
}
