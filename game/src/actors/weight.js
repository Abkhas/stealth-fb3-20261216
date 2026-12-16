// Loot weight: each carried relic slows escape and widens footfall; glass adds a small extra drag.
const RELIC_SLOW = 0.06;
const GLASS_SLOW = 0.02;
const MIN_SPEED = 0.72;

export function loadInfo(state) {
  const relics = Math.max(0, state.relicsCarried || 0);
  const glass = Math.max(0, state.glassCount || 0);
  const raw = 1 - RELIC_SLOW * relics - GLASS_SLOW * glass;
  const speedFactor = Math.max(MIN_SPEED, raw);
  return {
    relics,
    glass,
    speedFactor,
    penaltyPct: Math.round((1 - speedFactor) * 100),
    noiseMul: 1 + 0.04 * relics + 0.015 * glass,
  };
}
