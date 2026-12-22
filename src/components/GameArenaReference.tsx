import { useMemo, useState } from 'react';
import {
  ARENA_BOSSES,
  ARENA_CODE_LEN,
  ARENA_EXAMPLE_CODE,
  ARENA_GRADE_THRESHOLDS,
  ARENA_MAX_BOSSES,
  ARENA_WILDCARD,
  parseArenaCode,
  resolveArena,
} from '../../game-src/src/game/arena';
import { MUTATORS, mutatorMultiplier, type MutatorDef } from '../../game-src/src/game/challenges';
import { CHAPTERS } from '../../game-src/src/game/levels';
import { audio } from '../lib/audio';
import { fr, nb } from '../lib/format';
import { SectionHead } from './ui';

interface DecodedArena {
  code: string;
  seed: number;
  count: number;
  bosses: { order: number; level: number; code: string; name: string; wildcard: boolean }[];
  mutators: MutatorDef[];
  mult: number;
}

function decodeArena(raw: string): DecodedArena | null {
  const parsed = parseArenaCode(raw);
  if (!parsed) return null;
  const plan = resolveArena(parsed.seed, parsed.slots, parsed.mutators);
  return {
    code: plan.code,
    seed: plan.seed,
    count: plan.total,
    bosses: plan.bosses.map((level, index) => {
      const boss = ARENA_BOSSES[level];
      return {
        order: index + 1,
        level,
        code: boss?.code ?? '—',
        name: boss?.name ?? '—',
        wildcard: plan.slots[index] === ARENA_WILDCARD,
      };
    }),
    mutators: MUTATORS.filter((mutator) => plan.mutators.includes(mutator.id)),
    mult: mutatorMultiplier(plan.mutators, true),
  };
}

