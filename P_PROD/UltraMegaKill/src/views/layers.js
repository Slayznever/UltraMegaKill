import { LAYERS } from '../data/layers.js';
import { sound } from '../lib/audio.js';
import { reveal, scramble } from '../lib/fx.js';

function layerArt(accent) {
  return `<svg class="layer-sigil" viewBox="0 0 400 400" fill="none" aria-hidden="true">
    <circle cx="200" cy="200" r="182" stroke="currentColor" stroke-width="0.7" opacity="0.5"/>
    <circle cx="200" cy="200" r="150" stroke="currentColor" stroke-width="0.5" opacity="0.35"/>
    <path d="M200 24v352M24 200h352" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
    <path d="M200 52l124 296H76z" stroke="currentColor" stroke-width="1" opacity="0.55"/>
    <path d="M200 348L76 52h248z" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
    <circle cx="200" cy="200" r="96" stroke="currentColor" stroke-width="1.2"/>
    <circle cx="200" cy="200" r="66" stroke="currentColor" stroke-width="0.6"/>
    <path d="M200 134l57 33v66l-57 33-57-33v-66z" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="200" cy="200" r="10" fill="currentColor"/>
    <path d="M104 200h24M272 200h24M200 104v24M200 272v24" stroke="currentColor" stroke-width="1.6"/>
  </svg>`;
}

