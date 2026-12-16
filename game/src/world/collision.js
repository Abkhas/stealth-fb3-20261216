// Wall sliding, line-of-sight sampling, and the extra vision blockers (smoke, rolling cover).
import { TILE, COLS, ROWS, PLAY_W, PLAY_H } from '../config.js';
import { isWallAt } from './grid.js';

export function circleHitsWall(grid, x, y, radius) {
  if (x - radius < 0 || y - radius < 0 || x + radius > PLAY_W || y + radius > PLAY_H) return true;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    if (isWallAt(grid, x + Math.cos(a) * radius, y + Math.sin(a) * radius)) return true;
  }
  return isWallAt(grid, x, y);
}

export function moveCircle(grid, pos, dx, dy, radius) {
  let x = pos.x;
  let y = pos.y;
  let hitX = false;
  let hitY = false;
  const nx = x + dx;
  if (!circleHitsWall(grid, nx, y, radius)) x = nx;
  else hitX = true;
  const ny = y + dy;
  if (!circleHitsWall(grid, x, ny, radius)) y = ny;
  else hitY = true;
  return { x, y, hitX, hitY };
}

export function pointInBlocker(x, y, b) {
  if (b.type === 'circle') {
    const dx = x - b.x;
    const dy = y - b.y;
    return dx * dx + dy * dy <= b.r * b.r;
  }
  if (b.type === 'rect') {
    return Math.abs(x - b.x) <= b.w / 2 && Math.abs(y - b.y) <= b.h / 2;
  }
  return false;
}

export function pointBlocked(grid, x, y, extra = []) {
  if (isWallAt(grid, x, y)) return true;
  for (const b of extra) {
    if (pointInBlocker(x, y, b)) return true;
  }
  return false;
}

export function hasLOS(grid, x1, y1, x2, y2, extra = []) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.001) return true;
  const steps = Math.ceil(len / 5);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (pointBlocked(grid, x1 + dx * t, y1 + dy * t, extra)) return false;
  }
  return true;
}

export function tileIsOpen(grid, tx, ty) {
  return tx >= 0 && ty >= 0 && tx < COLS && ty < ROWS && !grid[ty][tx].wall;
}

export function tileCenterPixel(tx, ty) {
  return { x: tx * TILE + TILE / 2, y: ty * TILE + TILE / 2 };
}
