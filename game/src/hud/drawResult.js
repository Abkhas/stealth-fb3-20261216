// Round result overlay: bank/carry choice, purse breakdown, tool costs, payout, time, caught and near misses.
import { C, FONT_BODY } from '../config.js';
import { panel, txt, badge, roundRect, fitText } from './drawText.js';
import { fmtTime } from '../world/geometry.js';
import { LEVELS } from '../levels/levelIndex.js';

export function drawResult(ctx, state) {
  const r = state.result;
  if (!r) return;
  ctx.fillStyle = 'rgba(3,12,16,0.82)';
  ctx.fillRect(0, 0, 1024, 640);
  const w = 660, h = 500;
  const x = (1024 - w) / 2, y = (640 - h) / 2;
  panel(ctx, x, y, w, h, { fill: '#0c252c', stroke: C.gold, radius: 12, lw: 2 });
  ctx.fillStyle = C.gold;
  ctx.fillRect(x + 24, y + 62, w - 48, 2);

  const isCarry = r.choice === 'carry';
  badge(ctx, `ROUND ${r.round} OF ${LEVELS.length}`, x + 28, y + 22, { bg: C.panelHi, fg: C.goldHi, size: 10, h: 20, padX: 8 });
  txt(ctx, 'ROUND CLEARED', x + w - 28, y + 38, { size: 14, weight: '800', color: C.good, align: 'right' });
  txt(ctx, r.roundName, x + 28, y + 100, { size: 36, weight: '800', color: C.cream, shadow: true });
  badge(ctx, isCarry ? 'CARRIED - +12% ALARM' : 'BANKED SAFE', x + 28, y + 116, { bg: isCarry ? C.gold : C.good, fg: C.ink, size: 12, h: 24, padX: 12 });

  // Breakdown rows.
  const rows = [
    ['LOOT PURSE', `$${r.base}`],
    ['TIDE GLASS', `${r.glass} x $15 = $${r.glassValue}`],
    ['BANK VALUE', `$${r.bank}`],
    ['CARRY VALUE', `$${r.carry}  (+12% ALARM)`],
    ['GROSS CHOSEN', `$${r.gross}`],
    ['TOOLS USED', `-$${r.expenses}`],
  ];
  let ry = y + 164;
  rows.forEach(([label, value], i) => {
    roundRect(ctx, x + 28, ry, w - 56, 28, 5);
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.065)';
    ctx.fill();
    txt(ctx, label, x + 42, ry + 19, { size: 12, weight: '800', color: C.muted });
    txt(ctx, value, x + w - 42, ry + 19, { size: 12.5, weight: '800', color: i === 3 ? C.goldHi : C.cream, align: 'right' });
    ry += 32;
  });

  // Payout box.
  const py = ry + 6;
  roundRect(ctx, x + 28, py, w - 56, 74, 8);
  ctx.fillStyle = 'rgba(98,240,180,0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(98,240,180,0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  txt(ctx, 'PAYOUT BANKED', x + 44, py + 22, { size: 11, weight: '800', color: C.muted });
  txt(ctx, `$${r.payout}`, x + 44, py + 58, { size: 40, weight: '800', color: C.good, shadow: true });
  txt(ctx, `TIME ${fmtTime(r.time)} / PAR ${fmtTime(r.par)}`, x + w - 44, py + 30, { size: 12, weight: '800', color: r.underPar ? C.good : C.warn, align: 'right' });
  txt(ctx, r.underPar ? 'UNDER PAR' : 'OVER PAR', x + w - 44, py + 46, { size: 10, weight: '800', color: r.underPar ? C.good : C.warn, align: 'right' });
  txt(ctx, `CAUGHT ${r.caught}  ·  NEAR MISSES ${r.nearMisses}`, x + w - 44, py + 62, { size: 10.5, weight: '700', color: C.cream, align: 'right' });

  // Campaign totals and prompts.
  const cy = py + 92;
  txt(ctx, `CAMPAIGN BANKED $${state.campaign.bankedTotal || 0}`, x + 32, cy, { size: 12, weight: '800', color: C.goldHi });
  txt(ctx, `${state.campaign.unlocked || 1}/7 ROUNDS OPEN`, x + w - 32, cy, { size: 11, weight: '800', color: C.muted, align: 'right' });
  const last = r.round >= LEVELS.length;
  const prompt = last ? 'CAMPAIGN COMPLETE - PRESS ENTER FOR TITLE' : `PRESS ENTER FOR ROUND ${r.round + 1}`;
  txt(ctx, prompt, x + w / 2, y + h - 44, { size: 18, weight: '800', color: C.gold, align: 'center', shadow: true });
  txt(ctx, 'R RETRY ROUND   ·   T TITLE', x + w / 2, y + h - 22, { size: 10.5, weight: '700', color: C.muted, align: 'center' });
}
