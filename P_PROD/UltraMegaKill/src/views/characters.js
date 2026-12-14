import { CHARACTERS } from '../data/characters.js';
import { sound } from '../lib/audio.js';
import { reveal, scramble } from '../lib/fx.js';

const FACTION = (c) => {
  if (c.cls.includes('Prime')) return 'PRIME SOULS';
  if (c.cls.includes('Angel')) return 'ANGES';
  if (c.cls.includes('Husk')) return 'HUSKS';
  if (c.cls.includes('Machine')) return 'MACHINES';
  if (c.cls.includes('Construction')) return 'CONSTRUCTIONS';
  return 'CRÉATURES';
};

const SIGILS = {
  eye: `<circle cx="100" cy="100" r="62" stroke="currentColor" stroke-width="1.4"/><path d="M40 100c26-34 94-34 120 0-26 34-94 34-120 0z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="100" cy="100" r="15" fill="currentColor"/><path d="M100 20v28M100 152v28M20 100h28M152 100h28" stroke="currentColor" stroke-width="1"/>`,
  sword: `<path d="M100 18l14 34v92l-14 26-14-26V52z" stroke="currentColor" stroke-width="1.6" fill="rgba(255,255,255,0.03)"/><path d="M60 132h80M100 164v24" stroke="currentColor" stroke-width="2.4"/><circle cx="100" cy="100" r="72" stroke="currentColor" stroke-width="0.8" opacity="0.5"/>`,
  terminal: `<rect x="36" y="52" width="128" height="86" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M52 76l18 14-18 14M82 106h34" stroke="currentColor" stroke-width="2"/><path d="M72 150h56l10 18H62z" stroke="currentColor" stroke-width="1.4"/><circle cx="146" cy="68" r="3" fill="currentColor"/>`,
  wing: `<path d="M100 40c-22 18-34 44-34 70 0 16 8 28 20 30 6-40 8-66 14-84 6 34 10 62 18 84 14-6 20-20 16-38-6-28-18-48-34-62z" stroke="currentColor" stroke-width="1.4" fill="none"/><circle cx="100" cy="28" r="10" stroke="currentColor" stroke-width="1.4"/><path d="M26 152h148" stroke="currentColor" stroke-width="1"/>`,
  wave: `<path d="M20 120c18-26 34-26 52 0s34 26 52 0 34-26 52 0" stroke="currentColor" stroke-width="2" fill="none"/><path d="M20 144c18-26 34-26 52 0s34 26 52 0 34-26 52 0" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/><path d="M56 92c14-30 32-44 44-44s30 14 44 44" stroke="currentColor" stroke-width="1.4" fill="none"/><circle cx="100" cy="66" r="8" fill="currentColor"/>`,
  mirror: `<rect x="52" y="34" width="96" height="122" rx="48" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M100 44v112M62 70h76M62 96h76M62 122h76" stroke="currentColor" stroke-width="0.8" opacity="0.6"/><path d="M34 160l34-40M166 160l-34-40" stroke="currentColor" stroke-width="1.4"/>`,
  crown: `<path d="M48 122l-10-56 32 22 30-44 30 44 32-22-10 56z" stroke="currentColor" stroke-width="1.8" fill="rgba(255,255,255,0.03)"/><path d="M48 134h104M64 152h72" stroke="currentColor" stroke-width="1.4"/><circle cx="100" cy="102" r="6" fill="currentColor"/>`,
};

function sigil(kind) {
  return `<svg viewBox="0 0 200 200" aria-hidden="true">${SIGILS[kind] || SIGILS.eye}</svg>`;
}

