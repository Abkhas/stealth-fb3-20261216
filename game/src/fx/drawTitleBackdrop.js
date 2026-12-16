// Animated title backdrop: a night tidal lock, warm lantern glow, tide lines and drifting embers.
import { TAU } from '../world/geometry.js';

export function drawTitleBackdrop(ctx, state) {
  const t = state.time;
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, '#04161c');
  g.addColorStop(0.45, '#0a2f38');
  g.addColorStop(0.72, '#12434a');
  g.addColorStop(1, '#071c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 640);

  // Giant lantern halo behind the title.
  const halo = ctx.createRadialGradient(512, 150, 10, 512, 150, 420);
  halo.addColorStop(0, 'rgba(255,214,120,0.42)');
  halo.addColorStop(0.4, 'rgba(255,170,70,0.16)');
  halo.addColorStop(1, 'rgba(255,150,50,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1024, 640);

  // Lock gate silhouettes.
  ctx.fillStyle = '#051a20';
  for (const [x, w, h] of [[0, 150, 300], [150, 90, 230], [724, 90, 230], [874, 150, 300], [240, 544, 120]]) {
    ctx.fillRect(x, 640 - h, w, h);
  }
  ctx.fillStyle = '#0a2a32';
  for (const [x, w] of [[40, 26], [190, 20], [760, 20], [930, 26]]) {
    ctx.fillRect(x, 640 - 360, w, 360);
  }
  ctx.fillStyle = 'rgba(255,201,74,0.35)';
  ctx.fillRect(24, 640 - 370, 150, 8);
  ctx.fillRect(850, 640 - 370, 150, 8);

  // Tide lines.
  ctx.strokeStyle = 'rgba(127,243,255,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 560 + i * 14;
    ctx.beginPath();
    for (let x = 0; x <= 1024; x += 32) {
      const yy = y + Math.sin(x * 0.012 + t * (1.1 + i * 0.17) + i) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Drifting embers.
  for (let i = 0; i < 36; i++) {
    const seed = i * 97.13;
    const x = ((seed * 7.3 + t * (8 + (i % 5) * 4)) % 1060) - 18;
    const y = 620 - ((seed * 3.1 + t * (14 + (i % 7) * 5)) % 600);
    const r = 1.2 + (i % 4) * 0.7;
    const a = 0.25 + 0.25 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(255,206,110,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  // Lantern wheel motif in the lower corners.
  for (const [cx, cy, r] of [[80, 560, 46], [944, 560, 46]]) {
    ctx.strokeStyle = 'rgba(255,201,74,0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = t * 0.25 + (i / 8) * TAU;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
  }
}