export async function mount(root) {
  let current = 0;
  let lastFocus = null;

  root.innerHTML = `
    <div class="page">
      <header class="pagehead">
        <div class="pagehead__grid" aria-hidden="true"></div>
        <div class="pagehead__inner">
          <div class="pagehead__kicker kicker">DESCENT // 03 — CARTOGRAPHIE INFERNALE</div>
          <h1 class="pagehead__title">THE <span>LAYERS</span></h1>
          <div class="pagehead__row">
            <p class="pagehead__desc">
              Neuf couches, neuf péchés, une seule direction. Chaque strate est un
              monde avec son climat, sa faune et ses règles. La profondeur indiquée
              est une estimation du terminal : l'Enfer n'a jamais fourni de plan.
            </p>
            <div class="pagehead__meta">
              <span>COUCHES <b>09</b></span>
              <span>PROFONDEUR MAX <b>− 10 800 M</b></span>
              <span>DONNÉES SCELLÉES <b>01</b></span>
            </div>
          </div>
        </div>
      </header>

      <div class="descent">
        <div class="descent__intro">
          <p>
            On ne visite pas l'Enfer : on le traverse. Chaque porte franchie
            modifie la lumière, l'air et la nature des âmes. Les couches
            supérieures ont déjà été vidées par les machines. Les inférieures
            les attendent.
          </p>
          <p class="mono" style="font-size:10px;letter-spacing:.22em;color:#6a655e;line-height:2">
            REPÈRE : PRELUDE — BOUCHE DE L'ENFER<br />
            ORIGINE DES DONNÉES : TERMINALS, LIVRES, RELEVÉS V1<br />
            AVERTISSEMENT : TREACHERY NON CARTOGRAPHIÉE
          </p>
        </div>

        <div class="descend-list">
          ${LAYERS.map(
            (l, i) => `
            <button class="stratum" type="button" data-layer="${l.id}" style="--acc:${l.accent}" data-reveal>
              <span class="stratum__num">${l.num}</span>
              <span class="stratum__main">
                <span class="stratum__name">${l.name}</span>
                <span class="stratum__sin">${l.sin}</span>
              </span>
              <span class="stratum__info">${l.tagline}</span>
              <span class="stratum__depth">${l.depth}<span class="stratum__enter">${l.sealed ? 'SCELLÉ' : 'DESCENDRE →'}</span></span>
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="layer-view" id="layer-view" role="dialog" aria-modal="true" aria-label="Couche de l'Enfer">
        <div id="layer-panel"></div>
      </div>
    </div>
  `;

  const view = root.querySelector('#layer-view');
  const panel = root.querySelector('#layer-panel');
  const cleanups = [];

  const open = (index) => {
    current = (index + LAYERS.length) % LAYERS.length;
    const l = LAYERS[current];
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    view.style.setProperty('--acc', l.accent);
    view.classList.add('is-open');
    view.scrollTop = 0;

    panel.innerHTML = `
      <div class="layer-view__hero">
        <div class="layer-view__art">${layerArt(l.accent)}</div>
        <div class="layer-view__num">${l.num}</div>
        <div class="layer-view__inner">
          <div class="layer-view__kicker">COUCHE ${l.num} · ${l.sin.toUpperCase()} · ${l.depth}</div>
          <h2 class="layer-view__name" id="layer-name">${l.name}</h2>
          <p class="layer-view__sin">${l.tagline}</p>
        </div>
      </div>

      <div class="layer-sheet">
        <div>
          <section class="dossier__section">
            <h4>ENVIRONNEMENT</h4>
            <p>${l.env}</p>
          </section>

          <section class="dossier__section">
            <h4>HISTOIRE &amp; SIGNIFICATION</h4>
            ${l.history.map((p) => `<p>${p}</p>`).join('')}
            <div class="layer-sheet__note">${l.sin}. ${l.sealed ? 'Cette couche n’est pas encore jouable : les données sont classées « scellées ». Rien ici n’est confirmé au-delà de ce que le jeu a montré.' : 'Données recoupées par les Terminals, les livres et les relevés de V1.'}</div>
          </section>

          <section class="dossier__section">
            <h4>BOSS &amp; ÉVÉNEMENTS</h4>
            <p><strong style="color:var(--bone)">${l.boss.name}</strong><br /><span class="dim">${l.boss.note}</span></p>
            <dl class="layer-data">
              <div><dt>COUCHE</dt><dd>${l.num} — ${l.name}</dd></div>
              <div><dt>PROFONDEUR</dt><dd>${l.depth}</dd></div>
              <div><dt>NIVEAUX CONNUS</dt><dd>${l.levelCodes.join(' · ')}</dd></div>
              <div><dt>STATUT</dt><dd>${l.sealed ? 'SCELLÉE' : 'TRAVERSÉE PAR V1'}</dd></div>
            </dl>
          </section>
        </div>

        <aside>
          <section class="dossier__section">
            <h4>ENNEMIS ASSOCIÉS</h4>
            <div class="enemy-tags">
              ${l.enemies.map((e) => `<span class="ability">${e}</span>`).join('')}
            </div>
          </section>

          <section class="dossier__section">
            <h4>SECRETS &amp; FRAGMENTS</h4>
            <ul class="secret-list">
              ${l.secrets.map((s) => `<li>${s}</li>`).join('')}
            </ul>
          </section>

          <section class="dossier__section">
            <h4>TRANSMISSION</h4>
            <blockquote class="quote">
              <p>${l.quote.text}</p>
              <cite>${l.quote.source}</cite>
            </blockquote>
          </section>

          <section class="dossier__section">
            <h4>CONNEXIONS</h4>
            ${l.connections
              .map((id) => {
                const target = LAYERS.find((x) => x.id === id);
                return target
                  ? `<button class="chip" type="button" data-layer="${target.id}">${target.name}</button>`
                  : '';
              })
              .join(' ')}
          </section>
        </aside>
      </div>

      <div class="layer-view__foot">
        <button class="layer-view__close" type="button" data-close>← REMONTER À LA CARTOGRAPHIE</button>
        <div class="layer-nav">
          <button type="button" data-prev aria-label="Couche précédente">↑</button>
          <button type="button" data-next aria-label="Couche suivante">↓</button>
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = LAYERS.findIndex((x) => x.id === btn.dataset.layer);
        if (idx >= 0) open(idx);
      });
    });
    panel.querySelector('[data-close]')?.addEventListener('click', close);
    panel.querySelector('[data-prev]')?.addEventListener('click', () => open(current - 1));
    panel.querySelector('[data-next]')?.addEventListener('click', () => open(current + 1));

    const name = panel.querySelector('#layer-name');
    if (name) {
      const txt = name.textContent;
      name.textContent = '';
      scramble(name, txt, 500);
    }
    sound.blip('confirm');
  };

  function close() {
    view.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    sound.blip('tick');
  }

  root.querySelector('.descend-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-layer]');
    if (!btn) return;
    const idx = LAYERS.findIndex((l) => l.id === btn.dataset.layer);
    if (idx >= 0) open(idx);
  });

  const onKey = (e) => {
    if (!view.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowDown') open(current + 1);
    if (e.key === 'ArrowUp') open(current - 1);
  };
  window.addEventListener('keydown', onKey);
  cleanups.push(() => {
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
  });

  cleanups.push(reveal(root));
  return () => cleanups.forEach((fn) => fn());
}
