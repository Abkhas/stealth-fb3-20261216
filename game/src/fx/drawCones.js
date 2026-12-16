// Patrol routes with numbered waypoints and large raycast vision cones cut by walls, smoke and cover.
import { C, KEEPER } from '../config.js';
import { castCone } from '../world/raycast.js';
import { visionBlockers } from '../actors/keeperVision.js';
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

  // Dotted patrol loops and numbered waypoints.
  for (const k of round.keepers) {
    if (k.route.length < 2) continue;
    ctx.save();
    ctx.strokeStyle = rgba(C.route, k.state === 'ROUNDS' ? 0.5 : 0.28);
    ctx.lineWidth = 1.6;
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
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 7.5, 0, TAU);
      ctx.fillStyle = 'rgba(7,26,32,0.85)';
      ctx.fill();
      ctx.strokeStyle = rgba(C.route, 0.85);
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.fillStyle = C.route;
      ctx.font = '800 8.5px "Bahnschrift", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), pt.x, pt.y + 0.5);
    });
    ctx.restore();
  }

  // Vision cones.
  for (const k of round.keepers) {
    const color = CONE_COLOR[k.state] || C.cone;
    const half = KEEPER.halfAngle + 0.02;
    const pts = castCone(grid, k.x, k.y, k.angle, KEEPER.range, half, blockers, 36);
    const g = ctx.createRadialGradient(k.x, k.y, 8, k.x, k.y, KEEPER.range);
    g.addColorStop(0, rgba(color, k.state === 'ROUNDS' ? 0.46 : 0.58));
    g.addColorStop(0.55, rgba(color, k.state === 'ROUNDS' ? 0.24 : 0.34));
    g.addColorStop(1, rgba(color, k.state === 'ROUNDS' ? 0.1 : 0.16));
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = rgba(color, 0.85);
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}
