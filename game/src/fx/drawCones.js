// Patrol routes with numbered waypoints, habit markers and large raycast vision cones cut by walls, smoke and cover.
import { C, KEEPER } from '../config.js';
import { castCone } from '../world/raycast.js';
import { visionBlockers } from '../actors/keeperVision.js';
import { visionRange } from '../systems/alarmEffect.js';
import { TAU } from '../world/geometry.js';

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const CONE_COLOR = {
  ROUNDS: C.cone,
  SEARCHING: C.coneSearch,
  HUNTING: C.coneHunt,
  SEEN: C.coneSeen,
};

export function drawCones(ctx, state) {
  const round = state.round;
  const grid = round.grid;
  const blockers = visionBlockers(state);
  const range = visionRange(state);

  // Dotted patrol loops, numbered waypoints and gold habit markers.
  for (const k of round.keepers) {
    if (k.route.length < 2) continue;
    ctx.save();
    ctx.strokeStyle = rgba(C.route, k.state === 'ROUNDS' ? 0.55 : 0.3);
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    k.route.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);
    k.route.forEach((pt, i) => {
      const learned = k.habit && k.habit.wp === i;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 9, 0, TAU);
      ctx.fillStyle = 'rgba(7,26,32,0.88)';
      ctx.fill();
      ctx.strokeStyle = learned ? C.gold : rgba(C.route, 0.9);
      ctx.lineWidth = learned ? 2 : 1.5;
      ctx.stroke();
      ctx.fillStyle = learned ? C.gold : C.route;
      ctx.font = '800 10.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), pt.x, pt.y + 0.5);
      if (learned) {
        ctx.beginPath();
        ctx.arc(pt.x + 11, pt.y - 11, 6.5, 0, TAU);
        ctx.fillStyle = C.gold;
        ctx.fill();
        ctx.strokeStyle = '#071a20';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = C.ink;
        ctx.font = '800 8.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
        ctx.fillText('H', pt.x + 11, pt.y - 10.3);
      }
    });
    ctx.restore();
  }

  // Vision cones: bright fill, dark under-stroke and crisp bright outline.
  for (const k of round.keepers) {
    const color = CONE_COLOR[k.state] || C.cone;
    const half = KEEPER.halfAngle + 0.02;
    const pts = castCone(grid, k.x, k.y, k.angle, range, half, blockers, 36);
    const calm = k.state === 'ROUNDS';
    const g = ctx.createRadialGradient(k.x, k.y, 8, k.x, k.y, range);
    g.addColorStop(0, rgba(color, calm ? 0.68 : 0.78));
    g.addColorStop(0.55, rgba(color, calm ? 0.42 : 0.54));
    g.addColorStop(1, rgba(color, calm ? 0.18 : 0.28));
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(7,26,32,0.75)';
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.strokeStyle = rgba(color, 0.95);
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
}
