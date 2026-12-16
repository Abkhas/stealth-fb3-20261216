// Right rail container: draws the five stacked cards top to bottom.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { drawStateCard } from './drawStateCard.js';
import { drawRoster } from './drawRoster.js';
import { drawTimers } from './drawTimers.js';
import { drawLegend } from './drawLegend.js';
import { drawChecklist } from './drawChecklist.js';

export function drawRail(ctx, state, model) {
  const { x, y, w, h } = LAYOUT.rail;
  ctx.fillStyle = '#081c22';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.panelEdge;
  ctx.fillRect(x, y, 2, h);
  const ix = x + 6;
  const iw = w - 12;
  let cy = y + 6;
  cy = drawStateCard(ctx, state, model, ix, cy, iw) + 4;
  cy = drawRoster(ctx, state, model, ix, cy, iw) + 4;
  cy = drawTimers(ctx, state, model, ix, cy, iw) + 4;
  cy = drawLegend(ctx, state, model, ix, cy, iw) + 4;
  cy = drawChecklist(ctx, state, model, ix, cy, iw) + 4;
  if (cy < y + h - 16) {
    const hint = state.pausedFrom ? 'PAUSED - P TO RESUME' : 'P PAUSE · R RESTART · ESC PAUSE';
    ctx.fillStyle = C.panelEdge;
    ctx.fillRect(ix, y + h - 22, iw, 1);
    ctx.fillStyle = C.dim;
    ctx.font = '700 8.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(hint, x + w / 2, y + h - 8);
  }
}
