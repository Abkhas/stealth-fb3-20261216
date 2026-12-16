// Top header: round name, objective, alarm meter, round timer and banked total.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { txt, panel, bar, badge, fitText } from './drawText.js';
import { drawLegendIcon } from './drawIcons.js';

export function drawHeader(ctx, state, model) {
  const { x, y, w, h } = LAYOUT.header;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#12343c');
  g.addColorStop(1, '#0a2026');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.gold;
  ctx.fillRect(x, y + h - 3, w, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(x, y + h - 4, w, 1);

  // Round pill + level name + objective.
  badge(ctx, `ROUND ${model.roundNumber}/${model.checklist.length}`, 16, 9, { bg: C.gold, fg: C.ink, size: 10, h: 17, padX: 7 });
  const nameX = 16;
  txt(ctx, fitText(ctx, model.roundName, 300, 23, '800'), nameX, 46, { size: 23, weight: '800', color: C.cream, shadow: true, maxWidth: 300 });
  txt(ctx, fitText(ctx, model.objective, 380, 10.5, '700'), 16, 57, { size: 10.5, weight: '700', color: C.goldHi, maxWidth: 380 });

  // Alarm block.
  const ax = 418;
  txt(ctx, 'ALARM', ax, 17, { size: 10, weight: '800', color: C.muted });
  txt(ctx, model.alarmText, ax + 150, 17, { size: 12, weight: '800', color: model.alarmBand.color, align: 'right' });
  bar(ctx, ax, 23, 150, 10, model.alarm / 100, model.alarmBand.color);
  txt(ctx, model.alarmBand.label, ax, 48, { size: 11, weight: '800', color: model.alarmBand.color });
  txt(ctx, 'CARRY +12%', ax + 150, 48, { size: 9.5, weight: '700', color: C.dim, align: 'right' });

  // Timer block.
  const tx = 596;
  txt(ctx, 'TIME', tx, 17, { size: 10, weight: '800', color: C.muted });
  txt(ctx, model.timeText, tx, 43, { size: 24, weight: '800', color: model.underPar ? C.cream : C.warn, shadow: true });
  txt(ctx, `PAR ${model.parText}`, tx + 78, 43, { size: 11, weight: '700', color: model.underPar ? C.good : C.warn });
  txt(ctx, model.underPar ? 'UNDER PAR' : 'OVER PAR', tx + 78, 56, { size: 9, weight: '800', color: model.underPar ? C.good : C.warn });

  // Title block on the right.
  const rx = 760;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(rx - 12, 8, 266, 44);
  drawLegendIcon(ctx, 'lamp', rx + 4, 30, 20, C.gold);
  txt(ctx, 'LANTERN LOCK', rx + 20, 28, { size: 17, weight: '800', color: C.gold, shadow: true });
  txt(ctx, 'SNEAK. PINCH. BANK.', rx + 20, 42, { size: 9.5, weight: '800', color: C.cream });
  txt(ctx, `BANKED $${model.bankedTotal}`, 1010, 28, { size: 12, weight: '800', color: C.good, align: 'right' });
  txt(ctx, `${model.unlockCount}/7 ROUNDS OPEN`, 1010, 42, { size: 9.5, weight: '700', color: C.muted, align: 'right' });
}
