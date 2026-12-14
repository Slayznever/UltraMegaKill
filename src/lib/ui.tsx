import { createContext, useContext } from 'react';

export interface UIState {
  spoilers: boolean;
  setSpoilers: (value: boolean) => void;
  reduced: boolean;
  setReduced: (value: boolean) => void;
  sound: boolean;
  setSound: (value: boolean) => void;
}

export const UIContext = createContext<UIState>({
  spoilers: false,
  setSpoilers: () => {},
  reduced: false,
  setReduced: () => {},
  sound: true,
  setSound: () => {},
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
