// Best-effort localStorage persistence for campaign progress.
const KEY = 'lantern-lock.campaign.v1';

export function loadCampaign(fallback) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fallback;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return fallback;
    return {
      ...fallback,
      ...data,
      best: data.best || {},
      history: Array.isArray(data.history) ? data.history : [],
      habits: data.habits && typeof data.habits === 'object' ? data.habits : {},
      suspicionCarry: Number.isFinite(data.suspicionCarry) ? data.suspicionCarry : 0,
    };
  } catch {
    return fallback;
  }
}

export function saveCampaign(campaign) {
  try {
    localStorage.setItem(KEY, JSON.stringify(campaign));
  } catch {
    // Private mode or a file:// origin: progress just stays in memory.
  }
}

export function clearCampaign() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
