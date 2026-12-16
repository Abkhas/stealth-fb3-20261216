// The state ladder ROUNDS -> SEARCHING -> HUNTING -> SEEN, with calm-down and near-miss tracking.
import { KEEPER } from '../config.js';
import { say, SPEECH } from './keeperSpeech.js';
import { addAlarm } from './alarm.js';
import { recordHabit } from '../systems/routeHabit.js';

export function triggerNearMiss(state, k, text = 'NEAR MISS - suspicion faded') {
  if (!k.nearMissArmed) return;
  k.nearMissArmed = false;
  state.nearMiss = { timer: 4.4, text, keeper: k.name };
  state.nearMissCount += 1;
  state.floaters.push({ x: state.player.x, y: state.player.y - 18, text: 'NEAR MISS', color: '#ffe36e', life: 1.8, max: 1.8, vy: -18 });
}

export function updateKeeperState(state, k, dt, info) {
  const seenNow = info.seenNow;
  const prev = k.state;

  if (seenNow && k.suspicion >= KEEPER.seenAt) {
    if (k.state !== 'SEEN') {
      k.state = 'SEEN';
      k.calm = 0;
      k.nearMissArmed = true;
      recordHabit(state, k);
      say(k, SPEECH.saw, 'seen', 2.6);
      state.seenCount += 1;
      addAlarm(state, 4, `${k.name} has eyes on you!`);
    }
  } else if (k.suspicion >= KEEPER.huntAt && k.state !== 'SEEN') {
    if (k.state !== 'HUNTING') {
      k.state = 'HUNTING';
      k.calm = 0;
      k.nearMissArmed = true;
      recordHabit(state, k);
      say(k, SPEECH.hunt, 'hunt', 2.4);
    }
  } else if (k.suspicion >= KEEPER.searchAt && k.state === 'ROUNDS') {
    k.state = 'SEARCHING';
    k.calm = 0;
    k.investigate = k.lastSeen ? { x: k.lastSeen.x, y: k.lastSeen.y } : k.lastNoise ? { x: k.lastNoise.x, y: k.lastNoise.y } : null;
    k.investigateTimer = 3.4;
    k.nearMissArmed = true;
    recordHabit(state, k);
    say(k, k.lastNoise ? SPEECH.heard : SPEECH.lost, 'search', 2.2);
  }

  if (!seenNow) {
    k.calm += dt;
    if (k.state === 'SEEN' && k.calm > 1.7) {
      k.state = 'HUNTING';
      k.calm = 0;
      say(k, SPEECH.lost, 'search', 2.0);
    } else if (k.state === 'HUNTING' && k.calm > 2.7) {
      k.state = 'SEARCHING';
      k.calm = 0;
      k.investigate = k.lastSeen ? { x: k.lastSeen.x, y: k.lastSeen.y } : k.investigate;
      k.investigateTimer = 3.2;
      say(k, SPEECH.lost, 'search', 2.0);
    } else if (k.state === 'SEARCHING' && k.calm > 4.4 && k.suspicion < KEEPER.searchAt) {
      k.state = 'ROUNDS';
      k.calm = 0;
      k.investigate = null;
      k.pause = 0.5;
      say(k, SPEECH.calm, 'calm', 1.8);
    }
  }

  if (k.nearMissArmed && !seenNow && k.state !== 'SEEN' && k.state !== 'HUNTING' && k.suspicion < 28) {
    triggerNearMiss(state, k);
  }

  if (prev !== k.state) k.stateAge = 0;
  else k.stateAge = (k.stateAge || 0) + dt;
}
