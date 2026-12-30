import { useEffect, useMemo, useState } from 'react';
import {
  GUARDIANS,
  GUARDIAN_COUNT,
  GUARDIAN_SOURCE,
  GUARDIANS_BY_ID,
  guardianHaystack,
  type GuardianRow,
} from '../data/gameGuardians';
import { attackSummaryAddsInfo } from '../data/gameRoomBosses';
import { normalizeSearch } from '../data/search';
import { parseHashId } from '../lib/deepLink';
import { audio } from '../lib/audio';
import { SectionHead } from './ui';

type SortKey = 'chapter' | 'hp' | 'type';

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'chapter', label: 'CHAPITRE' },
  { id: 'hp', label: 'PV (DÉCROISSANT)' },
  { id: 'type', label: 'TYPE D’ATTAQUE' },
];

const byChapter = (a: GuardianRow, b: GuardianRow): number =>
  a.chapter - b.chapter || a.levelCode.localeCompare(b.levelCode) || a.order - b.order;

const SORTERS: Record<SortKey, (a: GuardianRow, b: GuardianRow) => number> = {
  chapter: byChapter,
  hp: (a, b) => b.hp - a.hp || byChapter(a, b),
  type: (a, b) => a.attackTypeLabel.localeCompare(b.attackTypeLabel, 'fr') || b.hp - a.hp || byChapter(a, b),
};

