// On-map devices: rhythmic pump, ringing bell countdown, and the rolling brass cover on its rail.
import { C, PUMP, BELL_PERIOD } from '../config.js';
import { TAU } from '../world/geometry.js';
import { roundRect } from '../hud/drawText.js';

function drawPump(ctx, state) {
  const pump = state.round.pump;
  const { x, y } = pump;
  ctx.save();
  ctx.translate(x, y);
  if (pump.active) {
    const ring = 1 - pump.beat / (PUMP.active / PUMP.period);
    ctx.strokeStyle = `rgba(255,180,94,${0.75 * (1 - ring)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 16 + ring * 26, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,220,140,${0.45 * (1 - ring)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 10 + ring * 20, 0, TAU);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(-4, -4, 2, 0, 0, 17);
  g.addColorStop(0, pump.active ? '#ffd98a' : '#c08b4a');
  g.addColorStop(1, pump.active ? '#b8641f' : '#5a3b1e');
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 15, 6, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = pump.active ? C.gold : '#7a5428';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Piston spokes.
  ctx.strokeStyle = pump.active ? '#fff1c0' : '#8d6a3c';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const a = pump.phase * (pump.active ? 4.5 : 0.7) + (i / 4) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
    ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10);
    ctx.stroke();
  }
  ctx.fillStyle = pump.active ? C.goldHi : '#3a2712';
  ctx.beginPath();
  ctx.arc(0, 0, 3.4, 0, TAU);
  ctx.fill();
  // Beat progress arc.
  const frac = pump.active ? 1 - pump.beat / (PUMP.active / PUMP.period) : 1 - (pump.beat - PUMP.active / PUMP.period) / (1 - PUMP.active / PUMP.period);
  ctx.strokeStyle = pump.active ? '#ffe36e' : 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, 18, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0, Math.min(1, frac)));
  ctx.stroke();
  ctx.restore();
}

function drawBell(ctx, state) {
  const bell = state.round.bell;
  const { x, y } = bell;
  ctx.save();
  ctx.translate(x, y);
  if (bell.flash > 0) {
    const a = Math.min(1, bell.flash / 1.6);
    ctx.strokeStyle = `rgba(255,138,90,${a})`;
    ctx.lineWidth = 3;
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, 16 + i * 10 + (1 - a) * 14, 0, TAU);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 11, 13, 5, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = bell.flash > 0 ? '#ffd0a0' : '#d99a45';
  ctx.beginPath();
  ctx.moveTo(-11, 8);
  ctx.quadraticCurveTo(-10, -12, 0, -13);
  ctx.quadraticCurveTo(10, -12, 11, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6b3f16';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#6b3f16';
  ctx.beginPath();
  ctx.arc(0, 10, 3, 0, TAU);
  ctx.fill();
  ctx.fillStyle = C.goldHi;
  ctx.fillRect(-2, -16, 4, 4);
  // Countdown ring.
  const frac = Math.max(0, Math.min(1, bell.timer / BELL_PERIOD));
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = bell.timer < 8 ? C.bad : C.warn;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 17, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
  ctx.stroke();
  ctx.restore();
}

function drawCover(ctx, state) {
  const mc = state.round.movingCover;
  if (!mc) return;
  ctx.save();
  // Rail line between endpoints.
  ctx.strokeStyle = 'rgba(255,201,74,0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.moveTo(mc.a.x, mc.a.y);
  ctx.lineTo(mc.b.x, mc.b.y);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const p of [mc.a, mc.b]) {
    ctx.fillStyle = 'rgba(255,201,74,0.6)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.5, 0, TAU);
    ctx.fill();
  }
  // Rolling brass screen.
  const x = mc.x - mc.w / 2;
  const y = mc.y - mc.h / 2;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  roundRect(ctx, x + 3, y + 4, mc.w, mc.h, 5);
  ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + mc.w, y + mc.h);
  g.addColorStop(0, '#ffe29a');
  g.addColorStop(0.5, '#e2a544');
  g.addColorStop(1, '#9c6324');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, mc.w, mc.h, 5);
  ctx.fill();
  ctx.strokeStyle = '#fff0c0';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60,30,8,0.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (mc.w * i) / 4, y + 4);
    ctx.lineTo(x + (mc.w * i) / 4, y + mc.h - 4);
    ctx.stroke();
  }
  ctx.fillStyle = C.ink;
  ctx.beginPath();
  ctx.arc(mc.x, mc.y, 3.2, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function drawDevices(ctx, state) {
  drawCover(ctx, state);
  drawPump(ctx, state);
  drawBell(ctx, state);
}
