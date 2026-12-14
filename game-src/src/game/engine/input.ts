// Entrées clavier / souris, verrouillage du pointeur et remappage des touches.

import type { ActionName, Settings } from '../settings';

export class Input {
  readonly down = new Set<string>();
  private prev = new Set<string>();
  mouseDX = 0;
  mouseDY = 0;
  wheel = 0;
  fireDown = false;
  altDown = false;
  firePressed = false;
  altPressed = false;
  locked = false;
  onLockChange: ((locked: boolean) => void) | null = null;
  onKeyDown: ((code: string, event: KeyboardEvent) => void) | null = null;

  private settings: Settings;
  private canvas: HTMLCanvasElement | null = null;
  private disposers: Array<() => void> = [];

  constructor(settings: Settings) {
    this.settings = settings;
    this.bind();
  }

  setSettings(settings: Settings): void {
    this.settings = settings;
  }

  private bind(): void {
    const onKey = (e: KeyboardEvent): void => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      if (!this.down.has(e.code)) this.onKeyDown?.(e.code, e);
      this.down.add(e.code);
    };
    const onKeyUp = (e: KeyboardEvent): void => {
      this.down.delete(e.code);
    };
    const onBlur = (): void => {
      this.down.clear();
      this.fireDown = false;
      this.altDown = false;
    };
    const onMouseMove = (e: MouseEvent): void => {
      if (!this.locked) return;
      this.mouseDX += e.movementX;
      this.mouseDY += e.movementY;
    };
    const onMouseDown = (e: MouseEvent): void => {
      if (!this.locked) return;
      if (e.button === 0) {
        this.fireDown = true;
        this.firePressed = true;
      } else if (e.button === 2) {
        this.altDown = true;
        this.altPressed = true;
      }
    };
    const onMouseUp = (e: MouseEvent): void => {
      if (e.button === 0) this.fireDown = false;
      if (e.button === 2) this.altDown = false;
    };
    const onWheel = (e: WheelEvent): void => {
      if (!this.locked) return;
      this.wheel += Math.sign(e.deltaY);
    };
    const onContext = (e: Event): void => e.preventDefault();
    const onLock = (): void => {
      const locked = document.pointerLockElement === this.canvas && this.canvas !== null;
      this.locked = locked;
      if (!locked) {
        this.fireDown = false;
        this.altDown = false;
      }
      this.onLockChange?.(locked);
    };
    const onPointerError = (): void => {
      this.locked = false;
      this.onLockChange?.(false);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('contextmenu', onContext);
    document.addEventListener('pointerlockchange', onLock);
    document.addEventListener('pointerlockerror', onPointerError);

    this.disposers.push(() => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('contextmenu', onContext);
      document.removeEventListener('pointerlockchange', onLock);
      document.removeEventListener('pointerlockerror', onPointerError);
    });
  }

  attach(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
  }

  requestLock(): void {
    if (!this.canvas) return;
    void this.canvas.requestPointerLock();
  }

  releaseLock(): void {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  isDown(action: ActionName): boolean {
    return this.down.has(this.settings.bindings[action]);
  }

  isCodeDown(code: string): boolean {
    return this.down.has(code);
  }

  pressed(action: ActionName): boolean {
    const code = this.settings.bindings[action];
    return this.down.has(code) && !this.prev.has(code);
  }

  released(action: ActionName): boolean {
    const code = this.settings.bindings[action];
    return !this.down.has(code) && this.prev.has(code);
  }

  pressedCode(code: string): boolean {
    return this.down.has(code) && !this.prev.has(code);
  }

  // Fin de frame : on mémorise les touches pour les fronts montants/descendants.
  endFrame(): void {
    this.prev.clear();
    for (const code of this.down) this.prev.add(code);
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.wheel = 0;
    this.firePressed = false;
    this.altPressed = false;
  }

  dispose(): void {
    for (const dispose of this.disposers) dispose();
    this.disposers = [];
    this.releaseLock();
    this.canvas = null;
  }
}
