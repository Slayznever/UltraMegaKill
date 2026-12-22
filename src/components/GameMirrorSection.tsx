import {
  MIRROR_ACTIONS,
  MIRROR_CADENCE,
  MIRROR_CATEGORIES,
  MIRROR_LABELS,
  MIRROR_OFF_PATH_METERS,
  MIRROR_RECORD_FIELDS,
  MIRROR_ROUND_TRIP,
  MIRROR_SOURCES,
  MIRROR_STATS,
  MIRROR_STORAGE,
  MIRROR_VERSION,
} from '../data/gameMirror';
import { fr, nb } from '../lib/format';
import { MirrorGhostDemo } from './MirrorGhostDemo';
import { SectionHead } from './ui';

export function GameMirrorSection() {
  const stats = MIRROR_STATS;
  return (
    <section id="miroir" className="guide-section gmi-section" aria-labelledby="miroir-title">
      <SectionHead
        id="miroir"
        kicker="18 // MIROIR"
        title={
          <>
            LE FANTÔME DE TON
            <br />
            <span className="is-blood">MEILLEUR TEMPS.</span>
          </>
        }
        intro={`Le mode MIROIR du simulateur, livré avec la v${MIRROR_VERSION} : chaque niveau hors épreuve enregistre ton meilleur parcours puis le rejoue en fantôme translucide. Voici ce qui est enregistré, à quelle fréquence, les catégories normal / NG+ / mutateurs, la touche H, ce qui se passe quand le stockage est plein, et une démo animée qui compare ta course à celle du fantôme.`}
        tag="FAIT"
      />

      <dl className="gmi__stats" aria-label="Le mode MIROIR en chiffres">
        <div>
          <dt>FRÉQUENCE D’ENREGISTREMENT</dt>
          <dd>
            {stats.rate} ÉCH./S <small>UNE TOUTES LES {stats.intervalMs} MS</small>
          </dd>
        </div>
        <div>
          <dt>DURÉE MAXIMALE D’UN FANTÔME</dt>
          <dd>
            {nb(stats.maxSeconds)} S <small>{nb(stats.maxSamples)} ÉCHANTILLONS</small>
          </dd>
        </div>
        <div>
          <dt>CATÉGORIES DE FANTÔMES</dt>
          <dd>
            {MIRROR_CATEGORIES.length} <small>NORMAL · NG+ · MUTATEURS</small>
          </dd>
        </div>
        <div>
          <dt>CODE MAXIMAL (FANTÔME DE {nb(stats.maxSeconds)} S)</dt>
          <dd data-value={stats.maxCodeChars}>
            {nb(stats.maxCodeChars)} CAR. <small>{nb(stats.maxBytes)} OCTETS · {fr(stats.maxBytes / 1024)} KIO</small>
          </dd>
        </div>
      </dl>

      <div className="gmi__grid">
        <MirrorGhostDemo />

        <article className="gmi-panel" id="mirror-record">
          <p className="kicker">CE QUI EST ENREGISTRÉ</p>
          <h3 className="subhead">UN ÉCHANTILLON TOUTES LES {stats.intervalMs} MS</h3>
          <p className="gmi-lead">
            Pendant un niveau, le jeu échantillonne le joueur {stats.rate} fois par seconde avec{' '}
            <code>GhostRecorder</code> : un premier échantillon à t = 0 au départ, puis un toutes les{' '}
            {stats.intervalMs} ms, interpolés à la relecture par <code>ghostFrameAt()</code>. Chaque échantillon
            contient exactement ces cinq champs :
          </p>
          <dl className="gmi-record">
            {MIRROR_RECORD_FIELDS.map((field) => (
              <div key={field.name} data-field={field.code}>
                <dt>
                  <b>{field.name}</b>
                  <code>{field.code}</code>
                </dt>
                <dd>{field.detail}</dd>
              </div>
            ))}
          </dl>
          <h4 className="gmi-subhead">ACTIONS ÉCHANTILLONNÉES (BITS DE `ACT`)</h4>
          <ul className="gmi-actions" id="mirror-actions">
            {MIRROR_ACTIONS.map((action) => (
              <li key={action.id} data-action={action.id} data-bit={action.bit} title={action.detail}>
                <b>{action.label}</b>
                <span>BIT {action.bit}</span>
              </li>
            ))}
          </ul>
          <p className="gmi-note">
            Vérifié avec le vrai <code>GhostRecorder</code> : {MIRROR_CADENCE.calls} appels à 60 images par seconde sur
            1 s donnent {MIRROR_CADENCE.samples} échantillons retenus (t = 0 compris), soit bien {stats.rate} par
            seconde. Au-delà de {nb(stats.maxSeconds)} s, l’enregistreur ignore les nouveaux échantillons et la fin est
            plafonnée à {nb(stats.maxSeconds)} s. Un fantôme de moins de deux échantillons est jeté. Rien d’autre n’est
            stocké : ni PV, ni ennemis, ni style. Le fantôme est une trajectoire, pas une partie. Les épreuves sont hors
            MIROIR : ni enregistrement, ni relecture.
          </p>
        </article>
      </div>

      <article className="gmi-panel gmi-categories-panel" id="mirror-categories">
        <p className="kicker">CATÉGORIES</p>
        <h3 className="subhead">NORMAL, NG+ OU MUTATEURS</h3>
        <p className="gmi-lead">
          La catégorie est fixée au départ du niveau par <code>setupMirror()</code> : Nouveau Jeu + actif → <b>NG+</b>,
          sinon mutateurs actifs (<code>mutMult &gt; 1</code>) → <b>MUTATEURS</b>, sinon <b>NORMAL</b>. Le fantôme rejoué
          et le fantôme enregistré sont toujours ceux de la catégorie du run en cours : les trois cartes de records
          restent séparées.
        </p>
        <ul className="gmi-cats" id="mirror-category-list">
          {MIRROR_CATEGORIES.map((category) => (
            <li key={category.id} data-category={category.id} data-store={category.store}>
              <div>
                <b>{category.label}</b>
                <code>ghosts.{category.store}[niveau]</code>
              </div>
              <p>{category.rule}</p>
            </li>
          ))}
        </ul>
      </article>

      <div className="gmi__split">
        <article className="gmi-panel" id="mirror-lifecycle">
          <p className="kicker">QUAND IL EST ENREGISTRÉ, REMPLACÉ, REJOUÉ</p>
          <h3 className="subhead">DU DÉPART DU NIVEAU À L’ÉCRAN DE FIN</h3>
          <ol className="gmi-steps">
            <li>
              <b>DÉPART</b>
              <p>
                Au lancement d’un niveau hors épreuve, <code>setupMirror()</code> crée un <code>GhostRecorder</code> et
                pose le premier échantillon à t = 0. Si la catégorie du run a déjà un code pour ce niveau,{' '}
                <code>decodeGhost()</code> le relit et le fantôme apparaît à côté de toi.
              </p>
            </li>
            <li>
              <b>PENDANT LE NIVEAU</b>
              <p>
                Chaque frame, <code>updateMirror()</code> échantillonne le joueur et rejoue le fantôme. Le HUD compare
                ta position au point le plus proche de son parcours :{' '}
                <code>delta = instant du fantôme à ce point − temps écoulé</code>, positif quand tu avances.{' '}
                <code>mirrorDeltaInfo()</code> arrondit à 0,1 s : « ÉGAL » sous 0,05 s, écart plafonné à 999 s. À plus
                de {MIRROR_OFF_PATH_METERS} m du parcours : « {MIRROR_LABELS.hudOffPath} ».
              </p>
            </li>
            <li>
              <b>FIN DU NIVEAU</b>
              <p>
                À la validation du niveau (ou à la mort du boss du Prélude), <code>stopMirrorRecording()</code> fige le
                parcours en brouillon. <code>commitMirrorGhost()</code> ne le garde que si le meilleur temps de la
                catégorie vient d’être battu : « {MIRROR_LABELS.ghostSaved} » ou « {MIRROR_LABELS.ghostUpdated} ».
                Sinon, le fantôme précédent reste en place.
              </p>
            </li>
            <li>
              <b>MENU ET HUD</b>
              <p>
                Un niveau qui a un fantôme porte le badge ◈ dans le menu ; son infobulle donne la durée des fantômes
                présents par catégorie (« Normal, NG+, Mutateurs »). Le toast de départ ajoute « · MIROIR ». En jeu, le HUD
                affiche{' '}
                <b>
                  ◆ MIROIR — AVANCE / RETARD / ÉGAL / {MIRROR_LABELS.hudOffPath} / {MIRROR_LABELS.hudHidden}
                </b>
                .
              </p>
            </li>
          </ol>
        </article>

        <article className="gmi-panel" id="mirror-key-h">
          <p className="kicker">TOUCHE H ET BOUTONS</p>
          <h3 className="subhead">
            <kbd className="gmi-key">H</kbd> MASQUE OU AFFICHE LE FANTÔME
          </h3>
          <ul className="gmi-facts">
            <li>
              <b>EN JEU</b>
              <p>
                La touche <code>H</code> (<code>KeyH</code>) bascule le fantôme pendant le niveau, uniquement quand un
                fantôme est rejoué. Le HUD affiche alors{' '}
                <b>◆ MIROIR — {MIRROR_LABELS.hudHidden}</b> et un toast confirme « {MIRROR_LABELS.hidden} » ou «{' '}
                {MIRROR_LABELS.shown} ».
              </p>
            </li>
            <li>
              <b>BOUTONS</b>
              <p>
                Le bouton du HUD « MASQUER LE FANTÔME (H) » / « AFFICHER LE FANTÔME (H) » (état{' '}
                <code>aria-pressed</code>) et le bouton de l’écran de pause « MASQUER LE FANTÔME MIROIR » / « AFFICHER LE
                FANTÔME MIROIR » font la même chose, y compris au tactile sur mobile.
              </p>
            </li>
            <li>
              <b>CE QUI CONTINUE</b>
              <p>
                Masquer n’arrête rien : le parcours continue d’être enregistré et comparé. Seul le fantôme disparaît,
                l’écart en secondes continue d’être calculé.
              </p>
            </li>
            <li>
              <b>PRÉFÉRENCE MÉMORISÉE</b>
              <p>
                Le choix est gardé dans <code>{MIRROR_STORAGE[1].key}</code> (<code>{'{ hidden: true | false }'}</code>),
                séparé des records. Il survit à la réinitialisation de la progression, qui efface les fantômes (
                <code>{MIRROR_STORAGE[0].key}</code>) mais pas l’affichage.
              </p>
            </li>
          </ul>
          <p className="gmi-note">
            Dans la démo ci-dessus, la touche <code>H</code> ou le bouton « MASQUER LE FANTÔME (H) » reproduisent ce
            comportement quand la démo est à l’écran.
          </p>
        </article>
      </div>

      <article className="gmi-panel gmi-storage" id="mirror-storage">
        <p className="kicker">STOCKAGE LOCAL</p>
        <h3 className="subhead">CE QUI SE PASSE QUAND LE STOCKAGE EST PLEIN</h3>
        <div className="gmi-storage__grid">
          <div>
            <h4 className="gmi-subhead">
              LES DEUX CLÉS DE <code>localStorage</code>
            </h4>
            <dl className="gmi-keys">
              {MIRROR_STORAGE.map((entry) => (
                <div key={entry.key} data-key={entry.key}>
                  <dt>
                    <b>{entry.role}</b>
                    <code>{entry.key}</code>
                  </dt>
                  <dd>{entry.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="gmi-note">
              Format binaire « BFG2 » : en-tête de {stats.headerBytes} octets (magic <code>BFG2</code>, version{' '}
              {stats.formatVersion}, cadence {stats.rate}), puis {fr(stats.sampleBytes)} octets par échantillon, le tout
              encodé en base64. Tous les codes commencent par <code>{stats.codePrefix}</code>
              {stats.prefixOk ? ' (vérifié sur le fantôme maximal)' : ''}. Un fantôme de {nb(stats.maxSeconds)} s pèse{' '}
              {nb(stats.maxBytes)} octets, soit {nb(stats.maxCodeChars)} caractères. Aller-retour réel{' '}
              <code>encodeGhost()</code> → <code>decodeGhost()</code> sur un petit fantôme :{' '}
              {MIRROR_ROUND_TRIP ? 'identique' : 'différent'}.
            </p>
          </div>
          <div>
            <h4 className="gmi-subhead">QUAND ÇA NE RENTRE PAS</h4>
            <ul className="gmi-facts">
              <li>
                <b>ÉCRITURE</b>
                <p>
                  <code>saveGhosts()</code> attrape l’erreur de <code>localStorage.setItem()</code> (quota dépassé ou
                  stockage bloqué) et renvoie <code>false</code>. Le fantôme reste en mémoire pour la session et se
                  rejoue normalement ; l’écran de fin affiche « {MIRROR_LABELS.ghostNotSaved} ». Il ne survit pas au
                  rechargement de la page.
                </p>
              </li>
              <li>
                <b>LECTURE</b>
                <p>
                  <code>loadGhosts()</code> attrape toute erreur (JSON illisible, stockage bloqué) et repart d’un
                  magasin vide. Seules les clés numériques de niveau dont la valeur commence par{' '}
                  <code>{stats.codePrefix}</code> sont gardées. <code>decodeGhost()</code> renvoie <code>null</code>{' '}
                  pour un code tronqué, corrompu ou d’une autre version : le niveau se joue sans fantôme, sans erreur.
                </p>
              </li>
              <li>
                <b>PRÉFÉRENCE D’AFFICHAGE</b>
                <p>
                  <code>saveMirrorHidden()</code> attrape aussi l’erreur : le masquage reste en mémoire pour la session.
                </p>
              </li>
              <li>
                <b>RÉINITIALISER LA PROGRESSION</b>
                <p>
                  <code>resetProgress()</code> retire <code>{MIRROR_STORAGE[0].key}</code> (les fantômes) ;{' '}
                  <code>{MIRROR_STORAGE[1].key}</code> (l’affichage) reste.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <p className="gmi-source">
        Sources :{' '}
        {MIRROR_SOURCES.map((source, index) => (
          <span key={source}>
            {index > 0 ? ', ' : ''}
            <code>{source}</code>
          </span>
        ))}
        . La démo et les chiffres de cette section exécutent les vraies fonctions du module jeu (<code>GhostRecorder</code>
        , <code>encodeGhost()</code>, <code>decodeGhost()</code>, <code>ghostFrameAt()</code>,{' '}
        <code>MirrorTracker</code>, <code>mirrorDeltaInfo()</code>) avec un fantôme de démonstration. Le fantôme n’est
        qu’une aide visuelle : il ne bloque pas, ne blesse pas et ne donne aucun avantage de score.
      </p>
    </section>
  );
}
