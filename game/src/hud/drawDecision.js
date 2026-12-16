// Right rail card 1: the exit decision - BANK safe versus CARRY multiplied loot, caught drop and load.
import { C } from '../config.js';
import { panel, txt, fitText, measure } from './drawText.js';

function decisionBox(ctx, x, y, w, h, opts) {
  const { label, tag, value, sub, color, tint } = opts;
  panel(ctx, x, y, w, h, { fill: tint, stroke: color, radius: 5, lw: 1.2 });
  txt(ctx, label, x + 6, y + 13, { size: 8.6, weight: '800', color });
  if (tag) txt(ctx, tag, x + w - 6, y + 13, { size: 7.8, weight: '800', color: C.muted, align: 'right' });
  txt(ctx, fitText(ctx, value, w - 12, 19, '800'), x + 6, y + 31, { size: 19, weight: '800', color, shadow: true });
  txt(ctx, fitText(ctx, sub, w - 12, 8.2, '700'), x + 6, y + 41, { size: 8.2, weight: '700', color: C.cream });
}

export function drawDecision(ctx, state, model, x, y, w) {
  const h = 92;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  txt(ctx, 'DECISION AT EXIT', x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  txt(ctx, 'BANK vs CARRY', x + w - 8, y + 13, { size: 8, weight: '800', color: C.dim, align: 'right' });

  const gap = 5;
  const bw = (w - 12 - gap) / 2;
  const by = y + 18;
  const bh = 46;
  decisionBox(ctx, x + 6, by, bw, bh, {
    label: 'BANK',
    tag: 'SAFE',
    value: `$${model.bank}`,
    sub: `NET $${model.netBank}`,
    color: C.good,
    tint: 'rgba(98,240,180,0.1)',
  });
  decisionBox(ctx, x + 6 + bw + gap, by, bw, bh, {
    label: 'CARRY',
    tag: 'x1.75',
    value: `$${model.carry}`,
    sub: `NET $${model.netCarry}`,
    color: C.gold,
    tint: 'rgba(255,201,74,0.1)',
  });

  // Exact loss if caught, alarm add, and the loot-load speed penalty.
  const ly = y + 73;
  const loss = `CAUGHT DROPS $${model.caughtDrop}`;
  txt(ctx, fitText(ctx, loss, w - 74, 8.4, '800'), x + 8, ly, { size: 8.4, weight: '800', color: C.bad });
  txt(ctx, `+${model.carryAlarm}% ALARM`, x + w - 8, ly, { size: 8.4, weight: '800', color: C.warn, align: 'right' });
  const load = `LOAD ${model.relicsCarried} RELICS ${model.glassCount} GLASS -${model.loadPct}% SPEED`;
  txt(ctx, fitText(ctx, load, w - 16, 8, '700'), x + 8, y + 85, { size: 8, weight: '700', color: model.loadPct > 0 ? C.cream : C.dim });
  return y + h;
}
