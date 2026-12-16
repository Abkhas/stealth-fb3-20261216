// A brass rolling screen that slides between two cells and cuts sight lines in the later rounds.
import { TAU, lerp } from './geometry.js';

export function updateMovingCover(state, dt) {
  const mc = state.round.movingCover;
  if (!mc) return;
  mc.phase += dt / mc.period;
  const t = 0.5 - 0.5 * Math.cos(mc.phase * TAU);
  mc.x = lerp(mc.a.x, mc.b.x, t);
  mc.y = lerp(mc.a.y, mc.b.y, t);
  mc.t = t;
}

export function coverBlocker(state) {
  const mc = state.round.movingCover;
  if (!mc) return null;
  return { type: 'rect', x: mc.x, y: mc.y, w: mc.w, h: mc.h };
}

export function coverFrontPoint(mc) {
  return { x: mc.x, y: mc.y - mc.h / 2 - 4 };
}
