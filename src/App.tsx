import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SectionNav } from './components/SectionNav';
import { PlaySection } from './components/PlaySection';
import { Arsenal } from './components/Arsenal';
import { Characters } from './components/Characters';
import { Layers } from './components/Layers';
import { Timeline } from './components/Timeline';
import { Dossiers } from './components/Dossiers';
import { Bestiary } from './components/Bestiary';
import { Glossary } from './components/Glossary';
import { StyleSection } from './components/StyleSection';
import { Secrets } from './components/Secrets';
import { Footer } from './components/Footer';
import { PlayTeaser } from './components/PlayTeaser';
import { audio } from './lib/audio';
import { readBool, UIContext, writeBool } from './lib/ui';

type Route = 'guide' | 'play';

function getRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return hash === 'play' ? 'play' : 'guide';
}

export default function App() {
  const [spoilers, setSpoilers] = useState(() => readBool('uk-spoilers', false));
  const [reduced, setReduced] = useState(() =>
    readBool('uk-reduced', typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
  const [sound, setSound] = useState(() => readBool('uk-sound', true));
  const [route, setRoute] = useState<Route>(() => getRoute());

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    writeBool('uk-spoilers', spoilers);
  }, [spoilers]);

  useEffect(() => {
    writeBool('uk-reduced', reduced);
    document.documentElement.classList.toggle('reduce-motion', reduced);
  }, [reduced]);

  useEffect(() => {
    writeBool('uk-sound', sound);
    audio.setEnabled(sound);
  }, [sound]);

  useEffect(() => {
    document.title =
      route === 'play'
        ? 'Section jeu — ULTRAKILL · THE DIVINE MACHINE'
        : "ULTRAKILL — THE DIVINE MACHINE · Un guide interactif de l'Enfer";
  }, [route]);

  useEffect(() => {
    if (route !== 'guide' || !window.location.hash || window.location.hash.startsWith('#/')) return;
    const id = window.location.hash.slice(1);
    let landedY = -1;
    // Land immediately (the global smooth scroll would crawl over 10 000 px on a fresh load),
    // then re-align once fonts and images settle — unless the reader already scrolled away.
    const align = () => {
      const el = document.getElementById(id);
      if (!el) return;
      if (landedY >= 0 && Math.abs(window.scrollY - landedY) > 6) return;
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
      landedY = window.scrollY;
    };
    const first = window.setTimeout(align, 60);
    const late = window.setTimeout(align, 1400);
    window.addEventListener('load', align);
    document.fonts?.ready.then(align).catch(() => {});
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(late);
      window.removeEventListener('load', align);
    };
  }, [route]);

  return (
    <UIContext.Provider value={{ spoilers, setSpoilers, reduced, setReduced, sound, setSound }}>
      <a className="skip-link" href="#guide-main">
        Aller au contenu
      </a>
      <Header />
      {route === 'play' ? (
        <PlayTeaser />
      ) : (
        <>
          <Hero />
          <div className="guide-shell">
            <SectionNav />
            <main id="guide-main" tabIndex={-1}>
              <PlaySection />
              <Arsenal />
              <Characters />
              <Layers />
              <Timeline />
              <Dossiers />
              <Bestiary />
              <Glossary />
              <StyleSection />
              <Secrets />
            </main>
          </div>
          <Footer />
        </>
      )}
    </UIContext.Provider>
  );
}
