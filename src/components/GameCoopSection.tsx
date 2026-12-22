import {
  COOP_CODE,
  COOP_KEY,
  COOP_LIMITS,
  COOP_MODES,
  COOP_RULES,
  COOP_STATS,
  COOP_STATUS_LABELS,
  COOP_STEPS,
  COOP_SYNC,
  COOP_TESTS,
  COOP_TESTS_NOTE,
  COOP_TRANSPORT,
  COOP_VERSION,
} from '../data/gameCoop';
import { fr } from '../lib/format';
import { SectionHead } from './ui';

export function GameCoopSection() {
  return (
    <section id="coop" className="guide-section gsn-section gcp-section" aria-labelledby="coop-title">
      <SectionHead
        id="coop"
        kicker="23 // COOP"
        title={
          <>
            SIX MODES À DEUX.
            <br />
            <span className="is-blood">EN PAIR-À-PAIR DIRECT.</span>
          </>
        }
        intro={`La COOP livrée avec la v${COOP_VERSION} : deux navigateurs se connectent directement par WebRTC (DataChannel) avec des serveurs STUN publics, sans serveur ni base de données à nous. Les codes d'invitation se copient et se collent à la main, l'hôte seul fait autorité, les ennemis et les boss ont ×${fr(COOP_STATS.hpMul)} points de vie, le coéquipier relève l'autre en ${COOP_STATS.reviveSeconds} s, et rien ne s'enregistre. Le menu COOP laisse choisir parmi ${COOP_STATS.modes} modes : campagne classique (${COOP_STATS.levels} niveaux), Survie à vagues sans fin, Boss Rush, Faille, Défi du jour et Arène personnalisée. Si l'hôte part en cours de partie, le coéquipier voit l'écran HÔTE PARTI avec le score courant (détecté en 10 s de silence depuis la v1.22 et vérifié en session à deux pages en v1.23, avec un transport local : le vrai test WebRTC entre deux machines n'a pas été fait ; l'invité voit aussi les mines du Mineur et l'arc de la Bobine, les quatre espèces de la v1.22 — Fouisseur, Sosie, Aimant, Carillon — et le FONDEUR (v1.24) sont diffusées, les télégraphes au sol de la sentinelle — brute, TIREUSE et ZONE —, du Carillon, du Fouisseur et de l'Aimant y sont dessinés depuis la v1.23, les dangers de salle blessent les deux joueurs, le chapitre 7 se joue en campagne et l'arme imposée de l'arène verrouille les deux joueurs). Voici comment se connecter, les six modes, les règles de la session, ce qui est synchronisé et les paramètres de test (actifs seulement avec ?test=1).`}
        tag="FAIT"
      />

      <dl className="gsn__stats" aria-label="La COOP en chiffres">
        <div>
          <dt>JOUEURS</dt>
          <dd>{COOP_STATS.players}</dd>
        </div>
        <div>
          <dt>NIVEAUX (CAMPAGNE CLASSIQUE)</dt>
          <dd>{COOP_STATS.levels}</dd>
        </div>
        <div>
          <dt>MODES COOP</dt>
          <dd data-value={COOP_STATS.modes}>{COOP_STATS.modes}</dd>
        </div>
        <div>
          <dt>ENNEMIS ET BOSS</dt>
          <dd data-value={COOP_STATS.hpMul}>×{fr(COOP_STATS.hpMul)} PV</dd>
        </div>
        <div>
          <dt>RÉANIMATION</dt>
          <dd data-value={COOP_STATS.reviveSeconds}>
            {COOP_STATS.reviveSeconds} S À CÔTÉ
          </dd>
        </div>
        <div>
          <dt>ENREGISTRÉ EN COOP</dt>
          <dd data-value={COOP_STATS.storedRecords}>{COOP_STATS.storedRecords}</dd>
        </div>
      </dl>

      <div className="gsn-upgrades" id="coop-connexion">
        <div className="gsn-upgrades__head">
          <p className="kicker">SE CONNECTER — CODES COPIÉS / COLLÉS</p>
          <h3 className="subhead">
            QUATRE ÉTAPES, <code>coopNet.ts</code>, AUCUN SERVEUR DE SIGNALISATION
          </h3>
          <p className="gsn-note">
            Code d’invitation <code>{COOP_CODE.offerPrefix}…</code> et code de réponse <code>{COOP_CODE.answerPrefix}…</code> : environ{' '}
            {COOP_STATS.offerLength} caractères chacun (mesurés sur un navigateur de bureau ; la taille varie avec les
            candidats réseau), {COOP_CODE.format}. {COOP_CODE.hint}
          </p>
        </div>
        <div className="gsn-upgrades__grid">
          {COOP_STEPS.map((step) => (
            <article className="gsn-upgrade" key={step.n} data-coop-step={step.n}>
              <header>
                <h4>
                  {step.n} — {step.title}
                </h4>
              </header>
              <p className="gsn-upgrade__desc">{step.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="gsn-shards" id="coop-modes">
        <div className="gsn-shards__head">
          <p className="kicker">SIX MODES COOP · MÊMES RÈGLES</p>
          <h3 className="subhead">CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR ET ARÈNE</h3>
        </div>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="coop-modes-table">
            <caption>Modes lançables depuis le panneau COOP du menu (l’hôte choisit et lance)</caption>
            <thead>
              <tr>
                <th scope="col">MODE</th>
                <th scope="col">RÈGLE</th>
                <th scope="col">FIN DE MANCHE</th>
              </tr>
            </thead>
            <tbody>
              {COOP_MODES.map((mode) => (
                <tr key={mode.id} data-coop-mode={mode.id}>
                  <th scope="row">{mode.name}</th>
                  <td data-label="RÈGLE">{mode.rule}</td>
                  <td data-label="FIN DE MANCHE">{mode.ending}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gsn-shards" id="coop-statuts">
        <div className="gsn-shards__head">
          <p className="kicker">STATUTS AFFICHÉS DANS LE MENU COOP</p>
          <h3 className="subhead">DU BOUTON HORS LIGNE JUSQU’À PARTENAIRE DÉCONNECTÉ</h3>
        </div>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="coop-status-table">
            <caption>Statuts de la section COOP du menu et leur signification</caption>
            <thead>
              <tr>
                <th scope="col">STATUT</th>
                <th scope="col">QUAND</th>
              </tr>
            </thead>
            <tbody>
              {COOP_STATUS_LABELS.map((row) => (
                <tr key={row.id} data-status={row.id}>
                  <th scope="row">{row.label}</th>
                  <td data-label="QUAND">{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gsn-shards" id="coop-regles">
        <div className="gsn-shards__head">
          <p className="kicker">RÈGLES DE LA SESSION</p>
          <h3 className="subhead">HÔTE SEUL, ×{fr(COOP_STATS.hpMul)} PV, RELÈVE EN {COOP_STATS.reviveSeconds} S, ZÉRO ENREGISTREMENT</h3>
        </div>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="coop-rules-table">
            <caption>Règles appliquées par la v{COOP_VERSION} en coop</caption>
            <thead>
              <tr>
                <th scope="col">RÈGLE</th>
                <th scope="col">CE QUI SE PASSE</th>
              </tr>
            </thead>
            <tbody>
              {COOP_RULES.map((rule) => (
                <tr key={rule.title}>
                  <th scope="row">{rule.title}</th>
                  <td data-label="CE QUI SE PASSE">{rule.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gsn-shards" id="coop-synchro">
        <div className="gsn-shards__head">
          <p className="kicker">CE QUI EST SYNCHRONISÉ</p>
          <h3 className="subhead">L’HÔTE FAIT AUTORITÉ, L’INVITÉ REÇOIT DES INSTANTANÉS</h3>
          <p className="gsn-note">
            L’invité se déplace et tire localement, puis envoie ses dégâts ; l’hôte applique les vrais dégâts et diffuse
            l’état du niveau à intervalle court. Chaque joueur voit les PV des deux joueurs dans le bandeau COOP en haut
            de l’écran, avec le ping et la mention HORS CLASSEMENT.
          </p>
        </div>
        <div className="gsn-shards__grid">
          <div className="gsn-table-wrap">
            <table className="gsn-table" id="coop-sync-table">
              <caption>Éléments recopiés entre l’hôte et l’invité</caption>
              <thead>
                <tr>
                  <th scope="col">ÉLÉMENT</th>
                  <th scope="col">DÉTAIL</th>
                </tr>
              </thead>
              <tbody>
                {COOP_SYNC.map((row) => (
                  <tr key={row.what}>
                    <th scope="row">{row.what}</th>
                    <td data-label="DÉTAIL">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="gsn-shards__side">
            <div className="gsn-panel">
              <h4 className="subhead">TRANSPORT</h4>
              <dl className="gcp-kv">
                <div>
                  <dt>CANAL</dt>
                  <dd>{COOP_TRANSPORT.channel}</dd>
                </div>
                <div>
                  <dt>STUN</dt>
                  <dd>{COOP_TRANSPORT.stun.length} serveurs publics</dd>
                </div>
                <div>
                  <dt>RELAIS</dt>
                  <dd>{COOP_TRANSPORT.relay}</dd>
                </div>
                <div>
                  <dt>DÉLAI</dt>
                  <dd>
                    {COOP_TRANSPORT.connectTimeoutS} s ({COOP_TRANSPORT.failTimeoutS} s avec <code>?test=1&coopfail=1</code>)
                  </dd>
                </div>
                <div>
                  <dt>SILENCE</dt>
                  <dd>
                    inactif dès {COOP_TRANSPORT.staleHostS} s (hôte) / {COOP_TRANSPORT.staleGuestS} s (invité), perdu à{' '}
                    {COOP_TRANSPORT.silenceS} s
                  </dd>
                </div>
              </dl>
              <p className="gsn-note">
                STUN : {COOP_TRANSPORT.stun.join(', ')}. Collecte des candidats ICE : {fr(COOP_TRANSPORT.gatherTimeoutS)} s (
                {fr(COOP_TRANSPORT.gatherFailS)} s avec <code>?test=1&coopfail=1</code>).
              </p>
            </div>
            <div className="gsn-panel">
              <h4 className="subhead">QUAND LA ROUTE DIRECTE ÉCHOUE</h4>
              <p className="gsn-note">{COOP_TRANSPORT.failureMessage}</p>
              <p className="gsn-formula">
                Sans relais TURN ni migration d’hôte, la session s’arrête et le menu revient à HORS LIGNE ; il suffit de
                recréer une session pour obtenir un nouveau code. Si l’hôte décroche en cours de partie, le coéquipier voit
                l’écran HÔTE PARTI (mode, graine ou code, score courant, éliminations, temps) et le bouton RETOUR AU MENU —
                RELANCER UNE SESSION ; aucune reprise d’hôte n’est tentée. Depuis la v1.22, la fermeture du canal est
                détectée tout de suite et un silence de 10 s sans fermeture suffit à afficher HÔTE PARTI (contre 30 s auparavant).
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gsn-shards" id="coop-limites">
        <div className="gsn-shards__head">
          <p className="kicker">LIMITES CONNUES DE LA COOP</p>
          <h3 className="subhead">CE QUI RESTE À LA CHARGE DE L’HÔTE, ET CE QUI N’A PAS ÉTÉ TESTÉ</h3>
        </div>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="coop-limits-table">
            <caption>Limites connues mesurées dans game-src (game.ts, enemies.ts)</caption>
            <thead>
              <tr>
                <th scope="col">LIMITE</th>
                <th scope="col">DÉTAIL</th>
              </tr>
            </thead>
            <tbody>
              {COOP_LIMITS.map((row) => (
                <tr key={row.title}>
                  <th scope="row">{row.title}</th>
                  <td data-label="DÉTAIL">{row.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gsn-shards" id="coop-tests">
        <div className="gsn-shards__head">
          <p className="kicker">TESTER EN DEUX ONGLETS</p>
          <h3 className="subhead">DEUX PARAMÈTRES D’URL POUR SIMULER LA LATENCE OU L’ÉCHEC DE ROUTE</h3>
          <p className="gsn-note">{COOP_TESTS_NOTE}</p>
        </div>
        <div className="gsn-table-wrap">
          <table className="gsn-table" id="coop-tests-table">
            <caption>Paramètres de test ajoutés à l’adresse du jeu</caption>
            <thead>
              <tr>
                <th scope="col">PARAMÈTRE</th>
                <th scope="col">EFFET</th>
              </tr>
            </thead>
            <tbody>
              {COOP_TESTS.map((row) => (
                <tr key={row.param}>
                  <th scope="row">
                    <code>{row.param}</code>
                  </th>
                  <td data-label="EFFET">{row.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="gsn-source">
        Sources : <code>game-src/src/game/net/coopNet.ts</code> (codes <code>packCoopCode</code> / <code>unpackCoopCode</code>,{' '}
        <code>CoopPeer</code>, STUN public, délais), <code>game-src/src/game/net/avatar.ts</code> (avatar voxel),{' '}
        <code>game-src/src/game/game.ts</code> (session hôte / invité, modes campagne / Survie / Boss Rush / Faille / Défi du jour / Arène personnalisée, HÔTE PARTI, réanimation {COOP_STATS.reviveSeconds} s dans un rayon de{' '}
        {fr(COOP_STATS.reviveRadius)} m, relève à {Math.round(COOP_STATS.reviveFrac * 100)} %, HUD et overlays),{' '}
        <code>game-src/src/game/enemies/enemies.ts</code> et <code>level/level.ts</code> (instantanés, mines du Mineur et arc de la Bobine, énigmes, portes, dangers de salle). Nom du
        joueur mémorisé dans <code>{COOP_KEY}</code>.
      </p>
    </section>
  );
}
