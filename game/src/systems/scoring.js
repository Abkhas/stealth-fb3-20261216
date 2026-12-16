// Bank-vs-carry economy: bank pays $180 at full $165 loot; carry pays x1.75 ($289) and adds 12% alarm.
import { BASE_LOOT, GLASS_VALUE } from '../items/lootTypes.js';
import { ALARM } from '../config.js';

export function bankValue(state) {
  return Math.round((180 * state.purse) / BASE_LOOT) + state.glassCount * GLASS_VALUE;
}

export function carryValue(state) {
  return Math.round(state.purse * 1.75) + state.glassCount * GLASS_VALUE;
}

export function droppedCarryValue(drop) {
  if (!drop) return 0;
  return Math.round(drop.value * 1.75) + drop.glass * GLASS_VALUE;
}

export function caughtDropValue(state) {
  if (state.droppedPurse) return droppedCarryValue(state.droppedPurse);
  return carryValue(state);
}

export function computeResult(state, choice) {
  const bank = bankValue(state);
  const carry = carryValue(state);
  const gross = choice === 'carry' ? carry : bank;
  const expenses = state.expenses;
  const payout = Math.max(0, gross - expenses);
  return {
    round: state.roundIndex + 1,
    roundName: state.round.name,
    choice,
    base: state.purse,
    glass: state.glassCount,
    glassValue: state.glassCount * GLASS_VALUE,
    bank,
    carry,
    gross,
    expenses,
    payout,
    alarmAdd: choice === 'carry' ? ALARM.carryAdd : 0,
    time: state.elapsed,
    par: state.round.par,
    underPar: state.elapsed <= state.round.par,
    caught: state.caughtCount,
    nearMisses: state.nearMissCount,
    lootTaken: state.stats.lootTaken,
    glassTaken: state.stats.glassTaken,
  };
}
