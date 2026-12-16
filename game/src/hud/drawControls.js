// Footer strip 3: controls strip, active-tool sentence and the latest event message.
import { C } from '../config.js';
import { panel, txt, fitText } from './drawText.js';

export function drawControls(ctx, state, model, x, y, w) {
  const ctrlW = 528;
  panel(ctx, x, y, ctrlW, 37, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, 'WASD / ARROWS MOVE   ·   SHIFT SNEAK   ·   E TAKE / PINCH / PICK (HOLD)', x + 8, y + 14, { size: 8.6, weight: '800', color: C.cream });
  txt(ctx, '1-3 TOOLS   ·   CLICK TOSS   ·   P / ESC PAUSE   ·   R RESTART', x + 8, y + 29, { size: 8.6, weight: '800', color: C.goldHi });

  const tx = x + ctrlW + 6;
  const tw = w - ctrlW - 6;
  panel(ctx, tx, y, tw, 37, { fill: C.panel, stroke: 'rgba(255,201,74,0.5)', radius: 6 });
  const tool = model.tools.find((t) => t.active) || model.tools[0];
  txt(ctx, `ACTIVE TOOL: ${tool.name}`, tx + 8, y + 13, { size: 8.6, weight: '800', color: C.gold });
  txt(ctx, fitText(ctx, model.toolHint, tw - 16, 9.4, '800'), tx + 8, y + 27, { size: 9.4, weight: '800', color: C.cream });

  const msg = model.message || 'STEAL 3 RELICS, REACH THE NAMED EXIT, THEN CHOOSE BANK OR CARRY';
  txt(ctx, fitText(ctx, msg, w, 9.6, '800'), x + 2, y + 49, { size: 9.6, weight: '800', color: model.message ? C.gold : C.muted, shadow: true });
}
