// Top-level renderer: title screen, play/shot frame, and modal overlays.
import { VIEW } from './config.js';
import { hudModel } from './systems/hudModel.js';
import { drawTitleBackdrop } from './fx/drawTitleBackdrop.js';
import { drawTitle } from './hud/drawTitle.js';
import { drawPlayfield } from './fx/drawPlayfield.js';
import { drawHeader } from './hud/drawHeader.js';
import { drawRail } from './hud/drawRail.js';
import { drawFooter } from './hud/drawFooter.js';
import { drawOverlays } from './fx/drawEffects.js';
import { drawResult } from './hud/drawResult.js';

export function render(ctx, state) {
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  if (state.mode === 'title' || !state.round) {
    drawTitleBackdrop(ctx, state);
    drawTitle(ctx, state);
    return;
  }
  const model = hudModel(state);
  drawPlayfield(ctx, state);
  drawHeader(ctx, state, model);
  drawRail(ctx, state, model);
  drawFooter(ctx, state, model);
  if (state.mode === 'result') {
    drawResult(ctx, state);
  } else if (state.mode === 'exitChoice' || state.mode === 'paused') {
    drawOverlays(ctx, state);
  }
}
