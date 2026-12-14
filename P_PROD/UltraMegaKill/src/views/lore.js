import { LORE, CLASSES } from '../data/lore.js';
import { sound } from '../lib/audio.js';
import { scramble, reveal } from '../lib/fx.js';

const clsKey = (label) => CLASSES[label]?.key || 'confirmed';
const clsHint = (label) => CLASSES[label]?.hint || '';

export async function mount(root) {
  let activeId = LORE[0].id;
  let filter = 'ALL';

  root.innerHTML = `
    <div class="page">
      <header class="pagehead">
        <div class="pagehead__grid" aria-hidden="true"></div>
        <div class="pagehead__inner">
          <div class="pagehead__kicker kicker">ARCHIVE // 01 — DOSSIER HISTORIQUE</div>
          <h1 class="pagehead__title">THE HISTORY<br /><span>OF HELL</span></h1>
          <div class="pagehead__row">
            <p class="pagehead__desc">
              Neuf entrées, classifiées. La Guerre Finale, le sang-carburant,
              l'extinction de l'humanité, la chute des anges et les mystères que
              même le Ciel n'a pas résolus. Les faits sont séparés des lectures ;
              les lectures des théories.
            </p>
            <div class="pagehead__meta">
              <span>ENTRÉES <b>09</b></span>
              <span>CONFIRMÉES <b>06</b></span>
              <span>INTERPRÉTATIONS <b>02</b></span>
              <span>THÉORIES <b>01</b></span>
            </div>
          </div>
        </div>
      </header>

      <div class="archive">
        <aside class="archive__side" aria-label="Index des archives">
          <div class="side-head"><span>INDEX</span><b>2112 / 08</b></div>
          <nav class="arch-index" id="arch-index">
            ${LORE.map(
              (e) => `<button class="arch-index__item" type="button" data-id="${e.id}">
                <span class="num">${e.num}</span>
                <span class="ttl">${e.title}</span>
                <span class="dot"></span>
              </button>`
            ).join('')}
          </nav>

          <div class="archive__filters">
            <span class="label">FILTRE DE CLASSIFICATION</span>
            <div class="filter-row" id="filter-row">
              ${['ALL', 'CONFIRMÉ', 'INTERPRÉTATION', 'THÉORIE']
                .map(
                  (f) =>
                    `<button class="filter-btn${f === 'ALL' ? ' is-on' : ''}" type="button" data-filter="${f}">${
                      f === 'ALL' ? 'TOUT' : f
                    }</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="archive__legend">
            <strong class="dim" style="font-weight:500">MÉTHODE</strong><br />
            <span style="color:#c9a45c">CONFIRMÉ</span> — écrit dans le jeu, les Terminaux ou les livres.<br />
            <span style="color:#b5584f">INTERPRÉTATION</span> — lecture étayée, jamais dite telle quelle.<br />
            <span style="color:#7f93a8">THÉORIE</span> — hypothèse de fans, non confirmée.
          </div>
        </aside>

        <div class="archive__main" id="archive-main"></div>
      </div>
    </div>
  `;

  const main = root.querySelector('#archive-main');
  const index = root.querySelector('#arch-index');
  const filterRow = root.querySelector('#filter-row');
  const cleanups = [];

  const renderEntry = async (id) => {
    const entry = LORE.find((e) => e.id === id);
    if (!entry) return;
    activeId = id;
    sound.blip('confirm');

    index.querySelectorAll('.arch-index__item').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.id === id);
      b.setAttribute('aria-current', b.dataset.id === id ? 'true' : 'false');
    });

    const connections = entry.connections
      .map((cid) => {
        const target = LORE.find((e) => e.id === cid);
        return target
          ? `<button class="chip" type="button" data-link="${target.id}">${target.title}</button>`
          : '';
      })
      .join('');

    main.innerHTML = `
      <article class="entry" data-cls="${entry.classification}">
        <div class="entry__meta">
          <span>${entry.code}</span>
          <span class="class-tag class-tag--${clsKey(entry.classification)}">${entry.classification}</span>
          <span>NODE / ${entry.num}</span>
          <span>${entry.tags.join(' · ')}</span>
        </div>

        <h2 class="entry__title" id="entry-title">${entry.title}</h2>
        <p class="entry__lede">${entry.lede}</p>

        <figure class="entry__figure">
          <img src="${entry.image}" alt="${entry.imageCaption}" loading="lazy" />
          <figcaption><span>${entry.imageCaption}</span><span>SOURCE : ARCHIVE INTERNE</span></figcaption>
        </figure>

        <div class="entry__cols">
          <div class="prose">
            ${entry.body.map((p) => `<p>${p}</p>`).join('')}
            <h4>CONSÉQUENCES DANS L'ARCHIVE</h4>
            <p>${entry.tags.join(', ')}. ${clsHint(entry.classification)}</p>
          </div>

          <aside class="entry__aside">
            <blockquote class="quote">
              <p>${entry.quote.text}</p>
              <cite>${entry.quote.source}</cite>
            </blockquote>

            <span class="label">CHRONOLOGIE</span>
            <ul class="timeline-list" style="margin-top:12px">
              ${entry.timeline.map((t) => `<li><b>${t.date}</b><span>${t.text}</span></li>`).join('')}
            </ul>
          </aside>
        </div>

        <div class="entry__links">
          <span class="label">CONNEXIONS</span>
          ${connections || '<span class="dim" style="font-size:12px">Aucune connexion archivée.</span>'}
        </div>

        ${
          entry.classification === 'THÉORIE'
            ? '<div class="entry__sealed">CERTAINS FRAGMENTS DE CETTE ENTRÉE SONT SCELLÉS PAR LE CONSEIL — NIVEAU D’ACCÈS INSUFFISANT</div>'
            : ''
        }
      </article>
    `;

    const title = main.querySelector('#entry-title');
    if (title) {
      const text = entry.title;
      title.textContent = '';
      scramble(title, text, 620);
    }

    main.querySelectorAll('[data-link]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderEntry(btn.dataset.link);
        const url = new URL(location.href);
        url.hash = `#/lore?e=${btn.dataset.link}`;
        history.replaceState(null, '', url);
      });
    });

    main.querySelector('.entry')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  index.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-id]');
    if (!btn) return;
    if (filter !== 'ALL' && btn.closest('.arch-index__item')?.dataset.clsHidden === '1') return;
    renderEntry(btn.dataset.id);
    const url = new URL(location.href);
    url.hash = `#/lore?e=${btn.dataset.id}`;
    history.replaceState(null, '', url);
  });

  filterRow.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filter = btn.dataset.filter;
    filterRow.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-on', b === btn));
    index.querySelectorAll('.arch-index__item').forEach((item) => {
      const entry = LORE.find((x) => x.id === item.dataset.id);
      const show = filter === 'ALL' || entry.classification === filter;
      item.style.display = show ? '' : 'none';
    });
    sound.blip('tick');
  });

  const onKey = (e) => {
    if (!e.target.closest?.('.archive')) return;
    const idx = LORE.findIndex((x) => x.id === activeId);
    if (e.key === 'ArrowDown' && e.altKey) {
      e.preventDefault();
      const next = LORE[(idx + 1) % LORE.length];
      renderEntry(next.id);
    }
    if (e.key === 'ArrowUp' && e.altKey) {
      e.preventDefault();
      const prev = LORE[(idx - 1 + LORE.length) % LORE.length];
      renderEntry(prev.id);
    }
  };
  window.addEventListener('keydown', onKey);
  cleanups.push(() => window.removeEventListener('keydown', onKey));
  cleanups.push(reveal(root));

  // Deep link #/lore?e=id
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const deep = params.get('e');
  const first = LORE.find((x) => x.id === deep) ? deep : LORE[0].id;
  await renderEntry(first);

  return () => cleanups.forEach((fn) => fn());
}
