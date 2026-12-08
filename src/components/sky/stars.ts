/**
 * Night sky: drifting, twinkling stars joined into constellations.
 * Pure drawing helpers: no React here, so the animation loop stays cheap.
 */

export type Star = {
  x: number;
  y: number;
  vx: number; // px per second
  vy: number;
  r: number;
  phase: number; // twinkle offset
  speed: number; // twinkle speed
  gold: boolean;
};

export type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Star count scales with screen area but is capped for performance. */
export function createStars(w: number, h: number): Star[] {
  const count = Math.round(Math.min(110, Math.max(40, (w * h) / 14000)));
  return Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: rand(-5, 5),
    vy: rand(-3, 3),
    r: rand(0.5, 1.7),
    phase: Math.random() * Math.PI * 2,
    speed: rand(0.6, 1.8),
    gold: Math.random() < 0.12,
  }));
}

export function updateStars(stars: Star[], w: number, h: number, dt: number) {
  for (const s of stars) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    // Wrap around the edges so the sky never empties.
    if (s.x < -10) s.x = w + 10;
    else if (s.x > w + 10) s.x = -10;
    if (s.y < -10) s.y = h + 10;
    else if (s.y > h + 10) s.y = -10;
  }
}

type Mouse = { x: number; y: number; active: boolean };

/**
 * Draws the constellation. `alpha` (0..1) fades the whole layer during the
 * day/night morph. Near the mouse, stars lean in and lines brighten.
 */
export function drawStars(
  ctx: CanvasRenderingContext2D,
  stars: Star[],
  time: number,
  alpha: number,
  mouse: Mouse,
  linkDist: number,
) {
  if (alpha <= 0.01) return;
  const MOUSE_R = 180;

  // Positions after the gentle mouse pull (doesn't change the real position).
  const px = new Float32Array(stars.length);
  const py = new Float32Array(stars.length);
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    let x = s.x;
    let y = s.y;
    if (mouse.active) {
      const dx = mouse.x - x;
      const dy = mouse.y - y;
      const d = Math.hypot(dx, dy);
      if (d < MOUSE_R && d > 0.1) {
        const pull = (1 - d / MOUSE_R) * 14;
        x += (dx / d) * pull;
        y += (dy / d) * pull;
      }
    }
    px[i] = x;
    py[i] = y;
  }

  // Lines: grouped into 4 opacity buckets to minimise canvas state changes.
  const buckets: number[][] = [[], [], [], []];
  const near: number[] = [];
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const dx = px[i] - px[j];
      const dy = py[i] - py[j];
      const d2 = dx * dx + dy * dy;
      if (d2 > linkDist * linkDist) continue;
      const strength = 1 - Math.sqrt(d2) / linkDist;
      let hot = false;
      if (mouse.active) {
        const mx = (px[i] + px[j]) / 2 - mouse.x;
        const my = (py[i] + py[j]) / 2 - mouse.y;
        hot = mx * mx + my * my < MOUSE_R * MOUSE_R;
      }
      if (hot) near.push(i, j);
      else buckets[Math.min(3, Math.floor(strength * 4))].push(i, j);
    }
  }

  ctx.lineWidth = 0.7;
  buckets.forEach((pairs, b) => {
    if (!pairs.length) return;
    ctx.strokeStyle = `rgba(190, 206, 255, ${((b + 1) / 4) * 0.22 * alpha})`;
    ctx.beginPath();
    for (let k = 0; k < pairs.length; k += 2) {
      ctx.moveTo(px[pairs[k]], py[pairs[k]]);
      ctx.lineTo(px[pairs[k + 1]], py[pairs[k + 1]]);
    }
    ctx.stroke();
  });
  if (near.length) {
    ctx.strokeStyle = `rgba(214, 226, 255, ${0.55 * alpha})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let k = 0; k < near.length; k += 2) {
      ctx.moveTo(px[near[k]], py[near[k]]);
      ctx.lineTo(px[near[k + 1]], py[near[k + 1]]);
    }
    ctx.stroke();
  }

  // Stars with a twinkle (sine wave on opacity).
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const tw = 0.55 + 0.45 * Math.sin(time * s.speed + s.phase);
    ctx.fillStyle = s.gold
      ? `rgba(243, 210, 122, ${tw * alpha})`
      : `rgba(238, 242, 255, ${tw * alpha})`;
    ctx.beginPath();
    ctx.arc(px[i], py[i], s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.r > 1.4) {
      // A soft halo on the brightest stars.
      ctx.fillStyle = `rgba(201, 216, 255, ${0.12 * tw * alpha})`;
      ctx.beginPath();
      ctx.arc(px[i], py[i], s.r * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** An occasional shooting star, a small reward for leaving the tab open. */
export function spawnMeteor(w: number, h: number): Meteor {
  return { x: rand(w * 0.1, w * 0.7), y: rand(0, h * 0.35), vx: rand(500, 750), vy: rand(180, 280), life: 1 };
}

export function drawMeteor(ctx: CanvasRenderingContext2D, m: Meteor, dt: number, alpha: number) {
  m.x += m.vx * dt;
  m.y += m.vy * dt;
  m.life -= dt * 1.1;
  if (m.life <= 0 || alpha <= 0.01) return;
  const tail = 0.12;
  const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
  grad.addColorStop(0, `rgba(255, 255, 255, ${m.life * alpha * 0.9})`);
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(m.x, m.y);
  ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail);
  ctx.stroke();
}
