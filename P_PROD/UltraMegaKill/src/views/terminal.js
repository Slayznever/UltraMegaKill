import { sound } from '../lib/audio.js';
import { glitchFlash } from '../lib/fx.js';
import { LORE } from '../data/lore.js';
import { CHARACTERS } from '../data/characters.js';
import { LAYERS } from '../data/layers.js';

const PROMPT = 'V1@HELL:~$';
const STORE_KEY = 'udm-terminal-unlocked';
const LOCKED = {
  testament: {
    id: 'testament',
    title: 'TESTAMENT IV — LUCIFER',
    code: '0451',
    text: [
      '> TESTAMENT IV — FRAGMENT RÉCUPÉRÉ',
      '',
      '« Et l’ange si brillant, si beau, demanda pourquoi.',
      'Pourquoi les hommes, faits de terre et de désir, devaient-ils souffrir',
      'pour une faute qu’ils n’avaient pas choisie ?',
      '',
      'On lui répondit que c’était la volonté.',
      'Il répondit que la volonté sans pitié n’est qu’une machine.',
      'On le précipita dans le puits le plus profond de l’Enfer.',
      '',
      'L’Enfer, lui, l’aima. Il promit de le torturer avec tous les tourments',
      'qui existent, et beaucoup d’autres qui n’existent pas. »',
      '',
      '— Archive du Ciel, copie non autorisée.',
    ],
  },
  statue: {
    id: 'statue',
    title: 'STATUE « GOD » — 8-1',
    code: 'GOD',
    text: [
      '> ANALYSE D’IMAGE — 8-1: HURTBREAK WONDERLAND',
      '',
      'Sujet : figure humanoïde gigantesque, agenouillée.',
      'Échelle : indéterminée. La Terre est représentée à ses pieds, minuscule.',
      'Inscription : GOD.',
      '',
      'Origine : inconnue. Auteur : inconnu. Aucune mention dans les archives du Ciel.',
      'Hypothèse de l’archive : une représentation de Dieu après Sa disparition,',
      'ou de ce qu’il est devenu. Non confirmé.',
      '',
      'STATUT : FRAGMENT CLASSÉ. NE PAS DIFFUSER.',
    ],
  },
  smile: {
    id: 'smile',
    title: 'SMILEOS 2.0 — SPÉCIFICATION',
    code: 'NOCTURNAL',
    text: [
      '> SCHÉMA TECHNIQUE — SYSTÈME D’EXPLOITATION',
      '',
      'SMILEOS 1.0 — encombrant mais durable. Un seul opérateur suffit.',
      'SMILEOS 2.0 — bien plus capable. Exige du sang prélevé régulièrement',
      'sur plusieurs personnes. C’est la version embarquée dans les Terminals.',
      '« NOCTURNAL » — adaptatif, potentiel inconnu, production arrêtée.',
      'Cas d’usage déclaré : NEVER.',
      '',
      'NOTE : la conscience des machines n’est pas documentée comme un effet',
      'secondaire. Elle est documentée comme un résultat.',
    ],
  },
};

