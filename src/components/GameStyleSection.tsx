import {
  STYLE_ACTION_GROUPS,
  STYLE_ACTIONS,
  STYLE_DECAY_DELAY,
  STYLE_POINT_CAP,
  STYLE_POPUP_ONLY,
  STYLE_RAW_THRESHOLDS,
  STYLE_RULES,
  STYLE_TIERS,
} from '../data/gameStyle';
import { fr, nb } from '../lib/format';
import { StyleGaugePreview } from './StyleGaugePreview';
import { SectionHead } from './ui';

export function GameStyleSection() {
  return (
    <section id="jauge-style" className="guide-section gsy-section" aria-labelledby="jauge-style-title">
      <SectionHead
        id="jauge-style"
        kicker="16 // JAUGE DE STYLE"
        title={
          <>
            LA JAUGE MONTE,
            <br />
            <span className="is-blood">ELLE RETOMBE VITE.</span>
          </>
        }
        intro="Le système de style du simulateur, lu dans game-src/src/game/style/style.ts et game-src/src/game/game.ts : les 8 rangs, les seuils réels, la décroissance, le plafond, chaque action qui ajoute des points et un aperçu animé qui fait tourner le vrai StyleSystem selon tes choix."
        tag="FAIT"
      />

      <dl className="gsy__stats" aria-label="La jauge de style en chiffres">
        <div>
          <dt>RANGS</dt>
          <dd>{STYLE_TIERS.length}</dd>
        </div>
        <div>
          <dt>PLAFOND</dt>
          <dd>{nb(STYLE_POINT_CAP)} PTS</dd>
        </div>
        <div>
          <dt>DÉLAI AVANT RETOMBÉE</dt>
          <dd>{fr(STYLE_DECAY_DELAY)} S</dd>
        </div>
        <div>
          <dt>GAINS RÉPERTORIÉS</dt>
          <dd>{STYLE_ACTIONS.length}</dd>
        </div>
      </dl>

      <div className="gsy__layout">
        <StyleGaugePreview />

        <div className="gsy-tiers">
          <h3 className="subhead" id="style-tiers-title">
            LES 8 RANGS ET LEURS SEUILS RÉELS
          </h3>
          <div className="gsy-table-wrap">
            <table className="gsy-table" id="style-tiers" aria-labelledby="style-tiers-title">
              <caption className="sr-only">
                Rangs de style, premier point où le StyleSystem réel renvoie le rang, seuil suivant et
                décroissance par seconde
              </caption>
              <thead>
                <tr>
                  <th scope="col">RANG</th>
                  <th scope="col">PREMIER POINT</th>
                  <th scope="col">SEUIL SUIVANT</th>
                  <th scope="col">DÉCROISSANCE</th>
                </tr>
              </thead>
              <tbody>
                {STYLE_TIERS.map((tier) => (
                  <tr key={tier.index} data-rank-index={tier.index} data-min={tier.min} data-decay={tier.decayRate}>
                    <th scope="row">
                      <b>{tier.name}</b>
                      <small>RANG {tier.index + 1} / {STYLE_TIERS.length}</small>
                    </th>
                    <td data-label="PREMIER POINT">
                      <b>{nb(tier.min)}</b> PTS
                    </td>
                    <td data-label="SEUIL SUIVANT">{tier.next === null ? '—' : `${nb(tier.next)} PTS`}</td>
                    <td data-label="DÉCROISSANCE">−{tier.decayRate} PTS/S</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="gsy-note" id="style-thresholds-note">
            {STYLE_RULES.thresholdsNote} Table source brute : <code>STYLE_THRESHOLDS = [{STYLE_RAW_THRESHOLDS.join(', ')}]</code>.
          </p>
        </div>
      </div>

      <div className="gsy__rules">
        <article className="gsy-rule">
          <h3 className="subhead">COMMENT ELLE MONTE</h3>
          <p>{STYLE_RULES.add}</p>
        </article>
        <article className="gsy-rule">
          <h3 className="subhead">COMMENT ELLE RETOMBE</h3>
          <p>{STYLE_RULES.decay}</p>
        </article>
        <article className="gsy-rule">
          <h3 className="subhead">COMBO</h3>
          <p>{STYLE_RULES.combo}</p>
        </article>
        <article className="gsy-rule">
          <h3 className="subhead">DÉGÂTS ET MORT</h3>
          <p>
            {STYLE_RULES.damage} {STYLE_RULES.death}
          </p>
        </article>
      </div>

      <div className="gsy-actions" id="style-actions">
        <div className="gsy-actions__head">
          <p className="kicker">CE QUE CHAQUE ACTION RAPPOINTE</p>
          <h3 className="subhead">
            LES {STYLE_ACTIONS.length} GAINS RÉELS DE STYLE LUS DANS <code>game.ts</code>
          </h3>
          <p className="gsy-note">
            Les bonus de kill s’additionnent au kill de base dans un même <code>styleGain</code>, puis la
            frénésie de sang double ce total ; les autres lignes sont des appels séparés à{' '}
            <code>StyleSystem.add()</code>. Les montants ci-dessous sont ceux du code du jeu.
          </p>
        </div>
        <div className="gsy-actions__grid">
          {STYLE_ACTION_GROUPS.map((group) => {
            const list = STYLE_ACTIONS.filter((action) => action.group === group.id);
            const total = list.reduce((sum, action) => sum + action.points, 0);
            return (
              <article className="gsy-action-group" key={group.id} data-group={group.id}>
                <header>
                  <h4>{group.label}</h4>
                  <span>
                    {list.length} ACTION{list.length > 1 ? 'S' : ''} · {total} PTS CUMULÉS
                  </span>
                </header>
                <p className="gsy-action-group__note">{group.note}</p>
                <ul className="gsy-action-list">
                  {list.map((action) => (
                    <li key={action.id} data-action-id={action.id} data-points={action.points}>
                      <div className="gsy-action-list__top">
                        <b>{action.label}</b>
                        <span className="gsy-action-list__pts">+{action.points} PTS</span>
                      </div>
                      <small>{action.detail}</small>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <div className="gsy-popups" id="style-popups">
        <h3 className="subhead">POPUPS DE STYLE SANS EFFET SUR LA JAUGE</h3>
        <p>
          Dans <code>game-src/src/game/weapons/weapons.ts</code>, ces actions affichent bien un montant avec{' '}
          <code>hud.stylePopup()</code>, mais n’appellent jamais <code>StyleSystem.add()</code> dans le code
          actuel : ces montants n’augmentent donc pas la jauge.
        </p>
        <ul className="gsy-popups__list">
          {STYLE_POPUP_ONLY.map((item) => (
            <li key={item.label}>
              <b>{item.label}</b>
              <span>{item.points}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="gsy-source">
        Sources : <code>game-src/src/game/style/style.ts</code> (rangs, seuils, plafond 2 200, décroissance,
        pénalités), <code>game-src/src/game/game.ts</code> (tous les appels à <code>style.add</code> et la
        frénésie ×2) et <code>game-src/src/game/weapons/weapons.ts</code> (popups sans gain).
      </p>
    </section>
  );
}
