// Warm amber floor: stone checker, carpet runners and sluice grates on the 40x24 tile grid.
import { COLS, ROWS, TILE, C } from '../config.js';

export function drawFloor(ctx, state) {
  const grid = state.round.grid;
  for (let ty = 0; ty < ROWS; ty++) {
    for (let tx = 0; tx < COLS; tx++) {
      const tile = grid[ty][tx];
      if (tile.wall) continue;
      const x = tx * TILE;
      const y = ty * TILE;
      const even = (tx + ty) % 2 === 0;
      if (tile.surface === 'carpet') {
        ctx.fillStyle = even ? C.carpet : C.carpetAlt;
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = 'rgba(255,214,150,0.16)';
        ctx.fillRect(x + 3, y + 3, TILE - 6, 2);
        ctx.fillStyle = 'rgba(70,20,8,0.18)';
        ctx.fillRect(x + 3, y + TILE - 5, TILE - 6, 2);
      } else if (tile.surface === 'grate') {
        ctx.fillStyle = even ? C.grate : '#8a6a48';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = 'rgba(20,12,8,0.42)';
        for (let i = 0; i < 4; i++) ctx.fillRect(x + 2, y + 3 + i * 5, TILE - 4, 2);
        ctx.fillStyle = 'rgba(255,225,170,0.14)';
        ctx.fillRect(x, y, TILE, 1);
      } else {
        ctx.fillStyle = even ? C.floor : C.floorAlt;
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = 'rgba(255,235,190,0.08)';
        ctx.fillRect(x + 2, y + 2, TILE - 4, 2);
        ctx.fillStyle = 'rgba(80,40,10,0.08)';
        ctx.fillRect(x + 2, y + TILE - 4, TILE - 4, 2);
      }
      // Tile seams.
      ctx.strokeStyle = 'rgba(70,35,10,0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
    }
  }
  // Warm centre wash and edge falloff.
  const g = ctx.createRadialGradient(400, 240, 60, 400, 240, 520);
  g.addColorStop(0, 'rgba(255,232,160,0.22)');
  g.addColorStop(0.65, 'rgba(255,200,100,0.06)');
  g.addColorStop(1, 'rgba(60,24,8,0.14)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
}
