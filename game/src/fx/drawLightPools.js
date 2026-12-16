// Shadow pockets and warm lamp pools painted onto the floor before objects and cones.
import { C, LAMP_RADIUS } from '../config.js';
import { TAU } from '../world/geometry.js';

export function drawLightPools(ctx, state) {
  const round = state.round;
  // Shadow pockets: dark teal pools with a dashed cyan rim.
  for (const sh of round.shadows) {
    const g = ctx.createRadialGradient(sh.x, sh.y, 4, sh.x, sh.y, sh.r);
    g.addColorStop(0, 'rgba(6,34,42,0.78)');
    g.addColorStop(0.72, 'rgba(8,46,56,0.6)');
    g.addColorStop(1, 'rgba(10,58,68,0.12)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(sh.x, sh.y, sh.r, sh.r * 0.78, 0, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = 'rgba(127,243,255,0.72)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.ellipse(sh.x, sh.y, sh.r, sh.r * 0.78, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  // Lamp pools.
  for (const lamp of round.lamps) {
    if (!lamp.on) continue;
    const flicker = 0.92 + 0.08 * Math.sin(lamp.pulse * 5.2 + lamp.x * 0.05);
    const r = LAMP_RADIUS * flicker;
    const g = ctx.createRadialGradient(lamp.x, lamp.y, 6, lamp.x, lamp.y, r);
    g.addColorStop(0, 'rgba(255,236,160,0.42)');
    g.addColorStop(0.45, 'rgba(255,200,90,0.22)');
    g.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(lamp.x, lamp.y, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,225,140,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(lamp.x, lamp.y, r * 0.96, 0, TAU);
    ctx.stroke();
  }
}
