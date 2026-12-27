import type { CSSProperties } from 'react';
import {
  MUTATORS,
  MUTATOR_EFFECTS,
  TRIALS,
  mutatorMultiplier,
  trialTargetTime,
} from '../../game-src/src/game/challenges';
import { arsenalFamilies } from '../data/gameArsenal';
import { familyNotes, modeNotes } from '../data/gameArsenalNotes';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';

const fr = (value: number) => String(Math.round(value * 1000) / 1000).replace('.', ',');
const hex = (color: number) => `#${color.toString(16).padStart(6, '0')}`;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const pct = (ratio: number) => `${fr(ratio * 100)} %`;

const allMutatorIds = MUTATORS.map((mutator) => mutator.id);
const maxNormal = mutatorMultiplier(allMutatorIds);
const maxRush = mutatorMultiplier(allMutatorIds, true);
const targetTimes = Array.from({ length: 10 }, (_, slot) => ({ slot, seconds: trialTargetTime(slot) }));
const speedTargets = [targetTimes[0]!.seconds, targetTimes[targetTimes.length - 1]!.seconds] as const;

const totalModes = arsenalFamilies.reduce((sum, family) => sum + family.modes.length, 0);
const firearmFamilies = arsenalFamilies.filter((family) => family.id !== 'arc' && family.id !== 'arms');

