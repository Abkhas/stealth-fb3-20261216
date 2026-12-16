// Right rail card 2: keeper roster with name, state ladder word and suspicion percentage.
import { C } from '../config.js';
import { panel, txt, fitText } from './drawText.js';

export function drawRoster(ctx, state, model, x, y, w) {
  const rows = model.roster.rows;
  const h = 20 + rows.length * 19 + 4;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, `KEEPERS ${rows.length}`, x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  txt(ctx, 'STATE  SUSP', x + w - 8, y + 13, { size: 8, weight: '800', color: C.dim, align: 'right' });
  rows.forEach((r, i) => {
    const ry = y + 20 + i * 19;
    if (r.active) {
      ctx.fillStyle = 'rgba(255,90,79,0.12)';
      ctx.fillRect(x + 3, ry - 1, w - 6, 18);
    }
    ctx.fillStyle = r.color;
    ctx.beginPath();
    ctx.arc(x + 10, ry + 8, 3, 0, Math.PI * 2);
    ctx.fill();
    const name = fitText(ctx, r.name.toUpperCase(), w - 86, 9.5, '700');
    txt(ctx, name, x + 17, ry + 10, { size: 9.5, weight: '700', color: r.active ? C.white : C.cream });
    const right = `${r.state} ${r.suspicion}%`;
    txt(ctx, right, x + w - 6, ry + 10, { size: 8.2, weight: '800', color: r.stateColor, align: 'right' });
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(x + 17, ry + 13, w - 23, 3);
    if (r.suspicion > 0) {
      ctx.fillStyle = r.stateColor;
      ctx.fillRect(x + 17, ry + 13, Math.max(2, ((w - 23) * Math.min(100, r.suspicion)) / 100), 3);
    }
  });
  return y + h;
}
