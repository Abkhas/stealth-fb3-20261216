// Getting caught: alarm +12, exit sealed 6s, purse dropped on the floor, thief relocated to shadow.
import { ALARM, EXIT_SEAL } from '../config.js';
import { dist } from '../world/geometry.js';
import { addAlarm } from './alarm.js';
import { say } from './keeperSpeech.js';

function safeSpot(state) {
  const keepers = state.round.keepers;
  let best = null;
  let bestScore = -1;
  for (const sh of state.round.shadows) {
    let nearest = Infinity;
    for (const k of keepers) nearest = Math.min(nearest, dist(sh.x, sh.y, k.x, k.y));
    if (nearest > bestScore) {
      bestScore = nearest;
      best = { x: sh.x, y: sh.y };
    }
  }
  return best || { x: state.round.start.x, y: state.round.start.y };
}

export function catchPlayer(state, k) {
  const p = state.player;
  state.caughtCount += 1;
  addAlarm(state, ALARM.catchAdd, '');

  // Seal the exit briefly; never an instant fail.
  state.exitSeal = EXIT_SEAL;
  state.round.exit.seal = EXIT_SEAL;
  state.round.exit.open = false;

  let dropValue = 0;
  let dropGlass = 0;
  let dropRelics = 0;
  if (state.droppedPurse) {
    dropValue = state.droppedPurse.value;
    dropGlass = state.droppedPurse.glass;
    dropRelics = state.droppedPurse.relics || 0;
  }
  dropValue += state.purse;
  dropGlass += state.glassCount;
  dropRelics += state.relicsCarried || 0;
  state.purse = 0;
  state.glassCount = 0;
  state.relicsCarried = 0;

  if (dropValue > 0 || dropGlass > 0) {
    const carry = Math.round(dropValue * 1.75) + dropGlass * 15;
    state.droppedPurse = {
      x: p.x,
      y: p.y,
      value: dropValue,
      glass: dropGlass,
      relics: dropRelics,
      carry,
      pulse: 0,
    };
  }

  const catchX = p.x;
  const catchY = p.y;
  const spot = safeSpot(state);
  p.x = spot.x;
  p.y = spot.y;
  p.hold = 0;
  p.holdTarget = null;
  p.moving = false;

  k.state = 'SEARCHING';
  k.suspicion = 42;
  k.investigate = { x: catchX, y: catchY };
  k.investigateTimer = 2.4;
  k.calm = 0;
  k.nearMissArmed = false;
  say(k, '! Got you—wait...', 'hunt', 2.6);

  for (const other of state.round.keepers) {
    if (other === k) continue;
    other.suspicion = Math.min(other.suspicion, 38);
    if (other.state === 'SEEN') {
      other.state = 'HUNTING';
      other.calm = 0;
    }
  }

  const dropped = state.droppedPurse ? state.droppedPurse.carry : 0;
  state.message = `CAUGHT! DROPPED $${dropped} - EXIT SEALED ${EXIT_SEAL}s`;
  state.messageTimer = 3.6;
  state.floaters.push({ x: p.x, y: p.y - 16, text: 'CAUGHT!', color: '#ff8a7a', life: 2.2, max: 2.2, vy: -20 });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    state.particles.push({
      x: k.x,
      y: k.y,
      vx: Math.cos(a) * (30 + (i % 4) * 14),
      vy: Math.sin(a) * (30 + (i % 4) * 14),
      life: 0.55,
      max: 0.55,
      color: '#ffd35e',
      size: 2.5,
    });
  }
  return state;
}