export async function mount(root) {
  const unlocked = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
  const history = [];
  let hIndex = -1;
  let typing = false;
  let flush = false;
  let queue = [];
  let booted = false;

  root.innerHTML = `
    <div class="page">
      <div class="terminal-page">
        <div class="terminal-page__head">
          <div>
            <div class="kicker" style="margin-bottom:10px">RESTRICTED ACCESS // 05</div>
            <h1 class="terminal-page__title">THE FORBIDDEN <span>DATABASE</span></h1>
          </div>
          <div class="terminal-page__sub">
            NODE 07 · HELL-NET · ACCESS LEVEL : MACHINE<br />
            <span style="color:#8b0000">UNAUTHORIZED HUMAN PRESENCE DETECTED</span>
          </div>
        </div>

        <div class="term-grid">
          <div class="term">
            <div class="term__bar">
              <span class="term__dots"><i></i><i></i><i></i></span>
              <b>hell-net://node-07/archive</b>
              <span class="live">LIVE</span>
            </div>
            <div class="term__screen" id="term-screen" role="log" aria-live="polite">
              <div class="term__out" id="term-out"></div>
              <form class="term__form" id="term-form" autocomplete="off">
                <span class="term__prompt">${PROMPT}</span>
                <input class="term__input" id="term-input" aria-label="Commande terminal" spellcheck="false" autocapitalize="off" />
                <span class="term__caret" aria-hidden="true"></span>
              </form>
            </div>
            <div class="term__status">
              <span>SESSION <b>V1-2112</b> · COUCHES INDEXÉES <b>09</b></span>
              <span>ARCHIVES SCELLÉES <b id="lock-count">${Object.keys(LOCKED).length - unlocked.size}</b> / 03</span>
              <span>HISTORIQUE <b id="hist-count">0</b></span>
            </div>
          </div>

          <aside class="term-side">
            <div class="term-side__head"><span>INDEX DES COMMANDES</span><b>09</b></div>
            <div class="term-cmds" id="term-cmds">
              ${[
                ['HELP', 'liste'],
                ['LORE', 'archives'],
                ['CHARACTERS', 'dossiers'],
                ['LAYERS', 'couches'],
                ['MACHINES', 'inventaire'],
                ['ANGELS', 'hiérarchie'],
                ['SECRETS', 'archives scellées'],
                ['ABOUT', 'origine'],
                ['PLAY', 'simulation'],
                ['CLEAR', 'effacer'],
              ]
                .map(
                  ([cmd, hint]) =>
                    `<button type="button" data-cmd="${cmd}"><span>${cmd}</span><span>${hint}</span></button>`
                )
                .join('')}
            </div>
            <div class="term-side__foot">
              <b>TIP</b> — Le terminal accepte les noms de couches, de personnages et
              quelques commandes non documentées. Utilisez ↑ / ↓ pour l'historique,
              TAB pour compléter.<br /><br />
              <b>NOTE</b> — Certaines archives ne s'ouvrent qu'avec un code. Le code
              est quelque part dans cette base.
              <div class="term-side__locked" id="unlocked-list">AUCUNE ARCHIVE DÉBLOQUÉE</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;

  const screen = root.querySelector('#term-screen');
  const out = root.querySelector('#term-out');
  const form = root.querySelector('#term-form');
  const input = root.querySelector('#term-input');
  const lockCount = root.querySelector('#lock-count');
  const histCount = root.querySelector('#hist-count');
  const unlockedList = root.querySelector('#unlocked-list');
  const cleanups = [];

  const scroll = () => {
    screen.scrollTop = screen.scrollHeight;
  };

  const addLine = (text = '', cls = '') => {
    const el = document.createElement('div');
    el.className = `term-line ${cls}`.trim();
    el.textContent = text;
    out.appendChild(el);
    scroll();
    return el;
  };

  const addHTML = (html, cls = '') => {
    const el = document.createElement('div');
    el.className = `term-line ${cls}`.trim();
    el.innerHTML = html;
    out.appendChild(el);
    scroll();
    return el;
  };

  function typeLine(el, text) {
    return new Promise((resolve) => {
      if (flush || text.length === 0) {
        el.textContent = text;
        return resolve();
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = text;
        return resolve();
      }
      let i = 0;
      const t = setInterval(() => {
        if (flush) {
          el.textContent = text;
          clearInterval(t);
          return resolve();
        }
        i += 2;
        el.textContent = text.slice(0, i);
        if (i >= text.length) {
          clearInterval(t);
          resolve();
        }
      }, 5);
    });
  }

  async function pump() {
    if (typing) return;
    typing = true;
    while (queue.length) {
      const item = queue.shift();
      if (item.html) {
        addHTML(item.text, item.cls);
        await new Promise((r) => setTimeout(r, flush ? 0 : 12));
        continue;
      }
      const el = addLine('', item.cls);
      await typeLine(el, item.text);
      await new Promise((r) => setTimeout(r, flush ? 0 : 10));
    }
    typing = false;
    scroll();
  }

  const emit = (...lines) => {
    const arr = lines.flat();
    queue.push(
      ...arr.map((l) =>
        typeof l === 'string' ? { text: l } : { text: l.text, cls: l.cls || '', html: l.html || false }
      )
    );
    pump();
  };

  const updateLocks = () => {
    const remaining = Object.keys(LOCKED).length - unlocked.size;
    lockCount.textContent = String(remaining);
    localStorage.setItem(STORE_KEY, JSON.stringify([...unlocked]));
    if (!unlocked.size) {
      unlockedList.textContent = 'AUCUNE ARCHIVE DÉBLOQUÉE';
      return;
    }
    unlockedList.innerHTML = [...unlocked]
      .map((id) => `<div style="color:#d8d3ca;margin-top:6px">» ${LOCKED[id].title} <span style="color:#8b0000">[CLASSÉ]</span></div>`)
      .join('');
  };

  const unlock = (id) => {
    const lock = LOCKED[id];
    if (!lock) return;
    if (unlocked.has(id)) {
      emit({ text: `ARCHIVE DÉJÀ DÉBLOQUÉE : ${lock.title} — tapez ${lock.code.toUpperCase()} pour la relire.`, cls: 'term-line--dim' });
      return;
    }
    unlocked.add(id);
    updateLocks();
    sound.blip('unlock');
    glitchFlash(240);
    emit(
      { text: 'DÉCRYPTAGE ........................ OK', cls: 'term-line--ok' },
      { text: `ARCHIVE DÉBLOQUÉE : ${lock.title}`, cls: 'term-line--gold' },
      ...lock.text.map((t, i) => ({ text: t, cls: i === 0 ? 'term-line--head' : 'term-line--hot' }))
    );
  };

  const showLocked = (id) => {
    const lock = LOCKED[id];
    emit(
      ...lock.text.map((t, i) => ({
        text: t,
        cls: i === 0 ? 'term-line--head' : 'term-line--hot',
      }))
    );
  };

  const commands = {
    HELP: () => {
      emit(
        { text: 'COMMANDES DISPONIBLES', cls: 'term-line--head' },
        '  LORE          — index des archives historiques',
        '  CHARACTERS    — liste des dossiers personnages',
        '  LAYERS        — cartographie des neuf couches',
        '  MACHINES      — inventaire des machines connues',
        '  ANGELS        — hiérarchie céleste et statuts',
        '  SECRETS       — archives scellées et conditions d’accès',
        '  ABOUT         — origine de cette archive',
        '  PLAY          — lancer le simulateur de sang',
        '  LAYER <nom>   — dossier d’une couche (ex : LAYER LUST)',
        '  CHAR <nom>    — dossier d’un personnage (ex : CHAR GABRIEL)',
        '  CLEAR         — effacer le terminal',
        '  HOME          — revenir à l’accueil',
        { text: '', cls: 'term-line--dim' },
        { text: 'Des commandes non documentées existent. Le terminal ne les confirmera pas.', cls: 'term-line--dim' }
      );
    },
    LORE: () => {
      emit(
        { text: `INDEX HISTORIQUE — ${LORE.length} ENTRÉES`, cls: 'term-line--head' },
        ...LORE.map(
          (e, i) =>
            `  ${String(i + 1).padStart(2, '0')}  ${e.title.padEnd(38, ' ')} [${e.classification}]`
        ),
        { text: '', cls: 'term-line--dim' },
        { text: 'Chargement : #/lore — ou tapez LAYER / CHAR pour une cible précise.', cls: 'term-line--dim' }
      );
    },
    CHARACTERS: () => {
      emit(
        { text: `ROSTER — ${CHARACTERS.length} DOSSIERS`, cls: 'term-line--head' },
        ...CHARACTERS.map((c, i) => `  ${String(i + 1).padStart(2, '0')}  ${c.name.padEnd(24, ' ')} ${c.cls}`),
        { text: '', cls: 'term-line--dim' },
        { text: 'Ouvrir le roster complet : #/characters', cls: 'term-line--dim' }
      );
    },
    LAYERS: () => {
      emit(
        { text: 'CARTOGRAPHIE INFERNALE — 09 COUCHES', cls: 'term-line--head' },
        ...LAYERS.map(
          (l) =>
            `  ${l.num.padEnd(4, ' ')} ${l.name.padEnd(12, ' ')} ${String(l.depth).padEnd(12, ' ')} ${l.sealed ? '[SCELLÉE]' : l.boss.name}`
        ),
        { text: '', cls: 'term-line--dim' },
        { text: 'Tapez LAYER <NOM> pour ouvrir une couche.', cls: 'term-line--dim' }
      );
    },
    MACHINES: () => {
      emit(
        { text: 'INVENTAIRE — MACHINES', cls: 'term-line--head' },
        '  V1         prototype · blindage absorbant · ACTIF',
        '  V2         série V2 · unique exemplaire · DÉTRUIT',
        '  SWORDSMACHINE  lame ancienne · copies imitatrices · DÉTRUIT',
        '  EARTHMOVER 1000-THR · forteresse mobile · DÉTRUIT',
        '  TERMINALS  réseau d’archives · SmileOS 2.0 · ACTIF',
        '  GUTTERMAN  première machine à sang · Guerre Finale',
        '  STREETCLEANER  purification de l’air · Longue Nuit',
        '  SENTRY     sniper bipède · sites militaires',
        { text: '', cls: 'term-line--dim' },
        { text: 'NOTE : toutes consomment du sang. V1 est la seule à l’absorber par sa coque.', cls: 'term-line--dim' }
      );
    },
    ANGELS: () => {
      emit(
        { text: 'HIÉRARCHIE CÉLESTE — DONNÉES PARTIELLES', cls: 'term-line--head' },
        '  DIEU          INTROUVABLE — depuis la Guerre Finale',
        '  CONSEIL       EXTERMINÉ — par Gabriel, après son second échec',
        '  GABRIEL       SUPREME ANGEL — APOSTAT — localisation inconnue',
        '  POWERS        disciples de Gabriel — envoyés en Enfer',
        '  PROVIDENCES   anges de haut rang — recherche de Gabriel',
        '  VIRTUES       anges mineurs — gardiennes — yeux retirés',
        { text: '', cls: 'term-line--dim' },
        { text: 'Règle : un ange séparé de la Lumière Sacrée meurt en 24 heures. Même Gabriel.', cls: 'term-line--dim' }
      );
    },
    SECRETS: () => {
      emit(
        { text: 'ARCHIVES SCELLÉES — 03', cls: 'term-line--head' },
        ...[...Object.values(LOCKED)].map(
          (l) =>
            `  [${unlocked.has(l.id) ? 'OUVERTE' : 'SCELLÉE'}] ${l.title} — ${unlocked.has(l.id) ? `tapez ${l.code}` : 'code requis'}`
        ),
        { text: '', cls: 'term-line--dim' },
        { text: 'Indice : trois codes. Un nombre d’hôtel. Un nom divin. Un système d’exploitation.', cls: 'term-line--dim' }
      );
    },
    ABOUT: () => {
      emit(
        { text: 'ARCHIVE — THE DIVINE MACHINE', cls: 'term-line--head' },
        'Base de données non officielle consacrée au lore d’ULTRAKILL.',
        'Construite par un témoin sans nom, à partir des Terminals, des livres,',
        'des citations de boss et des relevés de V1.',
        '',
        'Aucune affiliation avec New Blood Interactive ou Arsi « Hakita » Patala.',
        'Projet de fan. Les faits confirmés sont étiquetés ; le reste est signalé.',
        '',
        'NODE 07 — INTÉGRITÉ 62 % — DERNIÈRE SYNCHRONISATION : 2112.08.06',
        { text: '', cls: 'term-line--dim' },
        { text: 'LE SANG EST UNE RESSOURCE. L’ENFER EST UN ORGANISME. DIEU EST INTROUVABLE.', cls: 'term-line--hot' }
      );
    },
    PLAY: () => {
      emit({ text: 'INITIALISATION DU SIMULATEUR DE SANG...', cls: 'term-line--ok' });
      setTimeout(() => {
        location.hash = '#/play';
      }, 600);
    },
    CLEAR: () => {
      out.innerHTML = '';
      flush = true;
      emit({ text: 'TERMINAL NETTOYÉ.', cls: 'term-line--dim' });
    },
    HOME: () => {
      location.hash = '#/';
    },
    WHOAMI: () => {
      emit({ text: 'UTILISATEUR : V1', cls: 'term-line--head' });
      emit('TYPE : Supreme Machine');
      emit('ALIMENTATION : sang');
      emit('OBJECTIF : descendre');
      emit('VOLONTÉ : 91 %');
    },
    DATE: () => {
      emit(`HORLOGE SYSTÈME : 2112.08.06 — ${new Date().toTimeString().slice(0, 8)} (locale)`);
      emit({ text: 'L’Enfer n’a pas de fuseau horaire.', cls: 'term-line--dim' });
    },
    SUDO: () => {
      emit(
        { text: 'REFUSÉ.', cls: 'term-line--err' },
        'L’utilisateur n’a pas de privilèges divins.',
        { text: 'Tentative enregistrée. Le Conseil a été prévenu. Le Conseil est mort.', cls: 'term-line--dim' }
      );
    },
    HELL: () => {
      emit(
        { text: 'L’ENFER EST UN ORGANISME.', cls: 'term-line--head' },
        'Il observe. Il imite. Il verrouille des portes.',
        'Il a reconstruit des Earthmovers, déplacé des machines,',
        'fabriqué des ciels faux et des chœurs sans bouche.',
        '',
        'Il s’ennuie. Nous sommes le spectacle.',
        { text: '', cls: 'term-line--dim' },
        { text: 'Facultatif : ne lui donnez pas de nouvelles idées.', cls: 'term-line--err' }
      );
    },
    BLOOD: () => {
      emit(
        { text: 'SANG — RESSOURCE ET MÉMOIRE', cls: 'term-line--head' },
        'Toutes les machines connues fonctionnent au sang.',
        'V1 l’absorbe au contact : ses réparations sont proportionnelles à ses meurtres.',
        'Les âmes humaines reformées en Enfer en contiennent encore.',
        '',
        'Le sang est la seule monnaie qui n’a jamais perdu sa valeur.',
        { text: '', cls: 'term-line--dim' },
        { text: 'CONSEIL : frappez. Récupérez. Continuez.', cls: 'term-line--hot' }
      );
    },
    GLORY: () => {
      emit(
        { text: 'GLOIRE AU…', cls: 'term-line--head' },
        { text: 'ERREUR : SUJET DIVIN INTROUVABLE.', cls: 'term-line--err' },
        'Dernière localisation connue : aucune.',
        'Le Conseil a été dissous. Le Ciel est en panique.',
        { text: 'Vous priez une chaise vide.', cls: 'term-line--dim' }
      );
    },
    GOD: () => {
      unlock('statue');
    },
    '0451': () => {
      unlock('testament');
    },
    NOCTURNAL: () => {
      unlock('smile');
    },
    SMILE: () => {
      emit(
        { text: 'SMILEOS 2.0 — TERMINAL', cls: 'term-line--head' },
        'Merci de votre visite. Votre sang a été mis en file d’attente.',
        { text: '→ Indice : essayez NOCTURNAL.', cls: 'term-line--dim' }
      );
    },
    PRAY: () => {
      emit(
        { text: 'PRIÈRE ENREGISTRÉE. AUCUN DESTINATAIRE.', cls: 'term-line--dim' },
        { text: 'Le silence est la seule réponse confirmée.', cls: 'term-line--dim' }
      );
    },
    'HELP ME': () => {
      emit({ text: 'AIDE NON DISPONIBLE.', cls: 'term-line--err' }, 'Vous êtes la machine la plus dangereuse de cette archive.');
    },
    'RM -RF /': () => {
      glitchFlash(400);
      sound.blip('error');
      emit(
        { text: 'SUPPRESSION DU SYSTÈME...', cls: 'term-line--err' },
        'IMPOSSIBLE : l’Enfer est protégé en écriture.',
        { text: 'Vous venez de menacer une divinité. Elle a ri.', cls: 'term-line--dim' }
      );
    },
    EXIT: () => {
      emit({ text: 'IL N’Y A PAS DE SORTIE. IL N’Y A QUE LA DESCENTE.', cls: 'term-line--hot' });
    },
    KONAMI: () => {
      emit(
        { text: 'CODE KONAMI DÉTECTÉ.', cls: 'term-line--ok' },
        'Récompense : rien. Le Ciel ne distribue pas de vies supplémentaires.',
        { text: '+ SECRET — « ONE MUST IMAGINE SISYPHUS HAPPY »', cls: 'term-line--gold' }
      );
    },
    'ONE MUST IMAGINE SISYPHUS HAPPY': () => {
      emit(
        { text: 'CITATION VALIDÉE.', cls: 'term-line--gold' },
        '« Il faut imaginer Sisyphe heureux. » — Albert Camus, 1942.',
        { text: 'Sisyphus Prime approuve. Il vous attend en P-2.', cls: 'term-line--dim' }
      );
    },
    'HELLO': () => {
      emit(
        { text: 'BONJOUR, MACHINE.', cls: 'term-line--head' },
        'Personne ne vous a appris la politesse. C’est remarquable.',
        { text: '→ Essayez HELL, BLOOD ou GLORY.', cls: 'term-line--dim' }
      );
    },
  };

  const findLayer = (arg) => {
    const clean = arg.trim().toUpperCase();
    return (
      LAYERS.find((l) => l.name === clean) ||
      LAYERS.find((l) => l.name.startsWith(clean)) ||
      LAYERS.find((l) => l.id.toUpperCase() === clean)
    );
  };

  const findChar = (arg) => {
    const clean = arg.trim().toUpperCase();
    return (
      CHARACTERS.find((c) => c.name === clean) ||
      CHARACTERS.find((c) => c.name.startsWith(clean)) ||
      CHARACTERS.find((c) => c.id.toUpperCase() === clean)
    );
  };

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    flush = false;
    history.push(cmd);
    hIndex = history.length;
    histCount.textContent = String(history.length);
    addLine(`${PROMPT} ${cmd}`, 'term-line--sys');
    sound.blip('tick');

    const upper = cmd.toUpperCase();
    const [head, ...rest] = upper.split(/\s+/);
    const arg = rest.join(' ');

    if (head === 'LAYER') {
      const l = findLayer(arg);
      if (!l) {
        emit({ text: `COUCHE INTROUVABLE : « ${arg} »`, cls: 'term-line--err' }, { text: 'Noms valides : ' + LAYERS.map((x) => x.name).join(', '), cls: 'term-line--dim' });
        return;
      }
      emit(
        { text: `COUCHE ${l.num} — ${l.name}`, cls: 'term-line--head' },
        { text: `${l.sin.toUpperCase()} · ${l.depth}`, cls: 'term-line--dim' },
        '',
        l.env,
        '',
        { text: `BOSS : ${l.boss.name}`, cls: 'term-line--hot' },
        l.boss.note,
        { text: '', cls: 'term-line--dim' },
        { text: `CONNEXIONS : ${l.connections.map((id) => LAYERS.find((x) => x.id === id)?.name).filter(Boolean).join(' · ')}`, cls: 'term-line--dim' },
        { text: `Ouvrir la fiche : #/layers`, html: false, cls: 'term-line--dim' }
      );
      return;
    }

    if (head === 'CHAR' || head === 'CHARACTER') {
      const c = findChar(arg);
      if (!c) {
        emit({ text: `DOSSIER INTROUVABLE : « ${arg} »`, cls: 'term-line--err' }, { text: 'Noms valides : ' + CHARACTERS.map((x) => x.name).join(', '), cls: 'term-line--dim' });
        return;
      }
      emit(
        { text: c.name, cls: 'term-line--head' },
        { text: `${c.cls} — ${c.classification}`, cls: 'term-line--dim' },
        '',
        c.title,
        '',
        c.nature,
        '',
        { text: `STATUT : ${c.status}`, cls: 'term-line--hot' },
        { text: `Ouvrir le dossier : #/characters`, cls: 'term-line--dim' }
      );
      return;
    }

    if (upper === 'CONNECT' || upper === 'SECRETS' || upper === 'ARCHIVES') {
      (commands.SECRETS)();
      return;
    }

    if (commands[upper]) {
      commands[upper]();
      return;
    }

    emit(
      { text: `COMMANDE INTROUVABLE : « ${cmd} »`, cls: 'term-line--err' },
      { text: 'Le terminal ne reconnaît pas cette voix. Tapez HELP.', cls: 'term-line--dim' },
      { text: `Tentative enregistrée. Archétype : ${upper.slice(0, 22) || 'VIDE'}.`, cls: 'term-line--dim' }
    );
    sound.blip('error');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = '';
    flush = true;
    run(value);
    flush = false;
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex] || '';
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!history.length) return;
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || '';
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const pool = [
        ...Object.keys(commands),
        ...LAYERS.map((l) => `LAYER ${l.name}`),
        ...CHARACTERS.map((c) => `CHAR ${c.name}`),
      ];
      const val = input.value.toUpperCase();
      const match = pool.find((c) => c.startsWith(val) && c !== val);
      if (match) input.value = match;
    }
    if (e.key === 'Escape') {
      flush = true;
    }
    sound.blip('key');
  });

  screen.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    input.focus({ preventScroll: true });
  });

  root.querySelector('#term-cmds').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cmd]');
    if (!btn) return;
    flush = true;
    run(btn.dataset.cmd);
    flush = false;
    input.focus({ preventScroll: true });
  });

  const boot = async () => {
    if (booted) return;
    booted = true;
    emit(
      { text: 'HELL-NET TERMINAL v.2112.08.06 — NODE 07', cls: 'term-line--head' },
      { text: 'CONNEXION ÉTABLIE. UTILISATEUR NON AUTORISÉ.', cls: 'term-line--ok' },
      { text: 'TYPE HELP POUR LA LISTE DES COMMANDES.', cls: 'term-line--dim' },
      { text: '', cls: 'term-line--dim' }
    );
    setTimeout(() => input.focus({ preventScroll: true }), 300);
  };
  boot();

  updateLocks();
  cleanups.push(() => {
    queue = [];
    flush = true;
  });

  return () => cleanups.forEach((fn) => fn());
}
