import { grant, lps } from './economy.js';

const events = [
  { id:'pullRequest', icon:'⇆', name:'Pull request aceptado' },
  { id:'clodex', icon:'★', name:'2 días gratis de CLODEX-PRO' },
  { id:'stimulants', icon:'⚠', name:'Estimulantes' }
];

export function randomEvent() { return events[Math.floor(Math.random() * events.length)]; }
export function claimEvent(state, event, now = Date.now()) {
  state.eventsCaught++;
  if (event.id === 'clodex') { state.eventBuff = 7; state.eventBuffUntil = now + 77000; return 'CLODEX-PRO activo: producción ×7 durante 77 segundos. Ojalá pudieses permitirte la cuenta.'; }
  if (event.id === 'stimulants') { state.clickBuff = 777; state.clickBuffUntil = now + 13000; return 'Estimulantes activos: clics ×777 durante 13 segundos. Solo tú sabes lo que te has metido.'; }
  const reward = Math.min(state.currency * .15, lps(state, now) * 900) + 13;
  grant(state, reward);
  return `¡Pull request aceptado! +${reward.toLocaleString('es-ES', { maximumFractionDigits: 0 })} líneas. Tu equipo actualizó por ti.`;
}
