// Roster rows for the HUD: keeper name, state, suspicion percentage and bar colour.
import { C } from '../config.js';

const STATE_COLOR = {
  ROUNDS: C.good,
  SEARCHING: C.warn,
  HUNTING: C.coneHunt,
  SEEN: C.bad,
};

export function rosterRows(state) {
  return state.round.keepers.map((k, i) => ({
    index: i + 1,
    name: k.name,
    role: k.role,
    state: k.state,
    suspicion: Math.round(k.suspicion),
    color: k.color,
    stateColor: STATE_COLOR[k.state] || C.good,
    active: k.state === 'SEEN' || k.state === 'HUNTING',
    habit: k.habit || null,
  }));
}

export function rosterSummary(state) {
  const rows = rosterRows(state);
  return {
    rows,
    total: rows.length,
    searching: rows.filter((r) => r.state === 'SEARCHING').length,
    hunting: rows.filter((r) => r.state === 'HUNTING' || r.state === 'SEEN').length,
  };
}
