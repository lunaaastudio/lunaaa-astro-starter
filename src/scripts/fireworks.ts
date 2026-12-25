interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  h: number;
  l: number;
  tail: number;
}

interface TrailSample {
  x: number;
  y: number;
  t: number;
  vx: number;
  vy: number;
  pop: boolean;
  n: number;
}

/**
 * Mouse fireworks: a calm trail that follows the pointer and bursts on click.
 */
function initFireworks(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
  let w = 0;
  let h = 0;

  function resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const MAX = 640;
  const parts: Particle[] = [];
  let running = false;

  /* Delayed trail: every pointer sample is queued and only released into
     particles once it is TRAIL_LAG ms old, so the tail visibly chases the
     pointer instead of sticking to it. */
  const TRAIL_LAG = 120;
  const TRAIL_KEEP = 900;
  const TRAIL_GAP = 11;
  const POP_EVERY = 260;
  const POP_MIN_GAP = 120;
  const queue: TrailSample[] = [];
  let lastX: number | null = null;
  let lastY: number | null = null;
  let carry = 0;
  let travelled = 0;
  let lastPop = 0;

  function pickHue(): number {
    return Math.random() < 0.8 ? 262 + Math.random() * 56 : 38 + Math.random() * 22;
  }

  function add(x: number, y: number, vx: number, vy: number, burst: boolean): void {
    if (parts.length >= MAX) parts.shift();
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? 1.4 + Math.random() * 3.2 : 0.3 + Math.random() * 1.3;
    parts.push({
      x,
      y,
      vx: Math.cos(angle) * speed + vx,
      vy: Math.sin(angle) * speed + vy,
      life: 0,
      max: burst ? 38 + Math.random() * 30 : 22 + Math.random() * 22,
      size: burst ? 1.1 + Math.random() * 1.3 : 0.7 + Math.random() * 1.1,
      h: pickHue(),
      l: 58 + Math.random() * 20,
      tail: burst ? 2.8 : 1.8,
    });
  }

  function burst(x: number, y: number, n: number): void {
    for (let i = 0; i < n; i++) add(x, y, 0, 0, true);
  }

  function start(): void {
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }

  function frame(now: number): void {
    while (queue.length && now - queue[0].t >= TRAIL_LAG) {
      const sample = queue.shift() as TrailSample;
      if (sample.pop) burst(sample.x, sample.y, sample.n);
      else add(sample.x + (Math.random() - 0.5) * 8, sample.y + (Math.random() - 0.5) * 8, sample.vx, sample.vy, false);
    }
    while (queue.length && now - queue[0].t > TRAIL_KEEP) queue.shift();

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vx *= 0.955;
      p.vy = p.vy * 0.955 + 0.05;
      p.x += p.vx;
      p.y += p.vy;
      p.life++;
      const t = 1 - p.life / p.max;
      if (t <= 0) {
        parts.splice(i, 1);
        continue;
      }
      const alpha = t * t;
      ctx.lineCap = "round";
      ctx.strokeStyle = `hsla(${p.h},92%,${p.l}%,${alpha})`;
      ctx.lineWidth = p.size * t + 0.35;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * p.tail, p.y - p.vy * p.tail);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.fillStyle = `hsla(${p.h},90%,${p.l}%,${alpha * 0.26})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 1.7 * t + 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `hsla(${p.h},96%,${Math.min(90, p.l + 16)}%,${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.6 * t + 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";

    if (parts.length || queue.length) requestAnimationFrame(frame);
    else running = false;
  }

  window.addEventListener("mousemove", (event) => {
    const x = event.clientX;
    const y = event.clientY;
    const now = performance.now();
    if (lastX !== null && lastY !== null) {
      const dx = x - lastX;
      const dy = y - lastY;
      const d = Math.hypot(dx, dy);
      if (d > 0) {
        carry += d;
        travelled += d;
        const n = Math.min(4, Math.floor(carry / TRAIL_GAP));
        if (n > 0) {
          carry -= n * TRAIL_GAP;
          const vx = (-dx / d) * 0.55;
          const vy = (-dy / d) * 0.55;
          for (let i = 0; i < n; i++) {
            const k = (i + 1) / n;
            queue.push({ x: lastX + dx * k, y: lastY + dy * k, t: now, vx, vy, pop: false, n: 0 });
          }
        }
        if (travelled >= POP_EVERY && now - lastPop >= POP_MIN_GAP) {
          travelled = 0;
          lastPop = now;
          queue.push({ x, y, t: now, vx: 0, vy: 0, pop: true, n: 7 + Math.floor(Math.random() * 5) });
        }
      }
      if (queue.length > 420) queue.splice(0, queue.length - 420);
    }
    lastX = x;
    lastY = y;
    start();
  });

  window.addEventListener("mousedown", (event) => {
    burst(event.clientX, event.clientY, 36);
    start();
  });
}

const canvas = document.querySelector<HTMLCanvasElement>(".fireworks-canvas");
const context = canvas?.getContext("2d") ?? null;

if (
  canvas &&
  context &&
  !document.body.classList.contains("theme-dark") &&
  window.matchMedia("(hover:hover) and (pointer:fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  initFireworks(canvas, context);
}
