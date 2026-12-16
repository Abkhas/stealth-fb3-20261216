// Right rail card 3: keeper roster with name, state + suspicion %, bar and gold habit marker.
import { C } from '../config.js';
import { panel, txt, fitText, measure } from './drawText.js';

export function drawRoster(ctx, state, model, x, y, w) {
  const rows = model.roster.rows;
  const rowH = 23;
  const h = 18 + rows.length * rowH + 4;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  const anyHabit = rows.some((r) => r.habit);
  txt(ctx, `KEEPERS ${rows.length}`, x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  txt(ctx, anyHabit ? 'H = ROUTE HABIT' : 'STATE · SUSP', x + w - 8, y + 13, { size: 7.8, weight: '800', color: anyHabit ? C.gold : C.dim, align: 'right' });
  rows.forEach((r, i) => {
    const ry = y + 18 + i * rowH;
    if (r.active) {
      ctx.fillStyle = 'rgba(255,90,79,0.14)';
      ctx.fillRect(x + 3, ry, w - 6, rowH - 1);
    }
    if (i > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x + 6, ry, w - 12, 1);
    }
    ctx.fillStyle = r.color;
    ctx.beginPath();
    ctx.arc(x + 11, ry + 9, 3.2, 0, Math.PI * 2);
    ctx.fill();
    const nameMax = w - 18 - 86;
    const name = fitText(ctx, r.name.toUpperCase(), nameMax, 11.5, '800');
    txt(ctx, name, x + 18, ry + 11, { size: 11.5, weight: '800', color: r.active ? C.white : C.cream });
    if (r.habit) {
      const nw = Math.min(nameMax, measure(ctx, name, 11.5, '800'));
      const hx = Math.min(x + w - 92, x + 18 + nw + 9);
      ctx.fillStyle = C.gold;
      ctx.beginPath();
      ctx.arc(hx, ry + 7.5, 6, 0, Math.PI * 2);
      ctx.fill();
      txt(ctx, 'H', hx, ry + 10.5, { size: 8, weight: '800', color: C.ink, align: 'center' });
    }
    txt(ctx, `${r.state} ${r.suspicion}%`, x + w - 7, ry + 11, { size: 10, weight: '800', color: r.stateColor, align: 'right' });
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(x + 18, ry + 16, w - 25, 4);
    if (r.suspicion > 0) {
      ctx.fillStyle = r.stateColor;
      ctx.fillRect(x + 18, ry + 16, Math.max(2, ((w - 25) * Math.min(100, r.suspicion)) / 100), 4);
    }
  });
  return y + h;
}
