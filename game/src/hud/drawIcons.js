// Small vector icons for the legend, tools, timers and loot shapes.
import { C } from '../config.js';
import { TAU } from '../world/geometry.js';

export function drawLegendIcon(ctx, kind, cx, cy, s, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (kind === 'cone') {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(s * 0.55, -s * 0.5);
    ctx.lineTo(s * 0.55, s * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(s * 0.55, -s * 0.5);
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(s * 0.55, s * 0.5);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(-s * 0.5, 0, 2.2, 0, TAU);
    ctx.fill();
  } else if (kind === 'route') {
    ctx.strokeStyle = color;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, s * 0.4);
    ctx.lineTo(s * 0.4, -s * 0.4);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    for (const [px, py] of [[-s * 0.55, s * 0.4], [s * 0.4, -s * 0.4]]) {
      ctx.beginPath();
      ctx.arc(px, py, 2.3, 0, TAU);
      ctx.fill();
    }
  } else if (kind === 'lamp') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, -s * 0.12, s * 0.34, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.28, s * 0.34);
    ctx.lineTo(s * 0.28, s * 0.34);
    ctx.moveTo(0, s * 0.16);
    ctx.lineTo(0, s * 0.34);
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(0, -s * 0.12, s * 0.58, 0, TAU);
    ctx.stroke();
  } else if (kind === 'shadow') {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.62, s * 0.46, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.62, s * 0.46, 0, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (kind === 'pump') {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, s * 0.2);
    ctx.lineTo(-s * 0.3, s * 0.2);
    ctx.lineTo(-s * 0.2, -s * 0.35);
    ctx.lineTo(-s * 0.05, s * 0.4);
    ctx.lineTo(s * 0.1, -s * 0.2);
    ctx.lineTo(s * 0.22, s * 0.2);
    ctx.lineTo(s * 0.55, s * 0.2);
    ctx.stroke();
  } else if (kind === 'bell') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.42, s * 0.28);
    ctx.quadraticCurveTo(-s * 0.36, -s * 0.5, 0, -s * 0.5);
    ctx.quadraticCurveTo(s * 0.36, -s * 0.5, s * 0.42, s * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, s * 0.42, 2.2, 0, TAU);
    ctx.fill();
  } else if (kind === 'exit') {
    ctx.strokeStyle = color;
    ctx.strokeRect(-s * 0.45, -s * 0.55, s * 0.62, s * 1.1);
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, 0);
    ctx.lineTo(s * 0.58, 0);
    ctx.moveTo(s * 0.32, -s * 0.22);
    ctx.lineTo(s * 0.58, 0);
    ctx.lineTo(s * 0.32, s * 0.22);
    ctx.stroke();
  } else if (kind === 'loot') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.5);
    ctx.lineTo(s * 0.45, 0);
    ctx.lineTo(0, s * 0.5);
    ctx.lineTo(-s * 0.45, 0);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'glass') {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.55);
    ctx.lineTo(s * 0.42, 0);
    ctx.lineTo(0, s * 0.55);
    ctx.lineTo(-s * 0.42, 0);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.stroke();
  } else if (kind === 'alarm') {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.42, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, -s * 0.55);
    ctx.lineTo(-s * 0.3, -s * 0.3);
    ctx.moveTo(s * 0.55, -s * 0.55);
    ctx.lineTo(s * 0.3, -s * 0.3);
    ctx.stroke();
  } else if (kind === 'tool') {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.4, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, 0);
    ctx.lineTo(s * 0.55, 0);
    ctx.moveTo(0, -s * 0.55);
    ctx.lineTo(0, s * 0.55);
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.35, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

export function drawLootShape(ctx, shape, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 1.4;
  if (shape === 'gem') {
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.85, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.85, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.6);
    ctx.lineTo(size * 0.35, -size * 0.1);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
  } else if (shape === 'fish') {
    ctx.beginPath();
    ctx.ellipse(-size * 0.1, 0, size * 0.8, size * 0.42, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.6, 0);
    ctx.lineTo(size * 1.05, -size * 0.45);
    ctx.lineTo(size * 1.05, size * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0a232a';
    ctx.beginPath();
    ctx.arc(-size * 0.5, -size * 0.08, 1.5, 0, TAU);
    ctx.fill();
  } else if (shape === 'seal') {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.72, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.34, 0, TAU);
    ctx.fill();
  } else if (shape === 'book') {
    ctx.fillRect(-size * 0.8, -size * 0.65, size * 1.6, size * 1.3);
    ctx.strokeRect(-size * 0.8, -size * 0.65, size * 1.6, size * 1.3);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(-size * 0.55, -size * 0.4, size * 1.1, 2);
    ctx.fillRect(-size * 0.55, -size * 0.05, size * 0.8, 2);
  } else if (shape === 'crown') {
    ctx.beginPath();
    ctx.moveTo(-size * 0.9, size * 0.55);
    ctx.lineTo(-size * 0.95, -size * 0.45);
    ctx.lineTo(-size * 0.4, 0);
    ctx.lineTo(0, -size * 0.75);
    ctx.lineTo(size * 0.4, 0);
    ctx.lineTo(size * 0.95, -size * 0.45);
    ctx.lineTo(size * 0.9, size * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // tool: a small handled relic
    ctx.beginPath();
    ctx.arc(0, -size * 0.35, size * 0.55, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-size * 0.16, 0, size * 0.32, size * 0.95);
    ctx.strokeRect(-size * 0.16, 0, size * 0.32, size * 0.95);
  }
  ctx.restore();
}
