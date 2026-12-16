// Footer strip 2: bank ($180 safe) versus carry ($165 x1.75 = $289, +12% alarm, caught drops $289).
import { C } from '../config.js';
import { panel, txt, badge, fitText, measure } from './drawText.js';

export function drawBankCarry(ctx, state, model, x, y, w, h) {
  const gap = 6;
  const bw = (w - gap) / 2;

  // Bank card.
  panel(ctx, x, y, bw, h, { fill: C.panel, stroke: 'rgba(98,240,180,0.45)', radius: 6 });
  txt(ctx, 'BANK', x + 8, y + 12, { size: 8.5, weight: '800', color: C.good });
  txt(ctx, fitText(ctx, `PURSE $${model.purse} + GLASS ${model.glassCount}x$15`, bw - 52, 7.6, '700'), x + bw - 7, y + 12, { size: 7.6, weight: '700', color: C.muted, align: 'right' });
  const bankStr = `$${model.bank}`;
  txt(ctx, bankStr, x + 8, y + 32, { size: 20, weight: '800', color: C.good, shadow: true });
  const bankW = measure(ctx, bankStr, 20, '800');
  txt(ctx, 'SAFE', x + 8 + bankW + 4, y + 31, { size: 9.5, weight: '800', color: C.good });
  txt(ctx, `NET $${model.netBank}`, x + bw - 7, y + 29, { size: 9.5, weight: '800', color: C.cream, align: 'right' });
  txt(ctx, `AFTER -$${model.expenses} TOOLS`, x + bw - 7, y + 39, { size: 7.2, weight: '700', color: C.dim, align: 'right' });

  // Carry card.
  const cx = x + bw + gap;
  panel(ctx, cx, y, bw, h, { fill: C.panel, stroke: 'rgba(255,201,74,0.55)', radius: 6 });
  txt(ctx, 'CARRY', cx + 8, y + 12, { size: 8.5, weight: '800', color: C.gold });
  badge(ctx, '+12% ALARM', cx + bw - 6, y + 2, { bg: C.bad, fg: C.white, size: 7.6, h: 14, padX: 5, align: 'right' });
  txt(ctx, `$${model.purse} x1.75=$${model.carry}`, cx + 8, y + 32, { size: 16, weight: '800', color: C.gold, shadow: true });
  txt(ctx, `NET $${model.netCarry} AFTER -$${model.expenses} TOOLS`, cx + 8, y + 39, { size: 7.2, weight: '700', color: C.dim });
  txt(ctx, `CAUGHT DROPS $${model.caughtDrop}`, cx + bw - 7, y + 39, { size: 7.2, weight: '800', color: C.bad, align: 'right' });
}
