// Right rail card 5: seven-round checklist with names, par times, locks and best payouts.
import { C } from '../config.js';
import { panel, txt, fitText } from './drawText.js';
import { fmtTime } from '../world/geometry.js';

export function drawChecklist(ctx, state, model, x, y, w) {
  const rows = model.checklist;
  const rowH = 13;
  const h = 18 + rows.length * rowH + 5;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, 'ROUNDS', x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  txt(ctx, `${rows.filter((r) => r.done).length}/7 CLEARED`, x + w - 8, y + 13, { size: 8, weight: '800', color: C.dim, align: 'right' });
  rows.forEach((r, i) => {
    const ry = y + 18 + i * rowH;
    if (r.current) {
      ctx.fillStyle = 'rgba(255,201,74,0.18)';
      ctx.fillRect(x + 3, ry, w - 6, rowH - 1);
    }
    const col = r.current ? C.gold : r.unlocked ? (r.done ? C.good : C.cream) : C.dim;
    const mark = r.done ? '✓' : r.unlocked ? `${r.number}` : '×';
    txt(ctx, mark, x + 8, ry + 10, { size: 8.8, weight: '800', color: col });
    const name = fitText(ctx, r.name, w - 80, 8.6, '700');
    txt(ctx, name, x + 19, ry + 10, { size: 8.6, weight: '700', color: col });
    const right = r.best != null ? `$${r.best}` : `PAR ${fmtTime(r.par)}`;
    txt(ctx, right, x + w - 7, ry + 10, { size: 8.2, weight: '700', color: r.done ? C.good : r.unlocked ? C.muted : C.dim, align: 'right' });
  });
  return y + h;
}
