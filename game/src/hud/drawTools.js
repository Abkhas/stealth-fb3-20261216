// Footer strip 1: the three priced tools with hotkeys, costs, stock and active highlight.
import { C } from '../config.js';
import { panel, txt, roundRect } from './drawText.js';

export function drawTools(ctx, state, model, x, y, w, h) {
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  const gap = 4;
  const cw = (w - 12 - gap * 2) / 3;
  model.tools.forEach((t, i) => {
    const cx = x + 6 + i * (cw + gap);
    const cy = y + 5;
    const ch = h - 10;
    roundRect(ctx, cx, cy, cw, ch, 4);
    ctx.fillStyle = t.active ? 'rgba(255,201,74,0.22)' : 'rgba(0,0,0,0.22)';
    ctx.fill();
    ctx.strokeStyle = t.active ? C.gold : t.empty ? 'rgba(255,90,79,0.5)' : C.panelEdge;
    ctx.lineWidth = t.active ? 1.6 : 1;
    ctx.stroke();
    const fg = t.empty ? C.dim : t.active ? C.gold : C.cream;
    // Key cap.
    roundRect(ctx, cx + 4, cy + 5, 15, 15, 3);
    ctx.fillStyle = t.active ? C.gold : C.panelHi;
    ctx.fill();
    txt(ctx, t.key, cx + 11.5, cy + 16, { size: 9.5, weight: '800', color: t.active ? C.ink : C.cream, align: 'center' });
    txt(ctx, t.name, cx + 23, cy + 16, { size: 10.5, weight: '800', color: fg });
    txt(ctx, `-$${t.cost}`, cx + cw - 5, cy + 16, { size: 10, weight: '800', color: t.empty ? C.dim : C.goldHi, align: 'right' });
    txt(ctx, `x${t.count} LEFT`, cx + 23, cy + 28, { size: 8.6, weight: '700', color: t.empty ? C.bad : C.muted });
    if (t.active) {
      txt(ctx, 'READY', cx + cw - 5, cy + 28, { size: 8.2, weight: '800', color: C.gold, align: 'right' });
    }
  });
}