export function GameArsenal() {
  const { openSearch } = useUI();

  const search = (query: string) => {
    audio.click();
    openSearch(query);
  };

  return (
    <div className="garm" id="arsenal-jeu" role="region" aria-labelledby="garm-title">
      <div className="garm__head">
        <p className="kicker">ARSENAL DU JEU // DONNÉES GAME-SRC</p>
        <h3 className="garm__title" id="garm-title">
          {firearmFamilies.length} ARMES À FEU, L’ARC ET LES BRAS.
          <br />
          <span className="is-blood">{arsenalFamilies.length} FAMILLES · {totalModes} MODES RÉELS.</span>
        </h3>
        <p className="garm__lead">
          Une fiche par famille d’armes et par bras du module de jeu : nom, modes, temps de récupération et
          valeurs sont lus directement dans <code>game-src/src/game/weapons/catalog.ts</code>, le module pur
          importé par le jeu comme par le guide. Les fiches de l’onglet précédent restent des repères de
          style ; celles-ci disent ce que le jeu calcule réellement.
        </p>
        <p className="garm__keys">
          <b>COMMANDES</b> Touches 1 à 5 : familles · 6 : LANCE-CUIVRE · 0 : ARC · B : bras (7, 8, 9 pour
          choisir directement) · rappuyer sur la touche ou R : mode suivant · X : bras suivant · molette :
          famille suivante · F : frapper et parer · E : whiplash. La roue des armes (V maintenu) compte 8 entrées :
          1 · REVOLVER, 2 · SHOTGUN, 3 · NAILGUN, 4 · RAILCANNON, 5 · ROCKET, 6 · LANCE-CUIVRE, 0 · ARC et B · BRAS
          — POING.
        </p>
        <p className="garm__note">
          <b>LANCE-CUIVRE :</b> sixième arme à feu (touche 6, famille 6 du catalogue, avec l’ARC en touche 0 et les
          bras en touche B), trois modes (FER CHAUD, COULÉE, MARÉE DE FONTE) et sa propre réserve de six fers. Il se
          ramasse dans la salle cachée du 7-01 LE SEUIL DE CUIVRE : tant qu’il n’est pas débloqué en campagne, la
          touche 6 affiche « LANCE-CUIVRE VERROUILLÉ — SALLE CACHÉE DU 7-01 ». En Arène, Survie, FAILLE, Boss Rush,
          défi du jour, salle d’entraînement et coop, il est offert d’office. Depuis la v1.25, BRAS passe sur la touche
          B ; 7, 8, 9 choisissent toujours un bras directement.
        </p>
        <p className="garm__note" data-arsenal-v146="true">
          <b>ASPECT v1.46 :</b> chaque arme à feu a maintenant un vrai métal. Dans weaponModels.ts, shader du matériau des
          armes seulement : couleurs de base plus sombres (acier, acier clair, canon, chrome, laiton, bois, gant, manchette),
          usure et rayures calculées dans le shader (aucun triangle en plus), reflets plus serrés et teintés par le métal,
          et parties émissives colorées par arme (fente, voyant, lentille) dont l’émission est baissée pour ressortir sur un
          mur clair sans brûler. Aucun dégât, cadence ni mode changé ; mêmes {totalModes} modes réels ci-dessous.
        </p>
      </div>

      <div className="garm__grid">
        {arsenalFamilies.map((family) => {
          const note = familyNotes[family.id];
          return (
            <article
              className="garm-card"
              id={`arme-${family.id}`}
              key={family.id}
              style={{ '--garm': hex(family.modes[0]!.color) } as CSSProperties}
            >
              <header className="garm-card__head">
                <span className="garm-card__num" aria-hidden="true">
                  {String(family.index + 1).padStart(2, '0')}
                </span>
                <div className="garm-card__titles">
                  <h4 className="garm-card__name">{family.name}</h4>
                  <p className="garm-card__keys">{note?.keys}</p>
                </div>
                <span className="garm-card__count">
                  {family.modes.length} MODE{family.modes.length > 1 ? 'S' : ''}
                </span>
              </header>
              {note ? <p className="garm-card__tagline">{note.tagline}</p> : null}
              {note?.models ? (
                <div className="garm-models" data-models={family.id}>
                  <span className="garm-models__title">TROIS MODÈLES 3D DISTINCTS (weaponModels.ts)</span>
                  <ul>
                    {note.models.map((model) => (
                      <li key={model}>{model}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <ol className="garm-modes">
                {family.modes.map((mode) => {
                  const modeNote = modeNotes[mode.id];
                  return (
                    <li className="garm-mode" id={`mode-${mode.id}`} key={mode.id}>
                      <div className="garm-mode__head">
                        <span
                          className="garm-mode__dot"
                          style={{ background: hex(mode.color) }}
                          aria-hidden="true"
                        />
                        <h5 className="garm-mode__name">{mode.name}</h5>
                        <span className="garm-mode__cadence">
                          CADENCE {fr(mode.cooldown)} s
                          {mode.alt.length ? ` · ALT ${fr(mode.altCooldown)} s` : ''}
                        </span>
                      </div>
                      <p className="garm-mode__desc">{mode.desc}</p>
                      <div className="garm-mode__facts">
                        {mode.primary.length ? (
                          <div className="garm-facts">
                            <span className="garm-facts__tag">TIR</span>
                            <ul>
                              {mode.primary.map((fact) => (
                                <li key={fact}>{fact}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                        {mode.alt.length ? (
                          <div className="garm-facts garm-facts--alt">
                            <span className="garm-facts__tag">ALT</span>
                            <ul>
                              {mode.alt.map((fact) => (
                                <li key={fact}>{fact}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                      {modeNote ? (
                        <dl className="garm-mode__notes">
                          <div>
                            <dt>À QUOI IL SERT</dt>
                            <dd>{modeNote.role}</dd>
                          </div>
                          <div>
                            <dt>COMMENT LE JOUER</dt>
                            <dd>{modeNote.how}</dd>
                          </div>
                        </dl>
                      ) : null}
                    </li>
                  );
                })}
              </ol>

              {note ? (
                <button type="button" className="garm-card__search" onClick={() => search(note.search)}>
                  <span aria-hidden="true">⌕</span> RECHERCHER « {note.search.toUpperCase()} » DANS LE GUIDE
                </button>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="garm-meta">
        <article className="garm-panel" id="mutateurs" aria-labelledby="garm-mutateurs-title">
          <header className="garm-panel__head">
            <p className="kicker">DIFFICULTÉ // OPTIONS COMBINABLES</p>
            <h4 id="garm-mutateurs-title">LES MUTATEURS</h4>
            <p className="garm-panel__lead">
              Cinq mutateurs à activer avant un niveau. Leur multiplicateur de score est le produit des
              coefficients actifs, arrondi à deux décimales : {fr(maxNormal)} au maximum en niveau normal et{' '}
              {fr(maxRush)} en Boss Rush. Pendant une épreuve ou le défi du jour, les mutateurs sont ignorés
              et le score reste à ×1.
            </p>
          </header>

          <div className="garm-table-wrap">
            <table className="garm-table">
              <caption className="sr-only">
                Mutateurs de difficulté, effets et multiplicateurs de score lus dans challenges.ts
              </caption>
              <thead>
                <tr>
                  <th scope="col">MUTATEUR</th>
                  <th scope="col">EFFET EN JEU</th>
                  <th scope="col">NORMAL</th>
                  <th scope="col">BOSS RUSH</th>
                </tr>
              </thead>
              <tbody>
                {MUTATORS.map((mutator) => (
                  <tr key={mutator.id}>
                    <th scope="row">
                      {mutator.name}
                      <small>{mutator.short}</small>
                    </th>
                    <td>{mutator.desc}</td>
                    <td className="garm-table__mult">×{fr(mutator.mult)}</td>
                    <td className="garm-table__mult">×{fr(mutator.rushMult)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="garm-effects">
            <li>
              <b>ENNEMIS RAPIDES</b> vitesse des ennemis et des boss ×{fr(MUTATOR_EFFECTS.fastSpeed)}.
            </li>
            <li>
              <b>BOSS ENRAGÉS</b> cadence des attaques de boss ×{fr(MUTATOR_EFFECTS.enragedBossRate)} (plus
              petit = plus rapide) ; le seuil d’enrage est fixé à {pct(MUTATOR_EFFECTS.enragedAt)} des PV en
              phase 2.
            </li>
            <li>
              <b>ARME IMPOSÉE</b> une famille d’arme tirée au sort au départ du run ({MUTATOR_EFFECTS.forcedFamilyCount}{' '}
              familles : les six armes à feu — revolver, shotgun, nailgun, railcannon, lance-roquettes, LANCE-CUIVRE —
              et l’ARC), annoncée à l’écran et verrouillée ; seul le bras (F) reste libre. Si le LANCE-CUIVRE est tiré,
              il est débloqué pour la partie.
            </li>
            <li>
              <b>UNE SEULE VIE</b> aucun multiplicateur en Boss Rush : le Rush se joue déjà avec une seule vie.
            </li>
          </ul>

          <button
            type="button"
            className="garm-card__search garm-card__search--panel"
            onClick={() => search('mutateurs')}
          >
            <span aria-hidden="true">⌕</span> RECHERCHER « MUTATEURS » DANS LE GUIDE
          </button>
        </article>

        <article className="garm-panel" id="epreuves" aria-labelledby="garm-epreuves-title">
          <header className="garm-panel__head">
            <p className="kicker">DÉFIS // UNE CONTRAINTE PAR NIVEAU</p>
            <h4 id="garm-epreuves-title">LES ÉPREUVES</h4>
            <p className="garm-panel__lead">
              Trois épreuves optionnelles, lancées sur un niveau. Chacune impose sa contrainte, ignore les
              mutateurs et laisse le score à ×1 ; les records et les meilleurs temps sont gardés par niveau.
            </p>
          </header>

          <ul className="garm-trials">
            {TRIALS.map((trial) => (
              <li className="garm-trial" key={trial.id}>
                <span className="garm-trial__icon" aria-hidden="true">
                  {trial.icon}
                </span>
                <div>
                  <h5>
                    {trial.name} <small>{trial.short}</small>
                  </h5>
                  <p>{trial.desc}</p>
                  {trial.id === 'untouched' ? (
                    <p className="garm-trial__rule">
                      Un seul coup encaissé compromet l’épreuve : le bandeau du HUD compte les coups reçus.
                    </p>
                  ) : null}
                  {trial.id === 'speed' ? (
                    <p className="garm-trial__rule">
                      Temps cible selon la place du niveau dans son chapitre (index % 10) : de{' '}
                      {clock(speedTargets[0])} pour le premier à {clock(speedTargets[1])} pour le dixième.
                    </p>
                  ) : null}
                  {trial.id === 'melee' ? (
                    <p className="garm-trial__rule">
                      Famille BRAS verrouillée : armes à feu interdites, seuls les coups de poing, la parade (F)
                      et le whiplash (E) restent disponibles.
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <div className="garm-times" role="group" aria-label="Temps cibles de l'épreuve Contre la montre">
            <p className="garm-times__title">CONTRE LA MONTRE // TEMPS CIBLE PAR POSITION DANS LE CHAPITRE</p>
            <ol className="garm-times__grid">
              {targetTimes.map(({ slot, seconds }, index) => (
                <li key={slot}>
                  <span>N° {index + 1}</span>
                  <b>{clock(seconds)}</b>
                  <small>{seconds} s</small>
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            className="garm-card__search garm-card__search--panel"
            onClick={() => search('épreuves')}
          >
            <span aria-hidden="true">⌕</span> RECHERCHER « ÉPREUVES » DANS LE GUIDE
          </button>
        </article>
      </div>
    </div>
  );
}
