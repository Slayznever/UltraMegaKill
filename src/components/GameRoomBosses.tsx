import {
  ATTACK_TYPE_LABELS,
  ROOM_BOSSES,
  ROOM_BOSS_MECHANICS,
  attackSummaryAddsInfo,
  ROOM_BOSS_SOURCE,
  ROOM_BOSS_STATS,
  roomBossChapterName,
  roomBossLevelCode,
} from '../data/gameRoomBosses';
import { ENEMY_ROSTER_STATS } from '../data/gameRoster';
import { audio } from '../lib/audio';

/** Boss de salle (v1.26–v1.96) : les quarante-cinq gardiens de salle, la herse, la mort, le musée et L’ŒIL DE LA FAILLE. */
export function GameRoomBosses() {
  const pilon = ROOM_BOSSES.find((def) => def.id === 'pilon');
  const couronne = ROOM_BOSSES.find((def) => def.id === 'couronne');
  const regulateur = ROOM_BOSSES.find((def) => def.id === 'regulateur');
  const contrepoids = ROOM_BOSSES.find((def) => def.id === 'contrepoids');
  const soupirail = ROOM_BOSSES.find((def) => def.id === 'soupirail');
  const fondeur = ROOM_BOSSES.find((def) => def.id === 'fondeur');
  const sonneur = ROOM_BOSSES.find((def) => def.id === 'sonneur');
  const tambour = ROOM_BOSSES.find((def) => def.id === 'tambour');
  const noyeur = ROOM_BOSSES.find((def) => def.id === 'noyeur');
  const fourcheur = ROOM_BOSSES.find((def) => def.id === 'fourcheur');
  const carrousel = ROOM_BOSSES.find((def) => def.id === 'carrousel');
  const equerre = ROOM_BOSSES.find((def) => def.id === 'equerre');
  const moulin = ROOM_BOSSES.find((def) => def.id === 'moulin');
  const battant = ROOM_BOSSES.find((def) => def.id === 'battant');
  const treuil = ROOM_BOSSES.find((def) => def.id === 'treuil');
  const lingot = ROOM_BOSSES.find((def) => def.id === 'lingot');
  const ressort = ROOM_BOSSES.find((def) => def.id === 'ressort');
  const reliquaire = ROOM_BOSSES.find((def) => def.id === 'reliquaire');
  const piston = ROOM_BOSSES.find((def) => def.id === 'piston');
  const pene = ROOM_BOSSES.find((def) => def.id === 'pene');
  const massicot = ROOM_BOSSES.find((def) => def.id === 'massicot');
  const gouffre = ROOM_BOSSES.find((def) => def.id === 'gouffre');
  const balancier = ROOM_BOSSES.find((def) => def.id === 'balancier');
  const vantail = ROOM_BOSSES.find((def) => def.id === 'vantail');
  const lustre = ROOM_BOSSES.find((def) => def.id === 'lustre');
  const noyau = ROOM_BOSSES.find((def) => def.id === 'noyau');
  const loquet = ROOM_BOSSES.find((def) => def.id === 'loquet');
  const pignon = ROOM_BOSSES.find((def) => def.id === 'pignon');
  const mandat = ROOM_BOSSES.find((def) => def.id === 'mandat');
  const gachette = ROOM_BOSSES.find((def) => def.id === 'gachette');
  const tampon = ROOM_BOSSES.find((def) => def.id === 'tampon');
  const tuyere = ROOM_BOSSES.find((def) => def.id === 'tuyere');
  const hublot = ROOM_BOSSES.find((def) => def.id === 'hublot');
  const alternateur = ROOM_BOSSES.find((def) => def.id === 'alternateur');
  const lampadaire = ROOM_BOSSES.find((def) => def.id === 'lampadaire');
  const remous = ROOM_BOSSES.find((def) => def.id === 'remous');
  const ciboire = ROOM_BOSSES.find((def) => def.id === 'ciboire');
  return (
    <div className="grb" id="sim-boss-room" role="region" aria-labelledby="grb-title">
      <div className="glv__head">
        <p className="kicker">BOSS DE SALLE // LA SALLE QUI SE FERME (v1.26–v1.96) — HORS BESTIAIRE, COMPTÉS AU MUSÉE</p>
        <h3 className="glv__title" id="grb-title">
          {ROOM_BOSS_STATS.count} GARDIENS DE {ROOM_BOSS_STATS.hpRangeMin} À {ROOM_BOSS_STATS.hpRangeMax} PV.
          <br />
          <span className="is-blood">UNE HERSE, UNE RÉCOMPENSE.</span>
        </h3>
        <p className="glv__lead">
          En plus du boss de fin de niveau, 44 niveaux — dans les sept chapitres, cinq dans LE PRÉLUDE, cinq dans LE COFFRE, six dans LA FOURNAISE, six dans L’ABÎME, cinq dans LE PANTHÉON, sept dans LA MACHINE-MONDE et dix dans LA PORTE DE CUIVRE (7-01 en porte deux, LE CIBOIRE puis LE HUBLOT) — ferment une salle intermédiaire avec une herse et font surgir un gardien court :
          LE BRASIER en 1-09 (zone, {ROOM_BOSSES[6].hp} PV), LE VERROU en 2-07 (mêlée, {ROOM_BOSSES[4].hp} PV),
          LE VEILLEUR en 3-09 (tir, {ROOM_BOSSES[5].hp} PV), LE BRISEUR en 4-05 (mêlée, {ROOM_BOSSES[0].hp} PV),
          L’ŒIL DE LA FAILLE en 4-08 (zone, {ROOM_BOSSES[7].hp} PV, v1.34), L’ŒIL DE SALLE en 5-09 (tir, {ROOM_BOSSES[1].hp} PV),
          LA FORGE en 6-07 (zone, {ROOM_BOSSES[2].hp} PV), LE LIEN en 7-06 (contrôle, {ROOM_BOSSES[3].hp} PV)
          {pilon ? <>, LE PILON en 7-03 (zone, {pilon.hp} PV, v1.42)</> : null}
          {couronne ? <>, LA COURONNE en 5-05 (zone, {couronne.hp} PV, v1.43)</> : null}
          {regulateur ? <>, LE RÉGULATEUR en 6-03 (tir, {regulateur.hp} PV, v1.44)</> : null}
          {contrepoids ? <>, LE CONTREPOIDS en 6-09 (zone, {contrepoids.hp} PV, v1.46)</> : null}
          {soupirail ? <>, LE SOUPIRAIL en 2-09 (zone, {soupirail.hp} PV, v1.47)</> : null}
          {fondeur ? <>, LE FONDEUR en 3-06 (zone, {fondeur.hp} PV, v1.49)</> : null}
          {sonneur ? <>, LE SONNEUR en 4-04 (zone, {sonneur.hp} PV, v1.52)</> : null}
          {tambour ? <>, LE TAMBOUR en 3-04 (zone, {tambour.hp} PV, v1.57)</> : null}
          {fourcheur ? <>, LE FOURCHEUR en 1-06 (zone, {fourcheur.hp} PV, v1.62)</> : null}
          {noyeur ? <>, LE NOYEUR en 4-07 (zone, {noyeur.hp} PV, v1.60)</> : null}
          {carrousel ? <>, LE CARROUSEL en 5-08 (zone, {carrousel.hp} PV, v1.67)</> : null}
          {equerre ? <>, L’ÉQUERRE en 6-02 (zone, {equerre.hp} PV, v1.70)</> : null}
          {moulin ? <>, LE MOULIN en 2-06 (zone, {moulin.hp} PV, v1.72)</> : null}
          {battant ? <>, LE BATTANT en 7-04 (zone, {battant.hp} PV, v1.73)</> : null}
          {treuil ? <>, LE TREUIL en 1-03 (zone, {treuil.hp} PV, v1.74)</> : null}
          {lingot ? <>, LE LINGOT en 3-08 (zone, {lingot.hp} PV, v1.75)</> : null}
          {ressort ? <>, LE RESSORT en 2-08 (zone, {ressort.hp} PV, v1.76)</> : null}
          {reliquaire ? <>, LE RELIQUAIRE en 5-04 (zone, {reliquaire.hp} PV, v1.77)</> : null}
          {piston ? <>, LE PISTON en 1-04 (zone, {piston.hp} PV, v1.78)</> : null}
          {pene ? <>, LE PÊNE en 7-05 (zone, {pene.hp} PV, v1.79)</> : null}
          {massicot ? <>, LE MASSICOT en 3-05 (zone, {massicot.hp} PV, v1.80)</> : null}
          {gouffre ? <>, LE GOUFFRE en 4-06 (zone, {gouffre.hp} PV, v1.81)</> : null}
          {balancier ? <>, LE BALANCIER en 6-04 (zone, {balancier.hp} PV, v1.82)</> : null}
          {vantail ? <>, LE VANTAIL en 7-08 (zone, {vantail.hp} PV, v1.83)</> : null}
          {lustre ? <>, LE LUSTRE en 5-06 (zone, {lustre.hp} PV, v1.84)</> : null}
          {noyau ? <>, LE NOYAU en 6-10 (zone, {noyau.hp} PV, v1.85)</> : null}{loquet ? <>, LE LOQUET en 7-09 (zone, {loquet.hp} PV, v1.86)</> : null}{pignon ? <>, LE PIGNON en 7-07 (zone, {pignon.hp} PV, v1.87)</> : null}{mandat ? <>, LE MANDAT en 7-10 (invocation, {mandat.hp} PV, v1.88)</> : null}{gachette ? <>, LA GÂCHETTE en 7-02 (zone, {gachette.hp} PV, v1.89)</> : null}{tampon ? <>, LE TAMPON en 2-04 (zone, {tampon.hp} PV, v1.90)</> : null}{tuyere ? <>, LA TUYÈRE en 3-10 (zone, {tuyere.hp} PV, v1.91)</> : null}{hublot ? <>, LE HUBLOT en 7-01 (zone, {hublot.hp} PV, v1.92)</> : null}{alternateur ? <>, L’ALTERNATEUR en 6-08 (zone, {alternateur.hp} PV, v1.93)</> : null}{lampadaire ? <>, LE LAMPADAIRE en 1-10 (zone, {lampadaire.hp} PV, soin +40 PV, v1.94)</> : null}{remous ? <>, LE REMOUS en 4-09 (zone, {remous.hp} PV, soin +40 PV, v1.95)</> : null}{ciboire ? <> et LE CIBOIRE en 7-01 (zone, {ciboire.hp} PV, soin +40 PV, v1.96)</> : null}.
          En 7-01 LE SEUIL DE CUIVRE, LE CIBOIRE surgit d’abord ; à sa mort, LE HUBLOT prend le relais dans la même salle, herse fermée, et la herse ne se lève qu’à la mort du second gardien (roomBossFollowUp).
          L’ŒIL DE LA FAILLE (v1.34) est l’ŒIL DU DÉCOR de 4-08 qui devient le gardien : paupières qui s’ouvrent et se
          ferment pour annoncer les phases, regard qui balaie le sol en télégraphe avant de frapper, et LENTILLE DE FAILLE
          (objet de la salle, 6 PV) à casser pour l’aveugler 6 s et l’ouvrir aux dégâts. Télégraphes visibles des deux
          côtés en coop. Ils ne sont pas des espèces du bestiaire (les {ENEMY_ROSTER_STATS.total} espèces restent
          seules dans <code>enemyRoster.ts</code>), mais ils comptent au musée et dans la page « boss par type d’attaque » :
          {ROOM_BOSS_STATS.levelBosses} boss de niveau + {ROOM_BOSS_STATS.count} boss de salle = {ROOM_BOSS_STATS.totalBosses}{' '}
          boss. Tout est lu dans <code>{ROOM_BOSS_SOURCE}</code>. Chaque gardien a sa fiche à part (chapitre, niveau et nom du niveau, PV, type d’attaque, attaques avec télégraphe et dégâts, récompense), avec tri et recherche, dans la page{' '}
          <a href="#gardiens-salle" onClick={() => audio.click()}>
            LES {ROOM_BOSS_STATS.count} GARDIENS DE SALLE
          </a>
          .
        </p>
      </div>

      <dl className="gcu__stats grb__stats" aria-label="Les boss de salle en chiffres">
        <div>
          <dt>BOSS DE SALLE</dt>
          <dd data-stat="room-bosses">{ROOM_BOSS_STATS.count}</dd>
        </div>
        <div>
          <dt>PV RÉELS</dt>
          <dd data-stat="room-hp">
            {ROOM_BOSS_STATS.hpMin} → {ROOM_BOSS_STATS.hpMax}
          </dd>
        </div>
        <div>
          <dt>PLAGE RÉELLE</dt>
          <dd data-stat="room-hp-range">
            {ROOM_BOSS_STATS.hpRangeMin} à {ROOM_BOSS_STATS.hpRangeMax} PV
          </dd>
        </div>
        <div>
          <dt>CHAPITRES</dt>
          <dd data-stat="room-chapters">{ROOM_BOSS_STATS.chapterCodes}</dd>
        </div>
        <div>
          <dt>MUSÉE</dt>
          <dd data-stat="room-museum">0/{ROOM_BOSS_STATS.museumTotal} → {ROOM_BOSS_STATS.museumTotal}/{ROOM_BOSS_STATS.museumTotal} VAINCUS</dd>
        </div>
        <div>
          <dt>PAGE TYPES</dt>
          <dd data-stat="room-type-total">{ROOM_BOSS_STATS.levelBosses} + {ROOM_BOSS_STATS.count} = {ROOM_BOSS_STATS.totalBosses} BOSS</dd>
        </div>
      </dl>

      <div className="grb__grid" id="room-bosses-grid">
        {ROOM_BOSSES.map((def, index) => {
          const levelCode = roomBossLevelCode(def.level);
          return (
            <article
              key={def.id}
              className="grb-card gcu-panel"
              id={`sim-room-boss-${def.id}`}
              data-room-boss={def.id}
              data-level={levelCode}
              data-chapter={def.chapter + 1}
              data-hp={def.hp}
              data-attack-type={def.attackType}
            >
              <header className="grb-card__head">
                <span className="grb-card__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4>{def.name}</h4>
                  <p className="grb-card__sub">
                    {def.subtitle} · chapitre {def.chapter + 1} {roomBossChapterName(def)} · niveau {levelCode}
                  </p>
                </div>
                <span className="gro-card__badge">{def.id === 'ciboire' ? 'v1.96' : def.id === 'remous' ? 'v1.95' : def.id === 'lampadaire' ? 'v1.94' : def.id === 'alternateur' ? 'v1.93' : def.id === 'hublot' ? 'v1.92' : def.id === 'tuyere' ? 'v1.91' : def.id === 'tampon' ? 'v1.90' : def.id === 'gachette' ? 'v1.89' : def.id === 'fourcheur' ? 'v1.62' : def.id === 'noyeur' ? 'v1.60' : def.id === 'tambour' ? 'v1.57' : def.id === 'faille' ? 'v1.34' : def.id === 'couronne' ? 'v1.43' : def.id === 'regulateur' ? 'v1.44' : def.id === 'contrepoids' ? 'v1.46' : def.id === 'soupirail' ? 'v1.47' : def.id === 'fondeur' ? 'v1.49' : def.id === 'sonneur' ? 'v1.52' : def.id === 'pilon' ? 'v1.42' : def.id === 'carrousel' ? 'v1.67' : def.id === 'equerre' ? 'v1.70' : def.id === 'moulin' ? 'v1.72' : def.id === 'battant' ? 'v1.73' : def.id === 'treuil' ? 'v1.74' : def.id === 'lingot' ? 'v1.75' : def.id === 'ressort' ? 'v1.76' : def.id === 'reliquaire' ? 'v1.77' : def.id === 'piston' ? 'v1.78' : def.id === 'pene' ? 'v1.79' : def.id === 'gouffre' ? 'v1.81' : def.id === 'vantail' ? 'v1.83' : def.id === 'lustre' ? 'v1.84' : def.id === 'noyau' ? 'v1.85' : def.id === 'loquet' ? 'v1.86' : def.id === 'pignon' ? 'v1.87' : def.id === 'mandat' ? 'v1.88' : def.level < 30 ? 'v1.27' : 'v1.26'}</span>
              </header>
              <dl className="gro-card__stats grb-card__stats">
                <div>
                  <dt>PV</dt>
                  <dd>{def.hp}</dd>
                </div>
                <div>
                  <dt>NIVEAU</dt>
                  <dd>{levelCode}</dd>
                </div>
                <div>
                  <dt>TYPE D’ATTAQUE</dt>
                  <dd>{ATTACK_TYPE_LABELS[def.attackType]}</dd>
                </div>
                {def.attackTypes.some((type) => type !== def.attackType) ? (
                  <div>
                    <dt>CATÉGORIES</dt>
                    <dd>
                      {def.attackTypes
                        .filter((type) => type !== def.attackType)
                        .map((type) => ATTACK_TYPE_LABELS[type])
                        .join(', ')}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt>RÉCOMPENSE</dt>
                  <dd>{def.rewardText}</dd>
                </div>
                <div>
                  <dt>HERSE</dt>
                  <dd>zDoor = −0,34 × longueur</dd>
                </div>
              </dl>
              {attackSummaryAddsInfo(def.attackSummary, def.attacks) ? <p className="grb-card__summary">{def.attackSummary}</p> : null}
              <ul className="grb-card__attacks">
                {def.attacks.map((attack) => (
                  <li key={attack.name}>
                    <b>
                      {attack.name} — télégraphe {attack.windup} s, {attack.damage} dégâts
                    </b>{' '}
                    <span>{attack.text}</span>
                  </li>
                ))}
              </ul>
              <p className="grb-card__links">
                <a href={`#sim-room-boss-${def.id}`} onClick={() => audio.click()}>
                  FICHE BOSS DE SALLE
                </a>{' '}
                ·{' '}
                <a href="#sim-boss-types" onClick={() => audio.click()}>
                  PAGE BOSS PAR TYPE D’ATTAQUE
                </a>{' '}
                ·{' '}
                <a href={`#gardien-${def.id}`} onClick={() => audio.click()}>
                  FICHE DANS LA PAGE DES GARDIENS
                </a>
              </p>
            </article>
          );
        })}
      </div>

      <div className="grn-block" id="room-boss-herse">
        <p className="kicker">LA MÉCANIQUE DE LA SALLE — HERSE, MORT, RÉCOMPENSE ET MUSÉE</p>
        <h4 className="subhead">LA HERSE TOMBE, LE GARDIEN TOMBE, LA HERSE SE RELÈVE</h4>
        <ol className="grb-mechanics">
          {ROOM_BOSS_MECHANICS.map((row, index) => (
            <li key={row.id} className="grb-mechanic" data-room-mechanic={row.id}>
              <span className="grb-mechanic__n" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="grb-mechanic__kicker">{row.kicker}</p>
                <h5>{row.title}</h5>
                <p>{row.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
