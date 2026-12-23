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

/**
 * Section COOP du guide du jeu (v1.33.0).
 * Tous les faits viennent de game-src/src/game/net/coopNet.ts, net/avatar.ts et game.ts
 * (écran d'entrée, salon, 6 modes, hôte parti, réanimation, HUD, overlays, stockage).
 * Aucun chiffre d'équilibrage n'est reproduit ici : seuls les faits réseau, d'interface
 * et de règles coop sont décrits, et les chiffres d'équilibrage renvoient aux sections dédiées.
 */
export function GameCoopSection() {
  const hierarchy = COOP_RULES.filter((r) =>
    ['HÔTE SEUL FAIT AUTORITÉ', 'HÔTE PARTI : FIN DE PARTIE PROPRE, SANS BASCULE', 'RELANCER OU CHANGER DE MODE SANS QUITTER LA SESSION', 'RIEN NE S’ENREGISTRE, HORS CLASSEMENT'].includes(
      r.title,
    ),
  );
  const modesRule = COOP_RULES.filter((r) =>
    ['SIX MODES : CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE', 'ENNEMIS ET BOSS ×1,5 PV', 'RÉANIMATION EN 3 S', 'LES DEUX AU SOL = FIN DU RUN', 'LE RESTE RESTE SOLO'].includes(
      r.title,
    ),
  );
  return (
    <section className="section" id="coop">
      <div className="section-head">
        <div className="kicker">05 · COOP</div>
        <h2>COOP v{COOP_VERSION} : UN CODE COURT, ET ÇA SE CONNECTE</h2>
        <p className="lead">
          La coop à deux joueurs de BLOOD IS FUEL : une seule salle à partager, sans migration d’hôte. La connexion
          est un WebRTC direct (courtier public PeerJS pour la signalisation, trois STUN publics, aucun relais TURN) :
          le joueur ne voit que CONNEXION… puis CONNECTÉ. Certains réseaux (entreprise, NAT symétrique) bloquent la
          liaison directe entre les deux navigateurs et il faut alors un relais TURN ; en attendant, la connexion
          échoue au bout de 30 s avec une phrase claire et RÉESSAYER. Le multijoueur à deux est simulé par le testeur
          autoritaire : l’hôte calcule les ennemis, la partie et les dégâts ; l’invité se déplace et tire
          localement, puis envoie ses dégâts. Depuis la
          v1.33, l’entrée est refaite de zéro : un clic sur ▶ JOUER EN COOP, deux gros boutons (◆ CRÉER UNE PARTIE ou
          ▶ REJOINDRE UNE PARTIE), un code court UMK-XXXX affiché en très gros chez l’hôte, un seul champ chez
          l’invité, et la signalisation est automatique par le courtier public PeerJS (plus aucun texte technique à
          copier).
        </p>
        <p className="muted">
          La coop est entièrement <strong>hors classement</strong> : ni score, ni temps, ni musée, ni déblocage, ni
          record ne sont enregistrés ({COOP_STATS.storedRecords} entrée de stockage coop, clé <code>{COOP_KEY}</code>),
          et les sauvegardes personnelles restent celles du solo — les chronos et le meilleur code d’arène restent
          solo. La pause est désactivée pendant une manche coop. Les chiffres d’équilibrage (PV ×1,5, réanimation en 3
          s, 2,4 m, 60 % des PV, ralentissement ×0,45, secteurs et paliers de la FAILLE, nombre de boss du DÉFI DU
          JOUR) sont décrits dans les sections dédiées.
        </p>
      </div>

      <h3>LE PARCOURS v{COOP_VERSION} — ÉCRAN PAR ÉCRAN</h3>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>Étape</th>
              <th>Ce que voit l’hôte</th>
              <th>Ce que voit l’invité</th>
            </tr>
          </thead>
          <tbody>
            {COOP_STEPS.map((s) => (
              <tr key={s.n}>
                <td>
                  <strong>{s.n}</strong> — {s.title}
                </td>
                <td colSpan={2}>{s.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>LE CODE COURT</h3>
      <p>
        L’hôte n’a qu’une chose à transmettre : le code affiché en très gros, <strong>{COOP_CODE.example}</strong>{' '}
        (format {COOP_CODE.format}). Préfixe affiché {COOP_CODE.prefix}, {COOP_CODE.length} caractères sur{' '}
        {COOP_STATS.codeAlphabet} possibles ({COOP_STATS.codesPerSession} codes), soit{' '}
        {COOP_STATS.codeLength} caractères à taper. Le champ de l’invité passe en majuscules et accepte :{' '}
        {COOP_CODE.accepted}. Côté réseau, l’hôte réserve l’identifiant PeerJS <code>{COOP_CODE.peerPrefix}xxxx</code>{' '}
        (minuscules) sur le courtier public ; l’invité calcule le même identifiant avec le code normalisé.
      </p>

      <h3>LA CONNEXION — SIGNALISATION AUTOMATIQUE, WEBCR DIRECT</h3>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>Élément</th>
              <th>Valeur v{COOP_VERSION}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Canal de jeu</td>
              <td>{COOP_TRANSPORT.channel}</td>
            </tr>
            <tr>
              <td>Signalisation</td>
              <td>{COOP_TRANSPORT.signaling}</td>
            </tr>
            <tr>
              <td>Courtier</td>
              <td>
                <code>{COOP_TRANSPORT.host}</code> — {COOP_TRANSPORT.key}
              </td>
            </tr>
            <tr>
              <td>Serveurs STUN publics</td>
              <td>
                <code>{COOP_TRANSPORT.stun.join('</code>, <code>')}</code>
              </td>
            </tr>
            <tr>
              <td>Relais</td>
              <td>{COOP_TRANSPORT.relay}</td>
            </tr>
            <tr>
              <td>Délais</td>
              <td>
                écoute de l’hôte {COOP_TRANSPORT.joinTimeoutS} s (ou {COOP_TRANSPORT.failTimeoutS} s avec{' '}
                <code>?test=1&coopfail=1</code>) ; liaison locale de test {COOP_TRANSPORT.localTestTimeoutS} s ;
                silence toléré {COOP_TRANSPORT.silenceS} s ; hôte considéré muet après {COOP_TRANSPORT.staleHostS} s
                sans instantané.
              </td>
            </tr>
            <tr>
              <td>Si l’autre part</td>
              <td>{COOP_TRANSPORT.closeMessage}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        En cas d’échec, jamais de message technique : une phrase claire avec une action (réessayer, vérifier le code,
        essayer un autre réseau ou couper le VPN). Les phrases affichées sont exactement celles-ci :
      </p>
      <ul>
        {COOP_TRANSPORT.failureMessages.map((m) => (
          <li key={m}>
            <code>{m}</code>
          </li>
        ))}
      </ul>

      <h3>LES 6 MODES CHOISIS PAR L’HÔTE APRÈS LA CONNEXION</h3>
      <p>
        On ne choisit plus le mode avant la connexion : le salon COOP ne propose que ◆ CRÉER UNE PARTIE et ▶ REJOINDRE
        UNE PARTIE. Une fois le code validé et les deux joueurs connectés, l’hôte choisit parmi les {COOP_STATS.modes}{' '}
        modes ci-dessous (campagne, Survie, Boss Rush, FAILLE, DÉFI DU JOUR, ARÈNE personnalisée) et l’invité voit le
        mode choisi. Règles de chaque mode et conditions de fin :
      </p>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>Mode</th>
              <th>Règle</th>
              <th>Fin de manche</th>
            </tr>
          </thead>
          <tbody>
            {COOP_MODES.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.name}</strong>
                </td>
                <td>{m.rule}</td>
                <td>{m.ending}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        L’entrée est un écran dédié, ouvert par le bouton JOUER EN COOP de la page d’accueil ou par l’unique bouton ◆
        JOUER EN COOP du menu des niveaux. L’ancien parcours (deux textes techniques à copier-coller, bouton MENU COOP
        en double, entrées mortes) est retiré : dans le jeu normal, il n’y a plus qu’un seul chemin. Un ancien code de
        partie d’une version précédente ne fonctionne plus, et c’est voulu.
      </p>

      <h3>ÉTATS AFFICHÉS</h3>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>État</th>
              <th>Texte</th>
              <th>Quand</th>
            </tr>
          </thead>
          <tbody>
            {COOP_STATUS_LABELS.map((s) => (
              <tr key={s.id}>
                <td>
                  <code>{s.id}</code>
                </td>
                <td>
                  <strong>{s.label}</strong>
                </td>
                <td>{s.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>HIÉRARCHIE ET FIN DE PARTIE</h3>
      <ul>
        {hierarchy.map((r) => (
          <li key={r.title}>
            <strong>{r.title}.</strong> {r.text}
          </li>
        ))}
      </ul>
      <h3>MODES, VIE ET FIN DE MANCHE</h3>
      <ul>
        {modesRule.map((r) => (
          <li key={r.title}>
            <strong>{r.title}.</strong> {r.text}
          </li>
        ))}
      </ul>

      <h3>CE QUI EST SYNCHRONISÉ</h3>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>Élément</th>
              <th>Détail</th>
            </tr>
          </thead>
          <tbody>
            {COOP_SYNC.map((s) => (
              <tr key={s.what}>
                <td>{s.what}</td>
                <td>{s.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>LIMITES CONNUES</h3>
      <ul>
        {COOP_LIMITS.map((l) => (
          <li key={l.title}>
            <strong>{l.title}.</strong> {l.text}
          </li>
        ))}
      </ul>

      <h3>OPTIONS DE TEST (DERRIÈRE ?test=1 UNIQUEMENT)</h3>
      <div className="table-wrap">
        <table className="data-table coop-table">
          <thead>
            <tr>
              <th>Paramètre</th>
              <th>Effet</th>
            </tr>
          </thead>
          <tbody>
            {COOP_TESTS.map((t) => (
              <tr key={t.param}>
                <td>
                  <code>{t.param}</code>
                </td>
                <td>{t.effect}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{COOP_TESTS_NOTE}</p>

      <p className="source-note">
        Sources de cette section :{' '}
        <code>game-src/src/game/net/coopNet.ts</code>, <code>game-src/src/game/net/avatar.ts</code>,{' '}
        <code>game-src/src/game/game.ts</code>, <code>game-src/src/game/version.ts</code>. Vérifié en navigateur cloud
        dans la v{COOP_VERSION}, sans <code>?test=1</code> : signalisation PeerJS réelle (code créé, hôte trouvé par le
        code tapé en minuscules avec espaces et tiret en trop), puis échec clair de la liaison directe dans cette
        machine au bout de 30 s (aucun candidat relay, aucun TURN configuré). Le salon, les modes, la partie et la fin
        de salle ont été vérifiés en liaison locale de test (<code>?test=1&local=1</code>). La liaison entre deux
        vraies machines reste à confirmer.
      </p>
    </section>
  );
}
