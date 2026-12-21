import { useMemo, useRef, useState } from 'react';
import { procesQuestions, type ProcesQuestion } from '../data/proces';
import { audio } from '../lib/audio';
import { readInt, useUI, writeInt } from '../lib/ui';
import { SectionHead } from './ui';

const LETTERS = ['A', 'B', 'C', 'D'];
const BEST_KEY = 'uk-proces-best';
const TOTAL = procesQuestions.length;

function verdictFor(score: number): { title: string; note: string } {
  if (score === TOTAL) {
    return { title: 'SANS FAUTE. VERDICT : MAÎTRISE TOTALE.', note: 'Dix bonnes réponses sur dix.' };
  }
  if (score >= 8) {
    return { title: "TRÈS BIEN. L'ENFER TE RECONNAÎT.", note: 'Il reste une ou deux fiches à relire.' };
  }
  if (score >= 5) {
    return { title: 'BONNES BASES. LA DESCENTE CONTINUE.', note: 'Relis les corrections ci-dessous, puis retente le procès.' };
  }
  return { title: 'LE PROCÈS TE CONDAMNE À RELIRE.', note: 'La chronologie, les dossiers et le lexique ont les réponses.' };
}

function SourceLink({ link }: { link: ProcesQuestion['link'] }) {
  return (
    <a className="proces-link" href={link.to} onClick={() => audio.click()}>
      {link.label} <span aria-hidden="true">→</span>
    </a>
  );
}

