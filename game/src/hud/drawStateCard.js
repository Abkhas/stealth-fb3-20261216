// Right rail card 2: big state word, cause sentence, light state, footfall badge and 5-segment noise meter.
import { C, FONT_BODY } from '../config.js';
import { panel, txt, badge, wrapLines, fitText } from './drawText.js';

function noiseLevel(st) {
  if (st.masked) return 1;
  if (st.footfall === 'SOFT') return 1;
  if (st.footfall === 'LOUD') return 5;
  return 3;
}

export function drawStateCard(ctx, state, model, x, y, w) {
  const h = 92;
  const st = model.status;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: st.nearMiss ? 'rgba(255,201,74,0.7)' : C.panelEdge, radius: 6, lw: st.nearMiss ? 1.4 : 1 });
  txt(ctx, 'HOUSE STATE', x + 8, y + 13, { size: 8.5, weight: '800', color: C.muted });
  if (st.carry > 0) {
    txt(ctx, `SUSP CARRY ${st.carry}%`, x + w - 8, y + 13, { size: 8.2, weight: '800', color: C.gold, align: 'right' });
  }
  txt(ctx, fitText(ctx, st.word, w - 16, 26, '800'), x + 8, y + 39, { size: 26, weight: '800', color: st.color, shadow: true });
  const causeLines = wrapLines(ctx, st.cause, w - 16, 10, '600', FONT_BODY).slice(0, 2);
  causeLines.forEach((line, i) => {
    txt(ctx, fitText(ctx, line, w - 16, 10, '600', FONT_BODY), x + 8, y + 53 + i * 12, { size: 10, weight: '600', family: FONT_BODY, color: C.cream });
  });

  // Light state + footfall badge.
  const by = y + 69;
  badge(ctx, `LIGHT ${st.light}`, x + 8, by, { bg: st.lightColor, fg: C.ink, size: 8.6, h: 15, padX: 5 });
  const ffText = st.masked ? 'MASKED' : st.footfall;
  badge(ctx, `STEP ${ffText}`, x + w - 8, by, { bg: st.footfallColor, fg: C.ink, size: 8.6, h: 15, padX: 5, align: 'right' });

  // Five-segment noise meter.
  const level = noiseLevel(st);
  const segW = (w - 16 - 4 * 3) / 5;
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i < level ? st.footfallColor : 'rgba(255,255,255,0.12)';
    ctx.fillRect(x + 8 + i * (segW + 3), y + 87, segW, 3);
  }
  return y + h;
}