export function GameArenaReference() {
  const available = ARENA_BOSSES.length > 0;
  const [codeText, setCodeText] = useState(available ? ARENA_EXAMPLE_CODE : '');
  const [submitted, setSubmitted] = useState(available ? ARENA_EXAMPLE_CODE : '');

  const decoded = useMemo(() => (submitted.trim() ? decodeArena(submitted) : null), [submitted]);
  const invalid = submitted.trim() !== '' && decoded === null;

  const chapters = useMemo(
    () =>
      CHAPTERS.map((chapter) => ({
        chapter,
        bosses: ARENA_BOSSES.filter((boss) => boss.chapter === chapter.id),
      })),
    [],
  );

  const decodeNow = (): void => {
    audio.click();
    setSubmitted(codeText.trim());
  };

  const th = ARENA_GRADE_THRESHOLDS;

  return (
    <section id="arenes-personnalisees" className="guide-section arena-section" aria-labelledby="arenes-personnalisees-title">
      <SectionHead
        id="arenes-personnalisees"
        kicker="15 // ARÈNES PERSONNALISÉES"
        title={
          <>
            UNE ARÈNE,
            <br />
            <span className="is-blood">UN CODE, TES BOSS.</span>
          </>
        }
        intro="Le jeu publie une arène personnalisée : 1 à 5 boss parmi les 50, dans l’ordre choisi, avec des mutateurs. Un code court de 14 caractères encode la graine, la séquence et les mutateurs. Cette page de référence lit les règles, les 50 boss et les mutateurs dans game-src/src/game/arena.ts."
        tag={available ? 'FAIT' : 'À VENIR'}
      />

      <dl className="gar__stats" aria-label="L’arène personnalisée en chiffres">
        <div>
          <dt>BOSS PAR ARÈNE</dt>
          <dd>
            1 à {ARENA_MAX_BOSSES}
          </dd>
        </div>
        <div>
          <dt>BOSS SÉLECTIONNABLES</dt>
          <dd>{ARENA_BOSSES.length}</dd>
        </div>
        <div>
          <dt>MUTATEURS</dt>
          <dd>{MUTATORS.length}</dd>
        </div>
        <div>
          <dt>CODE COURT</dt>
          <dd>{ARENA_CODE_LEN} CARACTÈRES</dd>
        </div>
      </dl>

      {!available ? (
        <p className="gar__soon" id="arena-soon">
          Le jeu n’a pas encore publié d’arène personnalisée. La structure de cette page de référence est prête
          (code court, boss, mutateurs) et s’affichera dès que <code>game-src/src/game/arena.ts</code> exportera les
          arènes.
        </p>
      ) : (
        <>
          <div className="gar__grid">
            <div className="gar__panel">
              <h3 className="subhead">
                <span>LE CODE COURT</span>
                <span className="subhead__note">XXXX-XXXX-XXXX-XX</span>
              </h3>
              <p className="gar__lead">
                Un code fait {ARENA_CODE_LEN} caractères utiles, groupés en 4-4-4-2 (base 32 de Crockford, sans I,
                L, O ni U). Même code = même arène, même tirage des boss aléatoires.
              </p>
              <ol className="gar__code-parts" id="arena-code-parts">
                <li>
                  <b>1–6 · GRAINE</b>
                  <span>6 caractères, 30 bits : tire les emplacements « aléatoires » et l’arme imposée.</span>
                </li>
                <li>
                  <b>7 · NOMBRE DE BOSS</b>
                  <span>
                    1 caractère, de 1 à {ARENA_MAX_BOSSES}.
                  </span>
                </li>
                <li>
                  <b>8 · MUTATEURS</b>
                  <span>1 caractère, masque de 5 bits (un bit par mutateur).</span>
                </li>
                <li>
                  <b>9–14 · SÉQUENCE</b>
                  <span>
                    6 caractères en base 51 : 0 à 49 = niveau du boss (1-01 à 5-10), 50 = boss aléatoire.
                  </span>
                </li>
              </ol>
              <p className="gar__example">
                EXEMPLE DE CODE : <code id="arena-example-code">#{ARENA_EXAMPLE_CODE}</code>
              </p>
            </div>

            <div className="gar__panel">
              <h3 className="subhead">
                <span>DÉCODER UN CODE</span>
                <span className="subhead__note">LECTURE LOCALE</span>
              </h3>
              <form
                className="gar__decode"
                onSubmit={(event) => {
                  event.preventDefault();
                  decodeNow();
                }}
              >
                <label htmlFor="arena-code-input">CODE COURT D’ARÈNE</label>
                <div className="gar__decode-row">
                  <input
                    id="arena-code-input"
                    name="arena-code-input"
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={24}
                    placeholder={ARENA_EXAMPLE_CODE}
                    value={codeText}
                    onChange={(event) => setCodeText(event.target.value)}
                  />
                  <button type="submit" className="grk-add" id="arena-decode-btn">
                    DÉCODER
                  </button>
                </div>
              </form>

              {decoded ? (
                <div className="gar__result" id="arena-decode-result" role="region" aria-live="polite">
                  <p className="gar__result-code">
                    <span>CODE</span> <b id="arena-decoded-code">#{decoded.code}</b>
                  </p>
                  <dl className="gar__result-meta">
                    <div>
                      <dt>GRAINE</dt>
                      <dd id="arena-decoded-seed">{nb(decoded.seed)}</dd>
                    </div>
                    <div>
                      <dt>BOSS</dt>
                      <dd id="arena-decoded-count">{decoded.count}</dd>
                    </div>
                    <div>
                      <dt>MUTATEURS</dt>
                      <dd id="arena-decoded-mults">{decoded.mutators.length === 0 ? 'AUCUN' : `×${fr(decoded.mult)}`}</dd>
                    </div>
                  </dl>
                  <ol className="gar__result-bosses" id="arena-decoded-bosses">
                    {decoded.bosses.map((boss) => (
                      <li
                        key={boss.order}
                        data-boss-level={boss.level}
                        data-wildcard={boss.wildcard ? 'true' : 'false'}
                      >
                        <span>{boss.order}</span>
                        <b>{boss.name}</b>
                        <small>
                          {boss.code}
                          {boss.wildcard ? ' · ALÉATOIRE' : ''}
                        </small>
                      </li>
                    ))}
                  </ol>
                  <p className="gar__result-mults" id="arena-decoded-mutator-list">
                    MUTATEURS :{' '}
                    {decoded.mutators.length
                      ? decoded.mutators.map((mutator) => `${mutator.name} ×${fr(mutator.rushMult)}`).join(' · ')
                      : 'aucun'}
                  </p>
                </div>
              ) : (
                <p className="gar__invalid" id="arena-decode-invalid" role="status">
                  {invalid
                    ? 'CODE INVALIDE : il faut 14 caractères utiles (base 32 de Crockford), 1 à 5 boss et des emplacements sans doublon.'
                    : 'Entre un code d’arène pour voir ses boss, son ordre et ses mutateurs.'}
                </p>
              )}
            </div>
          </div>

          <div className="gar__rules">
            <h3 className="subhead">
              <span>RÈGLES ET BARÈME</span>
              <span className="subhead__note">UNE VIE · SANS NG+</span>
            </h3>
            <ul className="gar__rules-list" id="arena-rules">
              <li>
                <b>COMPOSITION :</b> 1 à {ARENA_MAX_BOSSES} boss parmi les {ARENA_BOSSES.length}, dans l’ordre choisi
                (↑ ↓) ; un boss aléatoire est tiré par la graine, sans doublon.
              </li>
              <li>
                <b>COMBAT :</b> une seule vie, sans Nouveau Jeu + ; les PV du boss augmentent de 10 % à chaque boss
                suivant de l’arène.
              </li>
              <li>
                <b>MUTATEURS :</b> coefficients de la colonne Boss Rush (<code>mutatorMultiplier(muts, true)</code>) ;
                « Une seule vie » compte ×1, l’arène étant déjà à une vie.
              </li>
              <li>
                <b>SCORE ET RANG :</b> score × multiplicateur des mutateurs ; rang C &lt; {nb(th.b)} · B ≥{' '}
                {nb(th.b)} · A ≥ {nb(th.a)} · S ≥ {nb(th.s)} · P ≥ {nb(th.p)} points (<code>arenaGrade</code>).
              </li>
              <li>
                <b>CLASSEMENT :</b> meilleur score conservé par code d’arène, classé par score, arène scellée, boss
                vaincus puis temps ; le code se partage en fin de run.
              </li>
            </ul>
          </div>

          <div className="gar__split">
            <div className="gar__panel">
              <h3 className="subhead">
                <span>LES {MUTATORS.length} MUTATEURS</span>
                <span className="subhead__note">COLONNE BOSS RUSH</span>
              </h3>
              <ul className="gar__muts" id="arena-mutators">
                {MUTATORS.map((mutator) => (
                  <li key={mutator.id} data-mutator-id={mutator.id}>
                    <div>
                      <b>{mutator.name}</b>
                      <span>×{fr(mutator.rushMult)}</span>
                    </div>
                    <p>{mutator.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gar__panel">
              <h3 className="subhead">
                <span>LES {ARENA_BOSSES.length} BOSS SÉLECTIONNABLES</span>
                <span className="subhead__note">1-01 → 5-10</span>
              </h3>
              <div className="gar__bosses" id="arena-bosses">
                {chapters.map(({ chapter, bosses }) => (
                  <div className="gar__chapter" key={chapter.id} data-chapter={chapter.id}>
                    <h4>
                      {chapter.id + 1}. {chapter.name} <small>{chapter.subtitle}</small>
                    </h4>
                    <ul>
                      {bosses.map((boss) => (
                        <li key={boss.level} data-boss-level={boss.level} data-boss-code={boss.code}>
                          <span>{boss.code}</span>
                          <b>{boss.name}</b>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="grk-source gar__source">
            Valeurs lues dans game-src : <code>arena.ts</code> (ARENA_MAX_BOSSES, ARENA_CODE_LEN, ARENA_BOSSES,
            ARENA_GRADE_THRESHOLDS, <code>parseArenaCode</code>, <code>resolveArena</code>,{' '}
            <code>arenaCode</code>), <code>challenges.ts</code> (MUTATORS, <code>mutatorMultiplier</code>),{' '}
            <code>bossRoster.ts</code> et <code>levels.ts</code> (noms et codes des 50 boss). La page se met à jour
            dès que le jeu publie une nouvelle version d’<code>arena.ts</code>.
          </p>
        </>
      )}
    </section>
  );
}
