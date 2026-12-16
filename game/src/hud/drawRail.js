// Right rail container: decision, state, roster, timers and checklist cards plus bottom hints.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { drawDecision } from './drawDecision.js';
import { drawStateCard } from './drawStateCard.js';
import { drawRoster } from './drawRoster.js';
import { drawTimers } from './drawTimers.js';
import { drawChecklist } from './drawChecklist.js';
import { txt } from './drawText.js';

export function drawRail(ctx, state, model) {
  const { x, y, w, h } = LAYOUT.rail;
  ctx.fillStyle = '#081c22';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.panelEdge;
  ctx.fillRect(x, y, 2, h);
  const ix = x + 6;
  const iw = w - 12;
  let cy = y + 6;
  cy = drawDecision(ctx, state, model, ix, cy, iw) + 4;
  cy = drawStateCard(ctx, state, model, ix, cy, iw) + 4;
  cy = drawRoster(ctx, state, model, ix, cy, iw) + 4;
  cy = drawTimers(ctx, state, model, ix, cy, iw) + 4;
  cy = drawChecklist(ctx, state, model, ix, cy, iw) + 4;

  // Bottom hint lines under the cards.
  const hy = Math.max(cy + 8, y + h - 48);
  ctx.fillStyle = C.panelEdge;
  ctx.fillRect(ix, hy - 6, iw, 1);
  const hint = state.pausedFrom ? 'PAUSED - P TO RESUME' : 'P PAUSE · R RESTART · ESC PAUSE';
  txt(ctx, hint, x + w / 2, hy + 8, { size: 9.4, weight: '800', color: state.pausedFrom ? C.gold : C.cream, align: 'center' });
  txt(ctx, 'HOLD E: TAKE / PINCH / PICK', x + w / 2, hy + 22, { size: 8.6, weight: '700', color: C.muted, align: 'center' });
  txt(ctx, 'BANK KEEPS LOOT SAFE · CARRY RISKS IT', x + w / 2, hy + 35, { size: 8.4, weight: '700', color: C.dim, align: 'center' });
}
