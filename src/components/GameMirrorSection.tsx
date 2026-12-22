import {
  CHRONO_CATEGORIES,
  CHRONO_DEMO,
  CHRONO_GRADES,
  CHRONO_KEY,
  CHRONO_LABELS,
  MIRROR_ACTIONS,
  MIRROR_CADENCE,
  MIRROR_CATEGORIES,
  MIRROR_DEMO_DOORS,
  MIRROR_DOOR_TYPES,
  MIRROR_DUEL,
  MIRROR_FORMAT,
  MIRROR_GHOST_COLORS,
  MIRROR_HUD,
  MIRROR_LABELS,
  MIRROR_OFF_PATH_METERS,
  MIRROR_RECORD_FIELDS,
  MIRROR_RIVAL_COLORS,
  MIRROR_ROUND_TRIP,
  MIRROR_SOURCES,
  MIRROR_STATE_COLORS,
  MIRROR_STATE_LABELS,
  MIRROR_STATES,
  MIRROR_STATS,
  MIRROR_STORAGE,
  MIRROR_VERSION,
  mirrorDoorText,
  mirrorDuelBarLabel,
  mirrorDuelOptionLabel,
  mirrorHudText,
} from '../data/gameMirror';
import { fr, nb } from '../lib/format';
import { DuelBarDemo } from './DuelBarDemo';
import { MirrorGhostDemo } from './MirrorGhostDemo';
import { SectionHead } from './ui';

