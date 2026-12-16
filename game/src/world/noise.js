// Footfall noise: surface, pace and the pump's masking beat decide how far steps carry.
import { surfaceAt } from './grid.js';
import { dist } from './geometry.js';
import { KEEPER } from '../config.js';
import { loadInfo } from '../actors/weight.js';
import { recordHabit } from '../systems/routeHabit.js';

const WALK_RADIUS = { stone: 60, carpet: 27, grate: 88 };
const SNEAK_RADIUS = { stone: 19, carpet: 11, grate: 25 };

export function noiseProfile(state) {
  const p = state.player;
  const surface = surfaceAt(state.round.grid, p.x, p.y);
  const masked = state.round.pump.active;
  const moving = p.moving;
  const sneaking = p.sneaking;
  let radius = 0;
  if (moving) {
    radius = sneaking ? SNEAK_RADIUS[surface] : WALK_RADIUS[surface];
    radius *= loadInfo(state).noiseMul;
  }
  if (masked) radius = 0;
  const soft = sneaking || masked || (surface === 'carpet' && moving);
  return {
    surface,
    masked,
    radius,
    label: soft ? 'SOFT' : 'CLATTER',
    soft,
    sneaking,
  };
}

export function applyNoise(state, dt) {
  const profile = noiseProfile(state);
  state.noise = profile;
  if (profile.radius <= 0) return;
  const p = state.player;
  for (const k of state.round.keepers) {
    if (k.state === 'SEEN') continue;
    const d = dist(k.x, k.y, p.x, p.y);
    if (d > profile.radius) continue;
    const falloff = 1 - (d / profile.radius) * 0.55;
    const rate = (profile.sneaking ? 5 : 14) * falloff * (profile.surface === 'grate' ? 1.35 : 1);
    k.suspicion = Math.min(KEEPER.seenAt, k.suspicion + rate * dt);
    k.investigate = { x: p.x, y: p.y };
    k.lastNoise = { x: p.x, y: p.y, timer: 1.4 };
    if (k.state === 'ROUNDS' && k.suspicion >= KEEPER.searchAt) {
      recordHabit(state, k);
      k.state = 'SEARCHING';
      k.investigateTimer = 3.4;
      k.speech = { text: '? Footsteps', timer: 2.2, kind: 'search' };
      k.calm = 0;
    }
  }
}
