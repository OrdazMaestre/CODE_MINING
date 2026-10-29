import { buildings } from './buildings.js';

export const motherboards = [
  { id:'board1', emoji:'🟩', name:'Placa base AT', cost:10000, factor:.10, unlock:2 },
  { id:'board2', emoji:'🔌', name:'Placa base con USB', cost:1000000, factor:.20, unlock:4 },
  { id:'board3', emoji:'🎮', name:'Placa base gamer', cost:100000000, factor:.30, unlock:6 },
  { id:'board4', emoji:'🗄️', name:'Placa base de servidor', cost:10000000000, factor:.35, unlock:8 },
  { id:'board5', emoji:'⚛️', name:'Placa base cuántica', cost:1000000000000, factor:.40, unlock:10 },
  { id:'board6', emoji:'🌀', name:'Placa base transdimensional', cost:100000000000000, factor:.45, unlock:12 }
];

const totalBuildings = state => buildings.reduce((sum, building) => sum + (state.owned[building.id] || 0), 0);
const totalUpgrades = state => state.boughtUpgrades.size;
export const achievements = [
  { id:'first', emoji:'⌨️', name:'Hola, mundo', desc:'Genera tu primera línea', test:s => s.total >= 1 },
  { id:'hundred', emoji:'💯', name:'Commit inicial', desc:'Genera 100 líneas', test:s => s.total >= 100 },
  { id:'thousand', emoji:'📦', name:'Build completada', desc:'Genera 1.000 líneas', test:s => s.total >= 1000 },
  { id:'million', emoji:'🚀', name:'Despliegue millonario', desc:'Genera 1 millón de líneas', test:s => s.total >= 1e6 },
  { id:'billion', emoji:'🌟', name:'A escala', desc:'Genera 1.000 millones de líneas', test:s => s.total >= 1e9 },
  { id:'trillion', emoji:'🌌', name:'Más allá del servidor', desc:'Genera 1 billón de líneas', test:s => s.total >= 1e12 },
  { id:'quadrillion', emoji:'🪐', name:'Infraestructura orbital', desc:'Genera 1 cuatrillón de líneas', test:s => s.total >= 1e15 },
  { id:'quintillion', emoji:'✨', name:'Código universal', desc:'Genera 1 quintillón de líneas', test:s => s.total >= 1e18 },
  { id:'tenBuildings', emoji:'🏗️', name:'Equipo de producción', desc:'Compra 10 edificios', test:s => totalBuildings(s) >= 10 },
  { id:'hundredBuildings', emoji:'🏭', name:'Fábrica de software', desc:'Compra 100 edificios', test:s => totalBuildings(s) >= 100 },
  { id:'thousandBuildings', emoji:'🌆', name:'Ciudad de código', desc:'Compra 1.000 edificios', test:s => totalBuildings(s) >= 1000 },
  { id:'allTypes', emoji:'🌐', name:'Diversificación', desc:'Compra todos los tipos de edificio', test:s => buildings.every(b => (s.owned[b.id] || 0) >= 1) },
  { id:'clicks10', emoji:'👆', name:'Primeros clics', desc:'Haz 10 clics', test:s => s.clicks >= 10 },
  { id:'clicks100', emoji:'🖱️', name:'Dedo incansable', desc:'Haz 100 clics', test:s => s.clicks >= 100 },
  { id:'clicks1000', emoji:'⌨️', name:'Velocidad de mecanografía', desc:'Haz 1.000 clics', test:s => s.clicks >= 1000 },
  { id:'events1', emoji:'✨', name:'Evento atrapado', desc:'Atrapa tu primer evento', test:s => s.eventsCaught >= 1 },
  { id:'events10', emoji:'🎯', name:'Siempre alerta', desc:'Atrapa 10 eventos', test:s => s.eventsCaught >= 10 },
  { id:'coffee1', emoji:'☕', name:'Pausa para el café', desc:'Consigue un café', test:s => s.coffees >= 1 },
  { id:'plant1', emoji:'🌱', name:'Gestor de paquetes', desc:'Planta una dependencia', test:s => s.garden.planted >= 1 },
  { id:'harvest1', emoji:'🌾', name:'Build verde', desc:'Cosecha una dependencia', test:s => s.garden.harvested >= 1 },
  { id:'upgrade1', emoji:'🧰', name:'Caja de herramientas', desc:'Compra tu primera mejora', test:s => totalUpgrades(s) >= 1 },
  { id:'upgrade10', emoji:'🛠️', name:'Stack completo', desc:'Compra 10 mejoras', test:s => totalUpgrades(s) >= 10 },
  { id:'upgrade30', emoji:'⚙️', name:'Ingeniería de producción', desc:'Compra 30 mejoras', test:s => totalUpgrades(s) >= 30 }
];

export { totalBuildings };