function GuardianCard({ row }: { row: GuardianRow }) {
  // Le type affiché une seule fois : les autres catégories entre parenthèses, sans répéter le type principal.
  const otherTypes = row.attackTypeLabels.filter((label) => label !== row.attackTypeLabel);
  // Le résumé en texte brut n'est montré que s'il apporte un chiffre absent de la liste structurée des attaques.
  const showSummary = attackSummaryAddsInfo(row.attackSummary, row.attacks);
  return (
    <li
      className="gsl-card"
      id={`gardien-${row.id}`}
      data-guardian={row.id}
      data-order={row.order}
      data-chapter={row.chapter}
      data-level={row.levelCode}
      data-hp={row.hp}
      data-attack-type={row.attackType}
      tabIndex={-1}
    >
      <header className="gsl-card__head">
        <h3>
          {String(row.order).padStart(2, '0')} — {row.name}
        </h3>
        <span className="gsl-card__hp">{row.hp} PV</span>
      </header>
      <p className="gsl-card__note">{row.subtitle}</p>
      <dl className="gsl-card__dl">
        <div data-guardian-row="chapter">
          <dt>CHAPITRE</dt>
          <dd>
            CHAPITRE {row.chapter} · {row.chapterName}
          </dd>
        </div>
        <div data-guardian-row="level">
          <dt>NIVEAU</dt>
          <dd>
            <span className="gsl-card__levels">{row.levelLabel}</span>
          </dd>
        </div>
        <div data-guardian-row="type">
          <dt>TYPE D’ATTAQUE</dt>
          <dd>
            {row.attackTypeLabel}
            {otherTypes.length ? ` (${otherTypes.join(', ')})` : ''}
          </dd>
        </div>
        <div data-guardian-row="reward">
          <dt>RÉCOMPENSE</dt>
          <dd>{row.rewardText}</dd>
        </div>
        <div data-guardian-row="attacks">
          <dt>ATTAQUES — TÉLÉGRAPHE ET DÉGÂTS</dt>
          <dd>
            <ul className="gsl-card__attacks">
              {row.attacks.map((attack) => (
                <li key={attack.name}>
                  <b>
                    {attack.name} — télégraphe {String(attack.windup).replace('.', ',')} s, {attack.damage} dégâts
                  </b>{' '}
                  <span>{attack.text}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      {showSummary ? <p className="gsl-card__note">{row.attackSummary}</p> : null}
      <p className="gsl-card__links">
        <a href={`#sim-room-boss-${row.id}`} onClick={() => audio.click()}>
          FICHE BOSS DE SALLE
        </a>{' '}
        ·{' '}
        <a href="#gardiens-salle" onClick={() => audio.click()}>
          LES {GUARDIAN_COUNT} GARDIENS DE SALLE
        </a>{' '}
        ·{' '}
        <a href="#sim-boss-room" onClick={() => audio.click()}>
          BOSS DE SALLE — LA HERSE
        </a>{' '}
        ·{' '}
        <a href="#bestiaire" onClick={() => audio.click()}>
          BESTIAIRE
        </a>
      </p>
    </li>
  );
}

/**
 * Page « LES 45 GARDIENS DE SALLE » : les 45 gardiens de bossData.ts (ROOM_BOSSES) et le nom de
 * leur niveau (levels.ts, LEVEL_META). Tri par chapitre, PV ou type d’attaque, recherche locale,
 * une fiche par gardien avec le lien profond #gardien-<id>.
 */
export function GameRoomBossIndex() {
  const [sort, setSort] = useState<SortKey>('chapter');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<{ id: string; tick: number } | null>(null);

  // Lien profond #gardien-<id> : efface la recherche, remet le tri par chapitre et vise la fiche.
  useEffect(() => {
    const apply = () => {
      const id = parseHashId(window.location.hash, 'gardien');
      if (!id || !GUARDIANS_BY_ID.has(id)) return;
      setQuery('');
      setSort('chapter');
      setTarget((prev) => ({ id, tick: (prev?.tick ?? 0) + 1 }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    if (!target || query.trim()) return;
    const card = document.getElementById(`gardien-${target.id}`);
    if (!card) return;
    const timer = window.setTimeout(() => {
      card.scrollIntoView({ behavior: 'instant', block: 'start' });
      card.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [target, query, sort]);

  const list = useMemo(() => {
    const needle = normalizeSearch(query.trim());
    return GUARDIANS.filter((row) => !needle || normalizeSearch(guardianHaystack(row)).includes(needle)).sort(SORTERS[sort]);
  }, [query, sort]);

  const pick = (next: SortKey): void => {
    setSort(next);
    audio.click();
  };

  return (
    <section id="gardiens-salle" className="guide-section gsl" aria-labelledby="gardiens-salle-title">
      <SectionHead
        id="gardiens-salle"
        kicker={`08++ // LES ${GUARDIAN_COUNT} GARDIENS DE SALLE`}
        title={
          <>
            LES {GUARDIAN_COUNT} GARDIENS DE SALLE,
            <br />
            <span className="is-blood">CHACUN AVEC SES CHIFFRES, SON NIVEAU ET SES ATTAQUES.</span>
          </>
        }
        intro={`Les ${GUARDIAN_COUNT} gardiens de salle du jeu, lus dans ${GUARDIAN_SOURCE} : nom, surnom, chapitre, niveau et nom du niveau, points de vie, type d’attaque, attaques avec télégraphe et dégâts, récompense. Aucune donnée nouvelle : tout vient de bossData.ts et de levels.ts.`}
        tag="FAIT"
      />

      <p className="grn-note gsl__lead">
        Un gardien de salle n’est pas une espèce du bestiaire : il défend une salle intermédiaire derrière une herse. La
        mécanique de la salle, la mort, la récompense et le musée sont dans{' '}
        <a href="#sim-boss-room" onClick={() => audio.click()}>
          BOSS DE SALLE — LA SALLE QUI SE FERME
        </a>
        , les espèces dans le{' '}
        <a href="#bestiaire" onClick={() => audio.click()}>
          BESTIAIRE
        </a>{' '}
        et le{' '}
        <a href="#sim-roster" onClick={() => audio.click()}>
          BESTIAIRE DU MODULE (ROSTER)
        </a>
        . Chaque fiche a son lien profond : <code>#gardien-&lt;id&gt;</code> (par exemple <code>#gardien-battant</code>).
        Toutes les attaques nommées de ces gardiens, avec télégraphe et dégâts, sont réunies dans{' '}
        <a href="#attaques" onClick={() => audio.click()}>
          LES ATTAQUES
        </a>
        .
      </p>

      <p className="grn-note" data-arena-seal="true">
        <b>PASSE D’ARÈNE 3D v1.94–v1.95 — LE SCEAU D’ARÈNE ET LES DEUX BRASEROS :</b> le bloc <code>if (roomBossForLevel(info.index))</code> de{' '}
        <code>level/level.ts</code> ajoute un seul décor commun aux {GUARDIAN_COUNT} arènes de gardien de salle : un carré
        doré <code>0xffd27a</code> de 7,0 m de côté tracé au sol par quatre barres lumineuses de 0,10 m de large, à 7 cm du
        sol (0,05 m d’épaisseur, opacité 0,42), et quatre éclats d’angle de 0,9 m ; il est centré sur le point d’apparition
        du gardien (x ; zDoor + 5,0). Aucun décor n’est retiré, aucune lampe dynamique n’est ajoutée : les barres passent par{' '}
        <code>lightBar</code> (lots fusionnés par teinte). Le halo de la herse et le seuil de la v1.87 sont conservés. Depuis la v1.95, deux braseros allumés sont posés en diagonale aux deux angles opposés du carré, à (x − 3,5 ; sealZ − 3,5) et (x + 3,5 ; sealZ + 3,5), avec sealZ = zDoor + 5,0 : piédestal et cuve de fer (<code>decoMat 0x2e2620</code>, décor non solide), braise <code>0xff8a3a</code>, deux flammes en cônes additifs (<code>0xffa050</code> extérieur, <code>0xfff0c0</code> intérieur) qui vacillent, halo additif <code>0xffa050</code> ; aucune lampe dynamique en plus, les 8 lampes restent 8.
      </p>

      <p className="grn-note" data-ciboire-relay="true">
        RELAIS EN 7-01 LE SEUIL DE CUIVRE : les deux entrées de <code>ROOM_BOSSES</code> qui portent le niveau 60 sont LE HUBLOT (v1.92) puis
        LE CIBOIRE (v1.96), listé en dernier ; <code>roomBossForLevel(60)</code> rend donc LE CIBOIRE. À sa mort, <code>game.ts</code>{' '}
        (<code>onRoomBossKilled</code>) appelle <code>roomBossFollowUp(60, 'ciboire')</code>, qui rend LE HUBLOT : la herse reste fermée, LE HUBLOT
        surgit à la même position avec ses 320 PV (soin +40 PV à chacune des deux morts), et la herse ne se lève qu’à la mort du second gardien.
      </p>

      <p className="gsl__stats" data-gsl-total={GUARDIAN_COUNT} data-guardians-total={GUARDIAN_COUNT}>
        {GUARDIAN_COUNT} GARDIENS DE SALLE · {new Set(GUARDIANS.map((row) => row.chapter)).size} CHAPITRES ·{' '}
        {new Set(GUARDIANS.map((row) => row.levelCode)).size} NIVEAUX · {Math.min(...GUARDIANS.map((row) => row.hp))} À{' '}
        {Math.max(...GUARDIANS.map((row) => row.hp))} PV
      </p>

      <div className="gsl__tools">
        <label className="search">
          <span className="sr-only">Rechercher un gardien de salle</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="RECHERCHER UN GARDIEN (NOM, NIVEAU, TYPE, ATTAQUE)…"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
              ✕
            </button>
          ) : null}
        </label>
        <div className="filters filters--small gro__filters gsl__filters" role="group" aria-label="Trier les gardiens">
          {SORTS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={sort === option.id}
              className={sort === option.id ? 'is-active' : ''}
              onClick={() => pick(option.id)}
              data-guardian-sort={option.id}
            >
              TRI : {option.label}
            </button>
          ))}
        </div>
      </div>

      <p className="gsl__count" aria-live="polite" data-guardians-count={list.length}>
        {list.length} GARDIEN{list.length > 1 ? 'S' : ''} AFFICHÉ{list.length > 1 ? 'S' : ''} SUR {GUARDIAN_COUNT}
      </p>

      {list.length > 0 ? (
        <ul className="gsl__list">
          {list.map((row) => (
            <GuardianCard key={row.id} row={row} />
          ))}
        </ul>
      ) : (
        <p className="grn-note">
          AUCUN GARDIEN NE CORRESPOND À CETTE RECHERCHE. Effacer la recherche pour revoir les {GUARDIAN_COUNT} gardiens.
        </p>
      )}
    </section>
  );
}
