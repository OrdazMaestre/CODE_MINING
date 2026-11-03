import { buildings } from '../data/buildings.js';
import { upgrades } from '../data/upgrades.js';
import { achievements, motherboards, totalBuildings } from '../data/progression.js';
import { buildingLps, buildingUnitLps, bundle, lps, nextCost, owned } from '../engine/economy.js';
import { coffeePercent } from '../engine/progression.js';

const $ = id => document.getElementById(id);
export const fmt = value => {
  if (!Number.isFinite(value)) return '∞';
  if (value < 1000) return Math.floor(value * 10) / 10 + '';
  const units = ['', ' mil', ' millones', ' billones', ' trillones', ' cuatrillones', ' quintillones', ' sextillones', ' septillones', ' octillones', ' nonillones', ' decillones', ' undecillones', ' duodecillones', ' tredecillones', ' cuatordecillones', ' quindecillones', ' sexdecillones', ' septendecillones', ' octodecillones', ' novendecillones', ' vigintillones'];
  let i = 0; while (value >= 1000 && i < units.length - 1) { value /= 1000; i++; }
  return `${value >= 100 ? value.toFixed(0) : value >= 10 ? value.toFixed(1) : value.toFixed(2)}${units[i]}`;
};
const buildingRateText = (state, building, now) => {
  const count = owned(state, building.id);
  const total = buildingLps(state, building, now);
  const unitRate = fmt(count ? total / count : buildingUnitLps(state, building, now)).replace('.', ',');
  return `CPS: +${unitRate} líneas/s por unidad\nTotal: ${fmt(total).replace('.', ',')} líneas/s`;
};
export function codeLine(state) {
  const sources = buildings.filter((building, index) => index === 0 || owned(state, building.id) > 0);
  const weighted = sources.flatMap(building => Array(Math.max(1, Math.ceil(Math.log2(owned(state, building.id) + 1)))).fill(building));
  const source = weighted[Math.floor(Math.random() * weighted.length)];
  return source.lines[Math.floor(Math.random() * source.lines.length)];
}
export function renderHud(state, now) {
  $('total').textContent = fmt(state.currency); $('cps').textContent = fmt(lps(state, now)); $('baked').textContent = fmt(state.total); $('goldenStat').textContent = state.eventsCaught;
  $('bigCount').textContent = fmt(state.currency);
  buildings.forEach(building => {
    const rate = $(`building-rate-${building.id}`);
    if (rate) rate.textContent = buildingRateText(state, building, now);
  });
  const statuses = [];
  if (state.eventBuffUntil > now) statuses.push(`CLODEX-PRO: LPS ×7 (${Math.ceil((state.eventBuffUntil - now) / 1000)}s)`);
  if (state.clickBuffUntil > now) statuses.push(`ESTIMULANTES: clic ×777 (${Math.ceil((state.clickBuffUntil - now) / 1000)}s)`);
  if (state.trendingBuffUntil > now) {
    const building = buildings.find(item => item.id === state.trendingBuilding);
    if (building) statuses.push(`TRENDING ${building.emoji}: ×5 (${Math.ceil((state.trendingBuffUntil - now) / 1000)}s)`);
  }
  if (state.hotfixBuffUntil > now) statuses.push(`HOTFIX: producción ×${state.hotfixBuff} (${Math.ceil((state.hotfixBuffUntil - now) / 1000)}s)`);
  $('eventStatus').hidden = statuses.length === 0;
  $('eventStatus').textContent = statuses.join(' · ');
}
export function renderBuildings(state, purchaseAmount) {
  $('buildings').innerHTML = buildings.map(building => {
    const purchase = bundle(state, building, purchaseAmount); const allowed = purchase.count && purchase.total <= state.currency && (purchaseAmount === 'max' || purchase.count === Number(purchaseAmount));
    const shownCost = purchase.count ? purchase.total : nextCost(state, building);
    return `<button class="building" data-building="${building.id}" ${allowed ? '' : 'disabled'}><span class="emoji">${building.emoji}</span><span><span class="name">${building.name}</span><span class="building-rate" id="building-rate-${building.id}">${buildingRateText(state, building, Date.now())}</span><span class="desc">${building.desc}</span><span class="owned">Posees: ${owned(state, building.id)}</span></span><span class="cost">${fmt(shownCost)}<small>${purchaseAmount === 'max' ? `×${purchase.count || 0}` : `×${purchaseAmount}`}</small></span></button>`;
  }).join('');
}
export function renderUpgrades(state) {
  const unlocked = upgrade => !upgrade.unlock
    || (upgrade.unlock.building ? owned(state, upgrade.unlock.building) >= upgrade.unlock.count : state.clicks >= upgrade.unlock.clicks);
  const available = upgrades.filter(upgrade => !state.boughtUpgrades.has(upgrade.id) && unlocked(upgrade));
  const lockedCount = upgrades.filter(upgrade => !state.boughtUpgrades.has(upgrade.id) && !unlocked(upgrade)).length;
  $('upgradeNote').textContent = available.length
    ? `${available.length} mejoras disponibles${lockedCount ? ` · ${lockedCount} se desbloquean al alcanzar hitos` : ''}.`
    : lockedCount ? `${lockedCount} mejoras esperan a que alcances nuevos hitos.` : 'Has comprado todas las mejoras.';
  $('upgrades').innerHTML = available.map(upgrade => `<button class="upgrade" data-upgrade="${upgrade.id}" ${state.currency >= upgrade.cost ? '' : 'disabled'}><span class="upgrade-emoji" aria-hidden="true">${upgrade.emoji}</span><strong>${upgrade.name}</strong><small>${upgrade.desc}</small><small>${fmt(upgrade.cost)} líneas</small></button>`).join('');
}
export function renderProgression(state) {
  $('buildingTotal').textContent = totalBuildings(state); $('clickPower').textContent = fmt(state.clickPower); $('eventCount').textContent = state.eventsCaught;
  const coffee = coffeePercent(state); $('coffeeProgress').textContent = `${coffee.toFixed(1)}% · ${state.coffees} ☕`; $('coffeeBar').style.width = `${coffee}%`;
  $('levels').innerHTML = buildings.map(building => { const level = state.levels[building.id] || 0; const cost = level + 1; const can = owned(state, building.id) > 0 && state.coffees >= cost && level < 20; return `<div class="level-row"><span>${building.emoji} ${building.name}<small class="owned">Nivel ${level}/20 · cuesta ${cost} ☕</small></span><button class="small-button" data-level="${building.id}" ${can ? '' : 'disabled'}>Subir</button></div>`; }).join('');
  const processorPercent = state.unlockedAchievements.length * 4;
  const processorMultiplier = motherboards.filter(board => state.motherboardBought.includes(board.id)).reduce((multiplier, board) => multiplier * (1 + processorPercent / 100 * board.factor), 1);
  $('processorPercent').textContent = `${processorPercent}%`; $('processorMultiplier').textContent = `×${processorMultiplier.toFixed(2)}`;
  $('motherboards').innerHTML = motherboards.map(board => { const bought = state.motherboardBought.includes(board.id); const unlocked = state.unlockedAchievements.length >= board.unlock; const can = unlocked && !bought && state.currency >= board.cost; return `<div class="motherboard-row"><span>${board.emoji} ${board.name}<small class="owned">${bought ? 'Instalada' : unlocked ? `${fmt(board.cost)} líneas` : `Requiere ${board.unlock} logros`}</small></span><button class="small-button" data-motherboard="${board.id}" ${can ? '' : 'disabled'}>${bought ? '✓' : 'Instalar'}</button></div>`; }).join('');
  $('packagesPlanted').textContent = state.garden.planted; $('harvests').textContent = state.garden.harvested;
  $('garden').innerHTML = state.garden.plots.map((plot, index) => { if (!plot) return `<div class="plot">Parcela vacía<button data-plant="${index}" ${state.currency >= 1000 ? '' : 'disabled'}>Plantar</button></div>`; const ready = Date.now() >= plot.readyAt; return `<div class="plot">📦 ${ready ? 'Paquete listo' : 'Instalando…'}<button data-harvest="${index}" ${ready ? '' : 'disabled'}>${ready ? 'Cosechar' : 'Esperar'}</button></div>`; }).join('');
  $('achievementSummary').textContent = `${state.unlockedAchievements.length} / ${achievements.length} logros desbloqueados`;
  $('achievements').innerHTML = achievements.map(item => { const unlocked = state.unlockedAchievements.includes(item.id); return `<div class="achievement ${unlocked ? 'unlocked' : ''}"><strong>${unlocked ? '✓ ' : item.emoji} ${item.name}</strong><small>${item.desc}</small></div>`; }).join('');
}
export function floatText(text, x, y) { const el = document.createElement('span'); el.className = 'float'; el.textContent = text; const rect = $('clickArea').getBoundingClientRect(); el.style.left = `${x - rect.left}px`; el.style.top = `${y - rect.top}px`; $('clickArea').append(el); setTimeout(() => el.remove(), 850); }
export function setMessage(message) { $('message').textContent = message; }
