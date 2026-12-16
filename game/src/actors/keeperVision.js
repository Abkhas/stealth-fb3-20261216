// Per-keeper sight: cone, range, line of sight, light level and pace all feed suspicion.
import { KEEPER } from '../config.js';
import { dist, angleTo, angDiff } from '../world/geometry.js';
import { hasLOS } from '../world/collision.js';
import { visibilityFactor } from '../world/light.js';
import { coverBlocker } from '../world/movingCover.js';
import { visionRange } from '../systems/alarmEffect.js';

export function visionBlockers(state) {
  const list = [];
  for (const s of state.smoke) list.push({ type: 'circle', x: s.x, y: s.y, r: s.r });
  const cover = coverBlocker(state);
  if (cover) list.push(cover);
  return list;
}

export function senseKeeper(state, k, dt, blockers) {
  const p = state.player;
  const dx = p.x - k.x;
  const dy = p.y - k.y;
  const d = Math.hypot(dx, dy);
  const toPlayer = Math.atan2(dy, dx);
  const half = KEEPER.halfAngle + (d < 30 ? 0.22 : 0);
  const inCone = angDiff(k.angle, toPlayer) <= half;
  const range = visionRange(state);
  const inRange = d <= range;
  const los = d > 0 ? hasLOS(state.round.grid, k.x, k.y, p.x, p.y, blockers) : true;
  const seenNow = inRange && inCone && los;

  if (seenNow) {
    const vis = visibilityFactor(state, p.x, p.y, p.moving, p.sneaking);
    const closeness = 1 - 0.5 * Math.min(1, d / range);
    let rate = 112 * vis * closeness * (1 + state.alarm / 220);
    if (p.sneaking) rate *= 0.82;
    if (k.state === 'ROUNDS') rate *= 1.15;
    k.suspicion = Math.min(KEEPER.seenAt, k.suspicion + rate * dt);
    k.lastSeen = { x: p.x, y: p.y, timer: 2.4 };
    k.seenNow = true;
    k.calm = 0;
  } else {
    k.seenNow = false;
    if (k.lastSeen) k.lastSeen.timer -= dt;
    const decay = k.state === 'ROUNDS' ? 20 : k.state === 'SEARCHING' ? 11 : k.state === 'HUNTING' ? 6 : 15;
    k.suspicion = Math.max(0, k.suspicion - decay * dt);
  }
  return { seenNow, d, inCone, inRange, los };
}
