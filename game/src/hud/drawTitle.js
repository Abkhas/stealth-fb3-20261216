// Title screen: giant name, three-verb tagline, seven rounds with par, controls and footer counts.
import { C, FONT, FONT_BODY } from '../config.js';
import { LEVELS } from '../levels/levelIndex.js';
import { isUnlocked } from '../systems/campaign.js';
import { txt, panel, badge, roundRect, fitText, wrapLines } from './drawText.js';
import { drawLegendIcon, drawLootShape } from './drawIcons.js';
import { fmtTime } from '../world/geometry.js';

const TOTAL_KEEPERS = LEVELS.reduce((n, l) => n + l.keepers.length, 0);

export function drawTitle(ctx, state) {
  const campaign = state.campaign;
  const pulse = 0.5 + 0.5 * Math.sin(state.time * 3.2);
  // Dark vignette so the backdrop scene stays readable behind the type.
  const vg = ctx.createLinearGradient(0, 0, 0, 640);
  vg.addColorStop(0, 'rgba(4,16,20,0.82)');
  vg.addColorStop(0.45, 'rgba(4,16,20,0.62)');
  vg.addColorStop(1, 'rgba(4,16,20,0.9)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 1024, 640);

  // Top rule and badge.
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 0, 1024, 4);
  badge(ctx, 'A TIDAL LOCK HOUSE STEALTH GAME', 512, 26, { bg: C.gold, fg: C.ink, size: 12, h: 24, padX: 12, align: 'center' });

  // Giant name with layered shadow.
  const title = 'LANTERN LOCK';
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `900 112px ${FONT}`;
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillText(title, 516, 170);
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#3a1c08';
  ctx.strokeText(title, 512, 166);
  const tg = ctx.createLinearGradient(0, 80, 0, 170);
  tg.addColorStop(0, '#fff4c2');
  tg.addColorStop(0.55, '#ffc94a');
  tg.addColorStop(1, '#ff8a2a');
  ctx.fillStyle = tg;
  ctx.fillText(title, 512, 166);
  ctx.restore();

  // Three-verb tagline.
  txt(ctx, 'SNEAK.  PINCH.  BANK.', 512, 222, { size: 38, weight: '800', color: C.cream, align: 'center', shadow: true });
  txt(ctx, 'Seven rounds at night. Thirty named keepers. One rolling tide.', 512, 250, { size: 13, weight: '600', family: FONT_BODY, color: C.goldHi, align: 'center' });

  // Rounds panel.
  const px = 56, py = 276, pw = 552, ph = 278;
  panel(ctx, px, py, pw, ph, { fill: 'rgba(10,32,38,0.94)', stroke: C.panelEdge, radius: 10 });
  txt(ctx, 'THE 7 ROUNDS', px + 16, py + 24, { size: 13, weight: '800', color: C.gold });
  txt(ctx, 'PAR TIME · KEEPERS · LOCK · BEST', px + pw - 16, py + 24, { size: 9.5, weight: '800', color: C.muted, align: 'right' });
  const sel = Math.max(0, Math.min(LEVELS.length - 1, state.titleRound ?? campaign.currentRound ?? 0));
  LEVELS.forEach((def, i) => {
    const ry = py + 36 + i * 34;
    const unlocked = isUnlocked(campaign, i);
    const best = campaign.best[`r${i + 1}`];
    const active = i === sel;
    roundRect(ctx, px + 10, ry, pw - 20, 30, 6);
    ctx.fillStyle = active ? 'rgba(255,201,74,0.2)' : i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.015)';
    ctx.fill();
    ctx.strokeStyle = active ? C.gold : 'rgba(31,85,96,0.55)';
    ctx.lineWidth = active ? 1.6 : 1;
    ctx.stroke();
    badge(ctx, `${i + 1}`, px + 18, ry + 6, { bg: active ? C.gold : unlocked ? C.panelHi : '#1a2a2e', fg: active ? C.ink : unlocked ? C.cream : C.dim, size: 11, h: 18, padX: 7 });
    txt(ctx, def.name, px + 48, ry + 20, { size: 13, weight: '800', color: unlocked ? (active ? C.gold : C.cream) : C.dim, maxWidth: 250 });
    txt(ctx, `PAR ${fmtTime(def.par)}`, px + 330, ry + 20, { size: 11, weight: '800', color: unlocked ? C.cream : C.dim, align: 'right' });
    txt(ctx, `${def.keepers.length} KEEPERS`, px + 430, ry + 20, { size: 10.5, weight: '700', color: unlocked ? C.muted : C.dim, align: 'right' });
    const lockText = def.locked ? 'LOCKED EXIT' : 'OPEN EXIT';
    txt(ctx, best ? `BEST $${best.payout}` : lockText, px + pw - 20, ry + 20, { size: 10, weight: '800', color: best ? C.good : unlocked ? C.goldHi : C.dim, align: 'right' });
  });

  // Controls panel.
  const cx = 624, cy = 276, cw = 344, ch = 278;
  panel(ctx, cx, cy, cw, ch, { fill: 'rgba(10,32,38,0.94)', stroke: C.panelEdge, radius: 10 });
  txt(ctx, 'CONTROLS', cx + 16, cy + 24, { size: 13, weight: '800', color: C.gold });
  const rows = [
    ['WASD / ARROWS', 'MOVE'],
    ['SHIFT', 'SNEAK - SOFT FOOTFALL'],
    ['E (HOLD)', 'TAKE LOOT / PINCH LAMP / PICK LOCK'],
    ['1 / 2 / 3', 'LURE $25 · SMOKE $150 · PICK $75'],
    ['MOUSE CLICK', 'TOSS ACTIVE TOOL'],
    ['P / ESC', 'PAUSE     ·     R  RESTART'],
    ['B / C', 'BANK OR CARRY AT THE EXIT'],
  ];
  rows.forEach(([k, v], i) => {
    const ry = cy + 42 + i * 26;
    roundRect(ctx, cx + 14, ry - 12, 104, 20, 4);
    ctx.fillStyle = C.panelHi;
    ctx.fill();
    ctx.strokeStyle = C.panelEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    txt(ctx, k, cx + 66, ry + 2, { size: 9.5, weight: '800', color: C.goldHi, align: 'center' });
    txt(ctx, fitText(ctx, v, cw - 140, 9.6, '700'), cx + 126, ry + 2, { size: 9.6, weight: '700', color: C.cream });
  });
  // Economy rule line.
  roundRect(ctx, cx + 14, cy + ch - 56, cw - 28, 42, 6);
  ctx.fillStyle = 'rgba(255,201,74,0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,201,74,0.45)';
  ctx.stroke();
  txt(ctx, 'BANK = $180 SAFE   ·   CARRY = $289 +12% ALARM', cx + cw / 2, cy + ch - 37, { size: 10, weight: '800', color: C.gold, align: 'center' });
  txt(ctx, 'CAUGHT? YOU DROP $289, ALARM +12, EXIT SEALS 6s - NEVER A FAIL', cx + cw / 2, cy + ch - 23, { size: 9.2, weight: '700', color: C.cream, align: 'center', maxWidth: cw - 16 });

  // Footer bar with counts and start prompt.
  ctx.fillStyle = 'rgba(4,16,20,0.92)';
  ctx.fillRect(0, 572, 1024, 68);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 572, 1024, 2);
  const startLabel = sel === 0 ? 'PRESS ENTER OR CLICK TO START ROUND 1' : `PRESS ENTER OR CLICK TO START ROUND ${sel + 1}`;
  ctx.globalAlpha = 0.72 + pulse * 0.28;
  txt(ctx, startLabel, 512, 602, { size: 20, weight: '800', color: C.gold, align: 'center', shadow: true });
  ctx.globalAlpha = 1;
  txt(ctx, 'A / D SELECT UNLOCKED ROUND', 512, 619, { size: 10.5, weight: '700', color: C.muted, align: 'center' });
  txt(ctx, `7 ROUNDS  ·  ${TOTAL_KEEPERS} KEEPERS  ·  21 RELICS  ·  3 TOOLS  ·  7 LEGEND ROWS`, 512, 635, { size: 10.5, weight: '800', color: C.cream, align: 'center' });
  txt(ctx, `BANKED $${campaign.bankedTotal || 0}`, 20, 634, { size: 10, weight: '800', color: C.good });
  txt(ctx, `${campaign.unlocked || 1}/7 ROUNDS OPEN`, 1004, 634, { size: 10, weight: '800', color: C.goldHi, align: 'right' });
}
