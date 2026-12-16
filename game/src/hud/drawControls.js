// Footer row 1 right: active tool + hint + latest message; footer row 2: single-line controls strip.
import { C } from '../config.js';
import { panel, txt, fitText } from './drawText.js';

export function drawControls(ctx, state, model, x, y, w, h) {
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: 'rgba(255,201,74,0.5)', radius: 6 });
  const tool = model.tools.find((t) => t.active) || model.tools[0];
  txt(ctx, `ACTIVE TOOL: ${tool.name}`, x + 8, y + 14, { size: 9.8, weight: '800', color: C.gold });
  txt(ctx, fitText(ctx, model.toolHint, w - 150, 8.6, '700'), x + w - 8, y + 14, { size: 8.6, weight: '700', color: C.cream, align: 'right' });
  const msg = model.message || 'STEAL 3 RELICS, REACH THE NAMED EXIT, THEN CHOOSE BANK OR CARRY';
  txt(ctx, fitText(ctx, msg, w - 16, 10.4, '800'), x + 8, y + 30, { size: 10.4, weight: '800', color: model.message ? C.goldHi : C.muted });

  // Single-line controls strip at y = footer + 49 (589).
  const sy = y + 44;
  panel(ctx, 14, sy, 800, 18, { fill: C.panel, stroke: C.panelEdge, radius: 5 });
  const strip = 'WASD / ARROWS MOVE  ·  SHIFT SNEAK  ·  E HOLD TAKE / PINCH / PICK  ·  1-3 TOOLS  ·  CLICK TOSS  ·  P / ESC PAUSE  ·  R RESTART';
  txt(ctx, fitText(ctx, strip, 788, 9.2, '800'), 20, sy + 12.5, { size: 9.2, weight: '800', color: C.cream });
}
