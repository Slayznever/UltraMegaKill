import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { hashFor, parseHashId, replaceHash } from './deepLink';

export type DeepLinkKind = 'sheet' | 'section';

export interface DeepLinkSelectInfo {
  /** True for the first application on mount: the URL was already set when the page loaded. */
  initial: boolean;
  /** True when a hashchange names the target that is already active. */
  same: boolean;
}

export interface DeepLinkOptions {
  /** URL prefix: `perso` for `#perso-<id>`, `boss` for `#boss-<id>`, `dossier` for `#dossier-<id>`. */
  prefix: string;
  /** Valid ids in this namespace. A hash with an unknown or malformed id is ignored. */
  ids: readonly string[];
  /**
   * `sheet`: modal or overlay that opens and closes. A UI close restores the hash and returns
   * focus; a hash that no longer names this sheet closes it quietly.
   * `section`: in-page panel that is always present. The URL only selects the active id.
   */
  kind?: DeepLinkKind;
  /** Section kind: id to select when the URL names no valid target (for example the last read dossier). */
  fallbackId?: string;
  /** Sheet kind: prefixes whose hashes are never restored on close (a sheet opened over another). */
  noRestore?: readonly string[];
  /** Called when the URL selects an id: once on mount if the URL names one, then on each hashchange. */
  onUrlSelect?: (id: string, info: DeepLinkSelectInfo) => void;
  /** Sheet kind: element to bring into view and focus after a URL-opened sheet closes. */
  getCard?: (id: string) => HTMLElement | null;
}

export interface DeepLinkController {
  /** Active id, or null. */
  id: string | null;
  /** Sheet kind, user gesture: open from a trigger, remember the hash to restore, and write the URL. */
  open: (id: string, trigger?: HTMLElement | null) => void;
  /**
   * Replace the active id in place and rewrite the URL (arrows, tabs). Does not call
   * `onUrlSelect`: the caller already owns the local gesture feedback.
   */
  show: (id: string) => void;
  /** Sheet kind, user close (button, Escape, backdrop): reset state, restore the hash, return focus. */
  close: () => void;
  /** Sheet kind: close without touching URL or focus, because another target already owns them. */
  dismiss: () => void;
}

function resolveHash(hash: string, prefix: string, ids: readonly string[]): string | null {
  const id = parseHashId(hash, prefix);
  return id && ids.includes(id) ? id : null;
}

/**
 * One deep-link controller for the three URL-addressable targets of the guide:
 * character sheets (`#perso-<id>`), boss sheets (`#boss-<id>`) and dossier tabs (`#dossier-<id>`).
 * It owns the URL read/write, the initial state, the single `hashchange` listener, the
 * invalid-hash policy, the previous-hash restore and the focus return on close.
 * Components only project the id and declare their DOM hooks (`getCard`, `onUrlSelect`).
 */
export function useDeepLinkController(options: DeepLinkOptions): DeepLinkController {
  const cfgRef = useRef(options);
  cfgRef.current = options;

  const initialRef = useRef<{ id: string | null; fromUrl: boolean } | null>(null);
  if (initialRef.current === null) {
    const cfg = cfgRef.current;
    const fromUrl = resolveHash(window.location.hash, cfg.prefix, cfg.ids);
    const id = fromUrl ?? (cfg.kind === 'section' ? (cfg.fallbackId ?? null) : null);
    initialRef.current = { id, fromUrl: fromUrl !== null };
  }
  const [id, setId] = useState<string | null>(initialRef.current.id);
  const idRef = useRef(id);
  const triggerRef = useRef<HTMLElement | null>(null);
  const prevHashRef = useRef('');
  // A sheet opened by the URL (load or hashchange) must land on its card when it closes.
  const deepLinkRef = useRef(initialRef.current.fromUrl && (cfgRef.current.kind ?? 'sheet') === 'sheet');

  const dismiss = useCallback(() => {
    triggerRef.current = null;
    prevHashRef.current = '';
    deepLinkRef.current = false;
    idRef.current = null;
    setId(null);
  }, []);

  const close = useCallback(() => {
    const cfg = cfgRef.current;
    if ((cfg.kind ?? 'sheet') !== 'sheet') return;
    const closedId = idRef.current;
    if (!closedId) return;
    const wasDeepLink = deepLinkRef.current;
    const trigger = triggerRef.current;
    const restore = prevHashRef.current;
    dismiss();
    // Rewrite the hash only while it still names a target of this sheet.
    if (resolveHash(window.location.hash, cfg.prefix, cfg.ids)) replaceHash(restore);
    if (trigger?.isConnected) {
      trigger.focus();
      return;
    }
    if (wasDeepLink) {
      const card = cfg.getCard?.(closedId);
      if (card) {
        window.requestAnimationFrame(() => {
          card.scrollIntoView({ behavior: 'instant', block: 'center' });
          card.focus({ preventScroll: true });
        });
      }
    }
  }, [dismiss]);

  /** Adopt an id and write its hash, without going through the hashchange listener. */
  const apply = useCallback((nextId: string) => {
    replaceHash(hashFor(cfgRef.current.prefix, nextId));
    idRef.current = nextId;
    setId(nextId);
  }, []);

  const open = useCallback(
    (nextId: string, trigger?: HTMLElement | null) => {
      const cfg = cfgRef.current;
      if (!cfg.ids.includes(nextId)) return;
      // Only a fresh open remembers a hash to restore and a trigger to focus; links and arrows keep them.
      if (!idRef.current) {
        triggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
        const current = window.location.hash;
        const blocked = (cfg.noRestore ?? []).some((prefix) => current.startsWith(`#${prefix}-`));
        prevHashRef.current = blocked ? '' : current;
        deepLinkRef.current = false;
      }
      apply(nextId);
    },
    [apply],
  );

  const show = useCallback(
    (nextId: string) => {
      if (!cfgRef.current.ids.includes(nextId)) return;
      apply(nextId);
    },
    [apply],
  );

  useEffect(() => {
    const initial = initialRef.current;
    // A URL present at load selects its target; onUrlSelect projects it and lands the page.
    if (initial?.fromUrl && initial.id) cfgRef.current.onUrlSelect?.(initial.id, { initial: true, same: false });

    const onHash = () => {
      const { prefix, ids, kind = 'sheet', onUrlSelect } = cfgRef.current;
      const next = resolveHash(window.location.hash, prefix, ids);
      if (kind === 'section') {
        if (!next) return; // foreign or malformed hash: the panel keeps its state
        const same = next === idRef.current;
        if (!same) {
          idRef.current = next;
          setId(next);
        }
        onUrlSelect?.(next, { initial: false, same });
        return;
      }
      if (next) {
        if (next === idRef.current) return;
        triggerRef.current = null;
        prevHashRef.current = '';
        deepLinkRef.current = true;
        onUrlSelect?.(next, { initial: false, same: false });
        idRef.current = next;
        setId(next);
        return;
      }
      // Any hash that no longer resolves to a target of this sheet (#dossier-…, #perso-…, a section,
      // a malformed id, an empty hash) closes the open sheet quietly: the new URL owns scroll and focus.
      if (idRef.current) dismiss();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [dismiss]);

  return useMemo(() => ({ id, open, show, close, dismiss }), [id, open, show, close, dismiss]);
}
