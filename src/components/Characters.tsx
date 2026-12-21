import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { characterById, characterTypes, characters, graphNodes, relations } from '../data/characters';
import type { Character } from '../data/types';
import { audio } from '../lib/audio';
import { hashFor } from '../lib/deepLink';
import { useDeepLinkController } from '../lib/deepLinkController';
import { useBodyLock } from '../lib/ui';
import { CopyLink, CopyQuote, SectionHead, Spoiler } from './ui';
import { BossGallery } from './BossGallery';

const persoIds = characters.map((character) => character.id);

type OpenCharacter = (id: string, trigger?: HTMLElement | null) => void;

function CharacterArt({ character }: { character: Character }) {
  if (character.portrait) {
    return <img src={character.portrait} alt={`Portrait stylisé de ${character.name}`} loading="lazy" decoding="async" />;
  }
  const art = character.art ?? 'sigil';
  return (
    <svg className={`gen-art gen-art--${art}`} viewBox="0 0 300 380" aria-hidden="true">
      <defs>
        <radialGradient id={`glow-${character.id}`} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor={character.accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="380" fill="#070606" />
      <circle cx="150" cy="168" r="150" fill={`url(#glow-${character.id})`} />
      <g stroke={character.accent} fill="none" strokeWidth="1.1" opacity="0.85">
        {art === 'eye' || art === 'husk' ? (
          <>
            <path d="M40 168c40-58 180-58 220 0-40 58-180 58-220 0z" />
            <circle cx="150" cy="168" r="42" />
            <circle cx="150" cy="168" r="22" />
            <circle cx="150" cy="168" r="8" fill={character.accent} />
            <path d="M150 62v34M150 240v34M72 96l24 24M204 96l-24 24M72 240l24-24M204 240l-24-24" opacity="0.5" />
            {art === 'husk' ? <path d="M44 300c30-34 70-50 106-50s76 16 106 50" opacity="0.5" /> : null}
          </>
        ) : art === 'flesh' ? (
          <>
            <path d="M90 320c-40-36-44-96-18-138 26-42 82-60 120-40 38 20 58 70 42 112-14 38-58 66-144 66z" />
            <path d="M112 154c22 20 58 20 78 0M104 196c26 22 68 22 94-4M124 246c18 12 44 12 60-2" opacity="0.7" />
            <circle cx="126" cy="180" r="5" fill={character.accent} />
            <circle cx="180" cy="198" r="4" fill={character.accent} />
            <path d="M60 320c32-8 64-8 96 0" opacity="0.4" />
          </>
        ) : art === 'humanity' ? (
          <>
            <circle cx="150" cy="120" r="62" />
            <path d="M150 40v-18M150 200v18M58 120H40M242 120h18M86 56l-12-12M214 56l12-12M86 184l-12 12M214 184l12 12" opacity="0.5" />
            <path d="M120 300v-64c0-26 60-26 60 0v64M128 236h44" opacity="0.8" />
            <path d="M110 330h80" opacity="0.5" />
          </>
        ) : (
          <>
            <path d="M150 50l82 34v78c0 60-38 100-82 124-44-24-82-64-82-124v-78z" />
            <path d="M150 92v150M112 146h76M150 92l38 54-38 54-38-54 38-54z" opacity="0.8" />
            <circle cx="150" cy="146" r="6" fill={character.accent} />
            <path d="M60 300h180" opacity="0.4" />
          </>
        )}
      </g>
      <text x="150" y="364" textAnchor="middle" fill={character.accent} fontFamily="Share Tech Mono, monospace" fontSize="9" letterSpacing="4">
        {character.type.toUpperCase()}
      </text>
    </svg>
  );
}

function RelationGraph({ onOpen }: { onOpen: OpenCharacter }) {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const visibleRelations = relations.filter(
    (rel) => graphNodes.some((n) => n.id === rel.from) && graphNodes.some((n) => n.id === rel.to)
  );
  const connected = useMemo(() => {
    if (!activeNode) return new Set<string>();
    const set = new Set<string>([activeNode]);
    visibleRelations.forEach((r) => {
      if (r.from === activeNode) set.add(r.to);
      if (r.to === activeNode) set.add(r.from);
    });
    return set;
  }, [activeNode, visibleRelations]);

  return (
    <div className="relations">
      <div className="relations__chart" role="group" aria-label="Graphe des relations principales">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {visibleRelations.map((rel) => {
            const from = graphNodes.find((n) => n.id === rel.from)!;
            const to = graphNodes.find((n) => n.id === rel.to)!;
            const lit = activeNode && (connected.has(rel.from) && connected.has(rel.to));
            return (
              <line
                key={`${rel.from}-${rel.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                className={lit ? 'is-lit' : activeNode ? 'is-dim' : ''}
              />
            );
          })}
        </svg>
        {graphNodes.map((node) => {
          const c = characterById(node.id);
          if (!c) return null;
          return (
            <button
              key={node.id}
              type="button"
              className={`relation-node${activeNode === node.id ? ' is-active' : ''}${activeNode && !connected.has(node.id) ? ' is-dim' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%`, borderColor: c.accent }}
              onMouseEnter={() => setActiveNode(node.id)}
              onMouseLeave={() => setActiveNode(null)}
              onFocus={() => setActiveNode(node.id)}
              onBlur={() => setActiveNode(null)}
              onClick={(event) => onOpen(node.id, event.currentTarget)}
              aria-label={`Ouvrir la fiche de ${c.name}`}
            >
              <span aria-hidden="true" />
              {c.name}
            </button>
          );
        })}
      </div>
      <ul className="relations__list">
        {visibleRelations.map((rel) => (
          <li key={`${rel.from}-${rel.to}`}>
            <button type="button" onClick={(event) => onOpen(rel.from, event.currentTarget)}>
              {characterById(rel.from)?.name}
            </button>
            <span>{rel.label}</span>
            <button type="button" onClick={(event) => onOpen(rel.to, event.currentTarget)}>
              {characterById(rel.to)?.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Dossier({
  character,
  onClose,
  onNavigate,
  onOpen,
}: {
  character: Character;
  onClose: () => void;
  onNavigate: (dir: number) => void;
  onOpen: OpenCharacter;
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const items = Array.from(
          panel.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate]);

  return (
    <div className="dossier" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dossier__panel" role="dialog" aria-modal="true" aria-labelledby="dossier-title" ref={panelRef}>
        <button ref={closeRef} type="button" className="dossier__close" onClick={onClose} aria-label="Fermer la fiche">
          ✕
        </button>
        <div className="dossier__hero">
          <CharacterArt character={character} />
          <div className="dossier__veil" />
          <div className="dossier__heading">
            <span className="dossier__type">
              {character.type} <i aria-hidden="true">/</i> <span className={`status status--${character.statusKind}`}>{character.status}</span>
            </span>
            <h3 id="dossier-title">{character.name}</h3>
            <p>{character.role}</p>
          </div>
        </div>
        <div className="dossier__body">
          <div className="dossier__main">
            <blockquote className="dossier__quote">
              <p>{character.quote}</p>
              <footer>
                <cite>{character.quoteSource}</cite>
                <CopyQuote text={character.quote} />
              </footer>
            </blockquote>
            <p className="dossier__summary">
              {character.spoiler ? <Spoiler>{character.summary}</Spoiler> : character.summary}
            </p>
            {character.history.map((paragraph) => (
              <p key={paragraph.slice(0, 34)}>{paragraph}</p>
            ))}
          </div>
          <aside className="dossier__side">
            <h4>LIENS</h4>
            <ul>
              {character.links.map((link) => {
                const target = characterById(link.to);
                return (
                  <li key={link.to}>
                    <button type="button" onClick={(event) => onOpen(link.to, event.currentTarget)}>
                      <span>{target?.name ?? link.to}</span>
                      <small>{link.label}</small>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="dossier__nav">
              <button type="button" onClick={() => onNavigate(-1)} aria-label="Personnage précédent">←</button>
              <span>FLÈCHES / ÉCHAP</span>
              <button type="button" onClick={() => onNavigate(1)} aria-label="Personnage suivant">→</button>
            </div>
            <CopyLink hash={hashFor('perso', character.id)} className="btn btn--ghost btn--sm dossier__copy" />
          </aside>
        </div>
      </div>
    </div>
  );
}

export function Characters() {
  const [filter, setFilter] = useState<(typeof characterTypes)[number]>('Tous');
  const rosterRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const filtered = useMemo(
    () => characters.filter((c) => filter === 'Tous' || c.type === filter),
    [filter]
  );
  const sheet = useDeepLinkController({
    prefix: 'perso',
    ids: persoIds,
    // A boss URL is replaced, never restored: the boss sheet closes when the character sheet opens.
    noRestore: ['perso', 'boss'],
    getCard: (id) => rosterRef.current?.querySelector<HTMLButtonElement>(`.char-card--${id}`) ?? null,
    onUrlSelect: (_id, { initial }) => {
      // A deep link always shows the full roster, and brings the character section under the sheet.
      setFilter('Tous');
      if (initial) return;
      window.requestAnimationFrame(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    },
  });
  const openId = sheet.id;
  const openCharacter = openId ? characterById(openId) : null;

  const open = useCallback<OpenCharacter>(
    (id, trigger) => {
      sheet.open(id, trigger);
      audio.click();
    },
    [sheet.open]
  );

  const navigate = useCallback(
    (dir: number) => {
      if (!openId) return;
      const list = filtered.length ? filtered : characters;
      const index = Math.max(0, list.findIndex((c) => c.id === openId));
      const next = list[(index + dir + list.length) % list.length];
      if (!next || next.id === openId) return;
      sheet.show(next.id);
      audio.click();
    },
    [openId, filtered, sheet.show]
  );

  useBodyLock(Boolean(openId));

  return (
    <section id="personnages" className="guide-section" aria-labelledby="personnages-title" ref={sectionRef}>
      <SectionHead
        id="personnages"
        kicker="04 // LES PERSONNAGES"
        title={
          <>
            LES DAMNÉS
            <br />
            <span className="is-blood">ET LES DIVINS.</span>
          </>
        }
        intro="Machines, anges, rois, démons. Tous ont une fonction, une histoire et une mauvaise décision à assumer. Filtre, ouvre une fiche, suis les liens."
        tag="FAIT"
      />

      <div className="roster-toolbar">
        <div className="filters" role="group" aria-label="Filtrer les personnages">
          {characterTypes.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={filter === type}
              className={filter === type ? 'is-active' : ''}
              onClick={() => {
                setFilter(type);
                audio.click();
              }}
            >
              {type}
              <span>{type === 'Tous' ? characters.length : characters.filter((c) => c.type === type).length}</span>
            </button>
          ))}
        </div>
        <p className="roster-count" aria-live="polite">
          {filtered.length} FICHE{filtered.length > 1 ? 'S' : ''} AFFICHÉE{filtered.length > 1 ? 'S' : ''}
        </p>
      </div>

      <div className="roster" ref={rosterRef}>
        {filtered.map((character, index) => (
          <button
            key={character.id}
            type="button"
            className={`char-card char-card--${character.id}${openId === character.id ? ' is-open' : ''}`}
            onClick={(event) => open(character.id, event.currentTarget)}
            data-open-char={character.id}
            aria-haspopup="dialog"
            aria-label={`Ouvrir la fiche de ${character.name}`}
          >
            <span className="char-card__media">
              <CharacterArt character={character} />
              <span className="char-card__scan" aria-hidden="true" />
            </span>
            <span className="char-card__top">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{character.type}</span>
            </span>
            <span className="char-card__body">
              <span className={`status-dot status-dot--${character.statusKind}`} aria-hidden="true" />
              <span className="char-card__name">{character.name}</span>
              <span className="char-card__role">{character.role}</span>
              <span className="char-card__open">OUVRIR LE DOSSIER ↗</span>
            </span>
          </button>
        ))}
      </div>

      <BossGallery onOpen={open} />

      <div className="relation-block">
        <div className="relation-block__head">
          <h3 className="subhead">
            <span>GRAPHE DE RELATIONS</span>
            <span className="subhead__note">SURVOL / TABULATION</span>
          </h3>
          <p>Six nœuds. Des rivalités, des meurtres et une série de décisions qui ont détruit le Ciel.</p>
        </div>
        <RelationGraph onOpen={open} />
      </div>

      {openCharacter ? (
        <Dossier
          key={openCharacter.id}
          character={openCharacter}
          onClose={sheet.close}
          onNavigate={navigate}
          onOpen={open}
        />
      ) : null}
    </section>
  );
}
