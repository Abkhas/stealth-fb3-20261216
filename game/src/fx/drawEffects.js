// In-map effects (smoke, lures, particles, floaters, NEAR MISS badge, alarm vignette) and modal overlays.
import { C, PLAY_W, PLAY_H, ALARM } from '../config.js';
import { TAU } from '../world/geometry.js';
import { roundRect, txt, panel, badge, fitText } from '../hud/drawText.js';
import { bankValue, carryValue } from '../systems/scoring.js';

export function drawEffects(ctx, state) {
  // Smoke clouds.
  for (const s of state.smoke) {
    const lifeFrac = Math.max(0, Math.min(1, s.timer / s.max));
    const fade = Math.min(1, (1 - lifeFrac) * 6 + 0.45);
    const g = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.r);
    g.addColorStop(0, `rgba(214,236,238,${0.86 * fade})`);
    g.addColorStop(0.65, `rgba(150,186,192,${0.72 * fade})`);
    g.addColorStop(1, 'rgba(120,160,168,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = `rgba(230,250,252,${0.55 * fade})`;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * 0.94, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < 6; i++) {
      const a = s.pulse * 0.5 + (i / 6) * TAU;
      const px = s.x + Math.cos(a) * s.r * 0.45;
      const py = s.y + Math.sin(a) * s.r * 0.45;
      ctx.fillStyle = `rgba(240,252,252,${0.5 * fade})`;
      ctx.beginPath();
      ctx.arc(px, py, 12 + (i % 3) * 4, 0, TAU);
      ctx.fill();
    }
    txt(ctx, `SMOKE ${s.timer.toFixed(1)}s`, s.x, s.y - s.r - 6, { size: 9, weight: '800', color: '#e8ffff', align: 'center', shadow: true });
  }

  // Lures.
  for (const l of state.lures) {
    const pulse = 0.5 + 0.5 * Math.sin(l.pulse * 8);
    const frac = Math.max(0, Math.min(1, l.timer / l.max));
    ctx.strokeStyle = `rgba(255,214,106,${0.35 + 0.35 * pulse})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(l.x, l.y, 12 + pulse * 8, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,214,106,0.28)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.radius, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd66a';
    ctx.beginPath();
    ctx.arc(l.x, l.y, 6, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#7a4a10';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = C.goldHi;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(l.x, l.y, 11, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
    ctx.stroke();
    txt(ctx, 'LURE', l.x, l.y - 16, { size: 8, weight: '800', color: C.goldHi, align: 'center', shadow: true });
  }

  // Particles.
  for (const p of state.particles) {
    const a = Math.max(0, p.life / p.max);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Floating text.
  for (const f of state.floaters) {
    const a = Math.max(0, Math.min(1, f.life / (f.max * 0.5)));
    ctx.globalAlpha = a;
    ctx.font = '800 11px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const tw = ctx.measureText(f.text).width + 12;
    const fx = Math.max(4, Math.min(PLAY_W - tw - 4, f.x - tw / 2));
    roundRect(ctx, fx, f.y - 14, tw, 17, 5);
    ctx.fillStyle = 'rgba(6,22,28,0.86)';
    ctx.fill();
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = f.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(f.text, fx + tw / 2, f.y - 5);
    ctx.globalAlpha = 1;
  }

  // NEAR MISS badge near the top of the playfield.
  if (state.nearMiss && state.nearMiss.timer > 0) {
    const nm = state.nearMiss;
    const a = Math.min(1, nm.timer / 0.5);
    const scale = 1 + 0.03 * Math.sin(state.time * 9);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(PLAY_W / 2, 32);
    ctx.scale(scale, scale);
    const w = 370, h = 50;
    roundRect(ctx, -w / 2, -h / 2, w, h, 9);
    ctx.fillStyle = 'rgba(8,28,34,0.95)';
    ctx.fill();
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    roundRect(ctx, -w / 2 + 5, -h / 2 + 5, 86, h - 10, 7);
    ctx.fillStyle = C.gold;
    ctx.fill();
    txt(ctx, 'NEAR MISS', -w / 2 + 48, 4, { size: 11.5, weight: '800', color: C.ink, align: 'center' });
    txt(ctx, `${nm.keeper} almost saw you`, -w / 2 + 100, -6, { size: 13, weight: '800', color: C.goldHi });
    txt(ctx, 'RECOVERY: suspicion fading - stay in shadow', -w / 2 + 100, 10.5, { size: 9.8, weight: '700', color: C.cream, maxWidth: w - 110 });
    ctx.restore();
  }

  // Alarm edge vignette.
  const alarmFrac = Math.max(0, Math.min(1, state.alarm / ALARM.max));
  if (alarmFrac > 0.12) {
    const pulse = 0.75 + 0.25 * Math.sin(state.time * 6);
    const g = ctx.createRadialGradient(PLAY_W / 2, PLAY_H / 2, 180, PLAY_W / 2, PLAY_H / 2, 520);
    g.addColorStop(0, 'rgba(255,70,50,0)');
    g.addColorStop(1, `rgba(255,70,50,${0.42 * alarmFrac * pulse})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, PLAY_W, PLAY_H);
  }
}

