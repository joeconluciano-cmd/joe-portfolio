/**
 * Day sky: soft clouds that drift sideways.
 * Each cloud is painted ONCE onto its own small offscreen canvas, then the
 * animation loop only copies that bitmap with drawImage: very cheap per frame.
 */

export type Cloud = {
  sprite: HTMLCanvasElement;
  x: number;
  y: number;
  speed: number; // px per second
  opacity: number;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function paintCloud(width: number): HTMLCanvasElement {
  const height = width * 0.5;
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const g = c.getContext("2d");
  if (!g) return c;

  // A cloud is a row of overlapping soft "puffs" (radial gradients).
  const puffs = Math.round(rand(5, 8));
  for (let i = 0; i < puffs; i++) {
    const t = i / (puffs - 1);
    const cx = width * (0.18 + t * 0.64) + rand(-10, 10);
    // Taller puffs in the middle give the classic cumulus silhouette.
    const lift = Math.sin(t * Math.PI);
    const r = width * rand(0.13, 0.18) * (0.75 + lift * 0.45);
    const cy = height * (0.68 - lift * 0.2);
    const grad = g.createRadialGradient(cx, cy - r * 0.2, 0, cx, cy, r);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.55, "rgba(255,255,255,0.75)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
  // Gentle blue-grey underside so clouds read against a pale sky.
  const shade = g.createLinearGradient(0, height * 0.55, 0, height);
  shade.addColorStop(0, "rgba(120,160,200,0)");
  shade.addColorStop(1, "rgba(120,160,200,0.18)");
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = shade;
  g.fillRect(0, 0, width, height);
  return c;
}

export function createClouds(w: number, h: number): Cloud[] {
  const count = w < 640 ? 4 : 7;
  return Array.from({ length: count }, (_, i) => {
    const width = Math.round(rand(220, 460) * (w < 640 ? 0.75 : 1));
    return {
      sprite: paintCloud(width),
      x: ((i + rand(0, 0.6)) / count) * (w + width) - width,
      y: rand(h * 0.04, h * 0.7),
      speed: rand(6, 16),
      opacity: rand(0.55, 0.9),
    };
  });
}

export function updateClouds(clouds: Cloud[], w: number, dt: number) {
  for (const c of clouds) {
    c.x += c.speed * dt;
    if (c.x > w + 20) c.x = -c.sprite.width - rand(0, 200);
  }
}

export function drawClouds(ctx: CanvasRenderingContext2D, clouds: Cloud[], alpha: number) {
  if (alpha <= 0.01) return;
  for (const c of clouds) {
    ctx.globalAlpha = c.opacity * alpha;
    ctx.drawImage(c.sprite, c.x, c.y);
  }
  ctx.globalAlpha = 1;
}
