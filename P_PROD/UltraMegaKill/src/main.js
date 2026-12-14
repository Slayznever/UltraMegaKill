import './styles/base.css';
import './styles/views.css';

import { sound } from './lib/audio.js';
import { bindCursorGlow } from './lib/fx.js';
import { mountNav, mountFooter, mountAudioButton, curtain, toast } from './lib/ui.js';

const routes = {
  '': () => import('./views/home.js'),
  lore: () => import('./views/lore.js'),
  characters: () => import('./views/characters.js'),
  layers: () => import('./views/layers.js'),
  terminal: () => import('./views/terminal.js'),
  play: () => import('./views/play.js'),
};

const app = document.getElementById('app');
const nav = document.getElementById('site-nav');
const footer = document.getElementById('site-footer');
const curtainFx = curtain();

const chrome = mountNav(nav);
mountFooter(footer);
mountAudioButton();
bindCursorGlow(document.getElementById('cursor-glow'));

// First interaction starts the ambience (requested ambient sound, user can mute).
let audioArmed = true;
const armAudio = async () => {
  if (!audioArmed) return;
  audioArmed = false;
  window.removeEventListener('pointerdown', armAudio);
  window.removeEventListener('keydown', armAudio);
  const ok = await sound.start();
  if (ok) {
    updateAudioButton();
    toast('AUDIO // AMBIANCE DE L’ENFER ACTIVÉE — COUPER DANS LA BARRE');
  }
};
window.addEventListener('pointerdown', armAudio, { once: false });
window.addEventListener('keydown', armAudio, { once: false });

function updateAudioButton() {
  const btn = document.getElementById('audio-toggle');
  const label = document.getElementById('audio-label');
  if (!btn || !label) return;
  btn.classList.toggle('is-on', sound.enabled);
  btn.setAttribute('aria-pressed', String(sound.enabled));
  label.textContent = sound.enabled ? 'AUDIO ON' : 'AUDIO OFF';
}

let cleanup = null;
let currentRoute = null;
let navigating = false;

function parseRoute() {
  const raw = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
  return Object.prototype.hasOwnProperty.call(routes, raw) ? raw : '';
}

function navTitle(route) {
  const map = {
    '': 'HOME',
    lore: 'LORE',
    characters: 'CHARACTERS',
    layers: 'LAYERS',
    terminal: 'TERMINAL',
    play: 'PLAY',
  };
  return map[route] || 'ARCHIVE';
}

async function render(route, { initial = false } = {}) {
  if (navigating) return;
  navigating = true;
  const curtainText = document.querySelector('.curtain__text');
  if (!initial) {
    curtainFx.show();
    if (curtainText) curtainText.textContent = `OPENING ${navTitle(route)}`;
    await new Promise((r) => setTimeout(r, 240));
  }

  try {
    if (typeof cleanup === 'function') cleanup();
    cleanup = null;

    const mod = await routes[route]();
    app.innerHTML = '';
    const maybeCleanup = await mod.mount(app, { route, sound });
    cleanup = typeof maybeCleanup === 'function' ? maybeCleanup : null;
    currentRoute = route;
    chrome.setActive(route);
    document.body.dataset.route = route;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (route === 'play' || route === 'terminal' || route === 'layers' || route === 'characters') {
      footer.style.display = 'none';
    } else {
      footer.style.display = '';
    }
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="page" style="padding:160px 24px;text-align:center;font-family:var(--font-mono)">
      <p style="color:var(--red);letter-spacing:.3em">CONNECTION TO ARCHIVE LOST</p>
      <p style="color:#777;font-size:12px;margin-top:12px">${String(err?.message || err)}</p>
      <a href="#/" style="color:var(--bone);border-bottom:1px solid #8b0000;display:inline-block;margin-top:20px">RETOUR</a>
    </div>`;
  } finally {
    curtainFx.hide();
    navigating = false;
  }
}

window.addEventListener('hashchange', () => {
  const route = parseRoute();
  if (route !== currentRoute) render(route);
});

if (!location.hash) location.replace('#/');
render(parseRoute(), { initial: true });

// Keyboard shortcut: M toggles ambience, unless typing.
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.key.toLowerCase() === 'm') {
    sound.toggle().then(updateAudioButton);
  }
});
