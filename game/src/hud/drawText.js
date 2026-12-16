// Shared canvas text, panel and badge helpers for the HUD.
import { C, FONT, FONT_BODY } from '../config.js';

export function setFont(ctx, size, weight = '700', family = FONT) {
  ctx.font = `${weight} ${size}px ${family}`;
}

export function txt(ctx, s, x, y, opts = {}) {
  const {
    size = 12,
    weight = '700',
    color = C.cream,
    align = 'left',
    baseline = 'alphabetic',
    family = FONT,
    shadow = false,
    maxWidth,
  } = opts;
  setFont(ctx, size, weight, family);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (shadow) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillText(s, x + 1, y + 1, maxWidth);
  }
  ctx.fillStyle = color;
  ctx.fillText(s, x, y, maxWidth);
  return ctx.measureText(s).width;
}

export function measure(ctx, s, size, weight = '700', family = FONT) {
  setFont(ctx, size, weight, family);
  return ctx.measureText(s).width;
}

export function fitText(ctx, s, maxWidth, size, weight = '700', family = FONT) {
  if (measure(ctx, s, size, weight, family) <= maxWidth) return s;
  let out = s;
  while (out.length > 2 && measure(ctx, `${out}…`, size, weight, family) > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

export function wrapLines(ctx, s, maxWidth, size, weight = '700', family = FONT_BODY) {
  const words = String(s).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (measure(ctx, test, size, weight, family) <= maxWidth || !line) {
      line = test;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function roundRect(ctx, x, y, w, h, r = 6) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, opts = {}) {
  const { fill = C.panel, stroke = C.panelEdge, radius = 6, lw = 1, alpha = 1 } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

export function bar(ctx, x, y, w, h, frac, color, bg = 'rgba(0,0,0,0.35)') {
  const f = Math.max(0, Math.min(1, frac));
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (f > 0) {
    roundRect(ctx, x, y, Math.max(h, w * f), h, h / 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

export function badge(ctx, text, x, y, opts = {}) {
  const { bg = C.gold, fg = C.ink, size = 10, h = 18, padX = 7, align = 'left', stroke = null, weight = '800' } = opts;
  setFont(ctx, size, weight);
  const w = Math.ceil(ctx.measureText(text).width) + padX * 2;
  const bx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  roundRect(ctx, bx, y, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + w / 2, y + h / 2 + 0.5);
  return w;
}
