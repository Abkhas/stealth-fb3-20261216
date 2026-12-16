// Alarm consequences: a tense house walks faster; a lockdown house sees farther and searches faster.
import { KEEPER } from '../config.js';

export function patrolSpeedMul(state) {
  return state.alarm >= 40 ? 1.1 : 1;
}

export function searchSpeedMul(state) {
  return state.alarm >= 70 ? 1.15 : 1;
}

export function visionRange(state) {
  return KEEPER.range * (state.alarm >= 70 ? 1.12 : 1);
}

export function alarmEffectText(alarm) {
  if (alarm >= 70) return 'VISION +12%';
  if (alarm >= 40) return 'PATROL +10%';
  return 'CARRY +12%';
}
