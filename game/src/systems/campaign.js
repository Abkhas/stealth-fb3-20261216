// Campaign progress: which rounds are unlocked, banked totals and per-round bests.
import { LEVELS } from '../levels/levelIndex.js';

export function defaultCampaign() {
  return {
    unlocked: 1,
    bankedTotal: 0,
    currentRound: 0,
    history: [],
    best: {},
    habits: {},
    suspicionCarry: 0,
  };
}

export function recordRound(campaign, roundIndex, result) {
  campaign.bankedTotal = (campaign.bankedTotal || 0) + result.payout;
  campaign.unlocked = Math.min(LEVELS.length, Math.max(campaign.unlocked || 1, roundIndex + 2));
  campaign.currentRound = Math.min(LEVELS.length - 1, roundIndex + 1);
  const key = `r${roundIndex + 1}`;
  const prev = campaign.best[key];
  if (!prev || result.payout > prev.payout) {
    campaign.best[key] = { payout: result.payout, mode: result.choice, time: result.time };
  }
  campaign.history.push({ round: roundIndex + 1, name: LEVELS[roundIndex].name, ...result });
  if (campaign.history.length > 40) campaign.history.shift();
  return campaign;
}

export function isUnlocked(campaign, roundIndex) {
  return roundIndex < (campaign.unlocked || 1);
}

export function campaignComplete(campaign) {
  return (campaign.unlocked || 1) >= LEVELS.length && (campaign.history || []).some((h) => h.round === LEVELS.length);
}