export async function mount(root) {
  let current = 0;
  let filter = 'ALL';

  root.innerHTML = `
    <div class="page">
      <header class="pagehead">
        <div class="pagehead__grid" aria-hidden="true"></div>
        <div class="pagehead__inner">
          <div class="pagehead__kicker kicker">ROSTER // 02 — DOSSIERS INDIVIDUELS</div>
          <h1 class="pagehead__title">THE DAMNED<br /><span>AND THE DIVINE</span></h1>
          <div class="pagehead__row">
            <p class="pagehead__desc">
              Machines, anges, husks, Prime Souls, constructeurs de chair.
              Chaque dossier contient la nature, l'origine, l'histoire complète,
              la personnalité, les capacités, les relations, les citations et le
              statut final.
            </p>
            <div class="pagehead__meta">
              <span>DOSSIERS <b>${String(CHARACTERS.length).padStart(2, '0')}</b></span>
              <span>MACHINES <b>05</b></span>
              <span>ANGES <b>03</b></span>
              <span>PRIME SOULS <b>02</b></span>
            </div>
          </div>
        </div>
      </header>

      <div class="roster-wrap">
        <div class="roster-bar">
          <span class="kicker">SÉLECTIONNEZ UN DOSSIER</span>
          <div class="filter-row" id="char-filters">
            ${['ALL', 'MACHINES', 'ANGES', 'HUSKS', 'PRIME SOULS', 'CONSTRUCTIONS', 'CRÉATURES']
              .map(
                (f) =>
                  `<button class="filter-btn${f === 'ALL' ? ' is-on' : ''}" type="button" data-filter="${f}">${
                    f === 'ALL' ? 'TOUS' : f
                  }</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="roster-grid" id="roster-grid">
          ${CHARACTERS.map((c, i) => cardMarkup(c, i)).join('')}
        </div>
      </div>

      <div class="dossier" id="dossier" role="dialog" aria-modal="true" aria-label="Dossier de personnage">
        <div class="dossier__panel" id="dossier-panel"></div>
      </div>
    </div>
  `;

  const grid = root.querySelector('#roster-grid');
  const dossier = root.querySelector('#dossier');
  const panel = root.querySelector('#dossier-panel');
  const cleanups = [];
  let lastFocus = null;

  const open = (index) => {
    current = (index + CHARACTERS.length) % CHARACTERS.length;
    const c = CHARACTERS[current];
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    dossier.classList.add('is-open');
    panel.innerHTML = dossierMarkup(c);
    sound.blip('confirm');

    const name = panel.querySelector('.dossier__name');
    if (name) {
      const txt = name.textContent;
      name.textContent = '';
      scramble(name, txt, 480);
    }

    requestAnimationFrame(() => {
      panel.querySelectorAll('.stat-bar i').forEach((bar) => {
        bar.style.width = `${bar.dataset.value}%`;
      });
    });

    panel.querySelector('.dossier__close')?.addEventListener('click', close);
    panel.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = CHARACTERS.findIndex((x) => x.id === btn.dataset.go);
        if (idx >= 0) open(idx);
      });
    });
    panel.querySelector('[data-prev]')?.addEventListener('click', () => open(current - 1));
    panel.querySelector('[data-next]')?.addEventListener('click', () => open(current + 1));
    panel.querySelector('.dossier__hero')?.scrollIntoView({ block: 'nearest' });
  };

  function close() {
    dossier.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    sound.blip('tick');
  }

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-char]');
    if (!card) return;
    const idx = CHARACTERS.findIndex((c) => c.id === card.dataset.char);
    if (idx >= 0) open(idx);
  });

  dossier.addEventListener('click', (e) => {
    if (e.target === dossier) close();
  });

  const onKey = (e) => {
    if (!dossier.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') open(current + 1);
    if (e.key === 'ArrowLeft') open(current - 1);
    if (e.key === 'Tab') {
      const f = panel.querySelectorAll('button, a[href]');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  window.addEventListener('keydown', onKey);
  cleanups.push(() => {
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
  });

  root.querySelector('#char-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filter = btn.dataset.filter;
    root.querySelectorAll('#char-filters .filter-btn').forEach((b) => b.classList.toggle('is-on', b === btn));
    grid.querySelectorAll('.charcard-wrap').forEach((wrap) => {
      const c = CHARACTERS.find((x) => x.id === wrap.dataset.id);
      wrap.style.display = filter === 'ALL' || FACTION(c) === filter ? '' : 'none';
    });
    sound.blip('tick');
  });

  cleanups.push(reveal(root));
  return () => cleanups.forEach((fn) => fn());
}

function cardMarkup(c, i) {
  const media = c.image
    ? `<img src="${c.image}" alt="${c.name} — ${c.title}" loading="lazy" class="${c.tone ? `tone-${c.tone}` : ''}" />`
    : `<span class="charcard__sigil">${sigil(c.sigil)}</span>`;

  return `
    <div class="charcard-wrap" data-id="${c.id}" data-reveal data-delay="${(i % 4) * 60}">
      <button class="charcard ${!c.image ? (c.art === 'flesh' ? 'charcard--flesh' : 'charcard--sigil') : ''}" type="button" data-char="${c.id}" aria-label="Ouvrir le dossier ${c.name}">
        <span class="charcard__media">${media}<span class="charcard__grid"></span></span>
        <span class="charcard__top"><span>${c.cls.toUpperCase()}</span><span>${String(i + 1).padStart(2, '0')}</span></span>
        <span class="charcard__body">
          <span class="charcard__class">DOSSIER ${String(i + 1).padStart(2, '0')} · ${FACTION(c)}</span>
          <span class="charcard__name">${c.name}</span>
          <span class="charcard__title">${c.title}</span>
          <span class="charcard__open">OPEN DOSSIER →</span>
        </span>
      </button>
    </div>
  `;
}

function dossierMarkup(c) {
  const stats = Object.entries(c.stats)
    .map(
      ([k, v]) => `<div class="stat-row">
        <div class="stat-row__top"><span>${k}</span><b>${v}</b></div>
        <div class="stat-bar"><i data-value="${v}"></i></div>
      </div>`
    )
    .join('');

  return `
    <button class="dossier__close" type="button" aria-label="Fermer le dossier">✕</button>
    <div class="dossier__hero">
      ${c.image ? `<img src="${c.image}" alt="" class="${c.tone ? `tone-${c.tone}` : ''}" />` : ''}
      <div class="dossier__hero-inner">
        <span class="dossier__class">${c.cls} · ${c.classification}</span>
        <h2 class="dossier__name">${c.name}</h2>
        <p class="dossier__title">${c.title}</p>
      </div>
    </div>

    <div class="dossier__body">
      <div>
        <section class="dossier__section">
          <h4>NATURE &amp; ORIGINE</h4>
          <p>${c.nature}</p>
          <div class="dossier-list">
            <li><span>ORIGINE</span><span>${c.origin}</span></li>
            <li><span>COMBAT</span><span>${c.combat}</span></li>
            <li><span>STATUT</span><span style="color:#d8d3ca">${c.status}</span></li>
          </div>
        </section>

        <section class="dossier__section">
          <h4>HISTOIRE COMPLÈTE</h4>
          ${c.history.map((p) => `<p>${p}</p>`).join('')}
        </section>

        <section class="dossier__section">
          <h4>PERSONNALITÉ</h4>
          <p>${c.personality}</p>
        </section>

        <section class="dossier__section">
          <h4>CAPACITÉS</h4>
          <div class="dossier__abilities">
            ${c.abilities.map((a) => `<span class="ability">${a}</span>`).join('')}
          </div>
        </section>

        <section class="dossier__section">
          <h4>IMPORTANCE DANS LE LORE</h4>
          <p>${c.importance}</p>
        </section>

        <section class="dossier__section">
          <h4>CITATIONS</h4>
          ${c.quotes
            .map((q) => `<blockquote class="dossier__quote">“${q.text}”<cite>${q.src}</cite></blockquote>`)
            .join('')}
        </section>
      </div>

      <aside class="dossier__side">
        <section class="dossier__section">
          <h4>ÉVALUATION</h4>
          ${stats}
        </section>

        <section class="dossier__section">
          <h4>RELATIONS</h4>
          ${c.relations
            .map(
              (r) => `<button class="relation" type="button" data-go="${r.to}">
                ${r.note}<span>${r.to}</span>
              </button>`
            )
            .join('')}
        </section>

        <section class="dossier__section">
          <h4>CLASSIFICATION</h4>
          <p style="font-size:12px">${c.classification}<br /><span class="dim">${
            c.classification === 'CONFIRMÉ'
              ? 'Établi par le jeu.'
              : c.classification === 'INTERPRÉTATION'
              ? 'Lecture cohérente des indices.'
              : 'Spéculation non confirmée.'
          }</span></p>
        </section>
      </aside>
    </div>

    <div class="dossier__nav">
      <button class="btn btn--sm btn--ghost" type="button" data-prev><span>← PRÉCÉDENT</span></button>
      <button class="btn btn--sm btn--ghost" type="button" data-next><span>SUIVANT →</span></button>
    </div>
  `;
}
