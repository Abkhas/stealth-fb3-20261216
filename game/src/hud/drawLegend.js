// Right rail card 4: seven legend icon rows.
import { C } from '../config.js';
import { panel, txt } from './drawText.js';
import { drawLegendIcon } from './drawIcons.js';

export function drawLegend(ctx, state, model, x, y, w) {
  const rows = model.legend;
  const h = 18 + rows.length * 14 + 4;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, 'LEGEND', x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  rows.forEach((row, i) => {
    const ry = y + 18 + i * 14;
    drawLegendIcon(ctx, row.icon, x + 15, ry + 7, 11, row.color);
    txt(ctx, row.label, x + 27, ry + 10, { size: 8.6, weight: '700', color: C.cream });
  });
  return y + h;
}
