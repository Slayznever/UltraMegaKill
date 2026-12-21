import { createContext, useContext, useEffect } from 'react';

export type ReadingSize = 0 | 1 | 2;

export interface UIState {
  spoilers: boolean;
  setSpoilers: (value: boolean) => void;
  reduced: boolean;
  setReduced: (value: boolean) => void;
  sound: boolean;
  setSound: (value: boolean) => void;
  reading: boolean;
  setReading: (value: boolean) => void;
  readingSize: ReadingSize;
  setReadingSize: (value: ReadingSize) => void;
  /** Ouvre la recherche globale du guide, éventuellement préremplie avec une requête. */
  openSearch: (query?: string) => void;
}

export const UIContext = createContext<UIState>({
  spoilers: false,
  setSpoilers: () => {},
  reduced: false,
  setReduced: () => {},
  sound: true,
  setSound: () => {},
  reading: false,
  setReading: () => {},
  readingSize: 0,
  setReadingSize: () => {},
  openSearch: () => {},
});

export const useUI = () => useContext(UIContext);

export function readBool(key: string, fallback: boolean): boolean {
  try {
    const value = window.localStorage.getItem(key);
    if (value === '1') return true;
    if (value === '0') return false;
  } catch {
    /* storage blocked */
  }
  return fallback;
}

export function writeBool(key: string, value: boolean) {
  try {
    window.localStorage.setItem(key, value ? '1' : '0');
  } catch {
    /* storage blocked */
  }
}

export function readInt(key: string, fallback: number, min: number, max: number): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) {
      const value = Number(raw);
      if (Number.isInteger(value) && value >= min && value <= max) return value;
    }
  } catch {
    /* storage blocked */
  }
  return fallback;
}

export function writeInt(key: string, value: number) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    /* storage blocked */
  }
}

let bodyLocks = 0;

/** Shared scroll lock: safe when a dialog opens another dialog. */
export function useBodyLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    bodyLocks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      bodyLocks = Math.max(0, bodyLocks - 1);
      if (bodyLocks === 0) document.body.style.overflow = '';
    };
  }, [active]);
}