export function GameMirrorSection() {
  const stats = MIRROR_STATS;
  const greenOk = stats.formatOk && stats.headerOk && stats.sampleOk && stats.maxSamplesOk && stats.maxBytesOk && stats.prefixOk;
  const duelOn = MIRROR_DUEL.optionOn;
  return (
    <section id="miroir" className="guide-section gmi-section" aria-labelledby="miroir-title">
      <SectionHead
        id="miroir"
        kicker="18 // MIROIR, DUEL & CHRONOS"
        title={
          <>
            LE FANTÔME DE TON
            <br />
            <span className="is-blood">MEILLEUR TEMPS.</span>
          </>
        }
        intro={`Le mode MIROIR, le DUEL contre le fantôme et les CHRONOS du simulateur, livrés avec la v${MIRROR_VERSION} : chaque niveau hors épreuve enregistre ton meilleur parcours puis le rejoue en fantôme translucide. Voici ce qui est enregistré, à quelle fréquence, les catégories normal / NG+ / mutateurs, la touche H, le DUEL de la pause (rival visible, barre ±3 s avec sa démo animée, écarts aux portes), le tableau des 3 meilleurs temps par niveau et le rejeu du fantôme d'un record, ce qui se passe quand le stockage est plein, et une démo animée qui compare ta course à celle du fantôme.`}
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
          <dt>CATÉGORIES ET RECORDS PAR NIVEAU</dt>
          <dd>
            {MIRROR_CATEGORIES.length} <small>NORMAL · NG+ · MUTATEURS · TOP {CHRONO_DEMO.maxEntries} CHACUNE</small>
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
        <h3 className="subhead">NORMAL, NG+ OU MUTATEURS — LES MÊMES POUR LE FANTÔME, LE DUEL ET LES CHRONOS</h3>
        <p className="gmi-lead">
          La catégorie est fixée au départ du niveau par <code>setupMirror()</code> : Nouveau Jeu + actif → <b>NG+</b>,
          sinon mutateurs actifs (<code>mutMult &gt; 1</code>) → <b>MUTATEURS</b>, sinon <b>NORMAL</b>. Le fantôme rejoué,
          le rival du DUEL, le fantôme enregistré et le tableau des CHRONOS sont toujours ceux de la catégorie du run en
          cours : les trois cartes de records restent séparées.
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

      <article className="gmi-panel gmi-shared" id="mirror-shared">
        <p className="kicker">SOURCE PARTAGÉE — MIRRORDATA.TS</p>
        <h3 className="subhead">LE JEU ET LE SITE LISENT LES MÊMES LIBELLÉS, COULEURS ET TAILLES</h3>
        <p className="gmi-lead">
          Le module pur <code>game-src/src/game/mirrorData.ts</code> n’importe ni Three.js ni le DOM. Le jeu (
          <code>mirror.ts</code>, <code>chrono.ts</code>, <code>level.ts</code>, <code>hud.ts</code>,{' '}
          <code>fx/mirrorGhost.ts</code>, <code>game.ts</code>) et cette section du guide l’importent directement : rien
          n’est recopié. En-tête et taille d’échantillon sont lus dans <code>MIRROR_FORMAT</code>, puis comparés aux
          encodages réels <code>encodeGhost()</code> : en-tête <b>{stats.headerBytes} octets</b> (mesuré{' '}
          {stats.measuredHeaderBytes}), <b>{fr(stats.sampleBytes)} octets</b> par échantillon (mesuré{' '}
          {fr(stats.measuredSampleBytes)}), magic <code>{MIRROR_FORMAT.magic}</code>, version {stats.formatVersion},
          cadence {stats.rate} éch./s, préfixe <code>{stats.codePrefix}</code> —{' '}
          <b data-shared-check={greenOk ? 'ok' : 'diff'}>{greenOk ? 'identique sur tous les points' : 'écart détecté'}</b>.
        </p>
        <dl className="gmi-record gmi-states" id="mirror-state-list">
          {MIRROR_STATES.map((state) => (
            <div key={state.id} data-state={state.id} data-color={state.color}>
              <dt>
                <b style={{ color: state.color }}>{state.label}</b>
                <code>{state.color}</code>
              </dt>
              <dd>
                <code>mirrorHudText()</code> → « {state.sample} »
              </dd>
            </div>
          ))}
          <div data-state="hidden" data-color={MIRROR_STATE_COLORS.hidden}>
            <dt>
              <b style={{ color: MIRROR_STATE_COLORS.hidden }}>{MIRROR_HUD.hidden}</b>
              <code>{MIRROR_STATE_COLORS.hidden}</code>
            </dt>
            <dd>
              Masquage H : « {mirrorHudText(0.8, { hidden: true }).text} » · en DUEL : «{' '}
              {mirrorHudText(0.8, { hidden: true, duel: true }).text} ».
            </dd>
          </div>
        </dl>
        <p className="gmi-note">
          Libellés lus dans <code>MIRROR_STATE_LABELS</code> ({Object.values(MIRROR_STATE_LABELS).join(' / ')}) et couleurs
          dans <code>MIRROR_STATE_COLORS</code>. Le HUD écrit la couleur partagée en style en ligne et la même classe CSS
          (<code>.ahead</code>, <code>.behind</code>, <code>.even</code>, <code>.off</code>, <code>.hidden</code>).
        </p>
      </article>

      <div className="gmi__split">
        <article className="gmi-panel" id="mirror-duel">
          <p className="kicker">DUEL CONTRE LE FANTÔME</p>
          <h3 className="subhead">LE FANTÔME DEVIENT UN RIVAL VISIBLE — PAUSE, BARRE ±{MIRROR_DUEL.scaleSeconds} S</h3>
          <p className="gmi-lead">
            Dans l’écran de pause, le bouton <b>{mirrorDuelOptionLabel(false, 'normal')}</b> bascule le duel (état{' '}
            <code>aria-pressed</code>, libellé <code>{mirrorDuelOptionLabel(true, 'normal')}</code> quand il est actif).
            Le fantôme rejoué reste celui de la <b>même catégorie</b> que le run : le duel ne crée ni fantôme ni record à
            part.
          </p>
          <ul className="gmi-facts">
            <li>
              <b>RIVAL VISIBLE</b>
              <p>
                <code>MirrorGhost.setRival(true)</code> échange la palette bleu glacé contre l’orange chaud (corps{' '}
                <span className="gmi-swatch" style={{ background: MIRROR_GHOST_COLORS.body }} />{' '}
                <code>{MIRROR_GHOST_COLORS.body}</code> →{' '}
                <span className="gmi-swatch" style={{ background: MIRROR_RIVAL_COLORS.body }} />{' '}
                <code>{MIRROR_RIVAL_COLORS.body}</code>, tête <code>{MIRROR_RIVAL_COLORS.head}</code>, anneau{' '}
                <code>{MIRROR_RIVAL_COLORS.ring}</code>). Activer le duel réaffiche le rival s’il était masqué.
              </p>
            </li>
            <li>
              <b>BARRE D’AVANCE OU DE RETARD</b>
              <p>
                Sous le bandeau <code>{mirrorHudText(0.8, { duel: true }).text}</code>, la barre du HUD part du centre
                (rival) : demi-barre à droite quand tu avances, à gauche quand tu retardes, échelle complète à ±
                {MIRROR_DUEL.scaleSeconds} s ; au-delà, la barre reste pleine et le texte continue (plafonné à 999 s).
                Elle est colorée par <code>MIRROR_STATE_COLORS</code> et reste affichée quand H masque le rival. Démo
                animée ci-dessous : écart simulé de −3,6 s à +3,6 s, calculé avec les mêmes fonctions que le HUD.
              </p>
              <DuelBarDemo />
            </li>
            <li>
              <b>ÉCARTS AUX PORTES</b>
              <p>
                Au franchissement de chaque porte, un bandeau affiche l’écart à l’instant où le fantôme l’a franchie,
                par exemple « {mirrorDoorText(MIRROR_DOOR_TYPES[0].label, 0.8, true).text} ». Les écarts du niveau sont
                résumés dans la note de fin. Détail des portes et des instants :{' '}
                <a href="#mirror-doors">ÉCARTS AUX FRANCHISSEMENTS DE PORTE</a>.
              </p>
            </li>
            <li>
              <b>TOUCHE H EN DUEL</b>
              <p>
                H masque le rival comme le fantôme : le bandeau passe à « {mirrorHudText(1.2, { hidden: true, duel: true }).text} »
                », la barre continue de suivre l’écart. Le bouton de pause reste synchronisé avec la touche.
              </p>
            </li>
            <li>
              <b>PRÉFÉRENCES</b>
              <p>
                Le duel et le masquage tiennent dans <code>{MIRROR_STORAGE[1].key}</code> :{' '}
                <code>{'{ hidden, duel }'}</code>. Aucune autre sauvegarde n’est écrite : ni les records, ni NG+, ni les
                mutateurs. Une sauvegarde v1.14 <code>{'{ hidden }'}</code> se relit avec <code>duel = false</code>.
              </p>
            </li>
          </ul>
          <p className="gmi-note">
            Barre du duel, libellé d’accessibilité : <code>{mirrorDuelBarLabel(1.2)}</code>. Libellé du bouton de pause
            selon l’état : « {mirrorDuelOptionLabel(false, 'normal')} » puis « {mirrorDuelOptionLabel(true, 'normal')} ».
            Infobulle d’aide du bouton : {duelOn} / {MIRROR_DUEL.optionOff}.
          </p>
        </article>

        <article className="gmi-panel" id="mirror-doors">
          <p className="kicker">ÉCARTS AUX FRANCHISSEMENTS DE PORTE</p>
          <h3 className="subhead">L’ÉCART S’AFFICHE AUSSI À CHAQUE PORTE DU NIVEAU</h3>
          <p className="gmi-lead">
            En plus du bandeau continu, le jeu compare l’instant où tu franchis chaque porte à celui où le fantôme l’a
            franchie. <code>level.ts</code> déclare les portes de chaque niveau (<code>doorsFor(niveau)</code>) et{' '}
            <code>ghostDoorCrossTime()</code> interpole l’instant du fantôme au plan de la porte ; à ton passage,{' '}
            <code>delta = instant du fantôme − temps écoulé</code> s’affiche {MIRROR_DUEL.doorDuration} s dans un bandeau
            dédié, puis les écarts du niveau sont résumés dans la note de fin (<code>{MIRROR_LABELS.doorNotePrefix} : …</code>
            ).
          </p>
          <ul className="gmi-facts" id="mirror-door-list">
            {MIRROR_DOOR_TYPES.map((door) => (
              <li key={door.id} data-door={door.id}>
                <b>{door.label}</b>
                <p>{door.where}</p>
              </li>
            ))}
          </ul>
          <h4 className="gmi-subhead">PORTES DE LA DÉMO (CALCULÉES SUR LE VRAI FANTÔNE)</h4>
          <dl className="gmi-record">
            {MIRROR_DEMO_DOORS.map((door) => (
              <div key={door.label} data-demo-door-row={door.label}>
                <dt>
                  <b>{door.label}</b>
                  <code>
                    x {fr(door.x)} · z {door.z}
                  </code>
                </dt>
                <dd>
                  Passage du fantôme à <b>{fr(door.time)} s</b> ; exemple à égalité : «{' '}
                  {mirrorDoorText(door.label, 0, true).text} ».
                </dd>
              </div>
            ))}
          </dl>
          <p className="gmi-note">
            Un franchissement n’est retenu que dans l’embrasure (largeur de la porte + {MIRROR_DUEL.doorMargin} m de
            marge) et vers l’avant (z descendant) : une porte ne déclenche jamais « {MIRROR_STATE_LABELS.off} ». Elle
            n’est pas comptée si le fantôme ne l’a jamais franchie. Les épreuves restent hors MIROIR.
          </p>
        </article>
      </div>

      <article className="gmi-panel gmi-chrono" id="mirror-chronos">
        <p className="kicker">CHRONOS — RECORDS PERSONNELS PAR NIVEAU</p>
        <h3 className="subhead">
          LES {CHRONO_DEMO.maxEntries} MEILLEURS TEMPS DE CHAQUE CATÉGORIE, AVEC LE RANG OBTENU ET LE FANTÔME À REJOUER
        </h3>
        <p className="gmi-lead">
          L’écran <b>CHRONOS</b> (bouton « ◈ CHRONOS — TOP 3 DES TEMPS » du menu des niveaux, calque au-dessus) montre,
          chapitre par chapitre et catégorie par catégorie ({CHRONO_CATEGORIES.map((c) => CHRONO_LABELS[c]).join(' · ')}),
          les {CHRONO_DEMO.maxEntries} meilleurs temps de chaque niveau avec la note obtenue ({CHRONO_GRADES.join(' / ')}).
          Chaque ligne porte un bouton <b>▶ {MIRROR_LABELS.chronoReplay}</b> quand le fantôme du record est disponible,
          sinon la mention « {MIRROR_LABELS.chronoNoGhost} ».
        </p>
        <p className="gmi-chrono__legend">
          Lecture d’une ligne : rang (#1 à #3), temps réalisé, note obtenue, puis la mention (mutateurs, Nouveau Jeu +,
          ancien record) et le fantôme à rejouer — « fantôme GHOST_KEY (#1) » pour le rang #1, « fantôme du record »
          pour les rangs #2 et #3. Une ligne vide affiche « AUCUN TEMPS ».
        </p>
        <div className="gmi-chrono__grid">
          {CHRONO_CATEGORIES.map((category) => (
            <div className="gmi-chrono__cat" key={category} data-chrono-demo={category}>
              <h4 className="gmi-subhead">
                {CHRONO_LABELS[category]} <span className="gmi-chrono__count">{CHRONO_DEMO.totals[category]} TEMPS</span>
              </h4>
              {CHRONO_DEMO.rows[category].map((level) => (
                <div className="gmi-chrono__level" key={level.code} data-chrono-demo-level={`${category}-${level.level}`}>
                  <div className="gmi-chrono__level-head">
                    <b>{level.code}</b>
                    <span>{level.count > 0 ? `${level.count} TEMPS` : 'AUCUN TEMPS'}</span>
                  </div>
                  {[0, 1, 2].map((index) => {
                    const row = level.rows[index];
                    return (
                      <div
                        className={`gmi-chrono__row${row ? '' : ' is-empty'}`}
                        key={index}
                        data-chrono-demo-rank={index + 1}
                        data-chrono-demo-time={row ? row.time.toFixed(2) : ''}
                        data-chrono-demo-grade={row?.grade ?? ''}
                        data-chrono-demo-ghost={row?.ghost ?? 'none'}
                        data-chrono-demo-ng={row?.ng ? 'true' : 'false'}
                      >
                        <span className="gmi-chrono__rank">#{index + 1}</span>
                        <b className="gmi-chrono__time">{row ? `${row.time.toFixed(1).replace('.', ',')} S` : '—'}</b>
                        <span className="gmi-chrono__grade">{row ? row.grade : '—'}</span>
                        <span className="gmi-chrono__meta">
                          {row
                            ? [
                                row.mutators && row.mutators.length > 0 ? `MUTATEURS : ${row.mutators.join(' + ').toUpperCase()}` : '',
                                row.ng ? 'NOUVEAU JEU +' : '',
                                row.ghost === 'best' ? 'fantôme GHOST_KEY (#1)' : row.ghost === 'record' ? 'fantôme du record' : '',
                              ]
                                .filter(Boolean)
                                .join(' · ')
                            : 'AUCUN TEMPS'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="gmi-note">
          Démo exécutée par les vraies fonctions <code>recordChronoRun()</code> et <code>chronoEntryGhost()</code> : sur
          1-02 NORMAL, 5 runs sont enregistrés ({CHRONO_DEMO.refusedRun.time.toFixed(1).replace('.', ',')} s sort du top 3,
          rang {CHRONO_DEMO.refusedRun.rank}), le 2e run (49,7 s) devient #1 et l’ancien #1 (55,2 s, note B) descend #3 avec
          le fantôme de l’ancien record{' '}
          <b data-chrono-check={CHRONO_DEMO.demotedOk && CHRONO_DEMO.bestHasNoEmbeddedGhost ? 'ok' : 'diff'}>
            {CHRONO_DEMO.demotedOk && CHRONO_DEMO.bestHasNoEmbeddedGhost ? 'vérité' : 'écart'}
          </b>{' '}
          ; le run MUTATEURS garde la mention de ses mutateurs{' '}
          <b data-chrono-check={CHRONO_DEMO.mutatorsTagged ? 'ok' : 'diff'}>{CHRONO_DEMO.mutatorsTagged ? 'vérité' : 'écart'}</b>.
        </p>
        <div className="gmi__split">
          <div>
            <h4 className="gmi-subhead">REJOUER LE FANTÔME D’UN RECORD</h4>
            <ul className="gmi-facts">
              <li>
                <b>MÊME CATÉGORIE, MÊME FANTÔME</b>
                <p>
                  Le bouton relance le niveau dans la catégorie du record : NORMAL sans NG+ ni mutateurs, NG+ avec le
                  Nouveau Jeu +, MUTATEURS avec les mutateurs du record (à défaut ceux armés dans le menu, sinon « fast »)
                  — et avec le Nouveau Jeu + aussi quand le record MUTATEURS a été réalisé en NG+ + mutateurs. Le fantôme
                  rejoué est exactement celui du rang choisi (<code>chronoEntryGhost()</code>) : rang #1 de{' '}
                  <code>{MIRROR_STORAGE[0].key}</code>, rangs #2 / #3 de l’entrée elle-même.
                </p>
              </li>
              <li>
                <b>DUEL ACTIVÉ</b>
                <p>
                  Le rejeu force le DUEL et réaffiche le rival ; le bandeau et la barre suivent le fantôme du record, avec
                  les écarts aux portes. La préférence est écrite dans <code>{MIRROR_STORAGE[1].key}</code> uniquement.
                </p>
              </li>
              <li>
                <b>AUCUNE ÉCRITURE DANS LES AUTRES MODES</b>
                <p>
                  Le mode forcé vit en mémoire (<code>chronoMode</code>) : <code>saveNgPlus()</code> et{' '}
                  <code>saveMutators()</code> ne sont jamais appelés. Au retour au menu (<code>returnToReady()</code>), à la
                  fin du niveau (l’écran de fin rend le mode d’origine : « NIVEAU SUIVANT » et « REJOUER » repartent sans
                  mode forcé) ou au reset, <code>clearChronoMode()</code> rend le NG+ et les mutateurs d’origine. Seuls les
                  records réellement réalisés pendant le run (progression, fantôme, chronos) sont enregistrés.
                </p>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="gmi-subhead">RÈGLES DU TOP {CHRONO_DEMO.maxEntries}</h4>
            <ul className="gmi-facts">
              <li>
                <b>ENREGISTREMENT</b>
                <p>
                  À chaque fin de niveau (et au Prélude) : catégorie normale → NORMAL ; NG+ → NG+ ; mutateurs → MUTATEURS ;
                  un run NG+ avec mutateurs s’inscrit dans NG+ et dans MUTATEURS (mêmes règles que les records). Un seul
                  temps par valeur : un doublon garde la meilleure note.
                </p>
              </li>
              <li>
                <b>FANTÔME PAR RANG</b>
                <p>
                  Le fantôme du #1 reste dans <code>{MIRROR_STORAGE[0].key}</code> (pas de doublon). Quand un nouveau #1
                  arrive, l’ancien #1 emporte l’ancien code dans son entrée devenue #2 ; un run #2 / #3 garde son propre
                  code dans l’entrée. Le fantôme #1 est le code <code>{CHRONO_DEMO.bestGhostId}…</code> ({CHRONO_DEMO.demoGhost.length}{' '}
                  caractères pour la démo).
                </p>
              </li>
              <li>
                <b>STOCKAGE PLEIN</b>
                <p>
                  <code>saveChronos()</code> renvoie <code>false</code> : le jeu réessaie sans les fantômes #2 / #3 (
                  <code>stripChronoGhosts()</code>) pour sauver les temps —{' '}
                  <b data-chrono-check={CHRONO_DEMO.strippedOk ? 'ok' : 'diff'}>
                    {CHRONO_DEMO.strippedOk ? 'vérifié : aucun temps perdu' : 'écart'}
                  </b>{' '}
                  ({CHRONO_DEMO.strippedGhosts} fantômes secondaires retirés sur la démo). Le tableau reste en mémoire pour la
                  session.
                </p>
              </li>
            </ul>
          </div>
        </div>
        <p className="gmi-note">
          Nouvelle clé unique : <code>{CHRONO_KEY}</code>. Les enregistrements existants (meilleur temps de{' '}
          <code>bloodisfuel.progress.v1</code>, NG+ et mutateurs) sont repris comme premier temps de leur catégorie au
          démarrage quand elle est vide (date 0, mention « ANCIEN RECORD »). <code>resetProgress()</code> efface{' '}
          <code>{CHRONO_KEY}</code> et <code>{MIRROR_STORAGE[0].key}</code> ; <code>{MIRROR_STORAGE[1].key}</code> reste.
        </p>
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
                <code>decodeGhost()</code> le relit et le fantôme apparaît à côté de toi (rival orange si le DUEL est
                actif). Les portes du niveau sont chargées avec l’instant de passage du fantôme.
              </p>
            </li>
            <li>
              <b>PENDANT LE NIVEAU</b>
              <p>
                Chaque frame, <code>updateMirror()</code> échantillonne le joueur et rejoue le fantôme. Le HUD compare
                ta position au point le plus proche de son parcours :{' '}
                <code>delta = instant du fantôme à ce point − temps écoulé</code>, positif quand tu avances.{' '}
                <code>mirrorDeltaInfo()</code> arrondit à 0,1 s : « ÉGAL » sous 0,05 s, écart plafonné à 999 s. À plus
                de {MIRROR_OFF_PATH_METERS} m du parcours : « {MIRROR_LABELS.hudOffPath} ». Au passage d’une porte,{' '}
                <code>checkMirrorDoors()</code> affiche l’écart de la porte.
              </p>
            </li>
            <li>
              <b>FIN DU NIVEAU</b>
              <p>
                À la validation du niveau (ou à la mort du boss du Prélude), <code>stopMirrorRecording()</code> fige le
                parcours en brouillon. <code>commitMirrorGhost()</code> ne le garde que si le meilleur temps de la
                catégorie vient d’être battu : « {MIRROR_LABELS.ghostSaved} » ou « {MIRROR_LABELS.ghostUpdated} ».
                Sinon, le fantôme précédent reste en place. Le même run entre dans le top 3 des CHRONOS de sa catégorie.
              </p>
            </li>
            <li>
              <b>MENU ET HUD</b>
              <p>
                Un niveau qui a un fantôme porte le badge ◈ dans le menu ; son infobulle donne la durée des fantômes
                présents par catégorie (« Normal, NG+, Mutateurs »). Le toast de départ ajoute « · MIROIR » ou « · DUEL ».
                En jeu, le HUD affiche{' '}
                <b>
                  ◆ MIROIR — AVANCE / RETARD / ÉGAL / {MIRROR_LABELS.hudOffPath} / {MIRROR_LABELS.hudHidden}
                </b>{' '}
                (ou <b>◆ DUEL — …</b> avec la barre).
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
                <b>◆ MIROIR — {MIRROR_LABELS.hudHidden}</b> (ou <b>◆ DUEL — {MIRROR_LABELS.rivalHidden}</b> en duel) et un
                toast confirme « {MIRROR_LABELS.hidden} » ou « {MIRROR_LABELS.shown} ».
              </p>
            </li>
            <li>
              <b>BOUTONS</b>
              <p>
                Le bouton du HUD « {MIRROR_HUD.hideLabel} » / « {MIRROR_HUD.showLabel} » (état <code>aria-pressed</code>)
                et le bouton de l’écran de pause « MASQUER LE FANTÔME MIROIR » / « AFFICHER LE FANTÔME MIROIR » font la
                même chose, y compris au tactile sur mobile. Le bouton « {mirrorDuelOptionLabel(false, 'normal')} » de la
                pause règle le duel.
              </p>
            </li>
            <li>
              <b>CE QUI CONTINUE</b>
              <p>
                Masquer n’arrête rien : le parcours continue d’être enregistré et comparé. Seul le fantôme (ou le rival)
                disparaît ; l’écart en secondes, la barre du duel et les écarts aux portes continuent d’être calculés.
              </p>
            </li>
            <li>
              <b>PRÉFÉRENCE MÉMORISÉE</b>
              <p>
                Le choix est gardé dans <code>{MIRROR_STORAGE[1].key}</code> (<code>{'{ hidden, duel }'}</code>), séparé
                des records. Il survit à la réinitialisation de la progression, qui efface les fantômes (
                <code>{MIRROR_STORAGE[0].key}</code>) et les chronos (<code>{CHRONO_KEY}</code>) mais pas les préférences.
              </p>
            </li>
          </ul>
          <p className="gmi-note">
            Dans la démo ci-dessus, la touche <code>H</code>, le bouton « MASQUER LE FANTÔME (H) » et le bouton DUEL
            reproduisent ce comportement quand la démo est à l’écran.
          </p>
        </article>
      </div>

      <article className="gmi-panel gmi-storage" id="mirror-storage">
        <p className="kicker">STOCKAGE LOCAL</p>
        <h3 className="subhead">CE QUI SE PASSE QUAND LE STOCKAGE EST PLEIN</h3>
        <div className="gmi-storage__grid">
          <div>
            <h4 className="gmi-subhead">
              LES TROIS CLÉS DE <code>localStorage</code> — UNE SEULE NOUVELLE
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
              Format binaire « {MIRROR_FORMAT.magic} » : en-tête de {stats.headerBytes} octets (magic{' '}
              <code>{MIRROR_FORMAT.magic}</code>, version {stats.formatVersion}, cadence {stats.rate}), puis{' '}
              {fr(stats.sampleBytes)} octets par échantillon, le tout encodé en base64. Tous les codes commencent par{' '}
              <code>{stats.codePrefix}</code>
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
                <b>CHRONOS</b>
                <p>
                  <code>saveChronos()</code> renvoie aussi <code>false</code> : le jeu réessaie alors sans les fantômes #2
                  / #3 (<code>stripChronoGhosts()</code>) pour que le tableau des temps tienne dans le quota. Les temps
                  restent en mémoire si même ce repli échoue.
                </p>
              </li>
              <li>
                <b>LECTURE</b>
                <p>
                  <code>loadGhosts()</code> et <code>loadChronos()</code> attrapent toute erreur (JSON illisible, stockage
                  bloqué) et repartent d’un magasin vide. Seules les clés numériques de niveau dont la valeur commence
                  par <code>{stats.codePrefix}</code> sont gardées ; <code>decodeGhost()</code> renvoie <code>null</code>{' '}
                  pour un code tronqué, corrompu ou d’une autre version : le niveau se joue sans fantôme, sans erreur.
                </p>
              </li>
              <li>
                <b>PRÉFÉRENCES ET RESET</b>
                <p>
                  <code>saveMirrorPrefs()</code> attrape l’erreur : masquage et duel restent en mémoire pour la session.{' '}
                  <code>resetProgress()</code> retire <code>{MIRROR_STORAGE[0].key}</code> (fantômes) et{' '}
                  <code>{CHRONO_KEY}</code> (chronos) ; <code>{MIRROR_STORAGE[1].key}</code> reste.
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
        . La démo et les chiffres de cette section exécutent les vraies fonctions des modules jeu (<code>GhostRecorder</code>
        , <code>encodeGhost()</code>, <code>decodeGhost()</code>, <code>ghostFrameAt()</code>,{' '}
        <code>MirrorTracker</code>, <code>ghostDoorCrossTime()</code>, <code>mirrorHudText()</code>,{' '}
        <code>mirrorDoorText()</code>, <code>recordChronoRun()</code>, <code>chronoEntryGhost()</code>,{' '}
        <code>stripChronoGhosts()</code>) avec un fantôme et une série de runs de démonstration. Le fantôme n’est qu’une
        aide visuelle : il ne bloque pas, ne blesse pas et ne donne aucun avantage de score.
      </p>
    </section>
  );
}
