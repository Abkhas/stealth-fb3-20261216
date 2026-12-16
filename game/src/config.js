// LANTERN LOCK tuning: one logical 1024x640 screen, a 40x24 tile lock house, and every colour.
export const VIEW = { w: 1024, h: 640 };
export const HEADER_H = 60;
export const MAP_X = 16;
export const MAP_Y = 60;
export const TILE = 20;
export const COLS = 40;
export const ROWS = 24;
export const PLAY_W = COLS * TILE;
export const PLAY_H = ROWS * TILE;
export const RAIL_X = MAP_X + PLAY_W;
export const RAIL_W = VIEW.w - RAIL_X;
export const FOOTER_Y = MAP_Y + PLAY_H;
export const FOOTER_H = VIEW.h - FOOTER_Y;
export const STEP = 1 / 60;

export const PLAYER = { radius: 7, walk: 98, sneak: 52, holdRate: 1, pickTime: 1.35, takeTime: 0.32, pinchTime: 0.28 };

export const KEEPER = {
  radius: 8,
  range: 158,
  halfAngle: 0.55,
  patrolSpeed: 44,
  searchSpeed: 56,
  huntSpeed: 68,
  seenSpeed: 84,
  turnRate: 5.2,
  seenAt: 100,
  huntAt: 70,
  searchAt: 35,
  catchDist: 15,
};

export const ALARM = { catchAdd: 12, carryAdd: 12, bellAdd: 8, decay: 0.35, max: 100 };
export const EXIT_SEAL = 6;
export const PUMP = { period: 2.4, active: 1.0 };
export const BELL_PERIOD = 38;
export const LAMP_RELIGHT = 10;
export const LURE_LIFE = 4.6;
export const LURE_RADIUS = 126;
export const SMOKE_LIFE = 6.5;
export const SMOKE_RADIUS = 40;
export const SHADOW_RADIUS = 38;
export const LAMP_RADIUS = 74;

export const C = {
  ink: '#071a20',
  panel: '#0c252c',
  panelHi: '#12343c',
  panelEdge: '#1f5560',
  gold: '#ffc94a',
  goldHi: '#ffe9a3',
  amber: '#ff9d2e',
  cream: '#fff4d6',
  white: '#ffffff',
  muted: '#9fc4c4',
  dim: '#5f8a8d',
  good: '#62f0b4',
  goodDark: '#0f5d4a',
  bad: '#ff5a4f',
  badDark: '#6b1f1c',
  warn: '#ffb347',
  cyan: '#7ff3ff',
  shadow: '#0b3a44',
  floor: '#d99748',
  floorAlt: '#cf8c40',
  carpet: '#b9612c',
  carpetAlt: '#a95325',
  grate: '#8d6c48',
  wall: '#123740',
  wallHi: '#1d4f59',
  wallCap: '#f0b64a',
  wallDark: '#0a232a',
  cone: '#ffe36e',
  coneSearch: '#ffb347',
  coneHunt: '#ff7a45',
  coneSeen: '#ff4b3e',
  route: '#8ff5ff',
  player: '#5ff2e0',
  playerDark: '#0d6e73',
  purple: '#c59bff',
};

export const FONT = '"Bahnschrift", "Segoe UI", system-ui, sans-serif';
export const FONT_BODY = '"Segoe UI", system-ui, sans-serif';
