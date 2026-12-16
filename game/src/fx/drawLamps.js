// Pinchable lamps: bright brass posts when lit, dark housings with a relight ring when pinched.
import { C, LAMP_RELIGHT } from '../config.js';
import { TAU } from '../world/geometry.js';

export function drawLamps(ctx, state) {
  for (const lamp of state.round.lamps) {
    const { x, y } = lamp;
    ctx.save();
    ctx.translate(x, y);
    // Post base.
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 9, 5, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#5b3a1c';
    ctx.fillRect(-2.5, -2, 5, 10);
    if (lamp.on) {
      const pulse = 0.85 + 0.15 * Math.sin(lamp.pulse * 5);
      const g = ctx.createRadialGradient(0, -4, 1, 0, -4, 22 * pulse);
      g.addColorStop(0, 'rgba(255,250,210,0.95)');
      g.addColorStop(0.35, 'rgba(255,220,120,0.55)');
      g.addColorStop(1, 'rgba(255,180,60,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -4, 22 * pulse, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff8d0';
      ctx.beginPath();
      ctx.arc(0, -4, 6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = C.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 7.5, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,240,170,0.85)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * TAU + 0.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 10, -4 + Math.sin(a) * 10);
        ctx.lineTo(Math.cos(a) * 14, -4 + Math.sin(a) * 14);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = '#23383c';
      ctx.beginPath();
      ctx.arc(0, -4, 7, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = C.dim;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const frac = Math.max(0, Math.min(1, lamp.timer / LAMP_RELIGHT));
      ctx.strokeStyle = C.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, -4, 10.5, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
      ctx.stroke();
    }
    ctx.restore();
  }
}
