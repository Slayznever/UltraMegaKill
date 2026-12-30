import { useEffect, useRef, useState } from 'react';

const sections = [
  { id: 'debuter', label: 'DÉBUTER', num: '00' },
  { id: 'jeu', label: 'LE JEU', num: '01' },
  { id: 'v196', label: 'v1.96', num: '01+' },
  { id: 'v195', label: 'v1.95', num: '01+' },
  { id: 'v194', label: 'v1.94', num: '01+' },
  { id: 'v193', label: 'v1.93', num: '01+' },
  { id: 'lecture-v193', label: 'LECTURE v1.93', num: '01+' },
  { id: 'v192', label: 'v1.92', num: '01+' },
  { id: 'lecture-v192', label: 'LECTURE v1.92', num: '01+' },
  { id: 'v191', label: 'v1.91', num: '01+' },
  { id: 'lecture-v191', label: 'LECTURE v1.91', num: '01+' },
  { id: 'v190', label: 'v1.90', num: '01+' },
  { id: 'lecture-v190', label: 'LECTURE v1.90', num: '01+' },
  { id: 'v189', label: 'v1.89', num: '01+' },
  { id: 'lecture-v189', label: 'LECTURE v1.89', num: '01+' },
  { id: 'v188', label: 'v1.88', num: '01+' },
  { id: 'lecture-v188', label: 'LECTURE v1.88', num: '01+' },
  { id: 'v187', label: 'v1.87', num: '01+' },
  { id: 'lecture-v187', label: 'LECTURE v1.87', num: '01+' },
  { id: 'v186', label: 'v1.86', num: '01+' },
  { id: 'lecture-v186', label: 'LECTURE v1.86', num: '01+' },
  { id: 'v185', label: 'v1.85', num: '01+' },
  { id: 'lecture-v185', label: 'LECTURE v1.85', num: '01+' },
  { id: 'v184', label: 'v1.84', num: '01+' },
  { id: 'lecture-v184', label: 'LECTURE v1.84', num: '01+' },
  { id: 'v183', label: 'v1.83', num: '01+' },
  { id: 'lecture-v183', label: 'LECTURE v1.83', num: '01+' },
  { id: 'v182', label: 'v1.82', num: '01+' },
  { id: 'lecture-v182', label: 'LECTURE v1.82', num: '01+' },
  { id: 'v181', label: 'v1.81', num: '01+' },
  { id: 'lecture-v181', label: 'LECTURE v1.81', num: '01+' },
  { id: 'v180', label: 'v1.80', num: '01+' },
  { id: 'lecture-v180', label: 'LECTURE v1.80', num: '01+' },
  { id: 'v179', label: 'v1.79', num: '01+' },
  { id: 'lecture-v179', label: 'LECTURE v1.79', num: '01+' },
  { id: 'v178', label: 'v1.78', num: '01+' },
  { id: 'lecture-v178', label: 'LECTURE v1.78', num: '01+' },
  { id: 'v177', label: 'v1.77', num: '01+' },
  { id: 'lecture-v177', label: 'LECTURE v1.77', num: '01+' },
  { id: 'v176', label: 'v1.76', num: '01+' },
  { id: 'lecture-v176', label: 'LECTURE v1.76', num: '01+' },
  { id: 'v175', label: 'v1.75', num: '01+' },
  { id: 'lecture-v175', label: 'LECTURE v1.75', num: '01+' },
  { id: 'v174', label: 'v1.74', num: '01+' },
  { id: 'lecture-v174', label: 'LECTURE v1.74', num: '01+' },
  { id: 'v173', label: 'v1.73', num: '01+' },
  { id: 'lecture-v173', label: 'LECTURE v1.73', num: '01+' },
  { id: 'v172', label: 'v1.72', num: '01+' },
  { id: 'lecture-v172', label: 'LECTURE v1.72', num: '01+' },
  { id: 'v171', label: 'v1.71', num: '01+' },
  { id: 'lecture-v171', label: 'LECTURE v1.71', num: '01+' },
  { id: 'v170', label: 'v1.70', num: '01+' },
  { id: 'lecture-v170', label: 'LECTURE v1.70', num: '01+' },
  { id: 'v169', label: 'v1.69', num: '01+' },
  { id: 'lecture-v169', label: 'LECTURE v1.69', num: '01+' },
  { id: 'v168', label: 'v1.68', num: '01+' },
  { id: 'lecture-v168', label: 'LECTURE v1.68', num: '01+' },
  { id: 'v167', label: 'v1.67', num: '01+' },
  { id: 'lecture-v167', label: 'LECTURE v1.67', num: '01+' },
  { id: 'v166', label: 'v1.66', num: '01+' },
  { id: 'lecture-v166', label: 'LECTURE v1.66', num: '01+' },
  { id: 'v165', label: 'v1.65', num: '01+' },
  { id: 'lecture-v165', label: 'LECTURE v1.65', num: '01+' },
  { id: 'v164', label: 'v1.64', num: '01+' },
  { id: 'lecture-v164', label: 'LECTURE v1.64', num: '01+' },
  { id: 'v163', label: 'v1.63', num: '01+' },
  { id: 'lecture-v163', label: 'LECTURE v1.63', num: '01+' },
  { id: 'v162', label: 'v1.62', num: '01+' },
  { id: 'lecture-v162', label: 'LECTURE v1.62', num: '01+' },
  { id: 'v161', label: 'v1.61', num: '01+' },
  { id: 'lecture-v161', label: 'LECTURE v1.61', num: '01+' },
  { id: 'v160', label: 'v1.60', num: '01+' },
  { id: 'lecture-v160', label: 'LECTURE v1.60', num: '01+' },
  { id: 'v159', label: 'v1.59', num: '01+' },
  { id: 'lecture-v159', label: 'LECTURE v1.59', num: '01+' },
  { id: 'v158', label: 'v1.58', num: '01+' },
  { id: 'lecture-v158', label: 'LECTURE v1.58', num: '01+' },
  { id: 'v157', label: 'v1.57', num: '01+' },
  { id: 'lecture-v157', label: 'LECTURE v1.57', num: '01+' },
  { id: 'v156', label: 'v1.56', num: '01+' },
  { id: 'lecture-v156', label: 'LECTURE v1.56', num: '01+' },
  { id: 'v155', label: 'v1.55', num: '01+' },
  { id: 'lecture-v155', label: 'LECTURE v1.55', num: '01+' },
  { id: 'v154', label: 'v1.54', num: '01+' },
  { id: 'lecture-v154', label: 'LECTURE v1.54', num: '01+' },
  { id: 'v153', label: 'v1.53', num: '01+' },
  { id: 'lecture-v153', label: 'LECTURE v1.53', num: '01+' },
  { id: 'v152', label: 'v1.52', num: '01+' },
  { id: 'lecture-v152', label: 'LECTURE v1.52', num: '01+' },
  { id: 'v151', label: 'v1.51', num: '01+' },
  { id: 'lecture-v151', label: 'LECTURE v1.51', num: '01+' },
  { id: 'v150', label: 'v1.50', num: '01+' },
  { id: 'lecture-v150', label: 'LECTURE v1.50', num: '01+' },
  { id: 'v149', label: 'v1.49', num: '01+' },
  { id: 'lecture-v149', label: 'LECTURE v1.49', num: '01+' },
  { id: 'v148', label: 'v1.48', num: '01+' },
  { id: 'lecture-v148', label: 'LECTURE v1.48', num: '01+' },
  { id: 'v147', label: 'v1.47', num: '01+' },
  { id: 'lecture-v147', label: 'LECTURE v1.47', num: '01+' },
  { id: 'v146', label: 'v1.46', num: '01+' },
  { id: 'lecture-v146', label: 'LECTURE v1.46', num: '01+' },
  { id: 'v145', label: 'v1.45', num: '01+' },
  { id: 'v144', label: 'v1.44', num: '01+' },
  { id: 'v143', label: 'v1.43', num: '01+' },
  { id: 'v142', label: 'v1.42', num: '01+' },
  { id: 'v141', label: 'v1.41', num: '01+' },
  { id: 'v140', label: 'v1.40', num: '01+' },
  { id: 'v139', label: 'v1.39', num: '01+' },
  { id: 'v138', label: 'v1.38', num: '01+' },
  { id: 'v137', label: 'v1.37', num: '01+' },
  { id: 'simulateur', label: 'SIMULATEUR', num: '02' },
  { id: 'arsenal', label: 'ARSENAL', num: '03' },
  { id: 'personnages', label: 'PERSONNAGES', num: '04' },
  { id: 'enfer', label: 'LES COUCHES', num: '05' },
  { id: 'chronologie', label: 'CHRONOLOGIE', num: '06' },
  { id: 'dossiers', label: 'DOSSIERS', num: '07' },
  { id: 'bestiaire', label: 'BESTIAIRE', num: '08' },
  { id: 'trouver-especes', label: 'OÙ TROUVER CHAQUE ESPÈCE', num: '08+' },
  { id: 'gardiens-salle', label: 'LES 45 GARDIENS DE SALLE', num: '08++' },
  { id: 'dispositions', label: 'LES 62 DISPOSITIONS', num: '08+++' },
  { id: 'comparateur', label: 'COMPARATEUR', num: '08++++' },
  { id: 'attaques', label: 'LES ATTAQUES', num: '08+++++' },
  { id: 'chapitres-3d', label: 'LES 7 CHAPITRES EN 3D', num: '08++++++' },
  { id: 'especes-chapitres', label: 'LES ESPÈCES PAR CHAPITRE', num: '08+++++++' },
  { id: 'familles', label: 'FAMILLES DE MÉCANIQUE', num: '08++++++++' },
  { id: 'lexique', label: 'LEXIQUE', num: '09' },
  { id: 'style', label: 'STYLE', num: '10' },
  { id: 'secrets', label: 'SECRETS', num: '11' },
  { id: 'proces', label: 'PROCÈS', num: '12' },
  { id: 'carnet-chasse', label: 'CARNET', num: '13' },
  { id: 'arenes-personnalisees', label: 'ARÈNES', num: '14' },
  { id: 'jauge-style', label: 'STYLE JEU', num: '15' },
  { id: 'sanctuaire', label: 'SANCTUAIRE', num: '16' },
  { id: 'miroir', label: 'MIROIR', num: '17' },
  { id: 'coop', label: 'COOP', num: '18' },
];

