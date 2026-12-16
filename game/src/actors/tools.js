// Tool selection and click-to-toss: chime lure ($25), smoke cloud ($150), and the held pick ($75).
import { LURE_LIFE, LURE_RADIUS, SMOKE_LIFE, SMOKE_RADIUS, PLAY_W, PLAY_H } from '../config.js';
import { dist } from '../world/geometry.js';
import { isWallAt } from '../world/grid.js';
import { TOOLS, toolFor } from '../items/toolCatalog.js';
import { say, SPEECH } from './keeperSpeech.js';
import { recordHabit } from '../systems/routeHabit.js';

const MAX_TOSS = 175;

export function selectTool(state, id) {
  if (!TOOLS.some((t) => t.id === id)) return;
  state.tool = id;
  state.message = `${toolFor(id).name} READY - ${toolFor(id).hint}`;
  state.messageTimer = 2.0;
  if (state.soundQueue) state.soundQueue.push('select');
}

function clampToss(state, wx, wy) {
  const p = state.player;
  let dx = wx - p.x;
  let dy = wy - p.y;
  let d = Math.hypot(dx, dy);
  if (d < 1) {
    dx = 1;
    dy = 0;
    d = 1;
  }
  const maxD = Math.min(MAX_TOSS, d);
  let x = p.x + (dx / d) * maxD;
  let y = p.y + (dy / d) * maxD;
  x = Math.max(14, Math.min(PLAY_W - 14, x));
  y = Math.max(14, Math.min(PLAY_H - 14, y));
  for (let i = 0; i < 24; i++) {
    if (!isWallAt(state.round.grid, x, y)) break;
    x -= (dx / d) * 7;
    y -= (dy / d) * 7;
  }
  return { x, y };
}

export function useToolAt(state, wx, wy) {
  const tool = state.tool;
  if (tool === 'pick') {
    state.message = 'HOLD E AT A LOCKED EXIT TO USE THE PICK (-$75)';
    state.messageTimer = 2.2;
    return false;
  }
  const def = toolFor(tool);
  if ((state.stock[tool] || 0) <= 0) {
    state.message = `NO ${def.name} LEFT`;
    state.messageTimer = 1.8;
    if (state.soundQueue) state.soundQueue.push('deny');
    return false;
  }
  const pt = clampToss(state, wx, wy);
  state.stock[tool] -= 1;
  state.expenses += def.cost;
  state.stats.toolsUsed += 1;

  if (tool === 'lure') {
    state.lures.push({ x: pt.x, y: pt.y, timer: LURE_LIFE, max: LURE_LIFE, radius: LURE_RADIUS, pulse: 0 });
    state.message = `LURE TOSSED (-$${def.cost}) - keepers within reach will investigate`;
    state.messageTimer = 2.4;
    for (const k of state.round.keepers) {
      if (k.state === 'SEEN') continue;
      if (dist(k.x, k.y, pt.x, pt.y) <= LURE_RADIUS) {
        k.investigate = { x: pt.x, y: pt.y };
        k.investigateTimer = 3.8;
        k.suspicion = Math.max(k.suspicion, 46);
        k.calm = 0;
        k.nearMissArmed = true;
        if (k.state === 'ROUNDS' || k.state === 'SEARCHING') {
          if (k.state === 'ROUNDS') recordHabit(state, k);
          k.state = 'SEARCHING';
          say(k, SPEECH.lure, 'search', 2.4);
        }
      }
    }
    if (state.soundQueue) state.soundQueue.push('lure');
  } else if (tool === 'smoke') {
    state.smoke.push({ x: pt.x, y: pt.y, r: SMOKE_RADIUS, timer: SMOKE_LIFE, max: SMOKE_LIFE, pulse: 0 });
    state.message = `SMOKE TOSSED (-$${def.cost}) - sight lines cut for ${SMOKE_LIFE}s`;
    state.messageTimer = 2.4;
    if (state.soundQueue) state.soundQueue.push('smoke');
  }
  return true;
}

export function updateTools(state, dt) {
  for (const l of state.lures) {
    l.timer -= dt;
    l.pulse += dt;
  }
  state.lures = state.lures.filter((l) => l.timer > 0);
  for (const s of state.smoke) {
    s.timer -= dt;
    s.pulse += dt;
  }
  state.smoke = state.smoke.filter((s) => s.timer > 0);
}
