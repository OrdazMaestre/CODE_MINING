import { buildings } from '../data/buildings.js';
import { grant, lps, owned } from './economy.js';

const events = [
  { id:'pullRequest', icon:'⇆', name:'Pull request aceptado' },
  { id:'clodex', icon:'★', name:'2 días gratis de CLODEX-PRO' },
  { id:'stimulants', icon:'⚠', name:'Estimulantes' }
];

export function randomEvent(state) {
  const event = events[Math.floor(Math.random() * events.length)];
  if (Math.random() < .5) {
    const candidates = buildings.filter(building => owned(state, building.id) > 0);
    const building = candidates[Math.floor(Math.random() * candidates.length)] || buildings[0];
    return { id:'trending', icon:'📈', name:`Trending: ${building.name}`, buildingId:building.id };
  }
  if (Math.random() < .5) {
    const miracle = Math.random() < .5;
    return {
      id:'hotfix',
      icon:miracle ? '🩹' : '🐛',
      name:miracle ? 'Hotfix milagroso' : 'Error en producción',
      miracle
    };
  }
  return event;
}

export function claimEvent(state, event, now = Date.now()) {
  state.eventsCaught++;
  if (event.id === 'clodex') { state.eventBuff = 7; state.eventBuffUntil = now + 77000; return 'CLODEX-PRO activo: producción ×7 durante 77 segundos. Ojalá pudieses permitirte la cuenta.'; }
  if (event.id === 'stimulants') { state.clickBuff = 777; state.clickBuffUntil = now + 13000; return 'Estimulantes activos: clics ×777 durante 13 segundos. Solo tú sabes lo que te has metido.'; }
  if (event.id === 'trending') {
    state.trendingBuilding = event.buildingId;
    state.trendingBuffUntil = now + 60000;
    const building = buildings.find(item => item.id === event.buildingId);
    return `Trending: ${building.name} produce ×5 durante 60 segundos.`;
  }
  if (event.id === 'hotfix') {
    state.hotfixBuff = event.miracle ? 3 : .5;
    state.hotfixBuffUntil = now + (event.miracle ? 30000 : 20000);
    return event.miracle
      ? '¡Hotfix milagroso! Producción ×3 durante 30 segundos.'
      : 'Error en producción: LPS reducidas a la mitad durante 20 segundos. ¡Hotfix aplicado!';
  }
  const reward = Math.min(state.currency * .15, lps(state, now) * 900) + 13;
  grant(state, reward);
  return `¡Pull request aceptado! +${reward.toLocaleString('es-ES', { maximumFractionDigits: 0 })} líneas. Tu equipo actualizó por ti.`;
}
