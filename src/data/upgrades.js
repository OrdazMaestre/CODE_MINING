export const upgrades = [
  { id:'membraneKeyboard', name:'Teclado mecánico', desc:'Duplica las líneas por clic', cost:100, effect:{clickMultiplier:2} },
  { id:'terminalFont', name:'Fuente monoespaciada', desc:'+1 línea por clic', cost:500, effect:{clickAdd:1} },
  { id:'binaryTransistor', name:'Transistores discretos', desc:'Binario ×2', cost:1000, effect:{building:'binary'} },
  { id:'basicManual', name:'Manual de BASIC', desc:'BASIC ×2', cost:2000, effect:{building:'basic'} },
  { id:'semanticTags', name:'Etiquetas semánticas', desc:'HTML ×2', cost:12000, effect:{building:'html'} },
  { id:'secondMonitor', name:'Segundo monitor', desc:'Duplica las líneas por clic', cost:50000, effect:{clickMultiplier:2} }
];