export function Proces() {
  const { spoilers } = useUI();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => procesQuestions.map(() => null));
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(() => readInt(BEST_KEY, 0, 0, TOTAL));
  /** Index of the spoiler question the reader chose to reveal by hand (global spoilers override it). */
  const [revealedStep, setRevealedStep] = useState<number | null>(null);
  /** Recap rows whose correction was explicitly revealed after skipping a spoiler question. */
  const [recapRevealed, setRecapRevealed] = useState<number[]>([]);
  const questionRef = useRef<HTMLHeadingElement | null>(null);
  const gateRef = useRef<HTMLHeadingElement | null>(null);
  const recapItemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const feedbackRef = useRef<HTMLParagraphElement | null>(null);
  const resultRef = useRef<HTMLHeadingElement | null>(null);

  const question = procesQuestions[step]!;
  const answered = selected !== null;
  const spoilerGate = Boolean(question.spoiler) && !spoilers && revealedStep !== step && !answered;
  const score = useMemo(
    () => answers.reduce<number>((sum, value, index) => sum + (value === procesQuestions[index]!.answer ? 1 : 0), 0),
    [answers]
  );

  // The target often renders in the same update as the state change: read the ref when the timer fires.
  const focusSoon = (ref: { current: HTMLElement | null }) => {
    window.setTimeout(() => ref.current?.focus(), 60);
  };

  /** Moves focus to the question, or to the spoiler gate when the next question is locked. */
  const focusStep = (index: number) => {
    const target = procesQuestions[index];
    focusSoon(target?.spoiler && !spoilers ? gateRef : questionRef);
  };

  function revealQuestion() {
    audio.click();
    setRevealedStep(step);
    focusSoon(questionRef);
  }

  function choose(index: number) {
    if (answered || done) return;
    audio.click();
    setSelected(index);
    setAnswers((prev) => prev.map((value, i) => (i === step ? index : value)));
    focusSoon(feedbackRef);
  }

  function advance() {
    if (step + 1 >= TOTAL) {
      setDone(true);
      // `score` already includes the answer just given (answers updates on choose).
      if (score > best) {
        setBest(score);
        writeInt(BEST_KEY, score);
      }
      focusSoon(resultRef);
      return;
    }
    setStep(step + 1);
    setSelected(null);
    setRevealedStep(null);
    focusStep(step + 1);
  }

  function next() {
    if (selected === null) return;
    audio.click();
    advance();
  }

  function skip() {
    if (!spoilerGate) return;
    audio.click();
    advance();
  }

  function revealRecap(index: number) {
    audio.click();
    setRecapRevealed((prev) => (prev.includes(index) ? prev : [...prev, index]));
    // The reveal button unmounts: hand focus to the corrected row that replaces it.
    window.setTimeout(() => recapItemRefs.current[index]?.focus(), 60);
  }

  function restart() {
    audio.click();
    setAnswers(procesQuestions.map(() => null));
    setStep(0);
    setSelected(null);
    setRevealedStep(null);
    setRecapRevealed([]);
    setDone(false);
    focusStep(0);
  }

  const verdict = verdictFor(score);

  return (
    <section id="proces" className="guide-section proces-section" aria-labelledby="proces-title">
      <SectionHead
        id="proces"
        kicker="12 // LE PROCÈS DU LORE"
        title={
          <>
            DIX QUESTIONS.
            <br />
            <span className="is-blood">À TOI DE RÉPONDRE.</span>
          </>
        }
        intro={`Un contrôle de connaissances en ${TOTAL} questions, tirées de la chronologie, des dossiers, du lexique et des fiches. Chaque réponse est corrigée et renvoie à la fiche qui développe le sujet. Certaines questions révèlent un événement majeur : leur énoncé et leur correction restent masqués jusqu'à ce que tu cliques sur RÉVÉLER. Tu peux aussi les passer.`}
      />

      {done ? (
        <div className="proces-card proces-result">
          <div className="proces-result__top">
            <div>
              <span className="kicker">VERDICT DU PROCÈS</span>
              <h3 className="proces-verdict" ref={resultRef} tabIndex={-1}>
                {verdict.title}
              </h3>
            </div>
            <p className="proces-result__score" aria-label={`Score : ${score} sur ${TOTAL}`}>
              {score}
              <span> / {TOTAL}</span>
            </p>
          </div>
          <p className="proces-result__note">
            {verdict.note} {best > 0 ? `Meilleur score enregistré : ${best} / ${TOTAL}.` : ''}
          </p>
          <ol className="proces-recap">
            {procesQuestions.map((item, index) => {
              const given = answers[index] ?? null;
              const ok = given === item.answer;
              const masked = Boolean(item.spoiler) && !spoilers && given === null && !recapRevealed.includes(index);
              if (masked) {
                return (
                  <li key={item.id} className="is-ko is-masked">
                    <span className="proces-recap__mark" aria-hidden="true">
                      ?
                    </span>
                    <div>
                      <p className="proces-recap__q">Question {index + 1} passée — spoiler masqué.</p>
                      <p className="proces-recap__a">
                        Tu as préféré ne pas révéler cette question. Sa correction reste cachée.
                      </p>
                      <div className="proces-recap__links">
                        <button type="button" className="proces-link" onClick={() => revealRecap(index)}>
                          RÉVÉLER LA CORRECTION <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li
                  key={item.id}
                  className={ok ? 'is-ok' : 'is-ko'}
                  tabIndex={-1}
                  ref={(el) => {
                    recapItemRefs.current[index] = el;
                  }}
                >
                  <span className="proces-recap__mark" aria-hidden="true">
                    {ok ? '✓' : given === null ? '–' : '✕'}
                  </span>
                  <div>
                    <p className="proces-recap__q">
                      <span className="sr-only">
                        Question {index + 1}, {ok ? 'bonne réponse' : given === null ? 'sans réponse' : 'réponse incorrecte'} :{' '}
                      </span>
                      {item.question}
                    </p>
                    <p className="proces-recap__a">
                      {ok ? (
                        'Bonne réponse : '
                      ) : given === null ? (
                        'Sans réponse. La bonne réponse était : '
                      ) : (
                        <>Ta réponse : {item.options[given]}. La bonne réponse était : </>
                      )}
                      <b>{item.options[item.answer]}</b>
                    </p>
                    <p className="proces-recap__a">{item.explanation}</p>
                    <div className="proces-recap__links">
                      <SourceLink link={item.link} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="proces-result__actions">
            <button type="button" className="btn btn--red btn--sm" onClick={restart}>
              RECOMMENCER LE PROCÈS <span aria-hidden="true">↻</span>
            </button>
            <a className="btn btn--ghost btn--sm" href="#chronologie" onClick={() => audio.click()}>
              REVOIR LA CHRONOLOGIE
            </a>
          </div>
        </div>
      ) : (
        <div className="proces-card">
          <div className="proces-head">
            <span className="proces-count">
              QUESTION {String(step + 1).padStart(2, '0')} / {TOTAL}
            </span>
            <span className="proces-origin">{spoilerGate ? 'SOURCE MASQUÉE' : question.origin}</span>
            {question.spoiler && !spoilers ? <span className="proces-spoiler-flag">SPOILER</span> : null}
            <span className="proces-score" aria-live="polite">
              SCORE : {score} / {TOTAL}
            </span>
          </div>
          <div className="proces-bar" aria-hidden="true">
            {procesQuestions.map((item, index) => (
              <i
                key={item.id}
                className={
                  index < step || (index === step && !spoilerGate && answered) ? 'is-done' : index === step ? 'is-now' : ''
                }
              />
            ))}
          </div>
          {spoilerGate ? (
            <div className="proces-spoiler">
              <span className="kicker">SPOILER MASQUÉ</span>
              <h3 ref={gateRef} tabIndex={-1}>
                CETTE QUESTION RÉVÈLE UN ÉVÉNEMENT MAJEUR.
              </h3>
              <p>
                Sa réponse et sa correction dévoilent un passage que le guide garde masqué par défaut. Révèle-la pour
                l'afficher, ou passe-la : elle comptera comme sans réponse.
              </p>
              <div className="proces-spoiler__actions">
                <button type="button" className="btn btn--red btn--sm" onClick={revealQuestion}>
                  RÉVÉLER CETTE QUESTION <span aria-hidden="true">→</span>
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={skip}>
                  PASSER LA QUESTION <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 id="proces-question" className="proces-question" ref={questionRef} tabIndex={-1}>
                {question.question}
              </h3>
              <div className="proces-options" role="group" aria-labelledby="proces-question">
                {question.options.map((option, index) => {
                  const isAnswer = index === question.answer;
                  const state = !answered ? '' : isAnswer ? ' is-correct' : index === selected ? ' is-wrong' : ' is-dim';
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`proces-option${state}`}
                      disabled={answered}
                      onClick={() => choose(index)}
                    >
                      <span className="proces-option__key" aria-hidden="true">
                        {LETTERS[index]}
                      </span>
                      <span className="proces-option__text">{option}</span>
                      {answered && isAnswer ? (
                        <span className="proces-option__mark" aria-hidden="true">
                          ✓
                        </span>
                      ) : null}
                      {answered && index === selected && !isAnswer ? (
                        <span className="proces-option__mark" aria-hidden="true">
                          ✕
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <div className={`proces-feedback ${selected === question.answer ? 'is-good' : 'is-bad'}`} aria-live="polite">
                  <p className="proces-feedback__title" ref={feedbackRef} tabIndex={-1}>
                    {selected === question.answer
                      ? 'BONNE RÉPONSE.'
                      : `FAUX. LA BONNE RÉPONSE ÉTAIT : ${question.options[question.answer]}`}
                  </p>
                  <p>{question.explanation}</p>
                  <div className="proces-feedback__foot">
                    <SourceLink link={question.link} />
                    <button type="button" className="btn btn--red btn--sm" onClick={next}>
                      {step + 1 >= TOTAL ? 'VOIR LE SCORE' : 'QUESTION SUIVANTE'} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      )}
    </section>
  );
}
