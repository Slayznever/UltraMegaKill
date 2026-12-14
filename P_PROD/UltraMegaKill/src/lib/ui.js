/* Chrome: navigation, footer, toasts, page transitions. */

import { sound } from './audio.js';

export const NAV_ITEMS = [
  { key: '', label: 'HOME', num: '01' },
  { key: 'lore', label: 'LORE', num: '02' },
  { key: 'characters', label: 'CHARACTERS', num: '03' },
  { key: 'layers', label: 'LAYERS', num: '04' },
  { key: 'terminal', label: 'TERMINAL', num: '05' },
  { key: 'play', label: 'PLAY', num: '06' },
];

const SIGIL = `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <circle cx="20" cy="20" r="18" stroke="#8B0000" stroke-width="0.8"/>
  <circle cx="20" cy="20" r="11" stroke="#5a1010" stroke-width="0.6"/>
  <path d="M20 3v34M4 20h32" stroke="#8B0000" stroke-width="0.7"/>
  <path d="M20 12l5 8-5 8-5-8 5-8z" stroke="#d8d3ca" stroke-width="0.8"/>
  <circle cx="20" cy="20" r="2" fill="#FF2020"/>
</svg>`;

export function mountNav(nav) {
  nav.innerHTML = `
    <div class="nav__inner">
      <a class="nav__brand" href="#/" aria-label="ULTRAKILL — The Divine Machine, accueil">
        <span class="nav__sigil">${SIGIL}</span>
        <span class="nav__brandtext">
          <span class="nav__word">ULTRAKILL</span>
          <span class="nav__sub">THE DIVINE MACHINE</span>
        </span>
      </a>
      <div class="nav__links" id="nav-links">
        ${NAV_ITEMS.map(
          (item) => `<a class="nav__link" data-route="${item.key}" href="#/${item.key}">
            ${item.label}<sup>${item.num}</sup>
          </a>`
        ).join('')}
      </div>
      <div class="nav__right">
        <button class="nav__audio" id="audio-toggle" type="button" aria-pressed="false" title="Son d'ambiance">
          <span class="nav__audio-bars"><i></i><i></i><i></i><i></i></span>
          <span id="audio-label">AUDIO OFF</span>
        </button>
        <button class="nav__burger" id="nav-burger" type="button" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;

  const burger = nav.querySelector('#nav-burger');
  const links = nav.querySelector('#nav-links');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    sound.blip('hover');
  });

  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      sound.blip('tick');
    }
  });

  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const stickyNav = (route) => {
    nav.querySelectorAll('.nav__link').forEach((a) => {
      a.classList.toggle('is-active', a.dataset.route === route);
    });
  };

  return { setActive: stickyNav };
}

export function mountAudioButton(onLabel) {
  const btn = document.getElementById('audio-toggle');
  const label = document.getElementById('audio-label');
  if (!btn) return;
  const sync = () => {
    const on = sound.enabled;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'AUDIO ON' : 'AUDIO OFF';
    onLabel?.(on);
  };
  btn.addEventListener('click', async () => {
    await sound.toggle();
    sync();
    sound.blip(sound.enabled ? 'confirm' : 'tick');
  });
  sync();
  return sync;
}

export function mountFooter(footer) {
  footer.innerHTML = `
    <div class="footer__grid">
      <div>
        <div class="footer__brand">ULTRAKILL<span>THE DIVINE MACHINE</span></div>
        <p class="footer__text">
          Archive non officielle de l'Enfer. Projet narratif de fan consacré au lore,
          aux machines et aux anges d'ULTRAKILL. Aucune affiliation avec New Blood Interactive
          ou Arsi "Hakita" Patala.
        </p>
      </div>
      <div class="footer__col">
        <h4>ARCHIVE</h4>
        <a href="#/lore">Histoire &amp; lore</a>
        <a href="#/characters">Personnages</a>
        <a href="#/layers">Couches de l'Enfer</a>
        <a href="#/terminal">Terminal</a>
      </div>
      <div class="footer__col">
        <h4>SYSTÈME</h4>
        <span>NODE : HELL-NET / 07</span>
        <span>FIRMWARE : V1.2112.08.06</span>
        <span>CONNEXION : SATURÉE</span>
        <span>INTÉGRITÉ : 62 %</span>
      </div>
      <div class="footer__col">
        <h4>AVERTISSEMENT</h4>
        <span>Le sang est une ressource.</span>
        <span>L'Enfer est un organisme.</span>
        <span>Dieu est introuvable.</span>
        <span>Continuer la descente.</span>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2112 — ARCHIVE DU DERNIER TÉMOIN · FAN PROJECT</span>
      <span class="dim">SIGNAL : 60 Hz · LATENCE : 0,011 s · PROFONDEUR : 9 COUCHES</span>
    </div>
  `;
}

export function toast(message, ms = 2600) {
  const zone = document.getElementById('toast-zone');
  if (!zone) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  zone.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 420);
  }, ms);
}

export function go(route) {
  const next = `#/${route}`;
  if (location.hash === next) return;
  location.hash = next;
}

export function curtain() {
  const el = document.getElementById('curtain');
  if (!el) return { show: () => {}, hide: () => {} };
  return {
    show() {
      el.classList.add('is-on');
    },
    hide() {
      el.classList.remove('is-on');
    },
  };
}
