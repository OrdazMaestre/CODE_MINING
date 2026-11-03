# CODE_MINER

## Iniciar el servidor y jugar en localhost

Abre la terminal, ve a la carpeta del proyecto y arranca un servidor local:

```bat
cd /d "C:\ruta\CODE_MINING"
py -m http.server 8000
```

Si `py` no está disponible, prueba `python -m http.server 8000`. Deja esa ventana abierta mientras juegas. Después, abre este enlace en el navegador: [http://localhost:8000/](http://localhost:8000/). También puedes abrirlo desde otra ventana de CMD con:

```bat
start http://localhost:8000/
```
 
## Informe de diseño consolidado

### Concepto

**CODE_MINER** es un *idle game* sobre la carrera absurda de un informático. Se empieza pulsando un teclado gigante para generar binario y, tras pasar por lenguajes, empresas y ciencia ficción, se termina desplegando en otros universos y convirtiendo los ordenadores de los jugadores en infraestructura.

Una línea de código equivale a un euro: son dos representaciones de una única moneda interna. El tono es humor de oficina tecnológica, autocrítico y propio. Puede inspirarse en mecánicas de juegos idle, pero no reutilizará código, arte, interfaz, textos ni nombres protegidos de otros juegos.

### Bucle principal

1. Pulsar el teclado genera líneas y €.
2. Comprar edificios genera líneas por segundo (LPS).
3. Comprar mejoras aumenta el clic, los edificios o toda la producción.
4. Los eventos temporales rompen el ritmo con bonificaciones o riesgos.
5. Más adelante, **Fork** reinicia una partida para obtener progreso permanente.

Cada pulsación muestra una línea flotante. La fuente depende de los edificios y mejoras: al principio binario y órdenes de terminal; después fragmentos de código, consultas, JSON, contratos, ecuaciones y texto corrupto. La selección se pondera por la cantidad de cada edificio y favorece temporalmente el último comprado.

## Estilo visual y experiencia

- Fondo negro, interfaz de consola y tipografía monoespaciada.
- Código verde tipo terminal/Matrix o consola Java clásica.
- Cian, ámbar, magenta y rojo solo para distinguir controles, alertas, iconos, eventos o ilustraciones necesarias.
- El teclado es el centro visual y funcional de la pantalla.
- La lluvia de líneas de fondo representa la producción y se limita para preservar rendimiento y legibilidad.
- El diseño debe ser propio; no debe imitar la presentación visual concreta de ninguna referencia.

## Economía

Precio de la unidad `n` de un edificio:

```text
C(n) = costeBase × 1,15^n
```

Compra de `k` unidades desde la cantidad `n`:

```text
C(n, k) = costeBase × 1,15^n × ((1,15^k - 1) / 0,15)
```

Producción total:

```text
LPS = Σ(unidades × producciónBase × multiplicadorDelEdificio)
      × multiplicadorDeProcesadores
      × multiplicadorDeFork
      × multiplicadorDeEvento
      × multiplicadoresGlobales
```

- El precio crece un 15 % por unidad; se admiten compras ×1, ×10, ×100 y máximo asequible.
- La simulación usa tiempo transcurrido: `líneas += LPS × deltaSegundos`.
- Cada cambio recalcula LPS desde el estado; nunca se acumula un multiplicador sobre LPS ya calculado.
- Los eventos porcentuales estarán limitados para evitar crecimiento exponencial accidental.
- Se comprobarán `NaN` e `Infinity` antes de permitir operaciones.
- El motor calculará la producción con el tiempo realmente transcurrido, en actualizaciones regulares, sin depender de que el navegador mantenga una frecuencia perfecta. La interfaz se actualizará por separado; no es una decisión de diseño que afecte al jugador.

### Escala numérica y equilibrio

- Los valores se mostrarán con nombres largos en español hasta **vigintillón** como mínimo. Por encima de ese umbral se empleará notación científica.
- El balance se ajustará durante las pruebas de juego. La meta es que las mejoras sigan siendo deseables sin volver al jugador imparable: las recompensas grandes deben tener costes cada vez más altos en relación con las LPS disponibles y con el tiempo que tardan en amortizarse.
- Los multiplicadores, bonus y recompensas de eventos tendrán requisitos, límites o duración temporal cuando sea necesario para preservar esa curva.

### Clic y Fork

El clic parte de una línea y mejora con equipo. Las mejoras avanzadas podrán añadir un porcentaje pequeño de LPS por clic.

El prestigio se llamará **Fork**. Su nivel se basa en la raíz cúbica de las líneas históricas; cada estrella aporta +1 % permanente y podrá alimentar un árbol de mejoras legacy. Este sistema pertenece a una fase posterior.

## Edificios

La escala mantiene costes aproximadamente 10–15 veces mayores y producción 6–8 veces mayor que el nivel anterior. Los valores exactos se equilibrarán durante el desarrollo.

| # | Edificio | Idea de lo que produce al pulsar |
| --- | --- | --- |
| 1 | Binario | `01001000 01101111`, `ls -la`, `echo hola` |
| 2 | BASIC | `10 PRINT "HOLA"`, `20 GOTO 10` |
| 3 | HTML | Etiquetas y fragmentos del marcado del juego |
| 4 | XML | Documentos de configuración y etiquetas anidadas |
| 5 | CSS | Reglas, `display: flex` y divs finalmente centrados |
| 6 | JavaScript | Promesas, arrays y mensajes de consola |
| 7 | Base de datos | Consultas sobre el estado actual del juego |
| 8 | JSX | Componentes e interfaz declarativa |
| 9 | APIs y backend | Endpoints, JSON y estados HTTP |
| 10 | Ciberseguridad | Hashes, alertas y accesos denegados |
| 11 | Agentes IA | Prompts y respuestas cada vez más exageradas |
| 12 | Contratos | Cláusulas, firmas y texto jurídico absurdo |
| 13 | Sedes | Reuniones, café y avisos de oficina |
| 14 | Multinacionales | Adquisiciones de startups ficticias |
| 15 | Inversores | Rondas, porcentajes y cifras infladas |
| 16 | Investigaciones | Papers y ecuaciones |
| 17 | SuperIA | Mensajes dirigidos al jugador |
| 18 | Planeta | Telemetría de centros de datos planetarios |
| 19 | Esferas de Dyson | Energía estelar para el linter |
| 20 | Motor gravitacional | Ecuaciones de campo y líneas curvadas |
| 21 | Generador de agujeros de gusano | Lenguajes inventados y glitches |
| 22 | Ordenadores | Referencias al dispositivo y cuarta pared |

## Mejoras

Cada edificio y mejora se identifica con un emoji visible en la tienda. Las mejoras de herramientas se desbloquean al alcanzar 10 y 50 unidades del edificio asociado; el equipo de clic se desbloquea por hitos de clics.

### Equipo y herramientas

El equipo mejora el clic: teclado de membrana a mecánico, ratón ergonómico, segundo monitor, silla, demasiadas pestañas y teclado predictivo, entre otros. Las herramientas se asocian a cada edificio y multiplican su producción; se desbloquean por hitos de unidades poseídas.

Ejemplos: etiquetas semánticas para HTML, flexbox y grid para CSS, `async/await` para JavaScript, índices y copias de seguridad para Base de datos, y agentes que contratan agentes para Agentes IA.

### Procesadores y placas base

Este es el reemplazo mecánico de la relación clásica «leche y gatitos»:

- **Procesadores** son el recurso porcentual que aumenta con los logros.
- **Placas base** son mejoras escalonadas que convierten la potencia de procesadores en multiplicador de producción.
- Cuantos más logros se tengan, más valor obtienen las placas base; sin placas base, los procesadores no aportan ese multiplicador.

```text
multiplicadorDeProcesadores = producto(1 + porcentajeProcesadores × factorDeCadaPlacaBase)
```

La progresión temática de los procesadores puede recorrer válvulas, transistores, circuitos integrados, microprocesadores y nodos cada vez más pequeños.

### Gatos y leche: mejoras recurrentes

Los gatos y la leche dejan de formar una mecánica entre sí. Se mantienen como guiños independientes en una familia de mejoras normales recurrentes: cada una añade **+1 % a la producción total**.

- Progresión de gatos: «Gatos más suaves», «Gatos más juguetones», «Gatos que responden a tu nombre», «Gatos que entienden el código», «Gatos que revisan tus PR» y «Gatos que controlan tu mente».
- Progresión de café: sabores crecientemente extraños; el texto recurrente es: «Ahora el café está más rico… ¿verdad?».

Estas mejoras pueden alternarse en la tienda y no dependen de procesadores ni placas base.

## Eventos temporales

Los eventos aparecen periódicamente como un elemento visual propio —por ejemplo, una notificación o ventana emergente de terminal— y ofrecen un efecto aleatorio.

| Evento | Efecto |
| --- | --- |
| Estimulantes | Frenesí de clics temporal. «Solo tú sabes lo que te has metido para ir tan rápido». |
| 2 días gratis de CLODEX-PRO | Producción ×7 durante un tiempo. «Ojalá pudieses permitirte la cuenta». |
| Pull request aceptado | Bonificación limitada: `min(15 % del banco, 15 min de LPS) + 13`. El equipo actualizó por ti. |
| Trending | Un edificio elegido produce más durante un tiempo. |
| Error en producción / hotfix milagroso | Variantes futuras de riesgo y recompensa. |

Más adelante podrán añadirse deuda técnica, tickets de soporte, sprint de refactor, cafés, huerto de dependencias, ronda de inversión, terminal de Agentes IA y pato de goma. Son sistemas opcionales y no deben retrasar el núcleo.

## Persistencia y publicación

- Habrá guardado automático y manual en `localStorage`, importación, exportación y producción offline limitada a cuatro días.
- La partida usa la clave nueva y versionada `codeMiner.save.v2`. No se leerá ni migrará ninguna partida de versiones anteriores: las partidas antiguas descompensadas se ignoran.
- No se implementará backend, ranking, guardado en nube ni publicación en esta etapa. La fase final prevista es únicamente pulido de UX/UI.

## Arquitectura técnica

El proyecto está dividido en módulos ES nativos, sin introducir framework:

```text
index.html
styles/app.css
src/main.js
src/data/{buildings,upgrades,achievements,text-lines}.js
src/engine/{state,economy,events}.js
src/ui/{render,shop,hud,effects}.js
assets/{icons,sounds}/
```

- `index.html`: estructura semántica y carga de recursos.
- `styles/app.css`: tokens de color, layout, componentes y animaciones de consola.
- `data`: contenido equilibrable sin tocar el motor.
- `engine`: reglas puras de economía, estado temporal y eventos.
- `ui`: renderizado y control de DOM.

Se usarán módulos ES nativos. JSX/React no es necesario en esta fase: solo se valorará con Vite si la interfaz crece hasta requerir componentes complejos y un sistema de compilación.

## Plan por fases

1. **Base modular — completada:** `index.html`, `styles/app.css` y módulos ES bajo `src/`; se conserva guardado nuevo, importación, exportación y producción offline sin migrar partidas antiguas. Se mantienen clic, compra, producción, eventos, progreso, cafés/niveles, procesadores/placas base, huerto de dependencias y logros.
2. **Vertical slice informático — completada:** interfaz de terminal retro, teclado, líneas flotantes, Binario, BASIC y HTML, LPS y los eventos Estimulantes, CLODEX-PRO y Pull request aceptado.
3. **Núcleo completo — completada:** 22 edificios con representación visual y líneas temáticas; equipo de clic, dos herramientas por edificio desbloqueadas por hitos, mejoras recurrentes de gatos y café (+1 % cada una), placas base, logros ampliados y cinco eventos temporales.
4. **Progresión avanzada:** Fork, estrellas, deuda técnica y los sistemas opcionales que se decida incluir.
5. **Pulido UX/UI:** responsive, accesibilidad, rendimiento, animaciones, feedback y sonido opcional. Sin publicación ni backend.

## Decisiones pendientes

- Comprobación de disponibilidad de marca para **CODE_MINER** antes de cualquier lanzamiento.
- Límites concretos de elementos visuales simultáneos para mantener el rendimiento.
- Valores exactos de coste, LPS, requisitos y multiplicadores tras pruebas de equilibrio.
