import { createState } from './state.js';
import { grant, lps } from './economy.js';

const SAVE_KEY = 'codeMiner.save.v2';
const MAX_OFFLINE_SECONDS = 4 * 24 * 60 * 60;

function hydrate(raw) {
  if (!raw || raw.version !== 2 || typeof raw.currency !== 'number' || !raw.owned || !Array.isArray(raw.boughtUpgrades)) return null;
  const fresh = createState();
  const state = {
    ...fresh, ...raw,
    owned: { ...fresh.owned, ...raw.owned },
    multipliers: { ...fresh.multipliers, ...raw.multipliers },
    boughtUpgrades: new Set(raw.boughtUpgrades),
    levels: { ...fresh.levels, ...(raw.levels || {}) },
    unlockedAchievements: Array.isArray(raw.unlockedAchievements) ? raw.unlockedAchievements : [],
    motherboardBought: Array.isArray(raw.motherboardBought) ? raw.motherboardBought : [],
    garden: { ...fresh.garden, ...(raw.garden || {}), plots:Array.isArray(raw.garden?.plots) ? raw.garden.plots : fresh.garden.plots }
  };
  return Number.isFinite(state.currency) && Number.isFinite(state.total) ? state : null;
}

export function encode(state) {
  return JSON.stringify({ ...state, version:2, boughtUpgrades: [...state.boughtUpgrades], lastSaved: Date.now() }, null, 2);
}
export function save(state) { localStorage.setItem(SAVE_KEY, encode(state)); state.lastSaved = Date.now(); }
export function load() {
  try { return hydrate(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return null; }
}
export function importSave(text) {
  try { return hydrate(JSON.parse(text)); } catch { return null; }
}
export function offlineEarnings(state, now = Date.now()) {
  const elapsed = Math.min(MAX_OFFLINE_SECONDS, Math.max(0, (now - (state.lastSaved || now)) / 1000));
  const earned = lps(state, now) * elapsed;
  grant(state, earned);
  return earned;
}
export function clearSave() { localStorage.removeItem(SAVE_KEY); }