export function SectionNav() {
  const [active, setActive] = useState('debuter');
  const listRef = useRef<HTMLOListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.5, 0.8] }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const link = linkRefs.current[active];
    if (!list || !link || list.scrollWidth <= list.clientWidth + 4) return;
    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const target = list.scrollLeft + (linkRect.left - listRect.left) - (listRect.width - linkRect.width) / 2;
    const reduced = document.documentElement.classList.contains('reduce-motion');
    list.scrollTo({ left: Math.max(0, target), behavior: reduced ? 'auto' : 'smooth' });
  }, [active]);

  const current = Math.max(0, sections.findIndex((s) => s.id === active));

  return (
    <nav className="side-nav" aria-label="Sommaire du guide">
      <p className="side-nav__title">SOMMAIRE</p>
      <ol className="side-nav__list" ref={listRef}>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              ref={(element) => {
                linkRefs.current[s.id] = element;
              }}
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : ''}
              aria-current={active === s.id ? 'location' : undefined}
            >
              <span className="side-nav__num">{s.num}</span>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="side-nav__depth">
        <span>PROFONDEUR</span>
        <b>
          {String(current + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
        </b>
        <i aria-hidden="true">
          <span style={{ height: `${((current + 1) / sections.length) * 100}%` }} />
        </i>
      </div>
      <p className="side-nav__note">MOISSON : INTERACTIVE<br />LATENCE : 0,011 s</p>
    </nav>
  );
}
