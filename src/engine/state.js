import { buildings } from '../data/buildings.js';

export const createState = () => ({
  currency: 0, total: 0, clicks: 0, clickPower: 1,
  owned: Object.fromEntries(buildings.map(({ id }) => [id, 0])),
  boughtUpgrades: new Set(), multipliers: Object.fromEntries(buildings.map(({ id }) => [id, 1])),
  globalMultiplier: 1, eventMultiplier: 1, eventBuffUntil: 0, eventBuff: 1,
  trendingBuilding: '', trendingBuffUntil: 0, hotfixBuffUntil: 0, hotfixBuff: 1,
  clickBuffUntil: 0, clickBuff: 1, eventsCaught: 0, lastSaved: Date.now(),
  levels: {}, coffees: 0, coffeeProgress: 0, lastCoffeeTick: Date.now(),
  unlockedAchievements: [], motherboardBought: [],
  garden: { plots:[null,null,null,null,null,null], planted:0, harvested:0, permanentUpgrades:0 }
});
