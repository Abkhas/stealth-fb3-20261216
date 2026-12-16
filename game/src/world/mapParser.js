// Parses a round's compact 20x12 ASCII plan into a 40x24 tile grid and runtime placements.
import { COLS, ROWS, TILE, SHADOW_RADIUS, BELL_PERIOD, LURE_RADIUS } from '../config.js';
import { cellCenter, cellIsOpen } from './grid.js';
import { makeLoot, GLASS_VALUE, BASE_LOOT } from '../items/lootTypes.js';

const KEEPER_COLORS = ['#ff7a6b', '#6bd5ff', '#c59bff', '#ffd35e', '#7dffb2'];

function expandRows(rows) {
  const cleaned = rows.map((row) => row.replace(/\s+/g, ''));
  if (cleaned.length !== 12) throw new Error(`map needs 12 rows, got ${cleaned.length}`);
  const grid = [];
  for (let r = 0; r < 12; r++) {
    const row = cleaned[r];
    if (row.length !== 20) throw new Error(`map row ${r} needs 20 chars, got ${row.length}`);
    const top = [];
    const bottom = [];
    for (let c = 0; c < 20; c++) {
      const ch = row[c];
      const wall = ch === '#';
      const surface = ch === ',' ? 'carpet' : ch === '=' ? 'grate' : 'stone';
      const tile = { wall, surface, ch };
      top.push(tile, tile);
      bottom.push(tile, tile);
    }
    grid.push(top, bottom);
  }
  if (grid.length !== ROWS || grid[0].length !== COLS) throw new Error('expanded grid has wrong size');
  return { grid, cleaned };
}

function requireOpen(grid, c, r, what) {
  if (!cellIsOpen(grid, c, r)) throw new Error(`${what} at cell ${c},${r} is not walkable`);
}

export function buildRound(def) {
  const { grid } = expandRows(def.rows);
  const start = cellCenter(def.start[0], def.start[1]);
  requireOpen(grid, def.start[0], def.start[1], 'start');

  const exitPos = cellCenter(def.exit.cell[0], def.exit.cell[1]);
  requireOpen(grid, def.exit.cell[0], def.exit.cell[1], 'exit');

  const pumpPos = cellCenter(def.pump[0], def.pump[1]);
  requireOpen(grid, def.pump[0], def.pump[1], 'pump');
  const bellPos = cellCenter(def.bell[0], def.bell[1]);
  requireOpen(grid, def.bell[0], def.bell[1], 'bell');

  const lamps = def.lamps.map((cell, i) => {
    requireOpen(grid, cell[0], cell[1], `lamp ${i}`);
    const p = cellCenter(cell[0], cell[1]);
    return { id: `lamp-${i}`, x: p.x, y: p.y, on: true, timer: 0, relight: 0, pulse: i * 0.9 };
  });

  const loot = def.loot.map((entry, i) => {
    requireOpen(grid, entry.cell[0], entry.cell[1], `loot ${entry.type}`);
    const p = cellCenter(entry.cell[0], entry.cell[1]);
    return makeLoot(entry.type, p.x, p.y, i);
  });

  const glass = def.glass.map((cell, i) => {
    requireOpen(grid, cell[0], cell[1], `glass ${i}`);
    const p = cellCenter(cell[0], cell[1]);
    return { id: `glass-${i}`, x: p.x, y: p.y, taken: false, phase: i * 1.3 };
  });

  const shadows = (def.shadows || []).map((cell, i) => {
    requireOpen(grid, cell[0], cell[1], `shadow ${i}`);
    const p = cellCenter(cell[0], cell[1]);
    return { id: `shadow-${i}`, x: p.x, y: p.y, r: SHADOW_RADIUS };
  });

  const keepers = def.keepers.map((k, i) => {
    const route = k.route.map((cell, wi) => {
      requireOpen(grid, cell[0], cell[1], `keeper ${k.name} waypoint ${wi}`);
      return cellCenter(cell[0], cell[1]);
    });
    const first = route[0];
    const second = route[1] || route[0];
    return {
      id: `keeper-${i}`,
      name: k.name,
      role: k.role || 'LOCK KEEPER',
      color: KEEPER_COLORS[i % KEEPER_COLORS.length],
      route,
      x: first.x,
      y: first.y,
      angle: Math.atan2(second.y - first.y, second.x - first.x),
      wp: 1 % route.length,
      pause: 0.4 + i * 0.25,
      speed: k.speed || 44,
      state: 'ROUNDS',
      suspicion: 0,
      lastSeen: null,
      investigate: null,
      investigateTimer: 0,
      calm: 0,
      speech: null,
      seenNow: false,
      nearMissArmed: false,
      scan: 0,
      stepPhase: i,
    };
  });

  let movingCover = null;
  if (def.movingCover) {
    const a = cellCenter(def.movingCover.a[0], def.movingCover.a[1]);
    const b = cellCenter(def.movingCover.b[0], def.movingCover.b[1]);
    requireOpen(grid, def.movingCover.a[0], def.movingCover.a[1], 'moving cover A');
    requireOpen(grid, def.movingCover.b[0], def.movingCover.b[1], 'moving cover B');
    movingCover = { a, b, x: a.x, y: a.y, w: 30, h: 30, period: def.movingCover.period || 7, phase: 0 };
  }

  const lootTotal = loot.reduce((sum, item) => sum + item.value, 0);
  return {
    def,
    id: def.id,
    name: def.name,
    par: def.par,
    locked: !!def.locked,
    grid,
    start,
    exit: {
      x: exitPos.x,
      y: exitPos.y,
      name: def.exit.name,
      locked: !!def.locked,
      unlocked: !def.locked,
      open: false,
      seal: 0,
      pulse: 0,
    },
    pump: { x: pumpPos.x, y: pumpPos.y, phase: 0.4, active: false, beat: 0, beats: 0, remaining: 0, nextIn: 0 },
    bell: { x: bellPos.x, y: bellPos.y, timer: BELL_PERIOD, flash: 0, rings: 0 },
    lamps,
    loot,
    glass,
    shadows,
    keepers,
    movingCover,
    lootTotal,
    glassTotal: glass.length,
    glassValue: GLASS_VALUE,
    baseLoot: BASE_LOOT,
  };
}
