// Deterministic staged states for the four committed screenshots (?shot=cover|alarm|masking|title).
import { startRoundState } from '../systems/state.js';
import { PUMP, BELL_PERIOD, LAMP_RELIGHT } from '../config.js';

function setKeeper(k, x, y, angle, stateName, suspicion, speech, speechKind) {
  k.x = x;
  k.y = y;
  k.angle = angle;
  k.state = stateName;
  k.suspicion = suspicion;
  k.moving = false;
  k.pause = 0;
  k.calm = 0;
  k.scan = 0;
  k.investigate = null;
  k.investigateTimer = 0;
  k.lastSeen = null;
  k.speech = speech ? { text: speech, kind: speechKind || 'calm', timer: 3.2, born: 0.3 } : null;
}

function setPump(round, remaining) {
  round.pump.active = true;
  round.pump.remaining = remaining;
  round.pump.nextIn = 0;
  round.pump.beat = PUMP.active - remaining;
  round.pump.phase = 2.1;
}

function stageCover(state) {
  startRoundState(state, 0);
  state.mode = 'shot';
  state.time = 6.2;
  state.elapsed = 44.5;
  state.alarm = 28;
  state.purse = 165;
  state.glassCount = 0;
  state.relicsCarried = 3;
  state.carriedSuspicion = 9;
  state.expenses = 0;
  state.tool = 'lure';
  state.stock = { lure: 2, smoke: 1, pick: 1 };
  state.stats.lootTaken = 3;
  state.campaign.habits = { r1: { 0: 0 } };
  state.campaign.suspicionCarry = 0;
  state.nearMiss = { timer: 3.4, text: 'suspicion faded - stay in shadow', keeper: 'Copper Wren' };
  state.nearMissCount = 1;
  state.message = 'NEAR MISS - Copper Wren almost saw you. Bank $165 safe or carry $289 with +12% ALARM.';
  state.messageTimer = 4;
  state.noise = { label: 'SOFT', soft: true, radius: 0, masked: false, surface: 'stone' };
  const round = state.round;
  for (const item of round.loot) item.taken = true;
  round.exit.locked = false;
  round.exit.unlocked = true;
  round.exit.open = true;
  round.exit.seal = 0;
  round.bell.timer = 24.6;
  setPump(round, 3.6);
  const p = state.player;
  p.x = 566;
  p.y = 84;
  p.angle = 0.35;
  p.sneaking = true;
  p.moving = false;
  p.hold = 0;
  p.holdLabel = '';
  setKeeper(round.keepers[0], 100, 180, Math.PI / 2, 'ROUNDS', 6, null, 'calm');
  round.keepers[0].habit = { wp: 0 };
  setKeeper(round.keepers[1], 380, 180, 0, 'ROUNDS', 14, 'Just the tide.', 'calm');
  setKeeper(round.keepers[2], 660, 220, 2.35, 'SEARCHING', 58, '? Where...', 'search');
  setKeeper(round.keepers[3], 340, 300, Math.PI, 'ROUNDS', 22, null, 'calm');
}

