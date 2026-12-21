import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { ClassTag } from '../data/types';
import { useUI } from '../lib/ui';

export function Tag({ value }: { value: ClassTag }) {
  const kind =
    value === 'FAIT' ? 'fact' : value === 'INTERPRÉTATION' ? 'read' : value === 'THÉORIE' ? 'theory' : 'soon';
  return (
    <span className={`tag tag--${kind}`}>
      <i aria-hidden="true" />
      {value}
    </span>
  );
}

export function Spoiler({ children }: { children: ReactNode }) {
  const { spoilers } = useUI();
  return (
    <span className={`spoiler-text${spoilers ? ' is-open' : ''}`}>
      {!spoilers ? (
        <span className="sr-only">Révélation masquée. Active le réglage SPOILERS dans l'en-tête pour l'afficher.</span>
      ) : null}
      <span aria-hidden={!spoilers}>{children}</span>
    </span>
  );
}

export function SectionHead({
  id,
  kicker,
  title,
  intro,
  tag,
}: {
  id: string;
  kicker: string;
  title: ReactNode;
  intro: string;
  tag?: ClassTag;
}) {
  return (
    <header className="section-head">
      <div className="section-head__meta">
        <span className="kicker">{kicker}</span>
        {tag ? <Tag value={tag} /> : null}
      </div>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{intro}</p>
    </header>
  );
}

export function Skills({ value, label }: { value: number; label: string }) {
  return (
    <span className="skills" aria-label={`${label} : ${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? 'is-on' : ''} aria-hidden="true">
          ☠
        </span>
      ))}
    </span>
  );
}

export function FlipCard({
  front,
  back,
  tag,
  spoiler,
  index,
}: {
  front: string;
  back: string;
  tag: string;
  spoiler?: boolean;
  index?: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const id = useId();
  return (
    <button
      type="button"
      className={`flip${flipped ? ' is-flipped' : ''}`}
      aria-expanded={flipped}
      aria-controls={id}
      onClick={() => setFlipped((v) => !v)}
    >
      <span className="flip__inner">
        <span className="flip__face flip__front" aria-hidden={flipped}>
          {index ? <span className="flip__num" aria-hidden="true">{String(index).padStart(2, '0')}</span> : null}
          <span className="flip__tag">{tag}</span>
          <span className="flip__q">{front}</span>
          <span className="flip__hint">RETOURNER ↻</span>
        </span>
        <span className="flip__face flip__back" id={id} aria-hidden={!flipped}>
          {index ? <span className="flip__num" aria-hidden="true">{String(index).padStart(2, '0')}</span> : null}
          <span className="flip__tag">{tag}</span>
          <span className="flip__a">
            {spoiler ? <Spoiler>{back}</Spoiler> : back}
          </span>
        </span>
      </span>
    </button>
  );
}

export function CopyQuote({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => {
    setCopied(false);
    return () => window.clearTimeout(timer.current);
  }, [text]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
      {copied ? 'COPIÉ' : 'COPIER'}
    </button>
  );
}

export function CopyLink({ hash, className = 'btn btn--ghost btn--sm' }: { hash: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => {
    setCopied(false);
    return () => window.clearTimeout(timer.current);
  }, [hash]);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}${hash}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement('textarea');
      area.value = url;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {copied ? 'LIEN COPIÉ ✓' : 'COPIER LE LIEN'}
    </button>
  );
}

export function DossierNote({ children }: { children: ReactNode }) {
  return (
    <p className="source-note">
      <span aria-hidden="true">▸</span> {children}
    </p>
  );
}
