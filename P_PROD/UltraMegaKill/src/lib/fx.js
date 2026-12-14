/* Small visual effects: embers, typewriter, scramble, reveal, parallax. */

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function embers(canvas, options = {}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const { density = 0.00009, colors = ['#ff2020', '#8b0000', '#d8d3ca', '#bf9a54'] } = options;
  let raf = 0;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let parts = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = reduced() ? 18 : Math.min(150, Math.max(24, Math.floor(w * h * density)));
    parts = Array.from({ length: count }, () => spawn(true));
  };

  const spawn = (initial) => ({
    x: Math.random() * w,
    y: initial ? Math.random() * h : h + 10,
    r: Math.random() * 1.6 + 0.35,
    vy: -(Math.random() * 0.34 + 0.08),
    vx: (Math.random() - 0.5) * 0.22,
    life: Math.random() * 0.6 + 0.4,
    flick: Math.random() * 6.28,
    color: colors[Math.floor(Math.random() * colors.length)],
  });

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.x += p.vx + Math.sin((p.y + p.flick * 20) * 0.01) * 0.16;
      p.y += p.vy;
      p.flick += 0.03;
      const flicker = 0.5 + Math.sin(p.flick) * 0.5;
      if (p.y < -20 || p.x < -20 || p.x > w + 20) parts[i] = spawn(false);
      ctx.globalAlpha = p.life * (0.25 + flicker * 0.55);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  };

  resize();
  draw();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}

export function typeText(el, text, speed = 24) {
  return new Promise((resolve) => {
    if (!el) return resolve();
    if (reduced()) {
      el.textContent = text;
      return resolve();
    }
    let i = 0;
    el.textContent = '';
    const timer = setInterval(() => {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

const GLYPHS = '01#/\\|<>[]{}—+*=✦ÆØ§%$&@ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function scramble(el, finalText, duration = 700) {
  if (!el) return Promise.resolve();
  if (reduced()) {
    el.textContent = finalText;
    return Promise.resolve();
  }
  const start = performance.now();
  const length = finalText.length;
  return new Promise((resolve) => {
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      let out = '';
      for (let i = 0; i < length; i++) {
        const threshold = i / length;
        if (finalText[i] === ' ') {
          out += ' ';
        } else if (t > threshold + 0.25) {
          out += finalText[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
      if (t < 1) requestAnimationFrame(step);
      else {
        el.textContent = finalText;
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}

export function reveal(root = document) {
  const els = [...root.querySelectorAll('[data-reveal]')];
  if (!els.length) return () => {};
  if (reduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const delay = Number(e.target.dataset.delay || 0);
          setTimeout(() => e.target.classList.add('is-in'), delay);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export function parallax(el, strength = 12) {
  if (!el || reduced() || window.matchMedia('(pointer: coarse)').matches) return () => {};
  let raf = 0;
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };

  const onMove = (e) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * strength;
    target.y = (e.clientY / window.innerHeight - 0.5) * strength;
    if (!raf) loop();
  };

  const loop = () => {
    current.x += (target.x - current.x) * 0.06;
    current.y += (target.y - current.y) * 0.06;
    el.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
    raf = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.05 ? requestAnimationFrame(loop) : 0;
  };

  window.addEventListener('mousemove', onMove, { passive: true });
  return () => window.removeEventListener('mousemove', onMove);
}

export function glitchFlash(ms = 260) {
  if (reduced()) return;
  document.body.classList.add('is-glitching');
  setTimeout(() => document.body.classList.remove('is-glitching'), ms);
}

export function bindCursorGlow(el) {
  if (!el || window.matchMedia('(pointer: coarse)').matches) return;
  const move = (e) => {
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };
  window.addEventListener('mousemove', move, { passive: true });
}
