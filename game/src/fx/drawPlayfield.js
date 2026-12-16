// Composes the 800x480 playfield in local pixels, clipped and translated into the 1024x640 frame.
import { MAP_X, MAP_Y, PLAY_W, PLAY_H, C } from '../config.js';
import { getMouse } from '../input.js';
import { TAU } from '../world/geometry.js';
import { drawFloor } from './drawFloor.js';
import { drawWalls } from './drawWalls.js';
import { drawLightPools } from './drawLightPools.js';
import { drawExit } from './drawExit.js';
import { drawDevices } from './drawDevices.js';
import { drawLoot } from './drawLoot.js';
import { drawCones } from './drawCones.js';
import { drawLamps } from './drawLamps.js';
import { drawKeepers } from './drawKeepers.js';
import { drawPlayer } from './drawPlayer.js';
import { drawEffects } from './drawEffects.js';

function drawAim(ctx, state) {
  if (state.mode !== 'play') return;
  const m = getMouse();
  const mx = m.x - MAP_X;
  const my = m.y - MAP_Y;
  if (mx < 0 || my < 0 || mx > PLAY_W || my > PLAY_H) return;
  const p = state.player;
  const tossable = state.tool === 'lure' || state.tool === 'smoke';
  if (tossable) {
    ctx.strokeStyle = 'rgba(255,225,140,0.3)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 175, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    const dx = mx - p.x, dy = my - p.y;
    const d = Math.hypot(dx, dy);
    if (d > 1) {
      ctx.strokeStyle = 'rgba(255,225,140,0.35)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + (dx / d) * Math.min(175, d), p.y + (dy / d) * Math.min(175, d));
      ctx.stroke();
    }
  }
  const col = state.tool === 'smoke' ? '#dff6f8' : state.tool === 'pick' ? C.good : C.gold;
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(mx, my, 9, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx - 14, my);
  ctx.lineTo(mx - 5, my);
  ctx.moveTo(mx + 5, my);
  ctx.lineTo(mx + 14, my);
  ctx.moveTo(mx, my - 14);
  ctx.lineTo(mx, my - 5);
  ctx.moveTo(mx, my + 5);
  ctx.lineTo(mx, my + 14);
  ctx.stroke();
}

export function drawPlayfield(ctx, state) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(MAP_X, MAP_Y, PLAY_W, PLAY_H);
  ctx.clip();
  ctx.translate(MAP_X, MAP_Y);
  drawFloor(ctx, state);
  drawWalls(ctx, state);
  drawLightPools(ctx, state);
  drawExit(ctx, state);
  drawDevices(ctx, state);
  drawLoot(ctx, state);
  drawCones(ctx, state);
  drawLamps(ctx, state);
  drawKeepers(ctx, state);
  drawPlayer(ctx, state);
  drawEffects(ctx, state);
  drawAim(ctx, state);
  ctx.restore();

  // Frame.
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(MAP_X - 1, MAP_Y - 1, PLAY_W + 2, PLAY_H + 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(MAP_X - 3, MAP_Y - 3, PLAY_W + 6, PLAY_H + 6);
}
