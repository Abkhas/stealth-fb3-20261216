// HUD layout rectangles for the 1024x640 logical screen.
import { VIEW, HEADER_H, MAP_X, MAP_Y, PLAY_W, PLAY_H, RAIL_X, RAIL_W, FOOTER_Y, FOOTER_H } from '../config.js';

export const LAYOUT = {
  view: VIEW,
  header: { x: 0, y: 0, w: VIEW.w, h: HEADER_H },
  map: { x: MAP_X, y: MAP_Y, w: PLAY_W, h: PLAY_H },
  rail: { x: RAIL_X, y: MAP_Y, w: RAIL_W, h: VIEW.h - MAP_Y },
  footer: { x: 0, y: FOOTER_Y, w: RAIL_X, h: FOOTER_H },
  railPad: 8,
};

export function railInner() {
  return { x: RAIL_X + 8, y: MAP_Y + 8, w: RAIL_W - 16 };
}
