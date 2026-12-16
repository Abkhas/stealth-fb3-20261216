// Footer row 3: horizontal seven-item legend strip (icon + label per item).
import { C } from '../config.js';
import { panel, txt, fitText } from './drawText.js';
import { drawLegendIcon } from './drawIcons.js';

export function drawLegendStrip(ctx, state, model, x, y, w, h) {
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  const rows = model.legend;
  const cellW = (w - 8) / rows.length;
  rows.forEach((row, i) => {
    const cx = x + 4 + i * cellW;
    if (i > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(cx, y + 5, 1, h - 10);
    }
    drawLegendIcon(ctx, row.icon, cx + 13, y + h / 2, 14, row.color);
    txt(ctx, fitText(ctx, row.label, cellW - 26, 9.2, '700'), cx + 23, y + h / 2 + 3.2, { size: 9.2, weight: '700', color: C.cream });
  });
}
