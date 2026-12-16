// Waypoint patrol movement with a short look-around pause at every numbered stop.
import { moveCircle } from './collision.js';
import { angleTo, dist, turnToward } from './geometry.js';

export function patrolStep(k, grid, dt, speed) {
  if (k.pause > 0) {
    k.pause -= dt;
    k.scan += dt;
    k.angle += Math.sin(k.scan * 2.2) * dt * 0.9;
    return { moving: false };
  }
  const target = k.route[k.wp % k.route.length];
  const d = dist(k.x, k.y, target.x, target.y);
  if (d < 4) {
    k.wp = (k.wp + 1) % k.route.length;
    k.pause = 0.55;
    k.scan = 0;
    return { moving: false };
  }
  const a = angleTo(k.x, k.y, target.x, target.y);
  k.angle = turnToward(k.angle, a, 6 * dt);
  const step = Math.min(d, speed * dt);
  const moved = moveCircle(grid, k, Math.cos(k.angle) * step, Math.sin(k.angle) * step, 7);
  k.x = moved.x;
  k.y = moved.y;
  if (moved.hitX || moved.hitY) {
    k.pause = 0.3;
  }
  return { moving: true };
}

export function routeLength(route) {
  let total = 0;
  for (let i = 0; i < route.length; i++) {
    const a = route[i];
    const b = route[(i + 1) % route.length];
    total += dist(a.x, a.y, b.x, b.y);
  }
  return total;
}
