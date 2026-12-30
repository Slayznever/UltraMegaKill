import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SectionNav } from './components/SectionNav';
import { StartHere } from './components/StartHere';
import { PlaySection } from './components/PlaySection';
import { GameV137Section } from './components/GameV137Section';
import { GameV145Section } from './components/GameV145Section';
import { GameV166Section } from './components/GameV166Section';
import { GameV189Section } from './components/GameV189Section';
import { GameV190Section } from './components/GameV190Section';
import { GameV191Section } from './components/GameV191Section';
import { GameV196Section } from './components/GameV196Section';
import { GameV195Section } from './components/GameV195Section';
import { GameV194Section } from './components/GameV194Section';
import { GameV193Section } from './components/GameV193Section';
import { GameV192Section } from './components/GameV192Section';
import { GameV188Section } from './components/GameV188Section';
import { GameV187Section } from './components/GameV187Section';
import { GameV186Section } from './components/GameV186Section';
import { GameV185Section } from './components/GameV185Section';
import { GameV184Section } from './components/GameV184Section';
import { GameV183Section } from './components/GameV183Section';
import { GameV182Section } from './components/GameV182Section';
import { GameV181Section } from './components/GameV181Section';
import { GameV180Section } from './components/GameV180Section';
import { GameV179Section } from './components/GameV179Section';
import { GameV178Section } from './components/GameV178Section';
import { GameV177Section } from './components/GameV177Section';
import { GameV176Section } from './components/GameV176Section';
import { GameV175Section } from './components/GameV175Section';
import { GameV174Section } from './components/GameV174Section';
import { GameV173Section } from './components/GameV173Section';
import { GameV172Section } from './components/GameV172Section';
import { GameV171Section } from './components/GameV171Section';
import { GameV170Section } from './components/GameV170Section';
import { GameV169Section } from './components/GameV169Section';
import { GameV168Section } from './components/GameV168Section';
import { GameV167Section } from './components/GameV167Section';
import { GameV165Section } from './components/GameV165Section';
import { GameV164Section } from './components/GameV164Section';
import { GameV163Section } from './components/GameV163Section';
import { GameV162Section } from './components/GameV162Section';
import { GameV161Section } from './components/GameV161Section';
import { GameV160Section } from './components/GameV160Section';
import { GameV159Section } from './components/GameV159Section';
import { GameV158Section } from './components/GameV158Section';
import { GameV157Section } from './components/GameV157Section';
import { GameV156Section } from './components/GameV156Section';
import { GameV155Section } from './components/GameV155Section';
import { GameV154Section } from './components/GameV154Section';
import { GameV153Section } from './components/GameV153Section';
import { GameV152Section } from './components/GameV152Section';
import { GameV151Section } from './components/GameV151Section';
import { GameV150Section } from './components/GameV150Section';
import { GameV149Section } from './components/GameV149Section';
import { GameV148Section } from './components/GameV148Section';
import { GameV147Section } from './components/GameV147Section';
import { GameV146Section } from './components/GameV146Section';
import { GameV144Section } from './components/GameV144Section';
import { GameV143Section } from './components/GameV143Section';
import { GameV142Section } from './components/GameV142Section';
import { GameV141Section } from './components/GameV141Section';
import { GameV140Section } from './components/GameV140Section';
import { GameV139Section } from './components/GameV139Section';
import { GameV138Section } from './components/GameV138Section';
import { SimulatorSection } from './components/SimulatorSection';
import { Arsenal } from './components/Arsenal';
import { Characters } from './components/Characters';
import { Layers } from './components/Layers';
import { Timeline } from './components/Timeline';
import { Dossiers } from './components/Dossiers';
import { Bestiary } from './components/Bestiary';
import { GameSpeciesLevels } from './components/GameSpeciesLevels';
import { GameRoomBossIndex } from './components/GameRoomBossIndex';
import { GameLayoutIndex } from './components/GameLayoutIndex';
import { GameComparateur } from './components/GameComparateur';
import { GameAttacks } from './components/GameAttacks';
import { GameChapitres3D } from './components/GameChapitres3D';
import { GameEspecesChapitres } from './components/GameEspecesChapitres';
import { GameFamilles } from './components/GameFamilles';
import { Glossary } from './components/Glossary';
import { StyleSection } from './components/StyleSection';
import { Secrets } from './components/Secrets';
import { Proces } from './components/Proces';
import { GameHuntBook } from './components/GameHuntBook';
import { GameArenaReference } from './components/GameArenaReference';
import { GameStyleSection } from './components/GameStyleSection';
import { GameSanctuary } from './components/GameSanctuary';
import { GameMirrorSection } from './components/GameMirrorSection';
import { GameCoopSection } from './components/GameCoopSection';
import { Footer } from './components/Footer';
import { PlayTeaser } from './components/PlayTeaser';
import { ToTop } from './components/ToTop';
import { Tour } from './components/Tour';
import { Search } from './components/Search';
import { audio } from './lib/audio';
import { landOn } from './lib/deepLink';
import { useSectionReveal } from './lib/reveal';
import { readBool, readInt, UIContext, writeBool, writeInt, type ReadingSize } from './lib/ui';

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
  const [reading, setReading] = useState(() => readBool('uk-reading', false));
  const [readingSize, setReadingSize] = useState<ReadingSize>(() => readInt('uk-reading-size', 0, 0, 2) as ReadingSize);
  const [tour, setTour] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [route, setRoute] = useState<Route>(() => getRoute());
  const startTour = useCallback(() => setTour(true), []);
  const endTour = useCallback(() => setTour(false), []);
  const openSearch = useCallback((query?: string) => {
    setSearchQuery(typeof query === 'string' ? query : '');
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  useSectionReveal(route);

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
    writeBool('uk-reading', reading);
    document.documentElement.classList.toggle('reading', reading);
  }, [reading]);

  useEffect(() => {
    writeInt('uk-reading-size', readingSize);
    document.documentElement.dataset.readingSize = String(readingSize);
  }, [readingSize]);

  useEffect(() => {
    if (route !== 'guide') setTour(false);
  }, [route]);

  useEffect(() => {
    document.title =
      route === 'play'
        ? 'Section jeu — ULTRAKILL · THE DIVINE MACHINE'
        : "ULTRAKILL — THE DIVINE MACHINE · Un guide interactif de l'Enfer";
  }, [route]);

  useEffect(() => {
    if (route !== 'guide') return;
    let landing: (() => void) | null = null;
    let timer = 0;
    // Same-page anchors (#design-*, #attaque-*…) land at once instead of crawling through a smooth scroll
    // over a hundred thousand pixels; late images and fonts are re-aligned by landOn.
    const land = () => {
      const hash = window.location.hash;
      if (!hash || hash.startsWith('#/')) return;
      const id = decodeURIComponent(hash.slice(1));
      landing?.();
      window.clearTimeout(timer);
      // One tick for the client-rendered targets to exist, then land at once and re-align on load/fonts.
      timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (!target) return;
        landing = landOn(() => document.getElementById(id));
        // A route change does not move the sequential focus start: hand focus to the landed section.
        if (target && document.activeElement === document.body) {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      }, 60);
    };
    land();
    window.addEventListener('hashchange', land);
    return () => {
      window.removeEventListener('hashchange', land);
      window.clearTimeout(timer);
      landing?.();
    };
  }, [route]);

  return (
    <UIContext.Provider
      value={{ spoilers, setSpoilers, reduced, setReduced, sound, setSound, reading, setReading, readingSize, setReadingSize, openSearch }}
    >
      <a className="skip-link" href="#guide-main">
        Aller au contenu
      </a>
      <Header onOpenSearch={openSearch} />
      <Search
        open={searchOpen}
        onOpen={() => openSearch()}
        onClose={closeSearch}
        initialQuery={searchQuery}
      />
      {route === 'play' ? (
        <PlayTeaser />
      ) : (
        <>
          <Hero onStartTour={startTour} />
          <div className="guide-shell">
            <SectionNav />
            <main id="guide-main" tabIndex={-1}>
              <StartHere onStartTour={startTour} />
              <PlaySection />
              <GameV196Section />
              <GameV195Section />
              <GameV194Section />
              <GameV193Section />
              <GameV192Section />
              <GameV191Section />
              <GameV190Section />
              <GameV189Section />
              <GameV188Section />
              <GameV187Section />
              <GameV186Section />
              <GameV185Section />
              <GameV184Section />
              <GameV183Section />
              <GameV182Section />
              <GameV181Section />
              <GameV180Section />
              <GameV179Section />
              <GameV178Section />
              <GameV177Section />
              <GameV176Section />
              <GameV175Section />
              <GameV174Section />
              <GameV173Section />
              <GameV172Section />
              <GameV171Section />
              <GameV170Section />
              <GameV169Section />
              <GameV168Section />
              <GameV167Section />
              <GameV166Section />
              <GameV165Section />
              <GameV164Section />
              <GameV163Section />
              <GameV162Section />
              <GameV161Section />
              <GameV160Section />
              <GameV159Section />
              <GameV158Section />
              <GameV157Section />
              <GameV156Section />
              <GameV155Section />
              <GameV154Section />
              <GameV153Section />
              <GameV152Section />
              <GameV151Section />
              <GameV150Section />
              <GameV149Section />
              <GameV148Section />
              <GameV147Section />
              <GameV146Section />
              <GameV145Section />
              <GameV144Section />
              <GameV143Section />
              <GameV142Section />
              <GameV141Section />
              <GameV140Section />
              <GameV139Section />
              <GameV138Section />
              <GameV137Section />
              <SimulatorSection />
              <Arsenal />
              <Characters />
              <Layers />
              <Timeline />
              <Dossiers />
              <Bestiary />
              <GameSpeciesLevels />
              <GameRoomBossIndex />
              <GameLayoutIndex />
              <GameComparateur />
              <GameAttacks />
              <GameChapitres3D />
              <GameEspecesChapitres />
              <GameFamilles />
              <Glossary />
              <StyleSection />
              <Secrets />
              <Proces />
              <GameHuntBook />
              <GameArenaReference />
              <GameStyleSection />
              <GameSanctuary />
              <GameMirrorSection />
              <GameCoopSection />
            </main>
          </div>
          <Footer />
          <ToTop />
          {tour ? <Tour onClose={endTour} /> : null}
        </>
      )}
    </UIContext.Provider>
  );
}
