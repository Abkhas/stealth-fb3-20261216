// Named keepers with state-coloured uniforms, suspicion rings, name plates and cause speech bubbles.
import { C } from '../config.js';
import { TAU } from '../world/geometry.js';
import { roundRect } from '../hud/drawText.js';

const STATE_COLOR = {
  ROUNDS: '#2f9aa6',
  SEARCHING: '#ffc94a',
  HUNTING: '#ff8a3c',
  SEEN: '#ff5a4f',
};

const BUBBLE_COLOR = {
  calm: '#9fe8c8',
  search: '#ffd76a',
  hunt: '#ff9a4a',
  seen: '#ff6b5e',
};

function drawSpeech(ctx, k) {
  const s = k.speech;
  if (!s) return;
  ctx.font = '800 10px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
  const tw = ctx.measureText(s.text).width + 14;
  const bx = Math.max(4, Math.min(800 - tw - 4, k.x - tw / 2));
  const by = Math.max(4, k.y - 40);
  const col = BUBBLE_COLOR[s.kind] || C.gold;
  roundRect(ctx, bx, by, tw, 19, 6);
  ctx.fillStyle = 'rgba(7,24,30,0.96)';
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Tail.
  ctx.fillStyle = 'rgba(7,24,30,0.96)';
  ctx.beginPath();
  ctx.moveTo(k.x - 4, by + 19);
  ctx.lineTo(k.x + 4, by + 19);
  ctx.lineTo(Math.max(bx + 6, Math.min(bx + tw - 6, k.x)), by + 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = col;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s.text, bx + tw / 2, by + 10);
}

export function drawKeepers(ctx, state) {
  for (const k of state.round.keepers) {
    const col = STATE_COLOR[k.state] || STATE_COLOR.ROUNDS;
    const bob = k.moving ? Math.sin(k.stepPhase * 2) * 1.1 : 0;
    ctx.save();
    ctx.translate(k.x, k.y + bob);
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 9, 4.5, 0, 0, TAU);
    ctx.fill();
    // Suspicion ring.
    ctx.strokeStyle = 'rgba(0,0,0,0.42)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(0, 0, 13.5, 0, TAU);
    ctx.stroke();
    if (k.suspicion > 1) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, 13.5, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, k.suspicion / 100));
      ctx.stroke();
    }
    // Uniform body.
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#071a20';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    // Keeper cap and face toward angle.
    const fx = Math.cos(k.angle);
    const fy = Math.sin(k.angle);
    ctx.fillStyle = '#f6dfb4';
    ctx.beginPath();
    ctx.arc(fx * 3.4, fy * 3.4, 3.8, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#071a20';
    ctx.beginPath();
    ctx.arc(fx * 5.2, fy * 5.2, 1.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#0c2a31';
    ctx.beginPath();
    ctx.arc(-fx * 2, -fy * 2, 4.2, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Name plate.
    ctx.font = '800 8.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const name = k.name;
    const nw = ctx.measureText(name).width + 8;
    const nx = Math.max(2, Math.min(800 - nw - 2, k.x - nw / 2));
    roundRect(ctx, nx, k.y + 13, nw, 13, 4);
    ctx.fillStyle = 'rgba(7,24,30,0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = k.state === 'ROUNDS' ? C.cream : col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, nx + nw / 2, k.y + 20);

    drawSpeech(ctx, k);
  }
}
