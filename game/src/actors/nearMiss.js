// Near-miss badge lifetime and helper text.
export function updateNearMiss(state, dt) {
  if (!state.nearMiss) return;
  state.nearMiss.timer -= dt;
  if (state.nearMiss.timer <= 0) state.nearMiss = null;
}

export function nearMissActive(state) {
  return !!state.nearMiss && state.nearMiss.timer > 0;
}
