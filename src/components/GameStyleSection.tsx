import {
  STYLE_ACTION_GROUPS,
  STYLE_ACTIONS,
  STYLE_DECAY_DELAY,
  STYLE_POINT_CAP,
  STYLE_RAW_THRESHOLDS,
  STYLE_RULES,
  STYLE_TIERS,
} from '../data/gameStyle';
import { fr, nb } from '../lib/format';
import { StyleGaugePreview } from './StyleGaugePreview';
import { SectionHead } from './ui';

export function GameStyleSection() {
  const weaponGains = STYLE_ACTIONS.filter((action) => action.group === 'arme');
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
        intro="Le système de style du simulateur, lu dans le module pur partagé game-src/src/game/style/styleData.ts et exécuté avec le vrai StyleSystem de game-src/src/game/style/style.ts : les 8 rangs, les seuils réels, la décroissance, le plafond, chaque gain (game.ts et popups de weapons.ts, qui comptent désormais dans la jauge) et un aperçu animé qui fait tourner le vrai StyleSystem selon tes choix."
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
          <p className="kicker">CE QUE CHAQUE ACTION RAPPORTE</p>
          <h3 className="subhead">
            LES {STYLE_ACTIONS.length} GAINS RÉELS DE STYLE, LUS DANS LE MODULE PARTAGÉ{' '}
            <code>styleData.ts</code>
          </h3>
          <p className="gsy-note">
            Cette liste n’est plus recopiée dans le guide : elle vient de{' '}
            <code>game-src/src/game/style/styleData.ts</code>, le même module pur que celui importé par{' '}
            <code>game.ts</code>, <code>weapons.ts</code> et <code>StyleSystem</code>. Les bonus de kill
            s’additionnent au kill de base dans un même <code>styleGain</code>, puis la frénésie de sang
            double ce total ; les autres lignes sont des appels séparés à <code>StyleSystem.add()</code>.
            Les 8 popups de <code>weapons.ts</code> comptent désormais dans la jauge.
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
                        <span className="gsy-action-list__pts">{action.amountText} PTS</span>
                      </div>
                      <small>
                        {action.detail}
                        {action.source === 'weapons.ts' ? ' Popup weapons.ts : affiché et compté dans la jauge.' : ''}
                      </small>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <div className="gsy-popups" id="style-popups">
        <h3 className="subhead">POPUPS DE weapons.ts — ILS COMPTENT DÉSORMAIS DANS LA JAUGE</h3>
        <p>
          Les {weaponGains.length} popups de <code>game-src/src/game/weapons/weapons.ts</code> passent par{' '}
          <code>awardStyle()</code> : le montant reste affiché par <code>hud.stylePopup()</code> et il est
          ajouté à la jauge par <code>StyleSystem.add()</code> (via <code>onStyleGain</code>). Ils figurent
          aussi dans le groupe ARMES, PARRY ET BRAS ci-dessus, avec leurs montants lus dans{' '}
          <code>STYLE_GAIN</code>.
        </p>
        <ul className="gsy-popups__list">
          {weaponGains.map((item) => (
            <li key={item.id}>
              <b>{item.label}</b>
              <span>{item.amountText} PTS</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="gsy-source">
        Sources : <code>game-src/src/game/style/styleData.ts</code> (module pur partagé : rangs,
        seuils, constantes, règles et {STYLE_ACTIONS.length} gains lus directement par le jeu et par le
        guide), <code>game-src/src/game/style/style.ts</code> (StyleSystem qui exécute ces constantes),{' '}
        <code>game-src/src/game/game.ts</code> et{' '}
        <code>game-src/src/game/weapons/weapons.ts</code> (appels à <code>style.add()</code> et popups
        qui comptent).
      </p>
    </section>
  );
}
