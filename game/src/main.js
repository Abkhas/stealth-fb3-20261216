// Entry point: boots the canvas, input, audio, screenshot staging and the main loop.
import { VIEW, STEP, MAP_X, MAP_Y, PLAY_W, PLAY_H } from './config.js';
import { initInput, wasPressed, consumePress, consumeClick, clearClicks, endFrame } from './input.js';
import { createState } from './systems/state.js';
import { startRound, updatePlay, updateExitChoice, completeRound, nextRound, retryRound } from './systems/roundFlow.js';
import { defaultCampaign, isUnlocked } from './systems/campaign.js';
import { loadCampaign } from './systems/save.js';
import { selectTool, useToolAt } from './actors/tools.js';
import { render } from './render.js';
import { initAudio, unlockAudio, playSound } from './audio.js';
import { SHOTS, shotFromQuery } from './shots/shots.js';
import { stageShot } from './shots/stageShot.js';
import { LEVELS } from './levels/levelIndex.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function setupCanvas() {
  const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  canvas.width = Math.round(VIEW.w * dpr);
  canvas.height = Math.round(VIEW.h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
}

setupCanvas();
initAudio();
initInput(canvas);
window.addEventListener('pointerdown', unlockAudio, { passive: true });
window.addEventListener('keydown', unlockAudio);

const shotId = shotFromQuery(window.location.search);
const campaign = loadCampaign(defaultCampaign());
const state = createState(campaign);
state.titleRound = Math.max(0, Math.min((campaign.unlocked || 1) - 1, campaign.currentRound || 0));
if (shotId) {
  stageShot(state, shotId);
  document.documentElement.dataset.shot = shotId;
}

function goTitle() {
  state.mode = 'title';
  state.round = null;
  state.result = null;
  state.pausedFrom = null;
  state.exitChoice = false;
  state.titleRound = Math.max(0, Math.min((state.campaign.unlocked || 1) - 1, state.roundIndex));
  clearClicks();
}

function handleTitleInput() {
  const maxRound = Math.min(LEVELS.length - 1, (state.campaign.unlocked || 1) - 1);
  let sel = state.titleRound ?? 0;
  if (consumePress('KeyA') || consumePress('ArrowLeft')) sel = Math.max(0, sel - 1);
  if (consumePress('KeyD') || consumePress('ArrowRight')) sel = Math.min(maxRound, sel + 1);
  state.titleRound = sel;
  const click = consumeClick();
  if (consumePress('Enter') || consumePress('Space') || click) {
    if (isUnlocked(state.campaign, sel)) {
      startRound(state, sel);
      playSound('start');
      clearClicks();
    }
  }
}

function handlePausedInput() {
  if (consumePress('KeyP') || consumePress('Escape')) {
    state.mode = 'play';
    state.pausedFrom = null;
    return;
  }
  if (consumePress('KeyR')) {
    retryRound(state);
    clearClicks();
    return;
  }
  if (consumePress('KeyT')) {
    goTitle();
  }
}

function handlePlayInput() {
  if (consumePress('KeyP') || consumePress('Escape')) {
    state.pausedFrom = 'play';
    state.mode = 'paused';
    clearClicks();
    return false;
  }
  if (consumePress('KeyR')) {
    retryRound(state);
    clearClicks();
    return false;
  }
  if (consumePress('Digit1')) selectTool(state, 'lure');
  if (consumePress('Digit2')) selectTool(state, 'smoke');
  if (consumePress('Digit3')) selectTool(state, 'pick');
  let click;
  while ((click = consumeClick())) {
    if (click.button !== 0) continue;
    const wx = click.x - MAP_X;
    const wy = click.y - MAP_Y;
    if (wx >= 0 && wy >= 0 && wx <= PLAY_W && wy <= PLAY_H) {
      useToolAt(state, wx, wy);
    }
  }
  return true;
}

function handleExitChoiceInput() {
  if (consumePress('KeyB')) {
    completeRound(state, 'bank');
    clearClicks();
  } else if (consumePress('KeyC')) {
    completeRound(state, 'carry');
    clearClicks();
  }
}

function handleResultInput() {
  if (consumePress('Enter')) {
    nextRound(state);
    clearClicks();
    return;
  }
  if (consumePress('KeyR')) {
    retryRound(state);
    clearClicks();
    return;
  }
  if (consumePress('KeyT')) {
    goTitle();
  }
}

function drainSounds() {
  if (!state.soundQueue || state.soundQueue.length === 0) return;
  while (state.soundQueue.length) playSound(state.soundQueue.shift());
}

let last = performance.now();
let frames = 0;

function frame(now) {
  const raw = (now - last) / 1000;
  last = now;
  const dt = Math.max(0, Math.min(0.05, raw));

  if (state.mode === 'shot') {
    state.time += dt;
  } else if (state.mode === 'title') {
    state.time += dt;
    handleTitleInput();
  } else if (state.mode === 'play') {
    if (handlePlayInput()) {
      let remaining = dt;
      while (remaining > 0) {
        const step = Math.min(STEP, remaining);
        updatePlay(state, step);
        remaining -= step;
        if (state.mode !== 'play') break;
      }
    }
  } else if (state.mode === 'exitChoice') {
    updateExitChoice(state, dt);
    handleExitChoiceInput();
  } else if (state.mode === 'paused') {
    handlePausedInput();
  } else if (state.mode === 'result') {
    state.time += dt;
    handleResultInput();
  }

  drainSounds();
  render(ctx, state);
  endFrame();
  frames += 1;
  if (frames === 1) {
    window.__shotReady = true;
    document.documentElement.dataset.ready = '1';
  }
  requestAnimationFrame(frame);
}

window.__game = {
  state,
  shots: SHOTS,
  startRound: (index) => startRound(state, index),
  stage: (name) => stageShot(state, name),
  goTitle,
  renderOnce: () => render(ctx, state),
};

requestAnimationFrame((now) => {
  last = now;
  frame(now);
});
