// Top header: round name, objective, alarm meter, timer, loot purse and brand block.
import { C } from '../config.js';
import { LAYOUT } from './layout.js';
import { txt, bar, badge, fitText, measure } from './drawText.js';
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

  // Left block: round pill, level name, objective.
  badge(ctx, `ROUND ${model.roundNumber}/${model.checklist.length}`, 16, 6, { bg: C.gold, fg: C.ink, size: 10, h: 17, padX: 7 });
  txt(ctx, fitText(ctx, model.roundName, 328, 24, '800'), 16, 44, { size: 24, weight: '800', color: C.cream, shadow: true });
  txt(ctx, fitText(ctx, model.objective, 328, 10.5, '700'), 16, 56, { size: 10.5, weight: '700', color: C.goldHi });

  // Alarm block x352..492.
  const ax = 352;
  const aw = 140;
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(ax - 8, 6, aw + 16, 48);
  txt(ctx, 'ALARM', ax, 17, { size: 10, weight: '800', color: C.muted });
  txt(ctx, model.alarmText, ax + aw, 17, { size: 13, weight: '800', color: model.alarmBand.color, align: 'right' });
  bar(ctx, ax, 22, aw, 11, model.alarm / 100, model.alarmBand.color);
  txt(ctx, model.alarmBand.label, ax, 49, { size: 11.5, weight: '800', color: model.alarmBand.color });
  txt(ctx, model.alarmEffect, ax + aw, 49, { size: 9.5, weight: '800', color: C.cream, align: 'right' });

  // Timer block x504..620.
  const tx = 504;
  const tw = 116;
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(tx - 8, 6, tw + 16, 48);
  txt(ctx, 'TIME', tx, 17, { size: 10, weight: '800', color: C.muted });
  txt(ctx, model.timeText, tx, 43, { size: 24, weight: '800', color: model.underPar ? C.cream : C.warn, shadow: true });
  txt(ctx, `PAR ${model.parText}`, tx + tw, 31, { size: 10.5, weight: '800', color: model.underPar ? C.good : C.warn, align: 'right' });
  txt(ctx, model.underPar ? 'UNDER PAR' : 'OVER PAR', tx + tw, 45, { size: 9, weight: '800', color: model.underPar ? C.good : C.warn, align: 'right' });

  // Loot block x632..798.
  const lx = 632;
  const lw = 166;
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(lx - 8, 6, lw + 16, 48);
  txt(ctx, 'LOOT', lx, 17, { size: 10, weight: '800', color: C.muted });
  txt(ctx, `$${model.purse}`, lx, 44, { size: 28, weight: '800', color: C.gold, shadow: true });
  txt(ctx, `RELICS ${model.relicsCarried}/${model.relicsTotal}`, lx + lw, 30, { size: 10.5, weight: '800', color: C.cream, align: 'right' });
  txt(ctx, `GLASS ${model.glassCount} x$15`, lx + lw, 42, { size: 9.8, weight: '800', color: C.cyan, align: 'right' });
  txt(ctx, `CARRY $${model.carry}`, lx + lw, 55, { size: 10.2, weight: '800', color: C.goldHi, align: 'right' });

  // Brand block x808..1014.
  ctx.fillStyle = C.panelEdge;
  ctx.fillRect(804, 8, 1, 44);
  drawLegendIcon(ctx, 'lamp', 822, 19, 16, C.gold);
  txt(ctx, 'LANTERN LOCK', 834, 24, { size: 14, weight: '800', color: C.gold, shadow: true });
  txt(ctx, 'SNEAK. PINCH. BANK.', 834, 36, { size: 8.5, weight: '800', color: C.cream });
  txt(ctx, `BANKED $${model.bankedTotal}`, 1014, 24, { size: 12, weight: '800', color: C.good, align: 'right' });
  txt(ctx, `${model.unlockCount}/7 ROUNDS OPEN`, 1014, 36, { size: 9, weight: '700', color: C.muted, align: 'right' });
}
