import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { LEVELS_PER_CHAPTER, LEVEL_COUNT, LEVEL_META, levelHasSecret } from '../../game-src/src/game/levels';
import { loadMuseum } from '../../game-src/src/game/museum';
import { computeMuseumSummary, type MuseumSummary } from '../../game-src/src/game/museumProgress';
import {
  DAILY_MEDALS,
  RUSH_MEDALS,
  loadDaily,
  loadMutProgress,
  loadNgProgress,
  loadProgress,
  loadRushBest,
} from '../../game-src/src/game/settings';
import { audio } from '../lib/audio';
import { nb } from '../lib/format';

function readMuseumSummary(): MuseumSummary {
  return computeMuseumSummary({
    progress: loadProgress(),
    ngProgress: loadNgProgress(),
    mutProgress: loadMutProgress(),
    museum: loadMuseum(),
    rushBest: loadRushBest(),
    daily: loadDaily(),
  });
}

/** Crânes d'or cachés hors registre secret (1-01) et nef du Panthéon (5-01). */
const SKULL_ITEM_COUNT = LEVEL_META.filter(
  (meta) => levelHasSecret(meta.index) && meta.index % LEVELS_PER_CHAPTER !== 0,
).length;

const ratioPct = (value: number, total: number): number =>
  total > 0 ? Math.max(0, Math.min(100, Math.round((value / total) * 100))) : 0;

