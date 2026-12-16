// Builds every value the HUD draws, so draw modules stay layout-only.
import { ALARM, EXIT_SEAL, LAMP_RELIGHT, PUMP, BELL_PERIOD } from '../config.js';
import { alarmBand } from '../actors/alarm.js';
import { statusModel } from './status.js';
import { rosterSummary } from '../actors/keeperRoster.js';
import { TOOLS } from '../items/toolCatalog.js';
import { LEGEND_ROWS } from '../items/legendRows.js';
import { bankValue, carryValue, caughtDropValue } from './scoring.js';
import { isUnlocked, campaignComplete } from './campaign.js';
import { LEVELS } from '../levels/levelIndex.js';
import { fmtTime } from '../world/geometry.js';
import { loadInfo } from '../actors/weight.js';
import { alarmEffectText } from './alarmEffect.js';

export function toolRows(state) {
  return TOOLS.map((t) => ({
    ...t,
    count: state.stock[t.id] || 0,
    active: state.tool === t.id,
    empty: (state.stock[t.id] || 0) <= 0,
  }));
}

export function roundChecklist(state) {
  return LEVELS.map((def, i) => {
    const best = state.campaign.best[`r${i + 1}`];
    return {
      number: i + 1,
      name: def.name,
      par: def.par,
      unlocked: isUnlocked(state.campaign, i),
      current: state.round ? state.roundIndex === i : false,
      done: !!best,
      best: best ? best.payout : null,
    };
  });
}

export function timerRows(state) {
  const round = state.round;
  const pump = round.pump;
  return [
    {
      key: 'pump',
      label: 'PUMP BEAT',
      value: pump.active ? `MASKS ${pump.remaining.toFixed(1)}s` : `NEXT ${pump.nextIn.toFixed(1)}s`,
      active: pump.active,
      progress: pump.active ? pump.remaining / PUMP.active : 1 - pump.nextIn / (PUMP.period - PUMP.active),
    },
    {
      key: 'bell',
      label: 'BELL',
      value: `${fmtTime(Math.max(0, round.bell.timer))} TO RING`,
      active: round.bell.flash > 0,
      progress: Math.max(0, round.bell.timer) / BELL_PERIOD,
    },
    {
      key: 'lamp',
      label: 'LAMP LIGHTER',
      value: state.lighterRemaining == null ? 'ALL LIT' : `RELIGHT ${state.lighterRemaining.toFixed(1)}s`,
      active: state.lighterRemaining != null,
      progress: state.lighterRemaining == null ? 1 : 1 - state.lighterRemaining / LAMP_RELIGHT,
    },
    {
      key: 'exit',
      label: 'EXIT SEAL',
      value: round.exit.seal > 0 ? `SEALED ${round.exit.seal.toFixed(1)}s` : round.exit.locked ? 'LOCKED - PICK' : 'OPEN',
      active: round.exit.seal > 0,
      progress: round.exit.seal > 0 ? 1 - round.exit.seal / EXIT_SEAL : 1,
    },
  ];
}

export function hudModel(state) {
  const round = state.round;
  const status = statusModel(state);
  const roster = rosterSummary(state);
  const bank = bankValue(state);
  const carry = carryValue(state);
  const drop = caughtDropValue(state);
  const load = loadInfo(state);
  const relicsTaken = round.loot.filter((l) => l.taken).length;
  return {
    roundNumber: round.id,
    roundName: round.name,
    par: round.par,
    elapsed: state.elapsed,
    timeText: fmtTime(state.elapsed),
    parText: fmtTime(round.par),
    underPar: state.elapsed <= round.par,
    objective: `TAKE 3 RELICS, REACH ${round.exit.name}, THEN BANK OR CARRY`,
    alarm: state.alarm,
    alarmBand: alarmBand(state.alarm),
    alarmText: `${Math.round(state.alarm)}%`,
    status,
    roster,
    tools: toolRows(state),
    legend: LEGEND_ROWS,
    timers: timerRows(state),
    purse: state.purse,
    glassCount: state.glassCount,
    glassValue: state.glassCount * 15,
    relicsTaken,
    relicsTotal: round.loot.length,
    relicsCarried: load.relics,
    loadPct: load.penaltyPct,
    suspicionCarry: state.carriedSuspicion || 0,
    alarmEffect: alarmEffectText(state.alarm),
    bank,
    carry,
    carryAlarm: ALARM.carryAdd,
    caughtDrop: drop,
    expenses: state.expenses,
    netBank: Math.max(0, bank - state.expenses),
    netCarry: Math.max(0, carry - state.expenses),
    checklist: roundChecklist(state),
    bankedTotal: state.campaign.bankedTotal || 0,
    campaignComplete: campaignComplete(state.campaign),
    unlockCount: state.campaign.unlocked || 1,
    exitName: round.exit.name,
    exitOpen: round.exit.open,
    exitLocked: round.exit.locked,
    exitSeal: round.exit.seal,
    nearMiss: state.nearMiss,
    message: state.message,
    messageTimer: state.messageTimer,
    toolHint: state.tool === 'pick' ? 'HOLD E AT LOCKED EXIT TO PICK' : state.tool === 'smoke' ? 'CLICK TO TOSS SMOKE - CUTS SIGHT' : 'CLICK TO TOSS LURE - PULLS KEEPERS',
    interact: state.interactTarget,
    hold: state.player.hold,
    holdLabel: state.player.holdLabel,
  };
}