function stageAlarm(state) {
  startRoundState(state, 2);
  state.mode = 'shot';
  state.time = 8.4;
  state.elapsed = 62.4;
  state.alarm = 68;
  state.purse = 115;
  state.glassCount = 1;
  state.relicsCarried = 2;
  state.carriedSuspicion = 0;
  state.expenses = 25;
  state.tool = 'smoke';
  state.stock = { lure: 1, smoke: 1, pick: 1 };
  state.stats.lootTaken = 2;
  state.campaign.habits = { r3: { 1: 0 } };
  state.campaign.suspicionCarry = 0;
  state.nearMiss = null;
  state.nearMissCount = 1;
  state.message = 'SEEN! Break line of sight - shadows slow suspicion, smoke cuts sight, smoke costs $150.';
  state.messageTimer = 4;
  state.noise = { label: 'SOFT', soft: true, radius: 0, masked: false, surface: 'stone' };
  const round = state.round;
  round.loot[0].taken = true;
  round.loot[1].taken = true;
  round.glass[0].taken = true;
  round.exit.locked = true;
  round.exit.unlocked = false;
  round.exit.open = false;
  round.exit.seal = 0;
  round.bell.timer = 19.5;
  round.lamps[1].on = false;
  round.lamps[1].timer = 6.4;
  state.lighterRemaining = 6.4;
  setPump(round, 2.2);
  const p = state.player;
  p.x = 400;
  p.y = 220;
  p.angle = -Math.PI / 2;
  p.sneaking = true;
  p.moving = false;
  p.hold = 0;
  p.holdLabel = '';
  setKeeper(round.keepers[0], 100, 180, Math.PI / 2, 'ROUNDS', 10, null, 'calm');
  setKeeper(round.keepers[1], 540, 220, Math.PI, 'SEEN', 100, '! There!', 'seen');
  round.keepers[1].habit = { wp: 0 };
  setKeeper(round.keepers[2], 460, 300, -2.21, 'HUNTING', 82, '! Stop, thief!', 'hunt');
  setKeeper(round.keepers[3], 660, 300, Math.PI, 'ROUNDS', 20, null, 'calm');
}

function stageMasking(state) {
  startRoundState(state, 4);
  state.mode = 'shot';
  state.time = 7.1;
  state.elapsed = 78.5;
  state.alarm = 12;
  state.purse = 115;
  state.glassCount = 1;
  state.relicsCarried = 2;
  state.carriedSuspicion = 0;
  state.expenses = 25;
  state.tool = 'lure';
  state.stock = { lure: 1, smoke: 1, pick: 1 };
  state.stats.lootTaken = 2;
  state.campaign.habits = {};
  state.campaign.suspicionCarry = 0;
  state.nearMiss = null;
  state.nearMissCount = 0;
  state.message = 'PUMP BEAT MASKS YOUR FOOTFALL - 3.4s to cross behind the rolling cover';
  state.messageTimer = 4;
  state.noise = { label: 'SOFT', soft: true, radius: 0, masked: true, surface: 'stone' };
  const round = state.round;
  round.loot[0].taken = true;
  round.loot[1].taken = true;
  round.glass[0].taken = true;
  round.exit.locked = true;
  round.exit.unlocked = false;
  round.exit.open = false;
  round.exit.seal = 0;
  round.bell.timer = 21.8;
  round.lamps[1].on = false;
  round.lamps[1].timer = 4.2;
  state.lighterRemaining = 4.2;
  setPump(round, 3.4);
  round.movingCover.x = 420;
  round.movingCover.y = 180;
  round.movingCover.phase = 2;
  const p = state.player;
  p.x = 300;
  p.y = 180;
  p.angle = 0;
  p.sneaking = true;
  p.moving = true;
  p.stepPhase = 1.4;
  p.hold = 0;
  p.holdLabel = '';
  setKeeper(round.keepers[0], 420, 100, Math.PI / 2, 'ROUNDS', 12, null, 'calm');
  setKeeper(round.keepers[1], 500, 260, Math.PI, 'ROUNDS', 18, 'All quiet.', 'calm');
  setKeeper(round.keepers[2], 100, 180, 0, 'ROUNDS', 6, null, 'calm');
  setKeeper(round.keepers[3], 660, 180, Math.PI, 'ROUNDS', 9, null, 'calm');
}

function stageTitle(state) {
  state.mode = 'title';
  state.round = null;
  state.time = 2.4;
  state.titleRound = 0;
  state.campaign.unlocked = 2;
  state.campaign.bankedTotal = 180;
  state.campaign.best.r1 = { payout: 180, choice: 'bank', time: 61.4, round: 1 };
}

export function stageShot(state, name) {
  if (name === 'cover') stageCover(state);
  else if (name === 'alarm') stageAlarm(state);
  else if (name === 'masking') stageMasking(state);
  else if (name === 'title') stageTitle(state);
  return state;
}