export function drawOverlays(ctx, state) {
  if (state.mode === 'exitChoice') {
    const bank = bankValue(state);
    const carry = carryValue(state);
    ctx.fillStyle = 'rgba(3,12,16,0.8)';
    ctx.fillRect(0, 0, 1024, 640);
    const w = 680, h = 360;
    const x = (1024 - w) / 2, y = (640 - h) / 2;
    panel(ctx, x, y, w, h, { fill: '#0c252c', stroke: C.gold, radius: 12, lw: 2 });
    badge(ctx, 'EXIT REACHED', x + w / 2, y + 22, { bg: C.gold, fg: C.ink, size: 11, h: 22, padX: 12, align: 'center' });
    txt(ctx, state.round.exit.name, x + w / 2, y + 84, { size: 36, weight: '800', color: C.cream, align: 'center', shadow: true });
    txt(ctx, 'THE TIDE IS TURNING - CHOOSE HOW YOU LEAVE', x + w / 2, y + 106, { size: 11, weight: '800', color: C.muted, align: 'center' });
    // Bank option.
    roundRect(ctx, x + 24, y + 124, w / 2 - 34, 150, 9);
    ctx.fillStyle = 'rgba(98,240,180,0.1)';
    ctx.fill();
    ctx.strokeStyle = C.good;
    ctx.lineWidth = 2;
    ctx.stroke();
    badge(ctx, 'B', x + 44, y + 138, { bg: C.good, fg: C.ink, size: 15, h: 26, padX: 10 });
    txt(ctx, 'BANK SAFE', x + 84, y + 157, { size: 15, weight: '800', color: C.good });
    txt(ctx, `$${bank}`, x + 44, y + 212, { size: 42, weight: '800', color: C.good, shadow: true });
    txt(ctx, 'NO ALARM ADDED', x + 44, y + 234, { size: 10, weight: '800', color: C.cream });
    txt(ctx, 'Purse counts at base value.', x + 44, y + 250, { size: 9.5, weight: '600', color: C.muted });
    // Carry option.
    roundRect(ctx, x + w / 2 + 10, y + 124, w / 2 - 34, 150, 9);
    ctx.fillStyle = 'rgba(255,201,74,0.1)';
    ctx.fill();
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    badge(ctx, 'C', x + w / 2 + 30, y + 138, { bg: C.gold, fg: C.ink, size: 15, h: 26, padX: 10 });
    txt(ctx, 'CARRY IT OUT', x + w / 2 + 70, y + 157, { size: 15, weight: '800', color: C.gold });
    txt(ctx, `$${carry}`, x + w / 2 + 30, y + 212, { size: 42, weight: '800', color: C.gold, shadow: true });
    txt(ctx, '+12% ALARM', x + w / 2 + 30, y + 234, { size: 10, weight: '800', color: C.warn });
    txt(ctx, `Caught after this drops $${carry}.`, x + w / 2 + 30, y + 250, { size: 9.5, weight: '600', color: C.muted });
    txt(ctx, `PRESS  B  TO BANK SAFE   ·   PRESS  C  TO CARRY  +12% ALARM`, x + w / 2, y + h - 42, { size: 15, weight: '800', color: C.goldHi, align: 'center' });
    txt(ctx, `PURSE $${state.purse} · TIDE GLASS ${state.glassCount} · TOOLS -$${state.expenses} · EXIT SEALED? CAUGHT DROPS $${carry}`, x + w / 2, y + h - 20, { size: 9.5, weight: '700', color: C.muted, align: 'center' });
    return;
  }
  if (state.mode === 'paused') {
    ctx.fillStyle = 'rgba(3,12,16,0.78)';
    ctx.fillRect(0, 0, 1024, 640);
    const w = 520, h = 300;
    const x = (1024 - w) / 2, y = (640 - h) / 2;
    panel(ctx, x, y, w, h, { fill: '#0c252c', stroke: C.gold, radius: 12, lw: 2 });
    txt(ctx, 'PAUSED', x + w / 2, y + 58, { size: 44, weight: '800', color: C.gold, align: 'center', shadow: true });
    txt(ctx, `ROUND ${state.round.id} - ${state.round.name}`, x + w / 2, y + 84, { size: 13, weight: '800', color: C.cream, align: 'center' });
    const lines = [
      'WASD / ARROWS  MOVE     SHIFT  SNEAK',
      'E (HOLD)  TAKE RELIC / PINCH LAMP / PICK LOCK',
      '1  LURE $25     2  SMOKE $150     3  PICK $75',
      'CLICK  TOSS ACTIVE TOOL     P / ESC  RESUME',
      'R  RESTART ROUND     T  RETURN TO TITLE',
    ];
    lines.forEach((line, i) => txt(ctx, line, x + w / 2, y + 126 + i * 26, { size: 11, weight: '700', color: i === 3 ? C.goldHi : C.cream, align: 'center' }));
    txt(ctx, 'PRESS P OR ESC TO RESUME', x + w / 2, y + h - 24, { size: 13, weight: '800', color: C.gold, align: 'center' });
  }
}
