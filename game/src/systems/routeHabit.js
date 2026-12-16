// Guards learn one route habit between rounds: the waypoint where they were last alerted becomes their next start.
import { dist } from '../world/geometry.js';

function roundKey(round) {
  return `r${round.id}`;
}

function nearestWaypoint(k) {
  let best = 0;
  let bestD = Infinity;
  k.route.forEach((pt, i) => {
    const d = dist(k.x, k.y, pt.x, pt.y);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

export function recordHabit(state, k) {
  if (!state.campaign) return;
  const round = state.round;
  const index = round.keepers.indexOf(k);
  if (index < 0) return;
  if (!state.campaign.habits) state.campaign.habits = {};
  const key = roundKey(round);
  if (!state.campaign.habits[key]) state.campaign.habits[key] = {};
  state.campaign.habits[key][index] = nearestWaypoint(k);
}

export function applyHabits(state) {
  const learned = [];
  const round = state.round;
  if (!state.campaign || !state.campaign.habits) return learned;
  const table = state.campaign.habits[roundKey(round)];
  if (!table) return learned;
  round.keepers.forEach((k, i) => {
    const idx = table[i];
    if (!Number.isInteger(idx) || idx < 0 || idx >= k.route.length) return;
    const pt = k.route[idx];
    const next = k.route[(idx + 1) % k.route.length];
    k.x = pt.x;
    k.y = pt.y;
    k.wp = (idx + 1) % k.route.length;
    k.angle = Math.atan2(next.y - pt.y, next.x - pt.x);
    k.pause = 1.5;
    k.habit = { wp: idx };
    learned.push(k.name);
  });
  return learned;
}

export function habitCount(campaign) {
  if (!campaign || !campaign.habits) return 0;
  let n = 0;
  for (const table of Object.values(campaign.habits)) {
    if (table && typeof table === 'object') n += Object.keys(table).length;
  }
  return n;
}
