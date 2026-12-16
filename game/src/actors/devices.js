// On-site devices: rhythmic pump masking, pinchable lamps and relight timer, bell countdown, exit seal.
import { PUMP, LAMP_RELIGHT, BELL_PERIOD, ALARM } from '../config.js';
import { addAlarm } from './alarm.js';
import { say, SPEECH } from './keeperSpeech.js';
import { recordHabit } from '../systems/routeHabit.js';

export function updatePump(state, dt) {
  const pump = state.round.pump;
  const prevActive = pump.active;
  pump.phase += dt;
  const cycle = pump.phase % PUMP.period;
  pump.active = cycle < PUMP.active;
  pump.beat = cycle / PUMP.period;
  pump.remaining = pump.active ? PUMP.active - cycle : 0;
  pump.nextIn = pump.active ? 0 : PUMP.period - cycle;
  if (pump.active && !prevActive) {
    pump.beats += 1;
    state.pumpPulse = 1;
  }
  state.pumpMaskRemaining = pump.remaining;
}

export function updateLamps(state, dt) {
  let relight = Infinity;
  for (const lamp of state.round.lamps) {
    lamp.pulse += dt;
    if (!lamp.on) {
      lamp.timer -= dt;
      relight = Math.min(relight, Math.max(0, lamp.timer));
      if (lamp.timer <= 0) {
        lamp.on = true;
        lamp.timer = 0;
        state.floaters.push({ x: lamp.x, y: lamp.y - 14, text: 'LAMP RELIT', color: '#ffe36e', life: 1.4, max: 1.4, vy: -12 });
      }
    }
  }
  state.lighterRemaining = Number.isFinite(relight) ? relight : null;
}

export function ringBell(state) {
  const bell = state.round.bell;
  bell.rings += 1;
  bell.flash = 1.6;
  bell.timer = BELL_PERIOD;
  addAlarm(state, ALARM.bellAdd, 'BELL RANG - keepers alerted!');
  const p = state.player;
  for (const k of state.round.keepers) {
    k.suspicion = Math.min(100, k.suspicion + 18);
    k.investigate = { x: p.x, y: p.y };
    k.investigateTimer = 3.0;
    if (k.state === 'ROUNDS') {
      recordHabit(state, k);
      k.state = 'SEARCHING';
      k.calm = 0;
      say(k, SPEECH.bell, 'hunt', 2.4);
    }
  }
  state.floaters.push({ x: bell.x, y: bell.y - 20, text: 'BELL!', color: '#ff8a5a', life: 1.8, max: 1.8, vy: -16 });
}

export function updateBell(state, dt) {
  const bell = state.round.bell;
  bell.flash = Math.max(0, bell.flash - dt);
  bell.timer -= dt;
  if (bell.timer <= 0) ringBell(state);
  state.bellRemaining = Math.max(0, bell.timer);
}

export function updateExit(state, dt) {
  const exit = state.round.exit;
  exit.pulse += dt;
  if (state.exitSeal > 0) {
    state.exitSeal = Math.max(0, state.exitSeal - dt);
    exit.seal = Math.max(0, state.exitSeal);
    if (state.exitSeal <= 0) {
      exit.seal = 0;
      state.message = 'EXIT UNSEALED - the tide gate is open again';
      state.messageTimer = 2.4;
    }
  } else {
    exit.seal = 0;
  }
  exit.open = exit.unlocked && exit.seal <= 0;
}

export function updateDevices(state, dt) {
  updatePump(state, dt);
  updateLamps(state, dt);
  updateBell(state, dt);
  updateExit(state, dt);
}
