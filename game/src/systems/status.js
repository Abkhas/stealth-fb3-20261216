// The right-rail status model: state ladder word, cause sentence, light state and footfall meter.
import { C } from '../config.js';
import { lightAt } from '../world/light.js';
import { noiseProfile } from '../world/noise.js';

const PRIORITY = { ROUNDS: 0, SEARCHING: 1, HUNTING: 2, SEEN: 3 };

export function topKeeper(state) {
  let top = null;
  for (const k of state.round.keepers) {
    if (!top) {
      top = k;
      continue;
    }
    const p = PRIORITY[k.state] || 0;
    const tp = PRIORITY[top.state] || 0;
    if (p > tp || (p === tp && k.suspicion > top.suspicion)) top = k;
  }
  return top;
}

export function statusModel(state) {
  const top = topKeeper(state);
  const nm = state.nearMiss && state.nearMiss.timer > 0 ? state.nearMiss : null;
  let word = top ? top.state : 'ROUNDS';
  const light = lightAt(state, state.player.x, state.player.y);
  const noise = state.noise && state.noise.label ? state.noise : noiseProfile(state);
  let cause = '';
  let color = C.good;
  if (nm && (word === 'ROUNDS' || word === 'SEARCHING')) {
    word = 'NEAR MISS';
    cause = `${nm.keeper} almost saw you - suspicion fading. Stay in shadow.`;
    color = C.gold;
  } else if (word === 'SEEN') {
    cause = `${top.name} has eyes on you - break line of sight!`;
    color = C.bad;
  } else if (word === 'HUNTING') {
    cause = `${top.name} is closing on your last seen spot.`;
    color = C.coneHunt;
  } else if (word === 'SEARCHING') {
    cause = `${top.name} is checking a sound. Stay in shadow.`;
    color = C.warn;
  } else if (noise.masked) {
    cause = 'Pump beat masks your footfall. Move now.';
    color = C.good;
  } else if (light.inShadow) {
    cause = 'Shadow hides you; keepers walk their rounds.';
    color = C.cyan;
  } else {
    cause = `All ${state.round.keepers.length} keepers are walking their rounds.`;
    color = C.good;
  }
  return {
    word,
    cause,
    color,
    light: light.label,
    lightColor: light.label === 'LIT' ? C.gold : light.label === 'SHADOW' ? C.cyan : C.muted,
    lightDetail: light.inLamp ? 'in lamp pool' : light.inShadow ? 'hidden pocket' : 'open floor',
    footfall: noise.label,
    footfallColor: noise.label === 'SOFT' ? C.good : C.bad,
    masked: noise.masked,
    surface: noise.surface,
    carry: state.carriedSuspicion || 0,
    nearMiss: !!nm,
    top,
  };
}
