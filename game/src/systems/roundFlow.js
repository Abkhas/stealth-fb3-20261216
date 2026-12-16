// Per-frame play loop and round transitions: play, exit choice, result, next round, retry.
import { ALARM, EXIT_SEAL } from '../config.js';
import { updateMovingCover } from '../world/movingCover.js';
import { applyNoise } from '../world/noise.js';
import { updatePlayer } from '../actors/player.js';
import { updateKeeper } from '../actors/keeper.js';
import { visionBlockers } from '../actors/keeperVision.js';
import { updateAlarm } from '../actors/alarm.js';
import { updateDevices } from '../actors/devices.js';
import { updateTools } from '../actors/tools.js';
import { updateLoot } from '../actors/loot.js';
import { updateInteractions } from '../actors/interactions.js';
import { updateNearMiss } from '../actors/nearMiss.js';
import { computeResult } from './scoring.js';
import { recordRound, isUnlocked } from './campaign.js';
import { saveCampaign } from './save.js';
import { startRoundState } from './state.js';
import { applyHabits } from './routeHabit.js';
import { applySuspicionCarry, storeSuspicionCarry } from './suspicionCarry.js';
import { LEVELS } from '../levels/levelIndex.js';

function updateEffects(state, dt) {
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 1 - 1.8 * dt;
    p.vy *= 1 - 1.8 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const f of state.floaters) {
    f.life -= dt;
    f.y += (f.vy || -14) * dt;
  }
  state.floaters = state.floaters.filter((f) => f.life > 0);
  if (state.messageTimer > 0) {
    state.messageTimer = Math.max(0, state.messageTimer - dt);
    if (state.messageTimer === 0) state.message = '';
  }
  state.pumpPulse = Math.max(0, (state.pumpPulse || 0) - dt * 2.4);
}

export function startRound(state, index) {
  startRoundState(state, index);
  state.soundQueue = [];
  state.pumpPulse = 0;
  state.mode = 'play';
  const learned = applyHabits(state);
  const carry = applySuspicionCarry(state);
  if (learned.length || carry > 0) {
    const parts = [];
    if (learned.length) parts.push(`${learned.join(', ')} start on a learned route habit`);
    if (carry > 0) parts.push(`suspicion carries ${carry}%`);
    state.message = parts.join(' - ');
    state.messageTimer = 4.0;
  }
  return state;
}

export function updatePlay(state, dt) {
  state.time += dt;
  state.elapsed += dt;

  updateMovingCover(state, dt);
  updateDevices(state, dt);
  updatePlayer(state, dt);
  applyNoise(state, dt);

  const blockers = visionBlockers(state);
  for (const k of state.round.keepers) {
    updateKeeper(state, k, dt, blockers);
  }

  updateAlarm(state, dt);
  updateTools(state, dt);
  updateLoot(state, dt);
  updateInteractions(state, dt);
  updateNearMiss(state, dt);
  updateEffects(state, dt);
}

export function updateExitChoice(state, dt) {
  state.time += dt;
  updateNearMiss(state, dt);
  updateEffects(state, dt);
}

export function completeRound(state, choice) {
  if (state.mode !== 'exitChoice') return null;
  const result = computeResult(state, choice);
  if (choice === 'carry') {
    state.alarm = Math.min(ALARM.max, state.alarm + ALARM.carryAdd);
  }
  state.result = result;
  state.mode = 'result';
  storeSuspicionCarry(state);
  recordRound(state.campaign, state.roundIndex, result);
  saveCampaign(state.campaign);
  if (state.soundQueue) state.soundQueue.push(choice === 'carry' ? 'carry' : 'bank');
  return result;
}

export function nextRound(state) {
  const next = state.roundIndex + 1;
  if (next < LEVELS.length && isUnlocked(state.campaign, next)) {
    return startRound(state, next);
  }
  state.mode = 'title';
  return state;
}

export function retryRound(state) {
  return startRound(state, state.roundIndex);
}

export function exitSealInfo(state) {
  const exit = state.round ? state.round.exit : null;
  const sealed = !!exit && exit.seal > 0;
  return {
    sealed,
    remaining: sealed ? Math.min(EXIT_SEAL, exit.seal) : 0,
  };
}
