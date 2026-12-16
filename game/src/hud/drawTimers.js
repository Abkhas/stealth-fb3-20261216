// Right rail card 3: on-site timers for the pump beat, bell, lamp lighter and exit seal.
import { C } from '../config.js';
import { panel, txt } from './drawText.js';

export function drawTimers(ctx, state, model, x, y, w) {
  const rows = model.timers;
  const h = 18 + rows.length * 17 + 4;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, 'ON-SITE TIMERS', x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  rows.forEach((t, i) => {
    const ry = y + 18 + i * 17;
    const col = t.active ? (t.key === 'pump' ? C.orange || C.amber : C.warn) : C.cream;
    txt(ctx, t.label, x + 8, ry + 10, { size: 8.2, weight: '800', color: C.dim });
    txt(ctx, t.value, x + w - 8, ry + 10, { size: 8.6, weight: '800', color: col, align: 'right' });
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(x + 8, ry + 13, w - 16, 2);
    if (t.progress > 0) {
      ctx.fillStyle = t.active ? C.amber : C.muted;
      ctx.fillRect(x + 8, ry + 13, (w - 16) * Math.max(0, Math.min(1, t.progress)), 2);
    }
  });
  return y + h;
}
