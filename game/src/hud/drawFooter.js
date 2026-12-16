// Bottom footer (832x100): tools, active-tool/message panel, single-line controls strip and legend strip.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { drawTools } from './drawTools.js';
import { drawControls } from './drawControls.js';
import { drawLegendStrip } from './drawLegendStrip.js';

export function drawFooter(ctx, state, model) {
  const { x, y, w, h } = LAYOUT.footer;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#0c252c');
  g.addColorStop(1, '#07191f');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.gold;
  ctx.fillRect(x, y, w, 2);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(x, y + 2, w, 1);

  drawTools(ctx, state, model, 14, y + 5, 296, 40);
  drawControls(ctx, state, model, 316, y + 5, 496, 40);
  drawLegendStrip(ctx, state, model, 14, y + 70, 800, 28);
}