function chapterColor(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export function GameMuseumCard() {
  const [summary, setSummary] = useState<MuseumSummary>(() => readMuseumSummary());

  const refresh = useCallback((withSound = false) => {
    setSummary(readMuseumSummary());
    if (withSound) audio.click();
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    const onFocus = () => refresh();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onFocus);
    };
  }, [refresh]);

  const empty =
    summary.seen === 0 &&
    summary.cleared === 0 &&
    summary.skulls === 0 &&
    summary.medals === 0 &&
    summary.kills === 0 &&
    summary.deaths === 0;
  const missingLabel = `${summary.missing} OBJECTIF${summary.missing > 1 ? 'S' : ''} MANQUANT${summary.missing > 1 ? 'S' : ''}`;

  const checklist = [
    {
      id: 'boss',
      label: 'BOSS VAINCUS',
      value: summary.defeated,
      total: LEVEL_COUNT,
      hint: `${summary.seen}/${LEVEL_COUNT} rencontrés`,
    },
    {
      id: 'skulls',
      label: 'CRÂNES / SECRETS',
      value: summary.skulls,
      total: summary.skullTotal,
      hint: `1-01, 5-01 et ${SKULL_ITEM_COUNT} crânes`,
    },
    {
      id: 'levels',
      label: 'NIVEAUX TERMINÉS',
      value: summary.cleared,
      total: LEVEL_COUNT,
      hint: 'records normaux',
    },
    {
      id: 'rush',
      label: 'MÉDAILLES BOSS RUSH',
      value: summary.rushMedals,
      total: RUSH_MEDALS.length,
      hint: 'bronze → légende',
    },
    {
      id: 'daily',
      label: 'MÉDAILLES DÉFI DU JOUR',
      value: summary.dailyMedals,
      total: DAILY_MEDALS.length,
      hint: 'bronze, argent, or',
    },
  ];

  return (
    <div className="gms" id="progression-musee" role="region" aria-labelledby="gms-title">
      <div className="grk__head glv__head">
        <p className="kicker">MUSÉE // PROGRESSION DU JOUEUR</p>
        <h3 className="grk__title glv__title" id="gms-title">
          OÙ EN EST
          <br />
          <span className="is-blood">TA COMPLÉTION.</span>
        </h3>
        <p className="grk__lead glv__lead">
          Cette carte lit les vraies sauvegardes locales du jeu (<code>bloodisfuel.*</code>) et applique la
          formule de <code>museumCounts()</code> (<code>game-src/src/game/museumProgress.ts</code>, partagé avec{' '}
          <code>game.ts</code>) : boss vaincus, crânes, niveaux terminés, médailles Boss Rush et médailles du
          Défi du jour. Les rangs S/P, le Nouveau Jeu + et la carrière sont affichés en plus. Rien n’est envoyé.
        </p>
      </div>

      <div className="gms__grid">
        <div className="gms__gauge">
          <span className="grk-result__kicker">COMPLÉTION DU MUSÉE</span>
          <p className="gms__pct" id="museum-pct">
            {summary.pct}
            <small> %</small>
          </p>
          <div
            className="gms__bar"
            id="museum-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={summary.pct}
            aria-label="Complétion du musée"
          >
            <i style={{ width: `${summary.pct}%` }} />
          </div>
          <p className={`gms__status${summary.complete ? ' is-complete' : ''}`} id="museum-status">
            {summary.complete ? 'MUSÉE COMPLET — 100 %' : missingLabel}
          </p>
          {empty ? (
            <p className="gms__empty" id="museum-empty">
              Aucune sauvegarde du jeu trouvée dans ce navigateur. Les compteurs restent à zéro tant que tu n’as
              pas joué.
            </p>
          ) : null}
          <button type="button" className="gms__refresh" id="museum-refresh" onClick={() => refresh(true)}>
            ACTUALISER LES COMPTEURS
          </button>
          <p className="gms__hint">
            La carte se relit aussi au retour sur l’onglet et quand une autre page du jeu modifie une sauvegarde.
          </p>
        </div>

        <dl className="gms__stats" aria-label="Compteurs réels de progression">
          <div className="gms__stat">
            <dt>NIVEAUX TERMINÉS</dt>
            <dd id="museum-stat-cleared">
              {summary.cleared}<small>/{LEVEL_COUNT}</small>
            </dd>
            <dd className="gms__sub">{ratioPct(summary.cleared, LEVEL_COUNT)} % des niveaux</dd>
          </div>
          <div className="gms__stat">
            <dt>BOSS VAINCUS</dt>
            <dd id="museum-stat-defeated">
              {summary.defeated}<small>/{LEVEL_COUNT}</small>
            </dd>
            <dd className="gms__sub">
              {summary.seen}/{LEVEL_COUNT} rencontrés
            </dd>
          </div>
          <div className="gms__stat">
            <dt>CRÂNES / SECRETS</dt>
            <dd id="museum-stat-skulls">
              {summary.skulls}<small>/{summary.skullTotal}</small>
            </dd>
            <dd className="gms__sub">{summary.skullTotal} niveaux à secret</dd>
          </div>
          <div className="gms__stat">
            <dt>MÉDAILLES</dt>
            <dd id="museum-stat-medals">
              {summary.medals}<small>/{summary.medalMax}</small>
            </dd>
            <dd className="gms__sub">
              Rush {summary.rushMedals}/{RUSH_MEDALS.length} · Défi {summary.dailyMedals}/{DAILY_MEDALS.length}
            </dd>
          </div>
          <div className="gms__stat">
            <dt>RANGS S / P</dt>
            <dd id="museum-stat-top">
              {summary.top}<small>/{LEVEL_COUNT}</small>
            </dd>
            <dd className="gms__sub" id="museum-stat-perfect">
              dont {summary.perfect} P parfaits
            </dd>
          </div>
          <div className="gms__stat">
            <dt>NOUVEAU JEU +</dt>
            <dd id="museum-stat-ng">
              {summary.ngCleared}<small>/{LEVEL_COUNT}</small>
            </dd>
            <dd className="gms__sub">niveaux terminés en NG+</dd>
          </div>
          <div className="gms__stat">
            <dt>CARRIÈRE</dt>
            <dd id="museum-stat-career">{nb(summary.kills)}<small> kills</small></dd>
            <dd className="gms__sub">{nb(summary.deaths)} morts · musée</dd>
          </div>
          <div className="gms__stat">
            <dt>MEILLEUR TEMPS</dt>
            <dd id="museum-stat-besttime">
              {summary.bestTime > 0 ? fmtTime(summary.bestTime) : '—'}
            </dd>
            <dd className="gms__sub">record normal, tous niveaux</dd>
          </div>
        </dl>
      </div>

      <div className="gms__check">
        <h4>OBJECTIFS DE COMPLÉTION — 5 CRITÈRES</h4>
        <ul className="gms__checklist" id="museum-checklist">
          {checklist.map((item) => {
            const done = item.value >= item.total;
            const width = ratioPct(item.value, item.total);
            return (
              <li
                key={item.id}
                className={`gms__check-item${done ? ' is-done' : ''}`}
                data-objective={item.id}
                data-done={done ? 'true' : 'false'}
                data-value={item.value}
                data-total={item.total}
              >
                <div className="gms__check-top">
                  <b>{item.label}</b>
                  <span className="gms__check-count">
                    {item.value}/{item.total}
                  </span>
                </div>
                <div className="gms__check-bar" aria-hidden="true">
                  <i style={{ width: `${width}%` }} />
                </div>
                <small>
                  {item.hint} {done ? '· objectif rempli' : `· ${item.total - item.value} restant${item.total - item.value > 1 ? 's' : ''}`}
                </small>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="gms__chapters">
        <h4>PAR CHAPITRE</h4>
        <ul className="gms__chapter-list" id="museum-chapters">
          {summary.chapters.map((chapter) => {
            const clearedPct = ratioPct(chapter.cleared, chapter.total);
            const skullPct = ratioPct(chapter.skulls, chapter.skullTotal);
            return (
              <li
                key={chapter.id}
                className="gms__chapter"
                style={{ '--ch-color': chapterColor(chapter.color) } as CSSProperties}
                data-chapter={chapter.id}
                data-cleared={chapter.cleared}
                data-skulls={chapter.skulls}
                data-defeated={chapter.defeated}
              >
                <div className="gms__chapter-head">
                  <b>
                    {chapter.id + 1}. {chapter.name}
                  </b>
                  <span>{chapter.subtitle}</span>
                </div>
                <div className="gms__chapter-bars">
                  <div className="gms__chapter-line">
                    <span>NIVEAUX {chapter.cleared}/{chapter.total}</span>
                    <div className="gms__chapter-bar" aria-hidden="true">
                      <i style={{ width: `${clearedPct}%` }} />
                    </div>
                  </div>
                  <div className="gms__chapter-line">
                    <span>SECRETS {chapter.skulls}/{chapter.skullTotal}</span>
                    <div className="gms__chapter-bar" aria-hidden="true">
                      <i style={{ width: `${skullPct}%` }} />
                    </div>
                  </div>
                </div>
                <p>
                  {chapter.defeated}/{chapter.total} boss vaincus · {chapter.seen}/{chapter.total} rencontrés
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="grk-source gms__source">
        Formule identique à <code>museumCounts()</code> : moyenne des cinq ratios (boss vaincus / {LEVEL_COUNT}, crânes /{' '}
        {summary.skullTotal}, niveaux terminés / {LEVEL_COUNT}, médailles Rush / {RUSH_MEDALS.length}, médailles Défi /{' '}
        {DAILY_MEDALS.length}), arrondie au pourcentage entier et
        plafonnée à 99 % tant que les cinq objectifs ne sont pas remplis — 100 % seulement si tout est complet.
        Les records normaux comptent pour les niveaux terminés, les rangs S/P et le meilleur temps ; les records
        Nouveau Jeu + et mutateurs comptent pour les boss vaincus et les secrets, comme dans <code>game.ts</code>.
        Sources : <code>settings.ts</code> (<code>loadProgress</code>, <code>loadNgProgress</code>,{' '}
        <code>loadMutProgress</code>, <code>loadRushBest</code>, <code>loadDaily</code>), <code>museum.ts</code>{' '}
        (<code>loadMuseum</code>).
      </p>
    </div>
  );
}
