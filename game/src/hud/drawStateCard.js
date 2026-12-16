// Right rail card 1: big state word, cause sentence, light state and footfall meter.
import { C, FONT_BODY } from '../config.js';
import { panel, txt, badge, wrapLines, fitText } from './drawText.js';

export function drawStateCard(ctx, state, model, x, y, w) {
  const h = 92;
  panel(ctx, x, y, w, h, { fill: C.panel, stroke: C.panelEdge, radius: 6 });
  const st = model.status;
  txt(ctx, 'HOUSE STATE', x + 8, y + 14, { size: 8.5, weight: '800', color: C.muted });
  txt(ctx, st.word, x + 8, y + 40, { size: 27, weight: '800', color: st.color, shadow: true });
  const causeLines = wrapLines(ctx, st.cause, w - 16, 10, '600', FONT_BODY).slice(0, 2);
  causeLines.forEach((line, i) => {
    txt(ctx, fitText(ctx, line, w - 16, 10, '600', FONT_BODY), x + 8, y + 54 + i * 12, { size: 10, weight: '600', family: FONT_BODY, color: C.cream });
  });

  // Light state + footfall meter along the bottom.
  const by = y + 69;
  badge(ctx, `LIGHT ${st.light}`, x + 8, by, { bg: st.lightColor, fg: C.ink, size: 8.5, h: 15, padX: 5 });
  const ffColor = st.footfallColor;
  const ffText = st.masked ? 'MASKED' : st.footfall;
  badge(ctx, `STEP ${ffText}`, x + w - 8, by, { bg: ffColor, fg: C.ink, size: 8.5, h: 15, padX: 5, align: 'right' });
  // Five-step footfall meter under the badges.
  const level = st.masked || st.footfall === 'SOFT' ? 1 : 5;
  const segW = (w - 16 - 4 * 3) / 5;
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i < level ? ffColor : 'rgba(255,255,255,0.12)';
    ctx.fillRect(x + 8 + i * (segW + 3), y + 86, segW, 3);
  }
  return y + h;
}
