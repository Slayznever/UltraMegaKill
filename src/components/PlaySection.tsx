import { gameFacts } from '../data/facts';
import { keybinds, loopSteps, moves, techniques } from '../data/play';
import { SectionHead, Skills, FlipCard } from './ui';

export function PlaySection() {
  return (
    <section id="jeu" className="guide-section" aria-labelledby="jeu-title">
      <SectionHead
        id="jeu"
        kicker="01 // COMMENT LE JEU SE JOUE"
        title={
          <>
            TUE. BOIS.
            <br />
            <span className="is-blood">DESCENDS.</span>
          </>
        }
        intro="ULTRAKILL est un jeu de tir où la survie est une récompense de l'agressivité. Tu n'as pas de trousse de soin, pas de couverture, pas de régénération passive. Tu as un bras, des armes, et des ennemis remplis de sang."
        tag="FAIT"
      />

      <div className="loop" aria-label="La boucle de jeu">
        {loopSteps.map((step, index) => (
          <div className="loop__step" key={step.n}>
            <span className="loop__num">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {index < loopSteps.length - 1 ? (
              <span className="loop__arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div className="play-split">
        <div>
          <h3 className="subhead">
            <span>LE MOUVEMENT</span>
            <span className="subhead__note">6 ACTIONS, RIEN DE PLUS</span>
          </h3>
          <div className="moves">
            {moves.map((move) => (
              <article className="move" key={move.id}>
                <div className="move__art" aria-hidden="true">
                  <svg viewBox="0 0 170 84">
                    <path d={move.path} className="move__track" />
                    <path d={move.path} className="move__pulse" />
                  </svg>
                </div>
                <div className="move__body">
                  <div className="move__top">
                    <h4>{move.name}</h4>
                    <kbd>{move.key}</kbd>
                  </div>
                  <p className="move__line">{move.line}</p>
                  <p className="move__detail">{move.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="keybinds" aria-label="Commandes de base">
          <h3 className="subhead">
            <span>COMMANDES</span>
            <span className="subhead__note">CLAVIER / SOURIS</span>
          </h3>
          <dl>
            {keybinds.map((bind) => (
              <div key={bind.keys}>
                <dt>
                  <kbd>{bind.keys}</kbd>
                </dt>
                <dd>{bind.action}</dd>
              </div>
            ))}
          </dl>
          <p className="keybinds__note">
            Le jeu se joue à la souris. Sur mobile, aucune commande tactile n'est prévue : cette archive ne remplace pas le jeu.
          </p>
        </aside>
      </div>

      <div className="tech-block">
        <h3 className="subhead">
          <span>TECHNIQUES AVANCÉES</span>
          <span className="subhead__note">LA DIFFICULTÉ EST UNE INDICATION</span>
        </h3>
        <div className="tech-grid">
          {techniques.map((tech) => (
            <article className="tech" key={tech.id}>
              <div className="tech__top">
                <span className="tech__index" aria-hidden="true">
                  ↳
                </span>
                <h4>{tech.name}</h4>
                <Skills value={tech.difficulty} label="Difficulté" />
              </div>
              <p className="tech__input">{tech.input}</p>
              <p className="tech__detail">{tech.detail}</p>
              <p className="tech__tip">
                <b>ASTUCE</b> {tech.tip}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="fact-strip">
        <h3 className="subhead">
          <span>CE QUE LE JEU NE DIT PAS</span>
          <span className="subhead__note">CARTES RETOURNABLES</span>
        </h3>
        <div className="fact-grid">
          {gameFacts.map((fact, index) => (
            <FlipCard key={fact.id} index={index + 1} front={fact.front} back={fact.back} tag={fact.tag} />
          ))}
        </div>
      </div>

      <aside className="play-bridge">
        <span className="kicker">LE JEU MAISON</span>
        <p>
          Ce guide décrit ULTRAKILL. Le bouton JOUER de ce site ouvre un FPS original, <b>Le Simulateur</b>, dont la
          campagne — l&apos;Abîme — ne fait pas partie du canon.{' '}
          <a href="#simulateur">
            CE QUE LE SIMULATEUR AJOUTE <span aria-hidden="true">→</span>
          </a>
        </p>
      </aside>
    </section>
  );
}
