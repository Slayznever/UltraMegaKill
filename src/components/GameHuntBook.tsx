import { useCallback, useEffect, useState } from 'react';
import { HUNT_KEY, huntTitle, loadHunt, type HuntSave } from '../../game-src/src/game/hunt';
import { huntObjectives, huntObjectivesByGroup, huntTitles } from '../data/hunt';
import { audio } from '../lib/audio';
import { nb } from '../lib/format';
import { SectionHead } from './ui';

const ratioPct = (value: number, total: number): number =>
  total > 0 ? Math.max(0, Math.min(100, Math.round((value / total) * 100))) : 0;

function hasHuntSave(): boolean {
  try {
    return localStorage.getItem(HUNT_KEY) !== null;
  } catch {
    return false;
  }
}

export function GameHuntBook() {
  const [save, setSave] = useState<HuntSave>(() => loadHunt());
  const [hasSave, setHasSave] = useState(() => hasHuntSave());

  const refresh = useCallback((withSound = false) => {
    setSave(loadHunt());
    setHasSave(hasHuntSave());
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

  const doneSet = new Set(save.done);
  const doneCount = huntObjectives.filter((objective) => doneSet.has(objective.id)).length;
  const equippedTitle = huntTitle(save);
  const titlesUnlocked = huntTitles.filter((title) => doneSet.has(title.id)).length;
  const emptyProgress = doneCount === 0 && Object.values(save.counters).every((value) => value === 0);
  const noSave = emptyProgress && !hasSave;
  const emptySave = emptyProgress && hasSave;
  const missingLabel = `${huntObjectives.length - doneCount} OBJECTIF${huntObjectives.length - doneCount > 1 ? 'S' : ''} RESTANT${huntObjectives.length - doneCount > 1 ? 'S' : ''}`;

  return (
    <section id="carnet-chasse" className="guide-section hunt-section" aria-labelledby="carnet-chasse-title">
      <SectionHead
        id="carnet-chasse"
        kicker="14 // CARNET DE CHASSE"
        title={
          <>
            TON CARNET,
            <br />
            <span className="is-blood">TES TITRES.</span>
          </>
        }
        intro={`Les ${huntObjectives.length} objectifs et les ${huntTitles.length} titres du carnet de chasse du simulateur, lus dans game-src/src/game/hunt.ts : le groupe de chaque objectif, la façon de le remplir et, si elle existe, ta progression lue dans la sauvegarde locale du navigateur (bloodisfuel.hunt.v1). Rien n’est envoyé.`}
        tag="FAIT"
      />

      <div className="gch__summary">
        <div className="gch__gauge">
          <span className="grk-result__kicker">PROGRESSION DU CARNET</span>
          <p className="gch__count">
            <b id="hunt-done">{doneCount}</b>
            <small id="hunt-total">/{huntObjectives.length} objectifs validés</small>
          </p>
          <div
            className="gch__bar"
            id="hunt-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={huntObjectives.length}
            aria-valuenow={doneCount}
            aria-label="Progression du carnet de chasse"
          >
            <i style={{ width: `${ratioPct(doneCount, huntObjectives.length)}%` }} />
          </div>
          <p className="gch__equipped" id="hunt-equipped">
            TITRE ÉQUIPÉ : <b>{equippedTitle || 'AUCUN'}</b>
          </p>
          <p className={`gch__status${doneCount >= huntObjectives.length ? ' is-complete' : ''}`} id="hunt-status">
            {doneCount >= huntObjectives.length ? `CARNET COMPLET — ${huntObjectives.length}/${huntObjectives.length} OBJECTIFS` : missingLabel}
          </p>
          {noSave ? (
            <p className="gch__empty" id="hunt-empty">
              Aucune sauvegarde du carnet trouvée dans ce navigateur : les {huntObjectives.length} objectifs et les{' '}
              {huntTitles.length} titres sont affichés à zéro tant que tu n’as pas joué.
            </p>
          ) : emptySave ? (
            <p className="gch__empty" id="hunt-empty">
              Sauvegarde du carnet trouvée, mais encore vide : les {huntObjectives.length} objectifs et les{' '}
              {huntTitles.length} titres sont à zéro pour l’instant.
            </p>
          ) : null}
          <button type="button" className="gms__refresh" id="hunt-refresh" onClick={() => refresh(true)}>
            ACTUALISER LE CARNET
          </button>
          <p className="gch__hint">
            La progression se relit au retour sur l’onglet et quand une autre page du jeu modifie la sauvegarde.
            Source : <code>loadHunt()</code> de <code>game-src/src/game/hunt.ts</code>.
          </p>
        </div>

        <div className="gch__titles-panel">
          <div className="gch__panel-head">
            <h3>LES {huntTitles.length} TITRES</h3>
            <span id="hunt-title-count">
              {titlesUnlocked}/{huntTitles.length} débloqués
            </span>
          </div>
          <ul className="gch__titles" id="hunt-titles" aria-label={`Les ${huntTitles.length} titres du carnet de chasse`}>
            {huntTitles.map((item) => {
              const unlocked = doneSet.has(item.id);
              const equipped = save.title === item.id && unlocked;
              return (
                <li
                  key={item.id}
                  id={`titre-${item.id}`}
                  className={`gch__title${unlocked ? ' is-unlocked' : ''}${equipped ? ' is-equipped' : ''}`}
                  data-title-id={item.id}
                  data-title={item.title}
                  data-unlocked={unlocked ? 'true' : 'false'}
                  data-equipped={equipped ? 'true' : 'false'}
                >
                  <span className="gch__title-num" aria-hidden="true">
                    {String(item.index).padStart(2, '0')}
                  </span>
                  <b>{item.title}</b>
                  <small>{equipped ? '★ ÉQUIPÉ' : unlocked ? 'DÉBLOQUÉ' : 'VERROUILLÉ'}</small>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="gch__groups">
        {huntObjectivesByGroup().map(({ group, items }) => {
          const groupDone = items.filter((objective) => doneSet.has(objective.id)).length;
          return (
            <div className="gch__group" key={group.id} data-hunt-group={group.id}>
              <h3 className="gch__group-head">
                <span>
                  {group.label} <small>{groupDone}/{items.length}</small>
                </span>
                <small>{group.note}</small>
              </h3>
              <ol className="gch__list">
                {items.map((objective) => {
                  const done = doneSet.has(objective.id);
                  const rawValue = save.counters[objective.counter] ?? 0;
                  const value = Math.min(rawValue, objective.target);
                  const width = ratioPct(value, objective.target);
                  const equipped = save.title === objective.id && done;
                  return (
                    <li
                      key={objective.id}
                      id={`objectif-${objective.id}`}
                      className={`gch__obj${done ? ' is-done' : ''}`}
                      data-objective-id={objective.id}
                      data-group={objective.group}
                      data-counter={objective.counter}
                      data-done={done ? 'true' : 'false'}
                      data-value={value}
                      data-target={objective.target}
                    >
                      <div className="gch__obj-top">
                        <span className="gch__obj-group">{group.label}</span>
                        <span className="gch__obj-state">{done ? 'VALIDÉ' : value > 0 ? 'EN COURS' : 'À FAIRE'}</span>
                      </div>
                      <h4>{objective.name}</h4>
                      <p className="gch__obj-desc">{objective.desc}</p>
                      <div className="gch__obj-progress">
                        <div className="gch__obj-bar" aria-hidden="true">
                          <i style={{ width: `${width}%` }} />
                        </div>
                        <span>
                          {nb(value)}/{nb(objective.target)}
                        </span>
                      </div>
                      <p className="gch__obj-title">
                        TITRE : <b>{objective.title}</b>
                        {equipped ? ' · ★ ÉQUIPÉ' : done ? ' · DÉBLOQUÉ' : ''}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>

      <p className="grk-source gch__source">
        Sources lues dans game-src : <code>hunt.ts</code> (HUNT_OBJECTIVES, HUNT_KEY, <code>loadHunt</code>,{' '}
        <code>huntTitle</code> ; {huntObjectives.length} objectifs et {huntTitles.length} titres) et <code>settings.ts</code> (clés{' '}
        <code>bloodisfuel.*</code>). Le carnet se remplit en jouant, hors salle d’entraînement ; chaque objectif
        validé débloque son titre à équiper dans le musée. Le groupe est un rangement d’affichage du guide : le jeu
        ne le stocke pas.
      </p>
    </section>
  );
}
