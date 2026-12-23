import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { CHAPTERS } from '../../game-src/src/game/levels';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { gameBossDetails, gameBossChapters, gameBossStats, type GameBossDetail } from '../data/gameBosses';
import { BOSS_ATTACK_TYPE_GROUPS } from '../data/gameBossArchetypes';
import type { AttackType } from '../../game-src/src/game/bossData';
import { gameLevels, gameLevelStats } from '../data/gameLevels';
import { audio } from '../lib/audio';
import { fr } from '../lib/format';

type ChapterFilter = 'all' | number;

const chapterCount = (chapterId: number): number => gameLevels.filter((row) => row.chapterId === chapterId).length;
const projLabel = (kind: 'orb' | 'sword', count: number): string =>
  kind === 'orb' ? `${count} orbe${count > 1 ? 's' : ''}` : `${count} lame${count > 1 ? 's' : ''}`;

export function GameLevelsTable() {
  const [chapter, setChapter] = useState<ChapterFilter>('all');
  const [openBoss, setOpenBoss] = useState<string | null>(null);
  const [bossListOpen, setBossListOpen] = useState(false);
  const [bossChapter, setBossChapter] = useState<ChapterFilter>('all');
  /** Filtre par type d'attaque réel (attackType de bossData.ts, v1.25). */
  const [bossType, setBossType] = useState<'all' | AttackType>('all');
  const fichesRef = useRef<HTMLDetailsElement | null>(null);

  const rows = useMemo(
    () => gameLevels.filter((row) => chapter === 'all' || row.chapterId === chapter),
    [chapter],
  );
  const shownSkulls = rows.filter((row) => row.secret.has).length;
  const chapterLabel = chapter === 'all' ? null : CHAPTERS.find((item) => item.id === chapter)?.name;
  const shownBosses = useMemo(
    () =>
      gameBossDetails.filter(
        (boss) =>
          (bossChapter === 'all' || boss.chapterId === bossChapter) &&
          (bossType === 'all' || boss.attackType === bossType),
      ),
    [bossChapter, bossType],
  );
  const bossChapterLabel = bossChapter === 'all' ? null : gameBossChapters.find((item) => item.id === bossChapter)?.name;
  const bossTypeLabel =
    bossType === 'all' ? null : BOSS_ATTACK_TYPE_GROUPS.find((group) => group.type === bossType)?.label.toUpperCase() ?? null;

  const openSheet = (slug: string, scroll = true): void => {
    setOpenBoss(slug);
    setBossListOpen(true);
    setBossChapter('all');
    setBossType('all');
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
      if (!gameBossDetails.some((boss) => boss.slug === slug)) return;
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

  const sheetLink = (boss: GameBossDetail): string =>
    boss.guideBossId ? `#boss-${boss.guideBossId}` : `#sim-boss-${boss.slug}`;

  return (
    <div className="glv" id="niveaux-table" role="region" aria-labelledby="glv-title">
      <div className="glv__head">
        <p className="kicker">NIVEAUX // TABLE COMPLÈTE GAME-SRC</p>
        <h3 className="glv__title" id="glv-title">
          {gameLevelStats.total} NIVEAUX. {gameLevelStats.chapters} CHAPITRES.
          <br />
          <span className="is-blood">UNE LIGNE PAR NIVEAU.</span>
        </h3>
        <p className="glv__lead">
          Numéro, nom, chapitre, boss, temps cible de l’épreuve Contre la montre et crâne d’or : chaque ligne
          est construite depuis <code>game-src/src/game/levels.ts</code> (chapitres et noms),{' '}
          <code>bossRoster.ts</code> (identité des {gameLevelStats.bosses} boss), <code>challenges.ts</code> (
          <code>trialTargetTime</code>) et <code>levelHasSecret</code> / <code>secretVariantFor</code> pour
          les secrets, <code>bossData.ts</code> pour les fiches détaillées des {gameLevelStats.bosses} boss (PV, type
          d’attaque réel, attaques, phase 2). Filtre par chapitre et par type d’attaque, et ouvre la fiche détaillée
          d’un boss.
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
            Les {gameLevelStats.total} niveaux du module de jeu : numéro, nom, chapitre, boss, temps cible de l’épreuve Contre la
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
        registre secret du Prélude (1-01), la nef du Panthéon (5-01) et {gameLevelStats.goldenSkullItems} crânes d’or (plateforme, nacelle en
        hauteur, cage scellée par trois sceaux dorés, caisse dorée à briser ou engrenage doré à libérer). Seuls{' '}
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
            FICHES DÉTAILLÉES DES {gameBossStats.total} BOSS DU MODULE{' '}
            <small>HORS CANON · NOM, CHAPITRE, NIVEAU, PV, TYPE D’ATTAQUE, PROBABILITÉS, ATTAQUES, PHASE 2 · CLIQUER POUR OUVRIR</small>
          </span>
        </summary>
        <div className="glv-boss-tools">
          <div className="filters filters--small" role="group" aria-label="Filtrer les fiches de boss par chapitre">
            <button
              type="button"
              data-boss-chapter="all"
              aria-pressed={bossChapter === 'all'}
              className={bossChapter === 'all' ? 'is-active' : ''}
              onClick={() => {
                setBossChapter('all');
                audio.click();
              }}
            >
              TOUS <span>{gameBossStats.total}</span>
            </button>
            {gameBossChapters.map((item) => (
              <button
                key={item.id}
                type="button"
                data-boss-chapter={item.id}
                aria-pressed={bossChapter === item.id}
                className={bossChapter === item.id ? 'is-active' : ''}
                onClick={() => {
                  setBossChapter(item.id);
                  audio.click();
                }}
              >
                {item.name} <span>{item.count}</span>
              </button>
            ))}
          </div>
          <div className="filters filters--small" role="group" aria-label="Filtrer les fiches de boss par type d’attaque">
            <button
              type="button"
              data-boss-type="all"
              aria-pressed={bossType === 'all'}
              className={bossType === 'all' ? 'is-active' : ''}
              onClick={() => {
                setBossType('all');
                audio.click();
              }}
            >
              TOUS TYPES <span>{gameBossStats.total}</span>
            </button>
            {BOSS_ATTACK_TYPE_GROUPS.map((group) => (
              <button
                key={group.type}
                type="button"
                data-boss-type={group.type}
                aria-pressed={bossType === group.type}
                className={bossType === group.type ? 'is-active' : ''}
                title={group.hint}
                onClick={() => {
                  setBossType(group.type);
                  audio.click();
                }}
              >
                {group.label.toUpperCase()} <span>{group.count}</span>
              </button>
            ))}
          </div>
          <p className="result-count" id="glv-boss-count" aria-live="polite">
            {shownBosses.length} BOSS AFFICHÉ{shownBosses.length > 1 ? 'S' : ''} ·{' '}
            {bossChapterLabel ?? 'TOUS CHAPITRES'} · {bossTypeLabel ? `${bossTypeLabel} · ` : ''}
            {gameBossStats.withPhase2} PHASE 2
          </p>
        </div>
        <div className="glv-boss-grid">
          {shownBosses.map((boss) => {
            const special = boss.phase2?.special;
            const ringTeleports = special && special.hops > 0 ? Math.max(0, special.waves - 1) : 0;
            return (
              <details
                key={boss.slug}
                className="glv-boss-sheet"
                id={`sim-boss-${boss.slug}`}
                data-slug={boss.slug}
                data-hp={boss.hp}
                data-level-index={boss.levelIndex}
                data-chapter-id={boss.chapterId}
                data-kind={boss.kind}
                data-pattern={boss.pattern.id}
                data-newcomer={boss.newcomer ? 'true' : 'false'}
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
                  <small>
                    {boss.levelCode} · {boss.hp} PV ·{' '}
                    <span className="glv-boss-type" data-attack-type={boss.attackType}>
                      {boss.attackTypeLabel.toUpperCase()}
                    </span>
                  </small>
                </summary>
                <div className="glv-boss-sheet__body">
                  <p className="glv-boss-sheet__sub">{boss.subtitle}</p>
                  <dl className="glv-boss-detail__meta">
                    <div>
                      <dt>PV</dt>
                      <dd className="glv-boss-detail__hp">{boss.hp} PV</dd>
                    </div>
                    <div>
                      <dt>ARCHÉTYPE</dt>
                      <dd>{boss.archetype}</dd>
                    </div>
                    <div>
                      <dt>CHAPITRE</dt>
                      <dd>
                        <span className="glv-chapter" style={{ '--ch': boss.chapterColor } as CSSProperties}>
                          {boss.chapterName}
                        </span>{' '}
                        <small>{boss.chapterSubtitle}</small>
                      </dd>
                    </div>
                    <div>
                      <dt>NIVEAU</dt>
                      <dd>
                        {boss.levelCode} — {boss.levelName} <small>{boss.levelSubtitle}</small>
                      </dd>
                    </div>
                    <div>
                      <dt>TYPE D’ATTAQUE</dt>
                      <dd data-attack-type={boss.attackType}>
                        <b className="glv-boss-type">{boss.attackTypeLabel.toUpperCase()}</b>{' '}
                        <small>catégories réelles : {boss.attackTypeLabels.join(' · ')}</small>
                      </dd>
                    </div>
                  </dl>
                  <p className="glv-boss-sheet__sub" data-attack-summary>
                    {boss.attackSummary}
                  </p>
                  <div
                    className="glv-boss-odds"
                    data-attack-odds="true"
                    data-odds-tir={Math.round(boss.attackOdds.tir * 100)}
                    data-odds-melee={Math.round(boss.attackOdds.melee * 100)}
                    data-odds-controle={Math.round(boss.attackOdds.controle * 100)}
                  >
                    <span className="glv-boss-odds__title">
                      PROBABILITÉS DE LA BOUCLE COMMUNE (bossAttackOdds, {boss.kind})
                    </span>
                    <ul>
                      <li data-odds="tir">
                        TIR <b>{Math.round(boss.attackOdds.tir * 100)} %</b>
                      </li>
                      <li data-odds="melee">
                        MÊLÉE <b>{Math.round(boss.attackOdds.melee * 100)} %</b>
                      </li>
                      <li data-odds="controle">
                        CONTRÔLE <b>{Math.round(boss.attackOdds.controle * 100)} %</b>
                      </li>
                    </ul>
                  </div>

                  <div
                    className="glv-boss-detail__phase glv-boss-detail__pattern"
                    data-pattern={boss.pattern.id}
                    data-newcomer={boss.newcomer ? 'true' : 'false'}
                  >
                    <h5>MOTIF PROPRE À L’ARCHÉTYPE{boss.newcomer ? ` — NOUVEAU ${boss.wave ?? ''}` : ''}</h5>
                    <p className="glv-boss-detail__phase-title">{boss.pattern.label}</p>
                    <p>{boss.pattern.summary}</p>
                    <p className="glv-boss-detail__quote">PHASE 2 : {boss.pattern.phase2}</p>
                  </div>

                  <div className="glv-boss-detail__attacks">
                    <h5>MOTIFS D’ATTAQUE</h5>
                    <ul>
                      <li data-attack="rush">
                        <b>RUÉE</b>
                        <span>
                          {boss.attacks.rush.damage} DGT · vitesse {boss.attacks.rush.dashSpeed} · armement{' '}
                          {fr(boss.attacks.rush.windup)} s (parade {fr(boss.attacks.rush.parryWindow)} s) · recharge{' '}
                          {fr(boss.attacks.rush.cooldown1)} → {fr(boss.attacks.rush.cooldown2)} s
                        </span>
                      </li>
                      <li data-attack="volley">
                        <b>VOLÉE</b>
                        <span>
                          {projLabel(boss.attacks.volley.kind, boss.attacks.volley.count)} ·{' '}
                          {boss.attacks.volley.damage} DGT · vitesse {boss.attacks.volley.speed} · écart{' '}
                          {fr(boss.attacks.volley.spread)} · recharge {fr(boss.attacks.volley.cooldown1)} →{' '}
                          {fr(boss.attacks.volley.cooldown2)} s
                        </span>
                      </li>
                      <li data-attack="rain">
                        <b>PLUIE (PHASE 2)</b>
                        <span>
                          {projLabel(boss.attacks.rain.kind, boss.attacks.rain.count)} · {boss.attacks.rain.damage}{' '}
                          DGT · rayon {boss.attacks.rain.radius} · toutes les {fr(boss.attacks.rain.interval[0])} à{' '}
                          {fr(boss.attacks.rain.interval[1])} s
                        </span>
                      </li>
                      <li data-attack="teleport">
                        <b>TÉLÉPORTATION</b>
                        <span>
                          rayon {boss.attacks.teleport.radius} · recharge {fr(boss.attacks.teleport.cooldown1)} →{' '}
                          {fr(boss.attacks.teleport.cooldown2)} s
                        </span>
                      </li>
                    </ul>
                  </div>

                  {boss.phase2 && special ? (
                    <div
                      className="glv-boss-detail__phase"
                      data-special={special.name}
                      data-ring={special.ring}
                      data-waves={special.waves}
                      data-special-damage={special.damage}
                    >
                      <h5>PHASE 2 — À 50 % DES PV</h5>
                      <p className="glv-boss-detail__phase-title">{boss.phase2.title}</p>
                      <p className="glv-boss-detail__quote">« {boss.phase2.line} »</p>
                      <p className="glv-boss-detail__special">
                        <b>MOTIF : {special.name}</b>
                      </p>
                      <ul>
                        <li>
                          <b>ANNEAUX</b>
                          <span>
                            {special.waves} × {projLabel(special.kind, special.ring)}
                            {special.waveDelay > 0 ? ` · toutes les ${fr(special.waveDelay)} s` : ''}
                            {special.spin !== 0 ? ` · rotation ${fr(special.spin)} rad` : ''}
                          </span>
                        </li>
                        <li>
                          <b>PROJECTILES</b>
                          <span>
                            {special.damage} DGT · vitesse {special.speed}
                          </span>
                        </li>
                        {special.dash > 0 || ringTeleports > 0 ? (
                          <li>
                            <b>SUITE</b>
                            <span>
                              {[
                                special.dash > 0
                                  ? `${special.dash} ruée${special.dash > 1 ? 's' : ''} enchaînée${special.dash > 1 ? 's' : ''}`
                                  : '',
                                ringTeleports > 0
                                  ? `${ringTeleports} téléportation${ringTeleports > 1 ? 's' : ''} entre les anneaux`
                                  : '',
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </span>
                          </li>
                        ) : null}
                        <li>
                          <b>RECHARGE</b>
                          <span>
                            {fr(special.cooldown)} s ({fr(special.enragedCooldown)} s enragé)
                          </span>
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <p className="glv-boss-sheet__note">Aucune phase 2 dans les données du jeu.</p>
                  )}

                  {boss.guideBossId ? (
                    <a className="glv-boss-sheet__link" href={sheetLink(boss)} onClick={() => audio.click()}>
                      OUVRIR LA FICHE COMPLÈTE DU GUIDE : {boss.name} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="glv-boss-sheet__note">
                      Boss du module de jeu, hors canon ULTRAKILL : sa fiche est celle-ci. Données lues dans{' '}
                      <code>bossData.ts</code> (<code>BOSS_DEFS</code>, <code>BOSS_SPECIALS</code>,{' '}
                      <code>BOSS_PATTERNS</code>, <code>bossForLevel()</code>) et <code>levels.ts</code>.
                    </span>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </details>
    </div>
  );
}
