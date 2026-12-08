import { defaultStateStore } from './state-store.js';

export async function syncActionBadge(store = defaultStateStore) {
  try {
    if (typeof chrome === 'undefined' || !chrome.action?.setBadgeText) return;
    const settings = await store.getSettings();
    if (!settings.optInAccepted) {
      await chrome.action.setBadgeText({ text: '' });
      return;
    }

    const authAlert = await store.getAuthAlertState();
    const hasActiveAuthAlert = Boolean(
      (settings.enabledGames?.some(gameKey => settings.autoRedeemByGame?.[gameKey]) && authAlert?.REDEEM?.active) ||
      (settings.autoSignEnabled && authAlert?.SIGN?.active)
    );
    if (hasActiveAuthAlert) {
      await chrome.action.setBadgeText({ text: '!' });
      if (chrome.action.setBadgeBackgroundColor) {
        await chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
      }
      return;
    }

    await chrome.action.setBadgeText({ text: '' });
  } catch {}
}
