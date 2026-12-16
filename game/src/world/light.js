// Light state at a point: lamp pools light a keeper's view, shadow pockets hide a sneaking thief.
import { LAMP_RADIUS } from '../config.js';
import { dist } from './geometry.js';

export function lampAt(state, x, y) {
  let best = null;
  let bestD = Infinity;
  for (const lamp of state.round.lamps) {
    if (!lamp.on) continue;
    const d = dist(x, y, lamp.x, lamp.y);
    if (d <= LAMP_RADIUS && d < bestD) {
      best = lamp;
      bestD = d;
    }
  }
  return best;
}

export function shadowAt(state, x, y) {
  for (const sh of state.round.shadows) {
    if (dist(x, y, sh.x, sh.y) <= sh.r) return sh;
  }
  return null;
}

export function lightAt(state, x, y) {
  const sh = shadowAt(state, x, y);
  const lamp = lampAt(state, x, y);
  if (sh && !lamp) return { level: 0.22, label: 'SHADOW', inShadow: true, inLamp: false, lamp: null };
  if (lamp) return { level: 1, label: 'LIT', inShadow: !!sh, inLamp: true, lamp };
  return { level: 0.55, label: 'DIM', inShadow: false, inLamp: false, lamp: null };
}

export function visibilityFactor(state, x, y, moving, sneaking) {
  const light = lightAt(state, x, y);
  let f = light.level;
  if (!moving) f *= 0.62;
  if (sneaking) f *= 0.5;
  return Math.max(0.08, Math.min(1.15, f));
}
