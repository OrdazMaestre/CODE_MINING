import { buildings } from './buildings.js';

const clickUpgrades = [
  { id:'membraneKeyboard', emoji:'⌨️', name:'Teclado mecánico', desc:'Duplica las líneas por clic', cost:100, effect:{clickMultiplier:2} },
  { id:'terminalFont', emoji:'🔤', name:'Fuente monoespaciada', desc:'+1 línea por clic', cost:500, effect:{clickAdd:1} },
  { id:'secondMonitor', emoji:'🖥️', name:'Segundo monitor', desc:'Duplica las líneas por clic', cost:50000, effect:{clickMultiplier:2} },
  { id:'ergonomicMouse', emoji:'🖱️', name:'Ratón ergonómico', desc:'Duplica las líneas por clic', cost:25000, effect:{clickMultiplier:2}, unlock:{clicks:50} },
  { id:'quietKeyboard', emoji:'🔇', name:'Teclado silencioso', desc:'+5 líneas por clic', cost:100000, effect:{clickAdd:5}, unlock:{clicks:100} },
  { id:'standingDesk', emoji:'🪑', name:'Mesa regulable', desc:'Triplica las líneas por clic', cost:1000000, effect:{clickMultiplier:3}, unlock:{clicks:250} },
  { id:'tabManager', emoji:'🗂️', name:'Gestor de pestañas', desc:'×5 líneas por clic', cost:10000000, effect:{clickMultiplier:5}, unlock:{clicks:500} },
  { id:'predictiveKeyboard', emoji:'🔮', name:'Teclado predictivo', desc:'+100 líneas por clic', cost:100000000, effect:{clickAdd:100}, unlock:{clicks:1000} }
];

const toolkits = [
  [['🔌','Transistores discretos','ALU de bolsillo'],['🧵','Bus de 64 bits','Cableado con paciencia']],
  [['📘','Manual de BASIC','GOTO con moderación'],['🧰','Depurador de BASIC','RUN sin miedo']],
  [['🏷️','Etiquetas semánticas','El div ya tiene propósito'],['♿','Etiquetas accesibles','Alt no es opcional']],
  [['📋','Esquemas XSD','Validación antes de producción'],['🪆','Namespaces ordenados','Menos etiquetas huérfanas']],
  [['📐','Flexbox avanzado','Centra hasta las reuniones'],['🧩','CSS Grid','Cuadrículas sin pesadillas']],
  [['⏳','async/await','Promesas bajo control'],['🧹','Linter de JavaScript','Adiós punto y coma perdido']],
  [['🔎','Índices optimizados','SELECT sin esperar al café'],['🛟','Copias de seguridad','DROP TABLE ya no da miedo']],
  [['🧱','Componentes reutilizables','Un botón para gobernarlos'],['🪄','Renderizado concurrente','JSX a la velocidad del sprint']],
  [['🛣️','Enrutador de APIs','Cada endpoint en su sitio'],['📨','Cola de mensajes','El backend respira tranquilo']],
  [['🔐','Bóveda de secretos','Las claves no van al repositorio'],['🕵️','Auditoría de dependencias','Ese paquete sí importa']],
  [['🧠','Agentes especializados','Un agente para cada TODO'],['♾️','Agentes que contratan agentes','Automatiza la automatización']],
  [['⚖️','Cláusulas reutilizables','Legal también tiene plantillas'],['✍️','Firma electrónica','Aprobado sin imprimirlo']],
  [['📅','Calendario compartido','La sala sí estaba libre'],['☕','Café en cada planta','Reuniones con combustible']],
  [['🗺️','Infraestructura global','Despliegue en todos los husos'],['🤝','Adquisición de startups','Ahora con el mismo logo']],
  [['📊','Panel de métricas','Curvas que siempre suben'],['🛫','Capital paciente','Runway para otro trimestre']],
  [['📚','Revisión por pares','Dos cafés y una hipótesis'],['🧪','Laboratorio automatizado','Reproducible, esta vez']],
  [['🗣️','Modelo conversacional','Respuestas con contexto'],['🧬','Autoentrenamiento','La IA revisa a la IA']],
  [['🛰️','Red satelital','Ping desde la órbita'],['🌦️','Telemetría global','Clima incluido en el dashboard']],
  [['🔋','Paneles estelares','Energía para el linter'],['🌞','Anillo colector','Escala a una estrella']],
  [['📏','Métrica espaciotemporal','Unidades revisadas por física'],['🧭','Navegación gravitatoria','El backlog también se curva']],
  [['🌀','Anclas de wormhole','Atajo aprobado por nadie'],['🚪','Puertas interuniversales','Deploy en otro continuo']],
  [['🧊','Refrigeración líquida','Tu ordenador sigue fresco'],['🧠','Clúster distribuido','Tu equipo trabaja en equipo']]
];

const toolUpgrades = buildings.flatMap((building, index) => toolkits[index].map(([emoji, name, desc], tier) => {
  const count = tier === 0 ? 10 : 50;
  const legacyIds = { binary:'binaryTransistor', basic:'basicManual', html:'semanticTags' };
  const legacyCosts = { binary:1000, basic:2000, html:12000 };
  const cost = tier === 0 && legacyCosts[building.id]
    ? legacyCosts[building.id]
    : Math.ceil(building.base * 1.15 ** count * (tier === 0 ? 1.5 : 20));
  return {
    id:tier === 0 ? legacyIds[building.id] || `${building.id}Toolkit` : `${building.id}Automation`,
    emoji,
    name,
    desc:`${building.name} ×2 · ${desc}`,
    cost,
    effect:{building:building.id},
    unlock:{building:building.id, count}
  };
}));

const recurringUpgrades = [
  { id:'softCats', emoji:'🐈', name:'Gatos más suaves', desc:'Toda la producción +1 %', cost:5000 },
  { id:'coffeeOne', emoji:'☕', name:'Café de avellana', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:25000 },
  { id:'playfulCats', emoji:'🐈‍⬛', name:'Gatos más juguetones', desc:'Toda la producción +1 %', cost:100000 },
  { id:'coffeeTwo', emoji:'🧋', name:'Café con canela', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:500000 },
  { id:'namedCats', emoji:'😺', name:'Gatos que responden a tu nombre', desc:'Toda la producción +1 %', cost:2500000 },
  { id:'coffeeThree', emoji:'🍵', name:'Café de cardamomo', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:12500000 },
  { id:'codingCats', emoji:'🐱‍💻', name:'Gatos que entienden el código', desc:'Toda la producción +1 %', cost:62500000 },
  { id:'coffeeFour', emoji:'🧉', name:'Café con leche de avena', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:312500000 },
  { id:'reviewCats', emoji:'🐈‍⬛', name:'Gatos que revisan tus PR', desc:'Toda la producción +1 %', cost:1562500000 },
  { id:'coffeeFive', emoji:'🥤', name:'Cold brew de guardia', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:7812500000 },
  { id:'mindCats', emoji:'😼', name:'Gatos que controlan tu mente', desc:'Toda la producción +1 %', cost:39062500000 },
  { id:'coffeeSix', emoji:'🧪', name:'Café de procedencia dudosa', desc:'Ahora el café está más rico… ¿verdad? · producción +1 %', cost:195312500000 }
].map(upgrade => ({ ...upgrade, effect:{globalMultiplier:1.01} }));

export const upgrades = [...clickUpgrades, ...toolUpgrades, ...recurringUpgrades];
