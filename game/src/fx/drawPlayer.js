// The player: a hooded lock-thief with a gold sash, facing marker, noise/masked rings and hold-E progress ring.
import { C } from '../config.js';
import { TAU } from '../world/geometry.js';
import { roundRect, txt } from '../hud/drawText.js';
import { noiseProfile } from '../world/noise.js';

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function drawPlayer(ctx, state) {
  const p = state.player;
  const bob = p.moving ? Math.sin(p.stepPhase * 2) * 1.2 : 0;
  const r = p.sneaking ? 9.4 : 10.6;
  const noise = state.noise && state.noise.label ? state.noise : noiseProfile(state);
  ctx.save();
  ctx.translate(p.x, p.y + bob);
  // Footfall radius ring (or masked ring while the pump beat runs).
  if (noise.masked) {
    ctx.strokeStyle = 'rgba(127,243,255,0.85)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r + 13, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (noise.radius > 0) {
    const col = noise.label === 'SOFT' ? C.good : C.warn;
    ctx.strokeStyle = rgba(col, 0.36);
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(r + 6, noise.radius), 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 7, r * 0.95, r * 0.48, 0, 0, TAU);
  ctx.fill();
  // Sneak halo.
  if (p.sneaking) {
    ctx.strokeStyle = 'rgba(127,243,255,0.55)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r + 5, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Cloak with a pale rim so the thief pops against both floor and shadow.
  ctx.fillStyle = '#2a93a6';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#f4e4bd';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = '#0a2a32';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, r + 1.8, 0, TAU);
  ctx.stroke();
  // Gold sash.
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(0, 0, r - 2.2, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // Hood / face toward angle.
  ctx.fillStyle = '#f4d9a8';
  ctx.beginPath();
  ctx.arc(Math.cos(p.angle) * 4.2, Math.sin(p.angle) * 4.2, 4.8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#0a2a32';
  ctx.beginPath();
  ctx.arc(Math.cos(p.angle) * 6.2, Math.sin(p.angle) * 6.2, 1.8, 0, TAU);
  ctx.fill();
  // Facing chevron.
  ctx.fillStyle = C.goldHi;
  const fx = Math.cos(p.angle);
  const fy = Math.sin(p.angle);
  ctx.beginPath();
  ctx.moveTo(fx * (r + 8), fy * (r + 8));
  ctx.lineTo(fx * (r + 1) - fy * 4.5, fy * (r + 1) + fx * 4.5);
  ctx.lineTo(fx * (r + 1) + fy * 4.5, fy * (r + 1) - fx * 4.5);
  ctx.closePath();
  ctx.fill();
  // Hold-E ring.
  if (p.hold > 0.01) {
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, 0, r + 10, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 10, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, p.hold));
    ctx.stroke();
  }
  ctx.restore();

  // Interaction prompt pill above the player.
  const label = p.holdLabel || (state.interactTarget && !state.interactTarget.disabled ? state.interactTarget.label : '');
  if (label) {
    ctx.font = '800 9.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const tw = ctx.measureText(label).width + 14;
    const lx = Math.max(8, Math.min(800 - tw - 8, p.x - tw / 2));
    const ly = Math.max(6, p.y - 44);
    roundRect(ctx, lx, ly, tw, 18, 5);
    ctx.fillStyle = 'rgba(7,26,32,0.94)';
    ctx.fill();
    ctx.strokeStyle = state.interactTarget && state.interactTarget.disabled ? C.bad : C.gold;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    txt(ctx, label, lx + tw / 2, ly + 12.5, { size: 9.5, weight: '800', color: state.interactTarget && state.interactTarget.disabled ? C.bad : C.goldHi, align: 'center' });
  }
}
