// Priced relics, tide-glass pickups and a dropped purse waiting to be recovered.
import { C } from '../config.js';
import { TAU } from '../world/geometry.js';
import { drawLootShape } from '../hud/drawIcons.js';
import { roundRect, txt } from '../hud/drawText.js';

export function drawLoot(ctx, state) {
  const round = state.round;
  const p = state.player;
  // Relics.
  for (const item of round.loot) {
    if (item.taken) continue;
    const bob = Math.sin(state.time * 3 + item.phase) * 2;
    const near = Math.hypot(p.x - item.x, p.y - item.y) < 25;
    const y = item.y + bob;
    const g = ctx.createRadialGradient(item.x, y, 2, item.x, y, near ? 26 : 20);
    g.addColorStop(0, 'rgba(255,244,190,0.55)');
    g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(item.x, y, near ? 26 : 20, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(item.x, item.y + 9, 9, 4, 0, 0, TAU);
    ctx.fill();
    drawLootShape(ctx, item.shape, item.x, y, 8.5, item.color);
    // Price plate.
    const label = `$${item.value}`;
    ctx.font = '800 9px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const tw = ctx.measureText(label).width + 8;
    roundRect(ctx, item.x - tw / 2, y - 23, tw, 13, 4);
    ctx.fillStyle = 'rgba(7,26,32,0.9)';
    ctx.fill();
    ctx.strokeStyle = near ? C.gold : 'rgba(255,201,74,0.55)';
    ctx.lineWidth = near ? 1.5 : 1;
    ctx.stroke();
    txt(ctx, label, item.x, y - 13, { size: 9, weight: '800', color: C.goldHi, align: 'center' });
  }
  // Tide-glass.
  for (const g of round.glass) {
    if (g.taken) continue;
    const bob = Math.sin(state.time * 3.6 + g.phase) * 1.6;
    const y = g.y + bob;
    const glow = ctx.createRadialGradient(g.x, y, 1, g.x, y, 15);
    glow.addColorStop(0, 'rgba(143,245,255,0.7)');
    glow.addColorStop(1, 'rgba(143,245,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(g.x, y, 15, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.translate(g.x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#8ff5ff';
    ctx.fillRect(-4.5, -4.5, 9, 9);
    ctx.strokeStyle = '#e8ffff';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-4.5, -4.5, 9, 9);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(-3, -3, 3, 3);
    ctx.restore();
    txt(ctx, '+$15', g.x, y + 18, { size: 7.8, weight: '800', color: C.cyan, align: 'center', shadow: true });
  }
  // Dropped purse.
  if (state.droppedPurse) {
    const d = state.droppedPurse;
    const pulse = 1 + 0.12 * Math.sin(d.pulse * 6);
    const g = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, 30 * pulse);
    g.addColorStop(0, 'rgba(255,201,74,0.75)');
    g.addColorStop(1, 'rgba(255,201,74,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 30 * pulse, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#ffc94a';
    ctx.beginPath();
    ctx.arc(d.x, d.y + 1, 10, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#7a4a10';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#7a4a10';
    ctx.fillRect(d.x - 5, d.y - 10, 10, 4);
    txt(ctx, '$', d.x, d.y + 5, { size: 13, weight: '800', color: '#5a3308', align: 'center' });
    const label = `DROPPED $${d.carry}`;
    ctx.font = '800 9px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const tw = ctx.measureText(label).width + 10;
    roundRect(ctx, d.x - tw / 2, d.y - 34, tw, 15, 4);
    ctx.fillStyle = 'rgba(7,26,32,0.92)';
    ctx.fill();
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    txt(ctx, label, d.x, d.y - 23, { size: 9, weight: '800', color: C.gold, align: 'center' });
  }
}
