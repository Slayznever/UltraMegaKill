import { useEffect, useState } from 'react';

const sections = [
  { id: 'jeu', label: 'LE JEU', num: '01' },
  { id: 'arsenal', label: 'ARSENAL', num: '02' },
  { id: 'personnages', label: 'PERSONNAGES', num: '03' },
  { id: 'enfer', label: 'LES COUCHES', num: '04' },
  { id: 'chronologie', label: 'CHRONOLOGIE', num: '05' },
  { id: 'bestiaire', label: 'BESTIAIRE', num: '06' },
  { id: 'style', label: 'STYLE', num: '07' },
  { id: 'secrets', label: 'SECRETS', num: '08' },
];

export function SectionNav() {
  const [active, setActive] = useState('jeu');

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

  const current = Math.max(0, sections.findIndex((s) => s.id === active));

  return (
    <nav className="side-nav" aria-label="Sommaire du guide">
      <p className="side-nav__title">SOMMAIRE</p>
      <ol className="side-nav__list">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : ''}
              aria-current={active === s.id ? 'true' : undefined}
            >
              <span className="side-nav__num">{s.num}</span>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="side-nav__depth">
        <span>PROFONDEUR</span>
        <b>{String(current + 1).padStart(2, '0')} / 08</b>
        <i aria-hidden="true">
          <span style={{ height: `${((current + 1) / sections.length) * 100}%` }} />
        </i>
      </div>
      <p className="side-nav__note">MOISSON : INTERACTIVE<br />LATENCE : 0,011 s</p>
    </nav>
  );
}
