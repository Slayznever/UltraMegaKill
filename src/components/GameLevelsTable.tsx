import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { CHAPTERS } from '../../game-src/src/game/levels';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { gameBosses, gameLevels, gameLevelStats, type GameBossSheet } from '../data/gameLevels';
import { audio } from '../lib/audio';

type ChapterFilter = 'all' | number;

const chapterCount = (chapterId: number): number => gameLevels.filter((row) => row.chapterId === chapterId).length;

export function GameLevelsTable() {
  const [chapter, setChapter] = useState<ChapterFilter>('all');
  const [openBoss, setOpenBoss] = useState<string | null>(null);
  const [bossListOpen, setBossListOpen] = useState(false);
  const fichesRef = useRef<HTMLDetailsElement | null>(null);

  const rows = useMemo(
    () => gameLevels.filter((row) => chapter === 'all' || row.chapterId === chapter),
    [chapter],
  );
  const shownSkulls = rows.filter((row) => row.secret.has).length;
  const chapterLabel = chapter === 'all' ? null : CHAPTERS.find((item) => item.id === chapter)?.name;

  const openSheet = (slug: string, scroll = true): void => {
    setOpenBoss(slug);
    setBossListOpen(true);
    if (fichesRef.current) fichesRef.current.open = true;
    if (!scroll) return;
    window.setTimeout(() => {
      const sheet = document.getElementById(`sim-boss-${slug}`);
      sheet?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      sheet?.querySelector('summary')?.focus?.({ preventScroll: true });
    }, 90);
  };

  useEffect(() => {
    const applyHash = (): void => {
      const match = window.location.hash.match(/^#sim-boss-(.+)$/);
      if (!match) return;
      const slug = decodeURIComponent(match[1] ?? '');
      if (!gameBosses.some((boss) => boss.slug === slug)) return;
      openSheet(slug);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBossClick = (event: MouseEvent<HTMLAnchorElement>, href: string, slug: string): void => {
    audio.click();
    if (!href.startsWith('#sim-boss-')) return;
    event.preventDefault();
    if (window.location.hash === href) openSheet(slug);
    else window.location.hash = href;
  };

  const sheetLink = (boss: GameBossSheet): string =>
    boss.guideBossId ? `#boss-${boss.guideBossId}` : `#sim-boss-${boss.slug}`;

  return (
    <div className="glv" id="niveaux-table" role="region" aria-labelledby="glv-title">
      <div className="glv__head">
        <p className="kicker">NIVEAUX // TABLE COMPLÈTE GAME-SRC</p>
        <h3 className="glv__title" id="glv-title">
          50 NIVEAUX. 5 CHAPITRES.
          <br />
          <span className="is-blood">UNE LIGNE PAR NIVEAU.</span>
        </h3>
        <p className="glv__lead">
          Numéro, nom, chapitre, boss, temps cible de l’épreuve Contre la montre et crâne d’or : chaque ligne
          est construite depuis <code>game-src/src/game/levels.ts</code> (chapitres et noms),{' '}
          <code>bossRoster.ts</code> (identité des 50 boss), <code>challenges.ts</code> (
          <code>trialTargetTime</code>) et <code>levelHasSecret</code> / <code>secretVariantFor</code> pour
          les secrets. Filtre par chapitre et ouvre la fiche d’un boss.
        </p>
      </div>

      <div className="glv-tools">
        <div className="filters filters--small" role="group" aria-label="Filtrer les niveaux par chapitre">
          <button
            type="button"
            aria-pressed={chapter === 'all'}
            className={chapter === 'all' ? 'is-active' : ''}
            onClick={() => {
              setChapter('all');
              audio.click();
            }}
          >
            TOUS <span>{gameLevelStats.total}</span>
          </button>
          {CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={chapter === item.id}
              className={chapter === item.id ? 'is-active' : ''}
              onClick={() => {
                setChapter(item.id);
                audio.click();
              }}
            >
              {item.name} <span>{chapterCount(item.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" id="glv-count" aria-live="polite">
        {rows.length} NIVEAU{rows.length > 1 ? 'X' : ''} AFFICHÉ{rows.length > 1 ? 'S' : ''}
        {chapterLabel ? ` · ${chapterLabel}` : ''} · {shownSkulls} CRÂNE{shownSkulls > 1 ? 'S' : ''} D’OR
      </p>

      <div className="glv-table-wrap">
        <table className="glv-table">
          <caption className="sr-only">
            Les 50 niveaux du module de jeu : numéro, nom, chapitre, boss, temps cible de l’épreuve Contre la
            montre et crâne d’or
          </caption>
          <thead>
            <tr>
              <th scope="col">N°</th>
              <th scope="col">NIVEAU</th>
              <th scope="col">CHAPITRE</th>
              <th scope="col">BOSS</th>
              <th scope="col">CONTRE LA MONTRE</th>
              <th scope="col">CRÂNE D’OR</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.code} data-level={row.code} data-chapter={row.chapterId}>
                <td data-label="N°" className="glv-code">
                  {row.code}
                </td>
                <th scope="row" data-label="NIVEAU">
                  <b>{row.name}</b>
                  <small>{row.subtitle}</small>
                </th>
                <td data-label="CHAPITRE">
                  <span className="glv-chapter" style={{ '--ch': row.chapterColor } as CSSProperties}>
                    {row.chapterName}
                  </span>
                  <small>{row.chapterSubtitle}</small>
                </td>
                <td data-label="BOSS">
                  <a
                    className="glv-boss"
                    href={row.bossHref}
                    title={`Voir la fiche du boss : ${row.bossName}`}
                    onClick={(event) => handleBossClick(event, row.bossHref, row.bossSlug)}
                  >
                    <b>{row.bossName}</b>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <small>{row.bossSubtitle}</small>
                </td>
                <td data-label="CONTRE LA MONTRE">
                  <b className="glv-time">{fmtTime(row.speedTarget)}</b>
                  <small>{row.speedTarget} s</small>
                </td>
                <td data-label="CRÂNE D’OR">
                  {row.secret.has ? (
                    <>
                      <span className="glv-skull">★ OUI</span>
                      <small>{row.secret.label}</small>
                    </>
                  ) : (
                    <span className="glv-none">— AUCUN</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="glv-foot">
        {gameLevelStats.goldenSkulls} niveaux sur {gameLevelStats.total} comptent un secret pour le musée : le
        registre secret du Prélude (1-01), la nef du Panthéon (5-01) et 45 crânes d’or (plateforme, nacelle en
        hauteur, cage scellée par trois sceaux dorés ou caisse dorée à briser). Seuls{' '}
        {gameLevelStats.withoutSkull.join(', ')} n’ont aucun secret. Le temps cible de l’épreuve Contre la
        montre est aussi le seuil du record S (110 s + 10 s par position dans le chapitre, de{' '}
        {fmtTime(gameLevelStats.firstTarget)} à {fmtTime(gameLevelStats.lastTarget)}).
      </p>

      <details
        className="glv-bosses"
        ref={fichesRef}
        open={bossListOpen}
        onToggle={(event) => setBossListOpen(event.currentTarget.open)}
      >
        <summary>
          <span>
            FICHES DES {gameBosses.length} BOSS DU MODULE <small>HORS CANON · CLIQUER POUR OUVRIR</small>
          </span>
        </summary>
        <div className="glv-boss-grid">
          {gameBosses.map((boss) => (
            <details
              key={boss.slug}
              className="glv-boss-sheet"
              id={`sim-boss-${boss.slug}`}
              open={openBoss === boss.slug}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                if (isOpen) {
                  setOpenBoss(boss.slug);
                } else {
                  setOpenBoss((current) => (current === boss.slug ? null : current));
                }
              }}
            >
              <summary>
                <b>{boss.name}</b>
                <small>{boss.levels.map((level) => level.code).join(' · ')}</small>
              </summary>
              <div className="glv-boss-sheet__body">
                <p className="glv-boss-sheet__sub">{boss.subtitle}</p>
                <dl>
                  <div>
                    <dt>ARCHÉTYPE</dt>
                    <dd>{boss.archetype}</dd>
                  </div>
                  <div>
                    <dt>CHAPITRE{boss.chapters.length > 1 ? 'S' : ''}</dt>
                    <dd>{boss.chapters.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt>NIVEAU{boss.levels.length > 1 ? 'X' : ''}</dt>
                    <dd>
                      {boss.levels
                        .map((level) => `${level.code} — ${level.name}`)
                        .join(' · ')}
                    </dd>
                  </div>
                </dl>
                {boss.guideBossId ? (
                  <a className="glv-boss-sheet__link" href={sheetLink(boss)} onClick={() => audio.click()}>
                    OUVRIR LA FICHE COMPLÈTE DU GUIDE : {boss.name} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="glv-boss-sheet__note">
                    Boss du module de jeu, hors canon ULTRAKILL : sa fiche est celle-ci.
                  </span>
                )}
              </div>
            </details>
          ))}
        </div>
      </details>
    </div>
  );
}
