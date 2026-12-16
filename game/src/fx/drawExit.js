// The named exit: locked, open or briefly sealed, with a readable name plate.
import { C } from '../config.js';
import { TAU } from '../world/geometry.js';
import { roundRect, txt } from '../hud/drawText.js';

export function drawExit(ctx, state) {
  const exit = state.round.exit;
  const { x, y } = exit;
  const sealed = exit.seal > 0;
  const open = exit.open;
  const col = sealed ? C.bad : open ? C.good : C.gold;
  ctx.save();
  ctx.translate(x, y);
  // Floor glow.
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
  glow.addColorStop(0, sealed ? 'rgba(255,90,79,0.5)' : open ? 'rgba(98,240,180,0.5)' : 'rgba(255,201,74,0.32)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, TAU);
  ctx.fill();
  // Door frame.
  ctx.fillStyle = '#081c22';
  roundRect(ctx, -13, -15, 26, 30, 4);
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  if (sealed) {
    ctx.strokeStyle = C.bad;
    ctx.lineWidth = 3;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(-9, i * 7);
      ctx.lineTo(9, i * 7 + 2);
      ctx.stroke();
    }
    ctx.fillStyle = C.cream;
    ctx.font = '800 9px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Math.ceil(exit.seal)}s`, 0, 0);
  } else if (open) {
    ctx.fillStyle = 'rgba(98,240,180,0.3)';
    roundRect(ctx, -9, -11, 18, 22, 2);
    ctx.fill();
    ctx.strokeStyle = C.good;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(6, 0);
    ctx.moveTo(2, -4);
    ctx.lineTo(6, 0);
    ctx.lineTo(2, 4);
    ctx.stroke();
  } else {
    // Padlock.
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -3, 4.5, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = C.gold;
    roundRect(ctx, -6, -2, 12, 10, 2);
    ctx.fill();
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    ctx.arc(0, 3, 1.6, 0, TAU);
    ctx.fill();
  }
  // Name plate.
  const label = `${exit.name} · ${sealed ? 'SEALED' : open ? 'OPEN' : 'LOCKED'}`;
  ctx.font = '800 9px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
  const tw = ctx.measureText(label).width + 10;
  const ly = -28;
  roundRect(ctx, -tw / 2, ly - 9, tw, 15, 4);
  ctx.fillStyle = 'rgba(7,26,32,0.9)';
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.lineWidth = 1;
  ctx.stroke();
  txt(ctx, label, 0, ly + 2.5, { size: 9, weight: '800', color: col, align: 'center' });
  ctx.restore();
}
