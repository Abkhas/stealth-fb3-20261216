// Named keepers with state-coloured uniforms, suspicion rings, name + suspicion plates and cause speech bubbles.
import { C, PLAY_W, PLAY_H } from '../config.js';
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
  ctx.font = '800 10.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
  const tw = ctx.measureText(s.text).width + 14;
  const bx = Math.max(4, Math.min(PLAY_W - tw - 4, k.x - tw / 2));
  const by = Math.max(4, k.y - 46);
  const col = BUBBLE_COLOR[s.kind] || C.gold;
  roundRect(ctx, bx, by, tw, 20, 6);
  ctx.fillStyle = 'rgba(7,24,30,0.96)';
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Tail.
  ctx.fillStyle = 'rgba(7,24,30,0.96)';
  ctx.beginPath();
  ctx.moveTo(k.x - 4, by + 20);
  ctx.lineTo(k.x + 4, by + 20);
  ctx.lineTo(Math.max(bx + 6, Math.min(bx + tw - 6, k.x)), by + 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = col;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s.text, bx + tw / 2, by + 10.5);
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
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.arc(0, 0, 15.5, 0, TAU);
    ctx.stroke();
    if (k.suspicion > 1) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, 15.5, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, k.suspicion / 100));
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

    // Name + suspicion plate.
    const name = k.name;
    const pct = `${Math.round(k.suspicion)}%`;
    ctx.font = '800 12px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const nw = ctx.measureText(name).width;
    ctx.font = '800 11px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    const pw = ctx.measureText(pct).width;
    const plateW = nw + pw + 22;
    const plateH = 19;
    const nx = Math.max(2, Math.min(PLAY_W - plateW - 2, k.x - plateW / 2));
    const ny = Math.max(2, Math.min(PLAY_H - plateH - 2, k.y + 16));
    roundRect(ctx, nx, ny, plateW, plateH, 5);
    ctx.fillStyle = 'rgba(7,24,30,0.94)';
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '800 12px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = k.state === 'ROUNDS' ? C.cream : col;
    ctx.fillText(name, nx + 7, ny + plateH / 2 + 0.5);
    ctx.font = '800 11px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = col;
    ctx.fillText(pct, nx + 7 + nw + 8, ny + plateH / 2 + 0.5);

    drawSpeech(ctx, k);
  }
}
