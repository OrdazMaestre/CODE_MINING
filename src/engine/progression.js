import { achievements } from '../data/progression.js';
import { grant, lps, owned } from './economy.js';

const COFFEE_INTERVAL = 4 * 60 * 60 * 1000;

export function checkAchievements(state) {
  let changed = 0;
  for (const achievement of achievements) if (!state.unlockedAchievements.includes(achievement.id) && achievement.test(state)) { state.unlockedAchievements.push(achievement.id); changed++; }
  return changed;
}
export function updateCoffees(state, now = Date.now()) {
  const elapsed = Math.max(0, Math.min(60000, now - state.lastCoffeeTick)); state.lastCoffeeTick = now; state.coffeeProgress += elapsed;
  if (state.coffeeProgress >= COFFEE_INTERVAL) { const ready = Math.floor(state.coffeeProgress / COFFEE_INTERVAL); state.coffeeProgress %= COFFEE_INTERVAL; state.coffees += ready; return ready; }
  return 0;
}
export const coffeePercent = state => Math.min(100, state.coffeeProgress / COFFEE_INTERVAL * 100);
export function levelBuilding(state, building) { const level = state.levels[building.id] || 0; const price = level + 1; if (owned(state, building.id) <= 0 || state.coffees < price || level >= 20) return false; state.coffees -= price; state.levels[building.id] = level + 1; return true; }
export function buyMotherboard(state, board) { if (state.motherboardBought.includes(board.id) || state.unlockedAchievements.length < board.unlock || state.currency < board.cost) return false; state.currency -= board.cost; state.motherboardBought.push(board.id); return true; }
export function plantPackage(state, slot) { if (state.garden.plots[slot] || state.currency < 1000) return false; state.currency -= 1000; state.garden.plots[slot] = { readyAt:Date.now() + 60000 }; state.garden.planted++; return true; }
export function harvestPackage(state, slot) { const plot = state.garden.plots[slot]; if (!plot || Date.now() < plot.readyAt) return null; const reward = Math.max(500, lps(state) * 30); grant(state, reward); state.garden.plots[slot] = null; state.garden.harvested++; if (Math.random() < .05) state.garden.permanentUpgrades++; return reward; }
