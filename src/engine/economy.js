import { buildings } from '../data/buildings.js';
import { motherboards } from '../data/progression.js';

export const owned = (state, id) => state.owned[id] ?? 0;
export function nextCost(state, building, offset = 0) { return Math.ceil(building.base * 1.15 ** (owned(state, building.id) + offset)); }
export function bundle(state, building, quantity) {
  const max = quantity === 'max'; const requested = max ? Infinity : Number(quantity);
  let count = 0; let total = 0;
  while (count < requested) { const cost = nextCost(state, building, count); if (!Number.isFinite(cost) || (max && total + cost > state.currency)) break; total += cost; count++; }
  return { count, total };
}
function globalProductionMultiplier(state, now) {
  const processorPercent = (state.unlockedAchievements?.length || 0) * 4;
  const processorMultiplier = motherboards.filter(board => state.motherboardBought?.includes(board.id)).reduce((multiplier, board) => multiplier * (1 + processorPercent / 100 * board.factor), 1);
  const achievementMultiplier = 1 + (state.unlockedAchievements?.length || 0) * .01;
  const gardenMultiplier = 1 + (state.garden?.permanentUpgrades || 0) * .05;
  return processorMultiplier * achievementMultiplier * gardenMultiplier * (state.globalMultiplier || 1)
    * (state.eventBuffUntil > now ? state.eventBuff : 1)
    * (state.hotfixBuffUntil > now ? state.hotfixBuff : 1);
}
export function buildingUnitLps(state, building, now = Date.now()) {
  const trend = state.trendingBuilding === building.id && state.trendingBuffUntil > now ? 5 : 1;
  return building.cps * (state.multipliers[building.id] || 1)
    * (1 + (state.levels[building.id] || 0) * .1)
    * trend * globalProductionMultiplier(state, now);
}
export function buildingLps(state, building, now = Date.now()) {
  return owned(state, building.id) * buildingUnitLps(state, building, now);
}
export function lps(state, now = Date.now()) {
  return buildings.reduce((sum, building) => sum + buildingLps(state, building, now), 0);
}
export function grant(state, amount) { if (Number.isFinite(amount) && amount > 0) { state.currency += amount; state.total += amount; } }
export function buyBuilding(state, building, quantity) { const purchase = bundle(state, building, quantity); if (!purchase.count || purchase.total > state.currency || (quantity !== 'max' && purchase.count !== Number(quantity))) return null; state.currency -= purchase.total; state.owned[building.id] += purchase.count; return purchase; }
export function applyUpgrade(state, upgrade) {
  if (state.boughtUpgrades.has(upgrade.id) || state.currency < upgrade.cost) return false;
  state.currency -= upgrade.cost; state.boughtUpgrades.add(upgrade.id);
  const { effect } = upgrade;
  if (effect.clickAdd) state.clickPower += effect.clickAdd;
  if (effect.clickMultiplier) state.clickPower *= effect.clickMultiplier;
  if (effect.building) state.multipliers[effect.building] *= 2;
  if (effect.globalMultiplier) state.globalMultiplier = (state.globalMultiplier || 1) * effect.globalMultiplier;
  if (effect.eventMultiplier) state.eventMultiplier = effect.eventMultiplier;
  return true;
}
