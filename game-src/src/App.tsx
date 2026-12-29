// Site vitrine + point de montage du jeu. Le bundle du jeu est chargé au clic sur JOUER.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Game } from './game/game';
import { GAME_VERSION } from './game/version';
import { ENEMY_ROSTER_STATS } from './game/enemyRoster';
import { ROOM_LAYOUT_COUNT } from './game/levels';

type View = 'home' | 'game';
type Section = 'jeu' | 'lore';

// Le jeu est aussi publié dans /game/ du site du guide. Dans ce cas, les liens
// de navigation renvoient vers le guide au lieu du mini-site autonome.
const MODULE_MODE = /\/game\/?$/.test(window.location.pathname);

function SectionNav({ section, onNavigate }: { section: Section; onNavigate: (s: Section) => void }): JSX.Element {
  return (
    <header className="nav">
      <a
        className="nav-brand"
        href="#jeu"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('jeu');
        }}
      >
        <span className="nav-mark">▚</span> BLOOD<span className="nav-accent">IS</span>FUEL
      </a>
      <nav className="nav-links" aria-label="Sections du site">
        <button
          type="button"
          className={section === 'jeu' ? 'nav-link active' : 'nav-link'}
          onClick={() => onNavigate('jeu')}
        >
          01 / JEU
        </button>
        <button
          type="button"
          className={section === 'lore' ? 'nav-link active' : 'nav-link'}
          onClick={() => onNavigate('lore')}
        >
          02 / LORE
        </button>
      </nav>
      <span className="nav-tag">PRELUDE // THE MOUTH OF HELL</span>
    </header>
  );
}

function Landing({ onPlay, onCoop }: { onPlay: () => void; onCoop: () => void }): JSX.Element {
  return (
    <div className="landing">
      <div className="landing-bg" aria-hidden="true">
        <div className="landing-glow" />
        <div className="landing-grid" />
        <div className="landing-drip" />
      </div>
      <div className="landing-inner">
        <p className="landing-kicker">SECTION 01 — UN FPS EN SOLO DANS TON NAVIGATEUR</p>
        <h1 className="landing-title">
          BLOOD
          <br />
          IS FUEL
        </h1>
        <p className="landing-sub">
          Descends dans la gueule de l’enfer. Le sang est ton carburant&nbsp;: touche, tue, bois.
          <br />
          Un hommage jouable, entièrement procédural, à la vitesse et à la brutalité.
        </p>
        <div className="landing-actions">
          <button type="button" className="btn btn-primary" onClick={onPlay}>
            ▶ JOUER
          </button>
          <button type="button" className="btn btn-ghost" onClick={onCoop}>
            ▶ JOUER EN COOP
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              if (MODULE_MODE) window.location.assign('../#arsenal');
              else document.getElementById('lore')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            VOIR LE LORE
          </button>
        </div>
        <ul className="landing-specs">
          <li>
            <b>6</b> FAMILLES D’ARMES
          </li>
          <li>
            <b>{ENEMY_ROSTER_STATS.total}</b> ESPÈCES · <b>{ROOM_LAYOUT_COUNT}</b> DISPOSITIONS
          </li>
          <li>
            <b>70</b> NIVEAUX · <b>7</b> CHAPITRES
          </li>
          <li>
            <b>47</b> SECRETS · <b>2</b> PHASES PAR BOSS
          </li>
        </ul>
      </div>
      <div className="landing-foot">
        <span>CLAQUIER + SOURIS</span>
        <span>VERSION {GAME_VERSION} — 60 FPS</span>
        <span>PAS D’ASSET ORIGINAL</span>
      </div>
    </div>
  );
}

function LoreStub(): JSX.Element {
  return (
    <section id="lore" className="lore">
      <div className="lore-inner">
        <p className="landing-kicker">SECTION 02</p>
        <h2 className="lore-title">LE LORE ARRIVE.</h2>
        <p className="lore-text">
          Les registres de la Compagnie Frigorifique n°9 sont en cours de déchiffrage. Cette section
          racontera la mine, la machine et ce qui respire au fond du puits.
        </p>
        <p className="lore-note">Section en préparation — seul le jeu est livré ici.</p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => document.getElementById('jeu')?.scrollIntoView({ behavior: 'smooth' })}
        >
          ← RETOUR AU JEU
        </button>
      </div>
    </section>
  );
}

function GameMount({
  onExit,
  onLore,
  onRestart,
  initialCoop,
}: {
  onExit: () => void;
  onLore: () => void;
  onRestart: () => void;
  initialCoop: boolean;
}): JSX.Element {
  const hostRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    let game: Game | null = null;
    const host = hostRef.current;
    if (!host) return;

    // Import dynamique : le lore (et la page d'accueil) restent légers.
    void import('./game/game')
      .then((mod) => {
        if (!alive) return;
        setLoading(false);
        try {
          game = new mod.Game(host, { onExit, onLore, onRestart, coop: initialCoop });
          game.start();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Erreur inconnue';
          setError(`Le jeu n’a pas pu démarrer. ${message}`);
        }
      })
      .catch(() => {
        if (!alive) return;
        setLoading(false);
        setError('Le moteur du jeu n’a pas pu être chargé. Vérifie ta connexion puis réessaie.');
      });

    return () => {
      alive = false;
      game?.dispose();
      game = null;
    };
  }, [onExit, onLore, onRestart, initialCoop]);

  return (
    <div className="game-shell">
      <div ref={hostRef} className="game-root" />
      {loading && <div className="game-loading">CHARGEMENT DU MOTEUR…</div>}
      {error && (
        <div className="game-error">
          <h2>IMPOSSIBLE DE JOUER</h2>
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={onExit}>
            RETOUR
          </button>
        </div>
      )}
    </div>
  );
}

export default function App(): JSX.Element {
  const [view, setView] = useState<View>('home');
  const [section, setSection] = useState<Section>('jeu');
  const [runId, setRunId] = useState(0);
  const [coopIntent, setCoopIntent] = useState(false);

  useEffect(() => {
    const jeu = document.getElementById('jeu');
    const lore = document.getElementById('lore');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id === 'lore' ? 'lore' : 'jeu');
        }
      },
      { threshold: 0.35 },
    );
    if (jeu) io.observe(jeu);
    if (lore) io.observe(lore);
    return () => io.disconnect();
  }, []);

  const navigate = useCallback((target: Section) => {
    if (MODULE_MODE && target === 'lore') {
      window.location.assign('../#arsenal');
      return;
    }
    if (target === 'lore') setView('home');
    setSection(target);
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const exitGame = useCallback(() => {
    if (MODULE_MODE) {
      window.location.assign('../');
      return;
    }
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goLore = useCallback(() => {
    if (MODULE_MODE) {
      window.location.assign('../#arsenal');
      return;
    }
    setView('home');
    setSection('lore');
    window.setTimeout(() => document.getElementById('lore')?.scrollIntoView({ behavior: 'smooth' }), 60);
  }, []);

  const restart = useCallback(() => setRunId((id) => id + 1), []);

  return (
    <div className={view === 'game' ? 'site site-playing' : 'site'}>
      <SectionNav section={section} onNavigate={navigate} />
      <main>
        <section id="jeu" className="jeu">
          {view === 'home' ? (
            <Landing onPlay={() => { setCoopIntent(false); setView('game'); }} onCoop={() => { setCoopIntent(true); setView('game'); }} />
          ) : (
            <GameMount
              key={runId}
              onExit={exitGame}
              onLore={goLore}
              onRestart={restart}
              initialCoop={coopIntent}
            />
          )}
        </section>
        <LoreStub />
      </main>
    </div>
  );
}
