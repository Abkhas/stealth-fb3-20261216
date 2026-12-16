// Teal-black lock walls with a warm brass cap so the maze reads clearly at 768x480.
import { COLS, ROWS, TILE, C } from '../config.js';

export function drawWalls(ctx, state) {
  const grid = state.round.grid;
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      if (!grid[ty][tx].wall) continue;
      const x = tx * TILE;
      const y = ty * TILE;
      const openAbove = ty > 0 && !grid[ty - 1][tx].wall;
      const openBelow = ty < ROWS - 1 && !grid[ty + 1][tx].wall;
      const g = ctx.createLinearGradient(0, y, 0, y + TILE);
      g.addColorStop(0, C.wallHi);
      g.addColorStop(0.5, C.wall);
      g.addColorStop(1, C.wallDark);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, TILE, TILE);
      // Brick seams.
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(x, y + TILE / 2, TILE, 1);
      ctx.fillRect(x + ((tx + ty) % 2 ? TILE / 2 : 0), y, 1, TILE / 2);
      ctx.fillRect(x + ((tx + ty) % 2 ? 0 : TILE / 2), y + TILE / 2, 1, TILE / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x, y, TILE, 1);
      if (openAbove) {
        ctx.fillStyle = C.wallCap;
        ctx.fillRect(x, y, TILE, 3);
        ctx.fillStyle = 'rgba(255,240,190,0.55)';
        ctx.fillRect(x, y, TILE, 1);
      }
      if (openBelow) {
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.fillRect(x, y + TILE - 3, TILE, 3);
      }
    }
  }
}
