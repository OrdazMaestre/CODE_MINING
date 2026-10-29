import { buildings } from './data/buildings.js';
import { upgrades } from './data/upgrades.js';
import { motherboards } from './data/progression.js';
import { createState } from './engine/state.js';
import { applyUpgrade, buyBuilding, grant, lps } from './engine/economy.js';
import { claimEvent, randomEvent } from './engine/events.js';
import { clearSave, encode, importSave, load, offlineEarnings, save } from './engine/persistence.js';
import { buyMotherboard, checkAchievements, harvestPackage, levelBuilding, plantPackage, updateCoffees } from './engine/progression.js';
import { codeLine, floatText, fmt, renderBuildings, renderHud, renderProgression, renderUpgrades, setMessage } from './ui/render.js';

const $ = id => document.getElementById(id);
let state = load() ?? createState();
let purchaseAmount = '1'; let lastTick = performance.now(); let currentEvent; let eventTimer; let lastProgressionRender = 0;
function render(now = Date.now()) { checkAchievements(state); renderHud(state, now); renderBuildings(state, purchaseAmount); renderUpgrades(state); renderProgression(state); lastProgressionRender = now; }
function scheduleEvent() { clearTimeout(eventTimer); eventTimer = setTimeout(showEvent, 45000 + Math.random() * 45000); }
function showEvent() { currentEvent = randomEvent(state); $('eventButton').textContent = currentEvent.icon; $('eventButton').title = currentEvent.name; $('eventButton').hidden = false; eventTimer = setTimeout(() => { $('eventButton').hidden = true; scheduleEvent(); }, 10000); }

$('bigButton').addEventListener('click', event => { const amount = state.clickPower * (state.clickBuffUntil > Date.now() ? state.clickBuff : 1); grant(state, amount); state.clicks++; floatText(`${codeLine(state)}  +${fmt(amount)}`, event.clientX, event.clientY); render(); });
$('purchaseAmount').addEventListener('change', event => { purchaseAmount = event.target.value; renderBuildings(state, purchaseAmount); });
$('buildings').addEventListener('click', event => { const button = event.target.closest('[data-building]'); if (!button) return; const building = buildings.find(item => item.id === button.dataset.building); const purchase = buyBuilding(state, building, purchaseAmount); if (purchase) { setMessage(`Has comprado ${purchase.count} ${building.name}${purchase.count === 1 ? '' : 's'}.`); render(); } });
$('upgrades').addEventListener('click', event => { const button = event.target.closest('[data-upgrade]'); if (!button) return; const upgrade = upgrades.find(item => item.id === button.dataset.upgrade); if (applyUpgrade(state, upgrade)) { setMessage(`Mejora conseguida: ${upgrade.name}.`); render(); } });
$('eventButton').addEventListener('click', () => { if ($('eventButton').hidden || !currentEvent) return; $('eventButton').hidden = true; clearTimeout(eventTimer); setMessage(claimEvent(state, currentEvent)); render(); scheduleEvent(); });
$('levels').addEventListener('click', event => { const button = event.target.closest('[data-level]'); if (!button) return; const building = buildings.find(item => item.id === button.dataset.level); if (levelBuilding(state, building)) { setMessage(`${building.name} sube de nivel.`); render(); } });
$('motherboards').addEventListener('click', event => { const button = event.target.closest('[data-motherboard]'); if (!button) return; const board = motherboards.find(item => item.id === button.dataset.motherboard); if (buyMotherboard(state, board)) { setMessage(`${board.name} instalada.`); render(); } });
$('garden').addEventListener('click', event => { const plant = event.target.closest('[data-plant]'); const harvest = event.target.closest('[data-harvest]'); if (plant && plantPackage(state, Number(plant.dataset.plant))) { setMessage('Paquete instalado en el huerto.'); render(); } if (harvest) { const reward = harvestPackage(state, Number(harvest.dataset.harvest)); if (reward !== null) { setMessage(`Dependencia cosechada: +${fmt(reward)} líneas.`); render(); } } });
$('saveButton').addEventListener('click', () => { save(state); setMessage('Partida guardada en este navegador.'); });
$('exportButton').addEventListener('click', () => { const blob = new Blob([encode(state)], { type:'application/json' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'code-miner-partida.json'; link.click(); URL.revokeObjectURL(url); setMessage('Partida exportada.'); });
$('importButton').addEventListener('click', () => { const input = document.createElement('input'); input.type = 'file'; input.accept = '.json,application/json'; input.onchange = () => { const file = input.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { const imported = importSave(reader.result); if (!imported) { setMessage('Ese archivo no parece una partida de CODE_MINER válida.'); return; } state = imported; save(state); render(); setMessage('Partida importada correctamente.'); }; reader.readAsText(file); }; input.click(); });
$('resetButton').addEventListener('click', () => { if (!confirm('¿Seguro que quieres reiniciar la partida?')) return; clearSave(); state = createState(); render(); setMessage('Partida reiniciada.'); });

setInterval(() => { const now = performance.now(); const elapsed = Math.min(1, (now - lastTick) / 1000); lastTick = now; grant(state, lps(state) * elapsed); updateCoffees(state); checkAchievements(state); const wallClock = Date.now(); renderHud(state, wallClock); if (wallClock - lastProgressionRender >= 1000) renderProgression(state); }, 100);
setInterval(() => save(state), 10000);
window.addEventListener('beforeunload', () => save(state));
const offline = offlineEarnings(state);
render(); scheduleEvent();
if (offline > 0.01) setMessage(`Terminal reactivada: +${fmt(offline)} líneas mientras no estabas.`);
