// Ray marching for keeper vision cones: walls, smoke and the rolling cover clip every ray.
import { pointBlocked } from './collision.js';

const STEP = 5;

export function castRay(grid, x, y, angle, range, extra = []) {
  const cx = Math.cos(angle);
  const cy = Math.sin(angle);
  let d = 0;
  while (d < range) {
    const nd = Math.min(range, d + STEP);
    const px = x + cx * nd;
    const py = y + cy * nd;
    if (pointBlocked(grid, px, py, extra)) {
      // Back off to the last open sample for a clean cone edge.
      return { x: x + cx * Math.max(0, nd - STEP * 0.6), y: y + cy * Math.max(0, nd - STEP * 0.6), hit: true };
    }
    d = nd;
  }
  return { x: x + cx * range, y: y + cy * range, hit: false };
}

export function castCone(grid, x, y, angle, range, halfAngle, extra = [], rays = 36) {
  const pts = [{ x, y }];
  for (let i = 0; i <= rays; i++) {
    const a = angle - halfAngle + (halfAngle * 2 * i) / rays;
    pts.push(castRay(grid, x, y, a, range, extra));
  }
  return pts;
}
