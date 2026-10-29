import { buildings } from './buildings.js';

export const motherboards = [
  { id:'board1', name:'Placa base AT', cost:10000, factor:.10, unlock:2 },
  { id:'board2', name:'Placa base con USB', cost:1000000, factor:.20, unlock:5 },
  { id:'board3', name:'Placa base gamer', cost:100000000, factor:.30, unlock:10 },
  { id:'board4', name:'Placa base de servidor', cost:10000000000, factor:.35, unlock:20 },
  { id:'board5', name:'Placa base cuántica', cost:1000000000000, factor:.40, unlock:30 },
  { id:'board6', name:'Placa base transdimensional', cost:100000000000000, factor:.45, unlock:45 }
];

const totalBuildings = state => buildings.reduce((sum, building) => sum + (state.owned[building.id] || 0), 0);
export const achievements = [
  { id:'first', name:'La primera', desc:'Hornea una galleta', test:s => s.total >= 1 },
  { id:'hundred', name:'Docena larga', desc:'Hornea 100 galletas', test:s => s.total >= 100 },
  { id:'thousand', name:'Pequeña panadería', desc:'Hornea 1.000 galletas', test:s => s.total >= 1000 },
  { id:'million', name:'Millonario de harina', desc:'Hornea 1 millón', test:s => s.total >= 1e6 },
  { id:'tenBuildings', name:'Equipo de producción', desc:'Compra 10 edificios', test:s => totalBuildings(s) >= 10 },
  { id:'allTypes', name:'Diversificación', desc:'Compra todos los tipos', test:s => buildings.every(b => (s.owned[b.id] || 0) >= 1) },
  { id:'clicks10', name:'Dedo incansable', desc:'Haz 10 clics', test:s => s.clicks >= 10 },
  { id:'events1', name:'Brilla', desc:'Atrapa un evento', test:s => s.eventsCaught >= 1 },
  { id:'coffee1', name:'Café listo', desc:'Consigue un café', test:s => s.coffees >= 1 },
  { id:'plant1', name:'Gestor de paquetes', desc:'Planta una dependencia', test:s => s.garden.planted >= 1 },
  { id:'harvest1', name:'Build verde', desc:'Cosecha una dependencia', test:s => s.garden.harvested >= 1 }
];

export { totalBuildings };
