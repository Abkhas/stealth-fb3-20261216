// Suspicion carries between rounds: a share of the hottest keeper's suspicion follows the house.
import { saveCampaign } from './save.js';

const CARRY_FRACTION = 0.35;
const CARRY_CAP = 24;

export function storeSuspicionCarry(state) {
  if (!state.campaign || !state.round) return 0;
  let hottest = 0;
  for (const k of state.round.keepers) hottest = Math.max(hottest, k.suspicion || 0);
  const carry = Math.min(CARRY_CAP, Math.round(hottest * CARRY_FRACTION));
  state.campaign.suspicionCarry = carry;
  return carry;
}

export function applySuspicionCarry(state) {
  if (!state.campaign || !state.round) return 0;
  const carry = Math.max(0, Math.min(CARRY_CAP, Math.round(state.campaign.suspicionCarry || 0)));
  state.carriedSuspicion = carry;
  if (carry <= 0) return 0;
  for (const k of state.round.keepers) {
    k.suspicion = Math.max(k.suspicion || 0, carry);
  }
  state.campaign.suspicionCarry = 0;
  saveCampaign(state.campaign);
  return carry;
}
