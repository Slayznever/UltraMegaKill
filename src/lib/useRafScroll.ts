import { useEffect, useRef } from 'react';

/**
 * Run `handler` on the next animation frame after a scroll or resize, coalescing bursts.
 * The cleanup cancels any pending frame and resets its slot, so StrictMode's double mount
 * cannot leave a stale frame id behind.
 */
export function useRafScroll(handler: () => void) {
  const callback = useRef(handler);
  callback.current = handler;

  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        callback.current();
      });
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };
  }, []);
}
