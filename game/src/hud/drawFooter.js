// Bottom footer (832x100): tools, bank vs carry, controls strip, active tool sentence and message.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { drawTools } from './drawTools.js';
import { drawBankCarry } from './drawBankCarry.js';
import { drawControls } from './drawControls.js';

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

  drawTools(ctx, state, model, 14, y + 5, 300, 41);
  drawBankCarry(ctx, state, model, 320, y + 5, 498, 41);
  drawControls(ctx, state, model, 14, y + 48, 804);
}
