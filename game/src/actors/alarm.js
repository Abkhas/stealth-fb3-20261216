// House alarm: events raise it, calm play lets it cool, and it never ends the run.
import { ALARM } from '../config.js';
import { clamp } from '../world/geometry.js';

export function addAlarm(state, amount, reason = '') {
  const before = state.alarm;
  state.alarm = clamp(state.alarm + amount, 0, ALARM.max);
  state.stats.alarms += 1;
  if (reason && state.alarm > before) {
    state.message = reason;
    state.messageTimer = 2.6;
  }
  return state.alarm;
}

export function updateAlarm(state, dt) {
  const anySeen = state.round.keepers.some((k) => k.state === 'SEEN');
  const anyHunt = state.round.keepers.some((k) => k.state === 'HUNTING');
  if (!anySeen && !anyHunt) {
    state.alarm = Math.max(0, state.alarm - ALARM.decay * dt);
  }
}

export function alarmBand(alarm) {
  if (alarm >= 70) return { label: 'LOCKDOWN', color: '#ff5a4f' };
  if (alarm >= 40) return { label: 'TENSE', color: '#ffb347' };
  if (alarm >= 15) return { label: 'WARY', color: '#ffe36e' };
  return { label: 'CALM', color: '#62f0b4' };
}
