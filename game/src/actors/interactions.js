// Hold-E interactions: take loot, pinch a lamp, or pick a locked exit. Reaching an open exit offers bank/carry.
import { PLAYER, LAMP_RELIGHT } from '../config.js';
import { dist } from '../world/geometry.js';
import { isDown } from '../input.js';
import { toolCost } from '../items/toolCatalog.js';

export function findInteraction(state) {
  const p = state.player;
  let best = null;
  let bestD = Infinity;

  for (const item of state.round.loot) {
    if (item.taken) continue;
    const d = dist(p.x, p.y, item.x, item.y);
    if (d < 25 && d < bestD) {
      bestD = d;
      best = { type: 'loot', obj: item, label: `HOLD E TAKE ${item.label} $${item.value}`, holdTime: PLAYER.takeTime, x: item.x, y: item.y };
    }
  }
  for (const lamp of state.round.lamps) {
    if (!lamp.on) continue;
    const d = dist(p.x, p.y, lamp.x, lamp.y);
    if (d < 25 && d < bestD) {
      bestD = d;
      best = { type: 'lamp', obj: lamp, label: `HOLD E PINCH LAMP (${LAMP_RELIGHT}s dark)`, holdTime: PLAYER.pinchTime, x: lamp.x, y: lamp.y };
    }
  }
  const exit = state.round.exit;
  const de = dist(p.x, p.y, exit.x, exit.y);
  if (exit.locked && de < 28 && de < bestD) {
    const hasPick = (state.stock.pick || 0) > 0;
    best = {
      type: 'exit',
      obj: exit,
      label: hasPick ? `HOLD E PICK ${exit.name} LOCK (-$${toolCost('pick')})` : `${exit.name} LOCKED - NO PICK LEFT`,
      holdTime: PLAYER.pickTime,
      x: exit.x,
      y: exit.y,
      disabled: !hasPick,
    };
  }
  return best;
}

function completeInteraction(state, target) {
  const p = state.player;
  if (target.type === 'loot') {
    const item = target.obj;
    if (item.taken) return;
    item.taken = true;
    state.purse += item.value;
    state.relicsCarried = (state.relicsCarried || 0) + 1;
    state.stats.lootTaken += 1;
    state.floaters.push({ x: item.x, y: item.y - 12, text: `+$${item.value} ${item.label}`, color: item.color, life: 1.9, max: 1.9, vy: -18 });
    state.message = `TOOK ${item.label} (+$${item.value})`;
    state.messageTimer = 1.8;
    if (state.soundQueue) state.soundQueue.push('pickup');
  } else if (target.type === 'lamp') {
    const lamp = target.obj;
    lamp.on = false;
    lamp.timer = LAMP_RELIGHT;
    state.floaters.push({ x: lamp.x, y: lamp.y - 12, text: `LAMP PINCHED - ${LAMP_RELIGHT}s`, color: '#ffe36e', life: 1.7, max: 1.7, vy: -14 });
    state.message = `LAMP PINCHED - relights in ${LAMP_RELIGHT}s`;
    state.messageTimer = 2.0;
    if (state.soundQueue) state.soundQueue.push('pinch');
  } else if (target.type === 'exit') {
    const exit = target.obj;
    if ((state.stock.pick || 0) <= 0) {
      state.message = 'NO PICK LEFT - the lock stays shut';
      state.messageTimer = 1.8;
      if (state.soundQueue) state.soundQueue.push('deny');
      return;
    }
    state.stock.pick -= 1;
    state.expenses += toolCost('pick');
    state.stats.toolsUsed += 1;
    exit.locked = false;
    exit.unlocked = true;
    exit.open = exit.seal <= 0;
    state.floaters.push({ x: exit.x, y: exit.y - 16, text: `UNLOCKED -$${toolCost('pick')}`, color: '#62f0b4', life: 2.0, max: 2.0, vy: -16 });
    state.message = `${exit.name} UNLOCKED (-$${toolCost('pick')}) - step through to choose bank or carry`;
    state.messageTimer = 2.8;
    if (state.soundQueue) state.soundQueue.push('unlock');
  }
  p.hold = 0;
  p.holdTarget = null;
  p.holdLabel = '';
}

export function updateInteractions(state, dt) {
  const p = state.player;
  const target = findInteraction(state);
  state.interactTarget = target;
  if (target && !target.disabled && isDown('KeyE')) {
    if (p.holdTarget !== target.obj) {
      p.holdTarget = target.obj;
      p.hold = 0;
    }
    p.holdLabel = target.label;
    p.hold += dt / target.holdTime;
    if (p.hold >= 1) {
      completeInteraction(state, target);
    }
  } else {
    p.hold = Math.max(0, p.hold - dt * 3);
    if (p.hold <= 0) {
      p.holdTarget = null;
      p.holdLabel = '';
    }
  }

  const exit = state.round.exit;
  if (exit.open && dist(p.x, p.y, exit.x, exit.y) < 13) {
    state.exitChoice = true;
    state.mode = 'exitChoice';
    state.player.hold = 0;
    if (state.soundQueue) state.soundQueue.push('exit');
  } else if (exit.locked && dist(p.x, p.y, exit.x, exit.y) < 24 && (state.stock.pick || 0) <= 0) {
    state.player.holdLabel = `${exit.name} LOCKED - NO PICK LEFT`;
  }
}
