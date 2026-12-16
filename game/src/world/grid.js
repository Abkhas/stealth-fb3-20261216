// Tile grid access in playfield-local pixels (0..800 x 0..480). One ASCII cell becomes 2x2 tiles.
import { TILE, COLS, ROWS } from '../config.js';

export function cellCenter(c, r) {
  return { x: c * 40 + 20, y: r * 40 + 20 };
}

export function tileCenter(tx, ty) {
  return { x: tx * TILE + TILE / 2, y: ty * TILE + TILE / 2 };
}

export function inBounds(tx, ty) {
  return tx >= 0 && ty >= 0 && tx < COLS && ty < ROWS;
}

export function tileAt(grid, tx, ty) {
  if (!inBounds(tx, ty)) return { wall: true, surface: 'stone' };
  return grid[ty][tx];
}

export function isWallTile(grid, tx, ty) {
  return tileAt(grid, tx, ty).wall;
}

export function isWallAt(grid, x, y) {
  return isWallTile(grid, Math.floor(x / TILE), Math.floor(y / TILE));
}

export function surfaceAt(grid, x, y) {
  const tx = Math.floor(x / TILE);
  const ty = Math.floor(y / TILE);
  if (!inBounds(tx, ty)) return 'stone';
  return grid[ty][tx].surface || 'stone';
}

export function cellOf(x, y) {
  return { c: Math.floor(x / 40), r: Math.floor(y / 40) };
}

export function cellIsOpen(grid, c, r) {
  const tx = c * 2;
  const ty = r * 2;
  return !isWallTile(grid, tx, ty) && !isWallTile(grid, tx + 1, ty) && !isWallTile(grid, tx, ty + 1) && !isWallTile(grid, tx + 1, ty + 1);
}

export function cellAtPixel(x, y) {
  return cellOf(x, y);
}
