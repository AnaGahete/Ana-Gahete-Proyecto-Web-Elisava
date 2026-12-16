# Log de sesiones — Efecte Dominó

Registro histórico del proyecto. Las rutas y los estados de las entradas antiguas corresponden a su fecha. Para el estado vigente, consultar primero CONTEXT.md y después las últimas entradas de este archivo.

## Plantilla por sesión
### AAAA-MM-DD — Título
- **Objetivo:**
- **Trabajo realizado:**
- **Archivos modificados:**
- **Decisiones confirmadas:**
- **Pendientes:**
- **Próximo paso:**

No registrar contraseñas, tokens ni datos sensibles. El archivo no se actualiza automáticamente fuera de una sesión activa.

---

### 2026-11-17 — Incorporación de la investigación de Figma
- **Objetivo:** integrar las siete pantallas compartidas de la entrega de investigación.
- **Trabajo realizado:** documentados concepto, pregunta, cuatro ámbitos de análisis, seis referentes, narrativa de las 4Q, personalidad de la web, cautela sobre causalidad y recorrido interactivo «Descobrir → Connectar → Comparar → Comprendre».
- **Archivos modificados:** `contexto.md`, `criterio.md`, `log.md`.
- **Decisiones confirmadas:** usar la investigación compartida como referencia conceptual; respetar que el proyecto no afirma una causa demostrada.
- **Pendientes:** definir qué datos reales se podrán mostrar, precisar el recorrido interactivo y confirmar el título definitivo de la web.
- **Próximo paso:** convertir la investigación en un plan de páginas e interacciones, sin confundir el prototipo visual de Figma con lo ya implementado en código.

### 2026-11-17 — Preparación de la continuidad del proyecto
- **Objetivo:** preparar archivos de definición y un procedimiento reutilizable entre sesiones.
- **Trabajo realizado:** definiciones iniciales de personalidad, contexto y criterios; creación del registro y del skill de continuidad.
- **Archivos previstos:** `personalidad.md`, `contexto.md`, `criterio.md`, `log.md`, `.agents/skills/continuidad-elisava/SKILL.md`.
- **Decisiones confirmadas:** utilizar el repositorio como fuente persistente de contexto y mantener un historial de sesiones.
- **Pendientes:** personalizar las tres definiciones, acordar objetivos académicos y criterios de evaluación.
- **Próximo paso:** iniciar la siguiente sesión consultando los archivos.
- **Observación técnica previa:** `index.html` contiene un `</head>` duplicado que conviene corregir.


### 2026-11-23 — Confirmación de la paleta principal
- **Objetivo:** incorporar los colores principales facilitados por Ana mediante cinco capturas de estilos de Figma.
- **Trabajo realizado:** creada la sección de paleta en `INSTRUCTIONS.md` y añadida su referencia en `criterio.md`.
- **Archivos modificados:** `INSTRUCTIONS.md`, `criterio.md`, `log.md`.
- **Decisiones confirmadas:** Fondo `#F3F0EA`, Texto Principal `#111111`, Acento `#D51E29`, Color Secundario `#F4D900` y Gris de Apoyo `#D9D6D2`, todos al 100 % de opacidad.
- **Comprobaciones:** contrastados los cinco nombres y códigos con las capturas compartidas.
- **Pendientes:** aplicar la paleta a los componentes de la web y concretar sus estados.
- **Próximo paso:** revisar la asignación de colores en la portada y las pantallas de juego.


### 2026-11-23 — Confirmación de estilos tipográficos
- **Objetivo:** documentar las tipografías facilitadas por Ana mediante cinco capturas de estilos de texto de Figma.
- **Trabajo realizado:** incorporada la tabla de tipografías en `INSTRUCTIONS.md` y actualizada su referencia en `criterio.md`.
- **Archivos modificados:** `INSTRUCTIONS.md`, `criterio.md`, `log.md`.
- **Decisiones confirmadas:** H1 en Krona One Regular, 72 px; H2 en Inria Sans Bold Italic, 40 px; Cuerpo en Inria Sans Regular, 20 px e interlineado del 150 %; Etiqueta en Inria Sans Light, 16 px; CAPS I PEUS DE PÀG en Lexend Zetta Black, 20 px. Interlineado automático para los estilos restantes y espacio entre letras del 0 % para todos.
- **Comprobaciones:** contrastadas las cinco familias, variantes, tamaños, alturas de línea y espaciados con las capturas.
- **Pendientes:** aplicar las fuentes a la web, comprobar su adaptación a móvil y concretar el estilo de los botones.
- **Próximo paso:** incorporar la jerarquía tipográfica al diseño de la interfaz.


### 2026-11-23 — Aplicación de la paleta y las tipografías
- **Objetivo:** aplicar a la web los cinco colores y los cinco estilos de texto facilitados por Ana.
- **Trabajo realizado:** creado un tema compartido con variables de color y fuentes locales, incorporadas sus licencias y aplicada la jerarquía tipográfica a la portada y a ambos niveles del juego. Actualizados fondos, textos, bordes, sombras, botones, diálogos y progreso.
- **Archivos modificados:** `theme.css`, `style.css`, `game.css`, `index.html`, `joc.html`, fuentes y licencias en `assets/`, `INSTRUCTIONS.md`, `log.md`.
- **Decisiones confirmadas:** aplicar la paleta y la jerarquía tipográfica compartidas en Figma.
- **Decisiones de implementación:** Play amarillo, empatització gris, Jugar crema y Jugar Lesionat/da rojo; botones en Inria Sans Regular de 20 px; títulos adaptables a móvil. Las ilustraciones conservan sus tonalidades.
- **Comprobaciones:** carga de todas las familias y variantes, ausencia de desbordamiento horizontal en las vistas de escritorio y móvil comprobadas, apertura y cierre del menú y encaje del diálogo de inicio del nivel 2 a 522 px de ancho. Contraste del texto crema sobre rojo de 4,56:1.
- **Pendientes:** completar el contenido de empatització, las fichas del loop y el resto de la documentación de entrega, y publicar la web.
- **Próximo paso:** revisar visualmente la propuesta con Ana.


### 2026-11-24 — Incorporación de la definición actual del proyecto
- **Objetivo:** guardar en CONTEXT.md el texto de contexto facilitado por Ana.
- **Trabajo realizado:** incorporados completos los cinco apartados de su texto, con encabezados Markdown. Añadida una actualización técnica para reflejar la portada y los dos niveles ya implementados y los pendientes actuales. Conservado el contexto inicial en `contexto.md` con referencia al documento actualizado.
- **Archivos modificados:** `CONTEXT.md`, `contexto.md`, `log.md`.
- **Decisiones confirmadas:** minijuego de plataformas como experiencia principal; dos niveles con condiciones diferentes; comparación final basada principalmente en el tiempo, junto con intentos y progreso; mensaje «El repte és el mateix. Les condicions, no.».
- **Comprobaciones:** conservado el texto completo de Ana al incorporar sus encabezados y cotejado el estado técnico con el trabajo registrado en las sesiones.
- **Pendientes:** pantalla de comparación, contenido de empatització, SOUL.md, fichas del loop, revisión de experiencia y publicación de la web.
- **Próximo paso:** incorporar la definición de SOUL.md cuando Ana la facilite.


### 2026-11-24 — Incorporación del propósito y las preferencias de colaboración
- **Objetivo:** guardar en SOUL.md la definición facilitada por Ana.
- **Trabajo realizado:** incorporado su texto completo en los cuatro apartados de propósito, valores, tono y colaboración; añadidas las referencias al documento actual en `personalidad.md` y `CONTEXT.md`.
- **Archivos modificados:** `SOUL.md`, `personalidad.md`, `CONTEXT.md`, `log.md`.
- **Decisiones confirmadas:** empatía y sensibilización como propósito; juego como metáfora de las limitaciones y el esfuerzo; prioridad del minijuego actual y su comparación final; conversación en español y textos de la web en catalán; propuestas justificadas, explicaciones prácticas y consulta previa para modificar elementos importantes.
- **Comprobaciones:** documento con los cuatro apartados y todos los párrafos facilitados por Ana.
- **Pendientes:** fichas del loop, comparación final, contenido de empatització, revisión de la experiencia y publicación.
- **Próximo paso:** continuar con los pendientes de la entrega.


### 2026-11-24 — Retirada del botón empatització
- **Objetivo:** retirar el botón empatització de la portada para continuar el contenido mediante scroll hacia abajo, según indica Ana.
- **Trabajo realizado:** eliminado el botón y sus referencias en JavaScript y CSS; el menú conserva Play, sus dos opciones y el cierre al pulsar el fondo.
- **Archivos modificados:** `index.html`, `script.js`, `style.css`, `log.md`.
- **Decisiones confirmadas:** retirar el acceso mediante el botón empatització y trabajar a continuación el scroll inferior.
- **Comprobaciones:** eliminadas las referencias al botón en los tres archivos de interfaz.
- **Próximo paso:** concretar el contenido y el diseño del scroll inferior con Ana.


### 2026-11-24 — Acceso al segundo scroll
- **Objetivo:** añadir una flecha pequeña en la parte inferior central de la primera pantalla.
- **Trabajo realizado:** añadido un enlace accesible al segundo apartado, con desplazamiento suave y adaptación a la preferencia de movimiento reducido.
- **Archivos modificados:** `index.html`, `style.css`, `log.md`.
- **Comprobaciones:** el enlace apunta al identificador `sobre-el-projecte` de la sección inferior.
- **Próximo paso:** trabajar el contenido del segundo scroll.


### 2026-11-24 — Propuesta de explicación para el segundo scroll
- **Objetivo:** preparar una primera propuesta de explicación del proyecto para que Ana la valore.
- **Trabajo realizado:** redactados textos en catalán sobre el origen personal, la experiencia de juego y la empatía; diseñada una composición adaptable con explicación, resumen de los dos niveles y mensaje central. Conservada la pregunta de investigación como contenido desplegable.
- **Archivos modificados:** `index.html`, `style.css`, `script.js`, `log.md`.
- **Decisiones de implementación:** sustitución del contenido anterior del segundo scroll por esta propuesta y panel amarillo para el mensaje y los niveles.
- **Pendientes:** valoración de Ana sobre la redacción y la composición.
- **Próximo paso:** ajustar la propuesta a sus comentarios.


### 2026-11-24 — Pantallas provisionales para las opciones de Play
- **Objetivo:** mostrar una pantalla blanca con «en procés» al entrar en cualquiera de las dos opciones de Play, por petición de Ana.
- **Trabajo realizado:** creada `en-proces.html`, con el mensaje centrado y Home para volver a la portada; actualizados los destinos de Jugar y Jugar Lesionat/da y el estado visible en CONTEXT.md.
- **Archivos modificados:** `en-proces.html`, `script.js`, `CONTEXT.md`, `log.md`.
- **Decisiones confirmadas:** ambas opciones del menú muestran por ahora «en procés».
- **Comprobaciones:** ambos destinos apuntan a la nueva pantalla y su enlace Home apunta a la portada.
- **Próximo paso:** continuar el diseño de la experiencia según las indicaciones de Ana.


### 2026-11-24 — Fondo de rehabilitación en pixel art
- **Objetivo:** cambiar el fondo de portada por una escena de rehabilitación con férula y zapatillas, manteniendo el estilo pixel art.
- **Trabajo realizado:** generada e incorporada una ilustración de una persona haciendo un ejercicio sentado en una sala de rehabilitación, con férula y zapatillas en ambos pies; actualizado el fondo en CSS y la descripción de CONTEXT.md.
- **Archivos modificados:** `assets/fondo-rehabilitacio-pixel.png`, `style.css`, `CONTEXT.md`, `log.md`.
- **Comprobaciones:** revisada la imagen generada para identificar el ejercicio, la férula y el calzado; verificada la referencia del fondo al archivo guardado en el proyecto.
- **Próximo paso:** revisión visual de la portada por Ana.


### 2026-11-24 — Personaje femenino del fondo
- **Objetivo:** representar a una mujer con pelo rizado marrón en la escena de rehabilitación, por petición de Ana.
- **Trabajo realizado:** generada la variante y aplicada como fondo de portada.
- **Archivos modificados:** `assets/fondo-rehabilitacio-dona-pixel.png`, `style.css`, `CONTEXT.md`, `log.md`.
- **Comprobaciones:** revisada la ilustración generada y verificada su referencia en CSS.


### 2026-11-24 — Coleta y sudadera ancha en la portada
- **Objetivo:** ajustar el personaje a la petición de Ana de pelo largo recogido en coleta y sudadera ancha.
- **Trabajo realizado:** generada una variante del fondo pixel art y aplicada en la portada.
- **Archivos modificados:** `assets/fondo-rehabilitacio-coleta-pixel.png`, `style.css`, `CONTEXT.md`, `log.md`.
- **Comprobaciones:** revisadas la coleta larga, la sudadera ancha, la férula y las zapatillas en la imagen generada y su referencia en CSS.


### 2026-11-24 — Vuelta completa del loop de portada

#### Objetivo

Vincular la portada con la recuperación de una operación de rodilla y mejorar la lectura y la navegación de la primera pantalla.

#### Propuesta e implementación

Se trabajó un título con Play y dos opciones, una imagen con férula y una estética de videojuego. Se generó una versión pixel art y se añadieron partículas interactivas.

#### Revisión y observaciones

Ana pidió un recuadro para mejorar la lectura del título, ajustó los colores de texto y sombra y valoró las pruebas tipográficas. Más adelante solicitó una escena de rehabilitación con zapatillas, un personaje femenino de pelo rizado marrón y, finalmente, coleta larga y sudadera ancha. También pidió ocultar Play al abrir las opciones y cerrarlas pulsando el fondo.

#### Ajuste

Se aplicaron el fondo actual, la paleta y la jerarquía tipográfica facilitadas por Ana, el recuadro del título, las sombras y los cambios de comportamiento del menú. Se retiró empatització y se añadió la flecha al segundo scroll según sus indicaciones. Una decisión posterior sitúa los accesos de juego en una pantalla «en procés».

#### Comprobación y resultado

Durante el desarrollo se verificaron en navegador la apertura y el cierre del menú, la carga de las fuentes y el ancho de la portada en escritorio. Se revisaron las variantes de imagen generadas y sus referencias en CSS. La versión local refleja las indicaciones sucesivas de Ana. La evaluación con público objetivo queda pendiente.

#### Siguiente vuelta

Revisar el encuadre en móviles y la comprensión de la portada con participantes. La ficha detallada está en `fichas-loop/scroll-01-portada.md`.

### 2026-11-24 — Vuelta del loop del segundo scroll

#### Objetivo y propuesta

Explicar el origen personal y el propósito de Efecte Dominó con textos en catalán, un panel amarillo con los niveles y una pregunta de investigación desplegable.

#### Prueba y observaciones

Se comprobó la vista de 522 px de ancho, la disposición en una columna y la ausencia de desbordamiento horizontal en esa prueba. Se verificaron el despliegue de la pregunta y su estado accesible. Ana pidió una flecha de regreso que acompañara el desplazamiento y el texto de autoría «Ana Gahete / Web».

#### Ajuste y resultado

Se incorporó una flecha de regreso con posición sticky y se actualizó la firma. El segundo scroll queda implementado y su valoración de contenido y composición sigue abierta. La ficha detallada está en `fichas-loop/scroll-02-explicacion.md`.

### 2026-11-24 — Preparación de las fichas del loop
- **Objetivo:** documentar una ficha por cada uno de los dos scrolls trabajados y hacer explícita una vuelta completa en el registro.
- **Trabajo realizado:** creadas las dos fichas con objetivos, propuestas, comprobaciones, comentarios de Ana, ajustes, resultado y siguiente vuelta. Documentadas las vueltas de portada y explicación en este registro.
- **Archivos modificados:** `fichas-loop/scroll-01-portada.md`, `fichas-loop/scroll-02-explicacion.md`, `log.md`, `CONTEXT.md`.
- **Criterio de redacción:** estructura propia basada en el trabajo del chat y los archivos actuales. La plantilla de clase queda pendiente de cotejo si Ana la facilita.
- **Comprobaciones:** revisadas ambas secciones de HTML, el menú, el enlace a «en procés», los estilos actuales y las comprobaciones ya realizadas en las sesiones.
- **Pendientes:** cotejar el formato con la plantilla de clase, valorar la redacción de las fichas y publicar la web.


### 2026-11-24 — Consolidación y limpieza de documentos
- **Objetivo:** retirar del repositorio los documentos sobrantes y duplicados por petición de Ana.
- **Trabajo realizado:** incorporados los criterios útiles en `INSTRUCTIONS.md` y los antecedentes de investigación en `CONTEXT.md`; retirados `personalidad.md`, `contexto.md`, `criterio.md` y el README inicial; normalizado el registro a `LOG.md` y actualizadas las referencias y la continuidad.
- **Archivos modificados:** `CONTEXT.md`, `INSTRUCTIONS.md`, `LOG.md`, las dos fichas del loop y `.agents/skills/continuidad-elisava/SKILL.md`.
- **Criterio de limpieza:** conservar la documentación principal de la entrega y reunir en ella la información útil de los documentos anteriores.
- **Comprobaciones:** referencias actuales a documentos existentes y conservación de los tres documentos principales, las dos fichas y el registro.


### 2026-11-24 — Retirada de los archivos del prototipo de juego
- **Objetivo:** retirar los archivos del juego anterior que han quedado fuera de la versión actual.
- **Trabajo realizado:** eliminados `game.js`, `game.css` y `joc.html`; actualizadas las descripciones del estado actual y de los archivos en CONTEXT.md e INSTRUCTIONS.md.
- **Decisión de Ana:** mantener los accesos de Play con la pantalla «en procés» en esta versión.
- **Comprobaciones:** los enlaces activos y las referencias HTML y CSS apuntan a archivos existentes.


### 2026-12-09 — Nueva entrada desde cero con objetos pixelados
- **Objetivo:** replantear la web local desde cero, manteniendo colores y tipografías, y adaptar el efecto de la grabación facilitada por Ana.
- **Trabajo realizado:** analizados nueve fotogramas de la referencia; creadas cuatro siluetas en canvas —muleta, férula de rodilla, cama de hospital y reloj de arena— con transiciones mediante bloques de píxeles. Sustituida la portada por una nueva composición con fondo crema, título y control de pausa.
- **Archivos modificados:** `index.html`, `style.css`, `script.js`, `CONTEXT.md`, `LOG.md`.
- **Decisiones de implementación:** secuencia continua en bucle, objetos en rojo, negro y amarillo, y presentación estática inicial cuando se solicita movimiento reducido.
- **Protección del trabajo anterior:** copia de los tres archivos de interfaz verificada antes de sustituirlos, en la carpeta local de visualizaciones `backup-portada-2026-12-09`.
- **Comprobaciones:** renderizado de los cuatro objetos, actualización de la etiqueta durante la transición, pausa y reanudación; ancho de página sin desbordamiento en la comprobación de escritorio; revisión visual de escritorio y móvil.
- **Estado de publicación:** cambios guardados únicamente en la carpeta local, conforme a la indicación de Ana del 9-12-2026.
- **Próximo paso:** revisar la nueva entrada con Ana y continuar el replanteamiento.


### 2026-12-09 — Ajuste de muleta y férula a las fotografías de referencia
- **Objetivo:** adaptar las dos siluetas a las imágenes facilitadas por Ana.
- **Trabajo realizado:** redibujada la muleta con apoyo de antebrazo abierto, empuñadura lateral, tubo estrecho y contera; redibujada la férula larga con cuatro correas, barras laterales y articulación circular en la rodilla.
- **Archivos modificados:** `script.js`, `LOG.md`.
- **Comprobaciones:** revisión de ambas siluetas pixeladas mediante capturas del navegador local.
- **Estado:** cambios guardados en la carpeta local.


### 2026-12-09 — Rotación tridimensional de los objetos pixelados
- **Objetivo:** dar rotación y profundidad 3D a los cuatro elementos, según solicita Ana.
- **Trabajo realizado:** convertidas las siluetas en volúmenes extruidos de bloques, con perspectiva, inclinación, caras sombreadas y sombra proyectada. Cada objeto gira una vuelta completa antes de la transformación al siguiente.
- **Archivos modificados:** `script.js`, `CONTEXT.md`, `LOG.md`.
- **Comprobaciones:** renderizados de los cuatro objetos en ángulos distintos, cambio de forma, pausa y reanudación; revisión visual de la férula en perspectiva.
- **Estado:** cambios en la carpeta local.


### 2026-12-09 — Retrato personal pixelado con giro de cuerpo completo
- **Objetivo:** adaptar la fotografía de Ana al efecto del segundo vídeo, eliminando el espejo y el móvil, simplificando el rostro y mostrando el cuerpo con férula durante el giro.
- **Trabajo realizado:** analizados nueve fotogramas del vídeo; generada una imagen editada con cuatro vistas coherentes y rostro sin rasgos; reconstruido un volumen a partir de las siluetas y convertido en una figura de píxeles roja con la férula en oscuro; incorporado el retrato como elemento central de la entrada.
- **Archivos modificados:** `index.html`, `style.css`, `script.js`, `assets/ana-recovery-turnaround.png`, `assets/ana-body-model.js`, `CONTEXT.md`, `LOG.md`.
- **Decisiones de implementación:** postura de pie con brazos relajados para eliminar el gesto de sujetar el teléfono; vistas laterales y trasera reconstruidas a partir de la fotografía frontal; etiqueta «El meu procés» y giro automático de 360 grados.
- **Comprobaciones:** cuatro ángulos distintos, pausa y reanudación, revisión visual frontal y trasera y ancho móvil sin desbordamiento en la prueba de 522 px. Renderizado de aproximadamente 13.000 puntos de superficie.
- **Copia previa:** la entrada de los cuatro objetos se ha guardado en la carpeta local de visualizaciones `backup-objectes-2026-12-09` antes de incorporar el retrato.
- **Estado:** cambios guardados únicamente en la carpeta local.
- **Próximo paso:** valorar con Ana el tamaño, el nivel de pixelado y el ritmo del giro.


### 2026-12-09 — Objetos en la entrada y retrato en el segundo scroll
- Restaurados los cuatro objetos en la primera pantalla y trasladado el retrato a una segunda sección con navegación de ida y vuelta.
- Revisado el vídeo del pin confirmado por Ana: 835136324704106795.
- Cambiado el retrato a silueta monocroma #D51E29, cuadrícula gruesa y espacios negativos; eliminado el sombreado y la sombra proyectada. Se conserva el giro y el control de pausa.
- Verificación visual en navegador de la entrada y del segundo scroll. Se conserva la gestión de movimiento reducido y animación solo cuando la sección está visible.
- Limitación: el volumen procede de vistas reconstruidas a partir de una sola fotografía, no de un escaneado corporal.
- Cambios guardados únicamente en la copia local.


### 2026-12-09 — Introducción conjunta con acceso al terminar
- Nueva petición de Ana: reunir objetos y retrato en la animación inicial y mostrar un botón cuando termine la primera muestra, manteniendo el movimiento de fondo. Sustituye la decisión anterior de mostrar el retrato únicamente en el segundo scroll.
- Referente revisado: https://www.pinterest.com/pin/170503535889171638/ (3D 2D pixel motion).
- Secuencia de cinco figuras: muleta, férula, cama de hospital, reloj de arena y figura de Ana. Píxeles rojos sobre fondo crema, rotación y dispersión por la pantalla entre figuras.
- Tras 16 segundos de reproducción aparece «Entrar», que lleva a la sección «El meu procés». La animación continúa en bucle mientras la entrada siga visible. Se mantienen los controles de pausa y la opción «Saltar la introducció»; con movimiento reducido el acceso es inmediato.
- Comprobación en navegador: botón oculto al inicio y visible al completar, figura personal incluida, giro continúa tras desbloquear, destino existente, sin desbordamiento horizontal en escritorio. Revisión visual móvil a 530 px.
- Copia previa conservada en backup-abans-intro-unificada. Archivos cambiados: index.html, script.js y style.css. Cambios exclusivamente locales, sin GitHub.


### 2026-12-09 — Píxeles permanentes en toda la entrada
A petición de Ana, la pantalla mantiene un campo continuo de píxeles en movimiento durante toda la secuencia, incluidos los momentos en que las figuras están formadas y después de aparecer Entrar. Ondas y desplazamientos suaves varían la trama, conservando el rojo y el fondo aprobados. Se protege la lectura de los textos con fondo crema. Verificación visual en navegador y comprobación de unos 7.100 píxeles de fondo presentes durante la figura, botón desbloqueado y giro posterior. Cambio local en script.js y style.css; sin publicación.


### 2026-12-09 — Figuras negras y mancuerna
Ana solicita píxeles negros para las figuras y sustituir la cama de hospital por una mancuerna («Manuella» en catalán). Aplicado a las figuras de la introducción y al retrato del segundo scroll; el campo continuo de fondo conserva el rojo. Actualizadas las etiquetas accesibles. Revisada visualmente la mancuerna en navegador. Cambios locales, sin GitHub.


### 2026-12-09 — Píxeles negros sueltos y transformación fluida
Añadidos 95 píxeles negros flotantes al campo rojo permanente. Sustituida la dispersión a una nube común por correspondencias estables entre partículas de figuras consecutivas. Cada transformación dura 1,3 segundos y combina desfases suaves con trayectorias curvas, onduladas, torsión o expansión, variando entre transiciones. El giro termina suavemente antes de la transformación; se conserva la posición de cada partícula al pasar al siguiente objeto. Comprobados los cinco límites de cambio en navegador: menos del 0,007 % de píxeles cambian bruscamente entre ambos lados del límite. Botón, figura personal y ajuste al ancho verificados. Cambios exclusivamente locales en script.js.


### 2026-12-09 — Conceptos junto a las figuras
Etiquetas solicitadas por Ana: muleta → «Dificultat de moviment»; férula → «Limitació»; mancuerna → «Rehabilitació»; reloj de arena → «Allargada de recuperació»; figura personal → «Com afecta la persona». Cada concepto aparece en una posición diferente, con ajustes móviles y fondo crema para legibilidad. Las etiquetas siguen visibles en los ciclos posteriores a la aparición de Entrar. Revisión visual en navegador; cambios exclusivamente locales.


### 2026-12-09 — Texto de partículas y volumen en todos los objetos
Quitado el fondo y el borde de los conceptos. Las letras se rasterizan con Inria Sans y se dibujan como partículas negras que se desplazan y reconstruyen el siguiente concepto en su nueva posición. Se conserva el párrafo como alternativa accesible. Añadidas superficies delanteras, traseras y laterales a los cuatro objetos, con perspectiva, inclinación, orden de profundidad y variación de opacidad en negro. Son volúmenes estilizados extruidos, no modelos fotorrealistas; la figura personal mantiene su volumen reconstruido. Revisado en navegador el texto sin fondo, la figura, el desbloqueo del botón y la continuidad del movimiento. Cambios locales en script.js y style.css, sin GitHub.


### 2026-12-09 — Reinicio visual: fila de dominós
Ana solicita descartar toda la propuesta visual anterior y dejar una web blanca. Nueva entrada: fila horizontal de piezas negras estrechas, inspiradas en su referencia adjunta, que se desliza desde la derecha y se detiene manteniendo todas las piezas de pie. Sin caída, títulos, botones ni secciones anteriores en la página activa. Implementación solo HTML/CSS con adaptación móvil y movimiento reducido. Copia anterior conservada en /Users/anagahete/.codex/visualizations/2026/11/18/01a1ee7c-e8e6-7652-83a8-fb7eeb1705ce/backup-abans-domino-115756. Trabajo local, sin GitHub.


### 2026-12-09 — Esquiador y caída en cadena
Piezas rectangulares negras puras, sin caras grises. Después de entrar la fila, una figura vectorial de persona esquiando baja desde arriba con una trayectoria curva hasta el extremo izquierdo. El contacto activa una caída secuencial hacia la derecha, con giro alrededor de la base. La figura continúa su descenso. Distribución adaptable al ancho y alternativa estática para movimiento reducido. Comprobados cero dominós caídos antes del contacto y las 38 piezas caídas al terminar en escritorio, sin desbordamiento horizontal. Implementación local en index.html, style.css y script.js, sin GitHub.


### 2026-12-09 — Frenada con nieve, sin choque
Referencia de movimiento facilitada por Ana: pin.it/33otZRLpk (silueta animada de surf sobre blanco). Adaptada a esquí: descenso con curvas sucesivas, esquís paralelos, huellas dobles y pequeños abanicos de nieve al girar. Frenada final por encima de la fila; el esquiador se detiene sin contacto. El abanico final de nieve alcanza la primera pieza 600 ms después de iniciarse y activa la caída en cadena. Comprobados cero piezas caídas antes de la llegada de nieve y 38 al final en escritorio, 260 partículas de nieve durante el impacto y una separación visual de unos 42 px entre esquiador y fila. La animación conserva pausa al ocultar la pestaña y alternativa de movimiento reducido. Cambios locales, sin GitHub.


### 2026-12-09 — Animación articulada del esquiador
Sustituida la figura rígida y la rotación global por un esqueleto vectorial de piernas y brazos de dos segmentos. Rodillas y codos calculados con cinemática inversa de longitudes constantes; cadera y torso flexionan al cambiar de apoyo y durante la frenada, con contramovimiento de cabeza, brazos y bastones. Esquís paralelos con inclinación leve independiente. El esquiador sigue la trayectoria sin girar como una pieza entera. Verificadas 21 posturas distintas y longitudes de pierna con error menor de 0,01 unidades del dibujo; se conserva separación de la fila, nieve y caída posterior. Revisión visual en navegador y comprobación móvil. Cambios locales, sin GitHub.


### 2026-12-09 — Viento y fila de borde a borde
Ana descarta el esquiador. Retirados figura, nieve y huellas de la página activa. La fila de piezas rectangulares negras ocupa todo el ancho, entra desde la derecha y una ráfaga dibujada con líneas curvas provoca la caída en cadena de izquierda a derecha. Fondo blanco, sin textos ni controles añadidos. Se mantienen movimiento reducido y pausa en segundo plano. Verificados ancho completo, ausencia de desbordamiento y todas las piezas caídas al terminar. Cambios locales, sin GitHub.


### 2026-12-09 — Las piezas forman el título
Después de completar la caída por el viento y una breve pausa, las piezas se dividen visualmente en pequeños rectángulos que vuelan y se recolocan para dibujar «Efecte Dominó» y «Una operació pot ser la primera peça d’una cadena de canvis.». Transición de 2,4 segundos, seguida por texto nítido con Krona One e Inria Sans. Se mantiene fondo blanco. Movimiento reducido muestra directamente el resultado final. Verificados todas las piezas caídas antes de la transformación, más de 2.300 fragmentos en escritorio, título final visible y fila oculta, sin desbordamiento. Comprobación adicional móvil. Cambios locales, sin GitHub.


### 2026-12-09 — Pausa del título y bajada al retrato
Tras formarse el título, permanece visible tres segundos. A continuación se realiza un único desplazamiento suave a una segunda sección blanca con la figura 3D pixelada de Ana con férula y su control de pausa. Se reutilizan el modelo y retrat.js existentes. Si el usuario navega manualmente antes, se cancela el avance automático; el contador se pausa con la pestaña oculta. Movimiento reducido usa desplazamiento instantáneo. Comprobados título visible durante la espera, avance al superar tres segundos, solicitud de desplazamiento suave, destino existente, modelo cargado y ausencia de desbordamiento. Revisión visual móvil del retrato. Cambios locales, sin GitHub.


### 2026-12-09 — Título y transformación corporal en el segundo scroll
Nueva secuencia solicitada: termina la caída de dominós, baja automáticamente al segundo scroll, allí se forma el título, permanece dos segundos y sus rectángulos se recolocan formando la figura de Ana. Al terminar la transformación comienza el giro 3D. El título ya no se forma en la primera pantalla. La transformación comparte un lienzo en la segunda sección y se enlaza con el retrato existente mediante el evento portrait-ready, para evitar que gire antes de terminar de formarse. Verificados orden de caída y scroll, título en segunda sección, transformación con 2.474 puntos corporales y figura visible al final, sin desbordamiento. Cambios locales, sin GitHub.


### 2026-12-09 — Corrección: piezas presentes y figura que cae
Al recargar se vuelve al inicio y las piezas ya están visibles; se elimina la entrada lateral. Tras la caída, los fragmentos se trasladan en un lienzo fijo durante la bajada a la segunda pantalla y forman el título arriba a la izquierda. Se conserva el título completo. Inmediatamente después de escribirse, la figura 3D entra cayendo desde fuera de la pantalla por arriba, aterriza con un pequeño asentamiento y comienza a girar. Se elimina la conversión del texto en el cuerpo y su espera de dos segundos. Verificados inicio arriba, piezas presentes sin animación de entrada, desplazamiento intermedio, título alineado a izquierda, figura inicialmente fuera de pantalla y después visible, título persistente y ancho sin desbordamiento. Cambios locales, sin GitHub.


### 2026-12-09 — Nueva dirección tipográfica
Ana solicita cambiar las tipografías a un estilo Arial Black. La web activa usa ahora Arial Black con peso 900 y respaldo Arial sans-serif en título, frase y controles. Sustituye la elección anterior de Krona One e Inria Sans para estas pantallas. La animación de piezas obtiene la fuente del estilo calculado, por lo que también forma las letras con la nueva tipografía. Cambios locales, sin GitHub.


### 2026-12-09 — Fondo aprobado
Aplicado el color de fondo guardado #F3F0EA mediante var(--fondo) en la página, ambas secciones y el control del retrato. Actualizado el color del navegador. Cambios locales, sin GitHub.


### 2026-12-09 — Viento rápido, segunda pantalla cerrada y título condensado
Viento adelantado a 600 ms, impacto a 1.050 ms y propagación de caída cada 45 ms. Los fragmentos bajan durante el desplazamiento y forman el título. Al completar la bajada, la introducción sale del flujo de la página: no se puede volver subiendo; recargar restaura la primera pantalla. Ajustadas las coordenadas del lienzo para mantener la continuidad visual al retirar el primer scroll. Figura situada a la izquierda. Título en Anton mayúscula, una alternativa libre de aspecto alto, grueso y condensado próxima a la referencia Druk, almacenada con su licencia OFL en assets; frase y controles conservan Arial Black. Se mantiene #F3F0EA. Verificados viento temprano, piezas en tránsito, bloqueo físico por altura de página, figura izquierda, fuente cargada y ajuste móvil sin solapamiento visible ni desbordamiento. Cambios exclusivamente locales, sin GitHub.


### 2026-12-09 — Subtítulo en una línea
Reducido el subtítulo mediante medición de texto para que ocupe una sola línea y coincida con el ancho del título. Se recalcula al cargar las fuentes y cambiar el tamaño de pantalla; la animación de letras usa también ese tamaño. Cambio local, sin GitHub.


### 2026-12-09 — Subtítulo fino y cercano
Subtítulo con Jost ExtraLight (200), alternativa geométrica libre próxima a la referencia Futura Thin. Reducida la separación bajo el título a 4 px. Se mantiene una línea al ancho del título y se corrige la medición para usar el nuevo peso, incluida la animación. Fuente y licencia guardadas en assets. Cambios locales, sin GitHub.


### 2026-12-09 — Retirado el control de pausa visible
Retirado «Atura l’animació» a petición de Ana. Adaptado retrat.js para funcionar sin el botón, conservando el giro, la pausa con pestaña oculta y la preferencia de movimiento reducido. Cambio local, sin GitHub.


### 2026-12-09 — Pierna con férula en rojo
Destacada la pierna con férula en #D51E29, manteniendo el resto del retrato en negro. La selección se realiza en las coordenadas del modelo para que el color acompañe la pierna durante el giro y la entrada desde arriba. Actualizada la descripción accesible. Cambios locales, sin GitHub.


### 2026-12-09 — Figura arriba a la derecha y salto de introducción
Recolocada la figura a la derecha y más arriba (bottom 14 % escritorio, 10 % móvil). Clic en la animación de dominó salta inmediatamente a la segunda pantalla con el título formado; después cae y gira la figura como en la secuencia normal. También funciona con Enter y Espacio. Mantiene el bloqueo de la primera pantalla y el reinicio al recargar. Cambios locales, sin GitHub.


### 2026-12-09 — Posición corregida del 3D
Ana corrige: figura a la izquierda, conservando la altura actual. Aplicado en escritorio y móvil. Cambio local.


### 2026-12-09 — Alineación del brazo con el texto
Desplazado el lienzo del retrato hacia la izquierda compensando su margen transparente interno (26 %), de modo que el borde del brazo en la vista frontal coincide con el inicio del título. Se conserva la altura. Cambio local.


### 2026-12-09 — Composición dividida
Título y subtítulo dentro de la mitad izquierda; subtítulo en una línea ajustado al ancho del título. Figura centrada en la mitad derecha, conservando su entrada y giro. Ajustes equivalentes en móvil. Cambio local, sin GitHub.


### 2026-12-09 — Composición a pantalla completa
Ampliados los dos bloques: título en dos líneas grandes en la mitad izquierda, centrado verticalmente, con subtítulo fino en una línea al mismo ancho; figura ampliada hasta ocupar casi todo el alto de la mitad derecha. El tamaño del título se calcula con el ancho disponible. Cambio local, sin GitHub.


### 2026-12-09 — Ajuste de escala
Título ampliado al 52 % del ancho disponible, con tamaño recalculado; figura reducida de 86svh a 64svh y centrada en el bloque derecho. Cambio local.


### 2026-12-09 — Mayor lectura del frente corporal
Añadidos planos suaves de gris carbón según orientación de la superficie y luz, con algo de textura en pecho y abdomen. Reducidos huecos aleatorios en el frente para que se lea mejor la sudadera y el cuerpo. Rostro anónimo y estética pixelada conservados; pierna roja con sombreado leve. Cambio local, sin GitHub.


### 2026-12-09 — Inicio del subtítulo
Alineado explícitamente el subtítulo al borde izquierdo del título, sin margen, sangría ni relleno izquierdo. Cambio local.


### 2026-12-09 — Sombra en el suelo
Retirado el sombreado de la figura: cuerpo negro plano y pierna con férula #D51E29. Añadida sombra pixelada proyectada sobre el suelo, orientada hacia el frente del modelo y vinculada al ángulo del giro, más una sombra de contacto bajo los pies. Mantiene el rostro sin definir y los huecos gráficos. Cambio local, sin GitHub.


### 2026-12-09 — Alineación óptica del subtítulo
Corregida la diferencia entre los márgenes internos de Anton y Jost: se mide el borde real de tinta de ambas fuentes y se desplaza el subtítulo para que su primera letra empiece en el mismo punto visible que el título. Se recalcula junto con el tamaño y se refleja en la animación. Cambio local.


### 2026-12-09 — Zoom y enlace del retrato
Zoom suave del 4,5 % al pasar por el 3D y cursor de enlace; también recibe foco de teclado una vez completada su entrada. Ana indica que el clic debe abrir otra página: creado enlace nativo a experiencia.html, página de fondo #F3F0EA preparada sin contenido adicional y con enlace Tornar. La escala CSS no sustituye la transformación de caída del retrato. Cambios locales, sin GitHub.


### 2026-12-09 — Transición horizontal
Sustituida la bajada vertical por avance horizontal hacia la derecha, siguiendo la caída de los dominós. Las dos pantallas están en un escenario lateral; los fragmentos viajan con el desplazamiento y forman el título. Lienzo de transición situado fuera del escenario para mantener coordenadas de pantalla. Se conserva el bloqueo de la primera pantalla al llegar, el salto por clic y la caída del 3D desde arriba. Cambio local, sin GitHub.


### 2026-12-09 — Entrada suave sin rebote
Eliminado el arco de subida y bajada de los fragmentos del título: ahora interpolan directamente a su destino con suavizado, sin rebote. La figura 3D entra desde la derecha mediante desaceleración continua, sin caída vertical ni asentamiento elástico. Se conserva el resto de la secuencia horizontal. Cambios locales, sin GitHub.


### 2026-12-09 — Corrección del rebote residual del título
Sincronizado el movimiento de todas las piezas con el avance de cámara (1.100 ms), retirando los desfases individuales que invertían momentáneamente la trayectoria en pantalla. Corregida la línea base de las letras de lienzo con métricas de fuente para coincidir con el texto final. Los últimos 300 ms son un encaje fijo de opacidad, sin desplazamiento ni cambio de escala. Cambio local, sin GitHub.


### 2026-12-09 — Retrato frontal en la página de experiencia
Añadida la figura existente a experiencia.html, fija de cara y centrada en la mitad izquierda. Conserva fondo #F3F0EA, pierna roja y sombra en suelo. retrat.js admite data-view=front sin alterar el giro de la portada. Cambio local, sin GitHub.


### 2026-12-09 — Píxeles animados en la vista frontal
La figura de experiencia.html permanece de frente pero algunos píxeles oscilan y se desprenden suavemente, conservando la silueta y la pierna roja. Se activa el bucle de dibujo sin rotación para esa vista y se respeta movimiento reducido. La portada conserva su giro anterior. Cambio local, sin GitHub.


### 2026-12-09 — Continuidad entre caída y título
Retirada la espera de 200 ms tras la última pieza: traslado horizontal y formación del título empiezan en el mismo instante en que termina la caída. Cambio local.


### 2026-12-09 — Deshacer el último ajuste de tiempo
A petición de Ana, restaurada la espera anterior de 200 ms entre la caída final y el inicio de la transición/formación del título. Revertido únicamente el último cambio.


### 2026-12-09 — Scroll horizontal inmediato al terminar la caída
Aclaración de Ana: el desplazamiento horizontal debe empezar exactamente cuando termina de caer la última pieza. scrollAt se iguala al final de la última caída (impacto + desfase de la última pieza + 420 ms), sin espera. La formación acompaña al desplazamiento con el mismo origen temporal para conservar la sincronización y evitar rebotes. No se modifica la duración de la caída ni la velocidad de la transición. Cambio local, sin GitHub.


### 2026-12-09 — Desplazamiento horizontal visible de pantallas
Corregida la presentación del desplazamiento: las piezas caídas permanecen visibles en el primer panel y salen por la izquierda con él; el segundo panel entra desde la derecha. La formación del título se dibuja en coordenadas del panel entrante, evitando que el movimiento contrario de partículas cancele visualmente el avance de cámara. Inicio inmediato tras la última caída; bloqueo de regreso conservado. Cambio local, sin GitHub.


### 2026-12-09 — Lateralidad de la lesión
Corregida la figura para situar la férula y el rojo en la pierna derecha anatómica (izquierda de la imagen frontal). Reflejado el eje lateral del modelo y sus normales, conservando el color asociado a esa misma pierna durante el giro. Aplicado tanto a portada como a experiencia. Cambio local, sin GitHub.


### 2026-12-09 — Las mismas piezas construyen las letras
Conservado el avance horizontal. Corregido el origen de los fragmentos: parten de las posiciones reales de los dominós caídos en la primera pantalla y viajan hasta la máscara del título en la segunda, sin dibujar otra fila de origen en el panel entrante. La fila original se sustituye por sus fragmentos al comenzar el desplazamiento. Cámara ligeramente adelantada a la recolocación; texto nítido solo cuando queda quieto. Cambio local, sin GitHub.


### 2026-12-09 — Sin anticipación de cámara ni rebote
Retirada la anticipación de cámara de la revisión anterior. El desplazamiento y la recolocación comparten travelDuration y la misma curva, con inicio exacto en el final de caída de la última pieza. Esto evita que las letras retrocedan al alcanzar a la cámara. Se mantiene la procedencia real de las piezas y el encaje final inmóvil. Cambio local, sin GitHub.


### 2026-12-09 — Dominós con volumen y cascada
Nuevo referente revisado: pin.it/6jZgGSEIf, «Metallic Dominoes: Circular Cascade». Adaptados grosor, perspectiva, caras laterales y sombras de suelo al negro y fondo #F3F0EA de Efecte Dominó. Dominós renderizados como volúmenes con orden de profundidad; recorrido con curva de profundidad muy leve. Caída encadenada con 65 ms de desfase y 340 ms por pieza, sin rebote. Se conserva inicio inmediato del desplazamiento al terminar la última caída y fragmentos procedentes de las posiciones proyectadas de los volúmenes para construir el título. Comprobados volúmenes presentes y temporización exacta en escritorio y móvil; copia previa conservada en visualizaciones. Cambios locales, sin GitHub.


### 2026-12-09 — Deshacer dominós volumétricos
A petición de Ana, restaurados script.js y style.css desde la copia inmediatamente anterior a la adaptación del último referente. Retirados volumen, perspectiva y cambio de tiempos añadidos en esa revisión. Se conserva la secuencia anterior con piezas planas, transición horizontal y formación del título. Cambio local, sin GitHub.


### 2026-12-09 — Viento con ondas continuas
Referencia revisada: pin.it/54raUUJKH, «Animation of a forward-moving wave line». Aplicado al viento: tres trazos negros sinusoidales de extremos redondeados avanzan y se cruzan de izquierda a derecha. Fondo #F3F0EA, piezas planas, tiempos de caída, transición horizontal y formación del título conservados. Revisado visualmente y comprobada temporización exacta. Copia previa guardada en visualizaciones. Cambio local en script.js, sin GitHub.


### 2026-12-09 — Deshacer viento ondulado
A petición de Ana, restaurado script.js desde la copia inmediatamente anterior al efecto de tres ondas negras. Recuperado el viento anterior, conservando el resto de la secuencia. Cambio local, sin GitHub.


### 2026-12-09 — Subtítulo al ancho real del título
Ajustado el subtítulo al ancho de tinta de las líneas reales del título, en lugar del ancho de su contenedor. Se miden las líneas con su espaciado y se ajustan tamaño y borde izquierdo del subtítulo, conservando una sola línea. Cambio local.


### 2026-12-09 — La misma ráfaga empuja el segundo panel
Prolongada y sincronizada la ráfaga original durante toda la transición horizontal. El lienzo del viento queda fijo fuera del escenario lateral, de modo que no desaparece con la primera pantalla al bloquearla. Los trazos siguen avanzando de izquierda a derecha, acompañan a las piezas y se desvanecen después de llegar al segundo panel. Se mantiene inicio exacto al finalizar la última caída y sincronía entre cámara y letras sin rebote. Cambio local, sin GitHub.


### 2026-12-09 — Lectura visible de dos pantallas horizontales
La fila caída permanece en el primer panel y se desplaza fuera de la vista hacia la izquierda. Los fragmentos que construyen el título se dibujan dentro del segundo panel y entran desde la derecha con él. Retirada la compensación de cámara que dejaba la recolocación visualmente en el mismo sitio. La ráfaga sigue fija en la ventana atravesando ambos paneles. No hay pausa al terminar la última caída ni rebote al encajar el texto. Cambio local, sin GitHub.


### 2026-12-09 — Viento solo en el primer panel
Devuelto el lienzo del viento al interior de la primera pantalla, donde se recorta y se desplaza con ella, sin cubrir el segundo panel. Aumentado el movimiento con 22 ráfagas cortas en ciclos rápidos, variación vertical y curvas más marcadas. Se conserva la transición de piezas y título. Cambio local, sin GitHub.


### 2026-12-09 — Una sola ráfaga
Sustituidos los ciclos múltiples por un único trazo de viento que cruza la primera pantalla una vez, con curva suave y sin repeticiones. No pasa al segundo panel. Cambio local.


### 2026-12-09 — Recuperada la ráfaga inicial
Restaurada únicamente la función de viento original: trazos finos y pequeños remolinos en una pasada, sin ciclos repetitivos. Se conserva el lienzo dentro del primer panel y el resto de ajustes actuales. Cambio local.


### 2026-12-09 — Cuerpo interactivo por partes
En experiencia.html, un clic sobre la figura frontal separa cabeza, torso, ambos brazos y el conjunto de piernas en 700 ms. Un segundo clic vuelve a unirla; también funciona con Enter y Espacio. Mantiene movimiento de píxeles, lateralidad derecha de la lesión, rojo y sombra. La clasificación y los desplazamientos solo actúan en la tercera pantalla, sin modificar el giro de la portada. Verificadas separación, recomposición y vista frontal; revisión visual de los cinco grupos de geometría (cuatro categorías anatómicas). Cambio local, sin GitHub.


### 2026-12-09 — Separación más sutil y sombra unida
La sombra se calcula siempre desde la figura intacta y a escala constante, sin desplazamientos de las partes. Reducida la separación: cabeza 6 unidades, brazos 8 y piernas 5; reducción global de escala solo 6 %. Animación suavizada a 850 ms. Cambio local, sin GitHub.


### 2026-12-09 — Figura sin separación
Retirada la interacción de separar partes en experiencia.html a petición de Ana. La figura permanece unida, de frente, con movimiento suave de píxeles, sombra intacta y pierna derecha roja. Cambio local, sin GitHub.


### 2026-12-09 — Microzoom solo sobre la figura
En la segunda pantalla se comprueba la opacidad del píxel bajo el cursor: el microzoom y el cursor de enlace solo se activan sobre el cuerpo opaco, excluyendo margen transparente y sombra. La comprobación se actualiza al girar incluso con ratón quieto. Clic en el margen transparente no abre el enlace; teclado conservado. Cambio local, sin GitHub.


### 2026-12-09 — Experiencia en cuatro columnas
Sustituida la figura única de experiencia.html por cuatro espacios verticales iguales como en la referencia de Ana. Orden: Muleta, Fèrula, Temps (reloj de arena), El meu procés (figura personal). Separadores finos, etiquetas inferiores, fondo #F3F0EA. Recuperadas geometrías previas de muleta, férula articulada y reloj; objetos con volumen y giro lento, figura frontal con píxeles en movimiento y pierna derecha roja. Nuevos experiencia.css y objectes-experiencia.js; portada intacta. Revisión visual y cuatro lienzos renderizados, comprobación móvil de orden y ancho sin desbordamiento. Copia previa de experiencia.html guardada en visualizaciones. Cambios locales, sin GitHub.


### 2026-12-09 — Objetos frontales sin giro
Retirada la rotación de muleta, férula y reloj en la página de cuatro columnas. Se mantienen de frente y solo algunos píxeles oscilan suavemente; la figura personal ya conservaba la vista frontal. Movimiento reducido respetado. Cambio local.


### 2026-12-09 — Objetos con estética del retrato
Muleta, férula y reloj pasan a una cuadrícula de 9 px como la figura personal: negro plano, huecos fijos y algunos píxeles flotantes, sin relleno por capas ni sombreado de bloque. Reducida la densidad visual para acercar el conjunto al retrato. Vistas frontales sin giro conservadas. Cambio local, sin GitHub.


### 2026-12-09 — Sombras en los cuatro elementos
Añadida sombra de silueta pixelada proyectada en el suelo a muleta, férula y reloj, con sombra de contacto bajo su base. La figura personal conserva la suya. Las sombras se mantienen estables mientras se mueven los píxeles. Cambio local, sin GitHub.


### 2026-12-09 — Experiencia en dos mitades
Sustituida la composición de cuatro columnas por dos figuras frontales: izquierda completamente negra y derecha con la pierna derecha roja. Ambas mantienen movimiento de píxeles, cuerpo unido y sombra de suelo. retrat.js admite varios lienzos y una variante de color de pierna; el retrato de portada conserva su comportamiento. Eliminadas las tres ilustraciones de la página activa, sin borrar archivos. Cambio local, sin GitHub.


### 2026-12-09 — Pierna normal en la figura izquierda
La variante negra de la izquierda usa la geometría de la pierna sana reflejada para sustituir la pierna con férula, eliminando el volumen y las correas del soporte. La figura derecha conserva la férula roja. Cambio local.


### 2026-12-09 — Texto de la mitad izquierda
Añadida la frase literal solicitada «de la pela normalitat» en la mitad izquierda de experiencia.html. Cambio local.


### 2026-12-09 — Texto junto a la cabeza
Corregido a «De la plena normalitat» y situado en la parte superior de la mitad izquierda, junto a la cabeza, en dos líneas explícitas. Cambio local.


### 2026-12-09 — Texto de recuperación junto a los pies
Añadida en la mitad derecha la frase «a la recuperació després / d’una operació de genoll», en dos líneas junto a los pies. Cambio local.


### 2026-12-09 — Frase derecha centrada y al mismo tamaño
Movida la frase de recuperación a media altura de la mitad derecha, con el mismo tamaño tipográfico que el texto izquierdo y tres líneas explícitas. Cambio local.


### 2026-12-09 — Posición de la frase derecha corregida
Frase junto a los pies, en el lado izquierdo de la mitad derecha. Conserva el mismo tamaño que la frase izquierda y sus tres líneas. Cambio local.


### 2026-12-09 — Opciones superiores Normalitat y Lesió
Sustituidas las frases y la vista simultánea dividida por dos opciones centradas arriba: «Normalitat» y «Lesió». Se muestra la figura normal por defecto; al elegir Lesió aparece la figura con férula roja. Se mantienen píxeles en movimiento, vista frontal y sombras. Selector accesible por clic y teclado. Cambio local, sin GitHub.


### 2026-12-10 — Primera prueba narrativa: Sortir de casa
Ana pide ideas inspiradas en la forma de contar de «This is a teenager» de The Pudding y acepta probar la escena recomendada «Sortir de casa». Implementada en experiencia.html, accesible mediante el 3D de la portada.
- Narrativa progresiva en cuatro pasos: presentación, gestos antes de la lesión, condiciones durante recuperación y cambios invisibles; cierre con «El repte és el mateix. Les condicions, no.».
- Figura persistente y recorrido simbólico de cuatro puntos interactivos: Preparar-me, Les escales, La porta y El carrer. Cada punto ofrece texto específico para Normalitat y Lesió.
- Selector superior con teclado; si no se ha elegido una condición, el scroll activa Lesió al llegar a la operación. La elección manual persiste.
- Bloque de reflexión explorable sobre Autonomia, Temps y Rutines. Sin cifras inventadas ni afirmaciones de que el recorrido represente registros reales de Ana.
- Paleta existente, Anton para titulares y Jost para lectura. Figura frontal con píxeles en movimiento y pierna derecha roja en Lesió.
- Primera prueba centrada en esta actividad; las otras escenas sugeridas siguen siendo propuestas.
- Portada y animación de dominós conservadas. Copia previa de los tres archivos de experiencia en backup-abans-sortir-20261210-121804, dentro de visualizaciones.

Comprobaciones: revisión visual escritorio y móvil; paso automático a Lesió por scroll, cambio de condición, contenidos de los gestos, teclado, reflexión por temas y persistencia de elección manual. Sin desbordamiento en ambas medidas; dos retratos renderizados. Todos los controles comprobados. Archivos modificados: experiencia.html, experiencia.css y experiencia.js. Cambios exclusivamente locales, sin GitHub. Próximo paso: valoración visual y narrativa por Ana.


### 2026-12-10 — Mayor vínculo entre lectura, recorrido y condición
Ana pide que sea más evidente la relación entre el texto que baja a la izquierda y el avance del recorrido derecho, y un cambio de fondo al pasar a Lesió.
- Añadido marcador móvil que sigue continuamente el trazado según el scroll, con halo y barra de avance en la cabecera.
- Los cuatro bloques de texto comparten numeración y nombres con los puntos del recorrido. El bloque activo tiene borde lateral y plena opacidad; los demás se atenúan.
- Mensaje «Estàs llegint» vinculado al gesto activo; el gesto y el marcador vuelven a sincronizarse al retomar el desplazamiento después de explorar un punto manualmente.
- Normalitat conserva #F3F0EA. Lesió cambia página, cabecera y escena a #D9D6D2, con acentos y avance rojos #D51E29. Transición suave entre condiciones, respetando movimiento reducido.
- Eliminada la regla de Lesió que mostraba el camino completo sin tener en cuenta el avance; ahora el trazado progresa en ambas condiciones.
- Verificación de escritorio y móvil: movimiento entre pasos, texto activo, cambio automático de condición, fondos gris y crema, figura correcta, exploración de gestos y ausencia de desbordamiento. Todas las comprobaciones pasan.
- Archivos modificados: experiencia.html, experiencia.css y experiencia.js. Copia anterior en backup-sortir-abans-progress-20261210-122840, dentro de visualizaciones. Cambios exclusivamente locales, sin GitHub.


### 2026-12-10 — De lectura a acciones interactivas
Ana pide una experiencia más intuitiva, con menos texto y más participación.
- Reemplazados los párrafos extensos de la izquierda por acciones cortas y visuales: elegir Claus/Bossa/Motxilla, probar tres graons, abrir una puerta y elegir una reflexión.
- La elección de objetos aparece junto a la figura y tiene consecuencias posteriores. En Lesió, si se ha activado un soporte y se lleva una bolsa en la mano, la simulación ofrece dejar las manos libres o pedir ayuda antes de abrir la puerta. Sin soporte no se impone ese bloqueo.
- Escaleras simbólicas: en Normalitat un clic resuelve el tramo; en Lesió se avanza un graó por clic y se puede activar un soporte. Estados independientes por condición para comparar y repetir.
- Puerta con apertura visual, alternativas y continuidad al carrer. Botones «Continua» aparecen al completar la acción; el scroll sigue libre, sin encerrar al usuario.
- Puntos del recorrido navegan a su acción y marcan qué se ha completado. Respuestas visibles en el escenario derecho y textos de confirmación accesibles.
- Reflexión final solo se despliega al elegir una opción. Se mantienen colores por condición, figura frontal con píxeles, movimiento reducido y navegación por teclado.
- Ajustada la composición móvil para dar más espacio a las acciones; camino visible sobre ambos fondos.
- Validación: selección de objetos, escaleras en ambas condiciones, soporte, bloqueo de puerta solo cuando corresponde, soluciones, apertura, inventario actualizado, persistencia al alternar modos y reflexión. Todas las comprobaciones pasan; revisión visual de escritorio y móvil, sin desbordamiento.
- Tres archivos de experiencia modificados. Copia previa en backup-sortir-abans-accions-20261210-123516. Los gestos y las condiciones son mecánicas simbólicas, no datos personales medidos ni pautas de rehabilitación. Trabajo exclusivamente local, sin GitHub.


### 2026-12-10 — Navegación por botones, consecuencias y accesos al juego
Peticiones de Ana implementadas:
- Los cuatro pasos cambian únicamente mediante botones numerados a izquierda y derecha, o mediante los botones de continuar. Eliminado el avance por scroll. Cada panel tiene scroll interno si su contenido no cabe; ese desplazamiento nunca cambia el paso.
- Estado y progreso sincronizados entre ambas navegaciones. Foco accesible al continuar o volver por llaves; URL conserva el identificador de paso para enlaces directos.
- Consecuencias de inventario: las llaves permiten cerrar y volver; si faltan, se regresa a buscarlas. Bolsa ocupa una mano; soporte ocupa otra en Lesió; mochila deja las manos libres y muestra carga a la espalda. Indicadores visibles de manos libres, llaves y carga. Las soluciones respetan lo que se eligió: sin mochila no se crea una nueva al resolver la bolsa.
- Puerta de la escena más alta que la silueta visible del 3D, con base a la misma altura. La propia puerta y el botón izquierdo permiten abrirla/cerrarla. Se han retirado etiquetas que quedaban bajo la puerta.
- Al final aparecen «Jugar amb normalitat» y «Jugar amb lesió», con destinos en-proces.html?mode=normalitat y ?mode=lesio. El destino indica claramente que el minijuego sigue en proceso y permite volver a la experiencia. No se ha implementado el minijuego en esta revisión.
- Comprobaciones de escritorio y móvil: scroll no navega, ambas botoneras funcionan, continuidad de acciones, consecuencias de los tres objetos, vuelta por llaves, manos ocupadas y soluciones, puerta pulsable y mayor que la figura, final con los dos enlaces y ancho sin desbordamiento. Todas pasan. Revisión visual de puerta y cierre.
- Archivos modificados: experiencia.html, experiencia.css, experiencia.js y en-proces.html. Copia previa en backup-sortir-abans-passos-20261210-125046 dentro de visualizaciones. Cambios exclusivamente locales, sin GitHub.


### 2026-12-10 — Texto de invitación al juego
Sustituido «Ara, tria com vols jugar.» por «Empatitza jugant!» en el cierre de la experiencia, según el comentario de Ana. Cambio local.


### 2026-12-10 — Paso 05 Empatitza
Añadida la opción «05 · Empatitza» a la navegación izquierda. Invitación final y accesos al juego trasladados a ese paso, con un botón para llegar desde el 04. Adaptados número de pasos, destino de vuelta desde el juego y navegación móvil. Cambio local, sin GitHub.

### 2026-12-10 — Comparación simultánea (propuesta para valorar)
Ana encuentra confuso alternar Normalitat y Lesió mientras avanza. Se sustituyen las pestañas por dos figuras visibles a la vez: Normalitat sobre crema y Lesió sobre gris, con pierna roja y soporte activado en esta escena. Una elección común muestra ambas consecuencias. Una pulsación de escaleras completa tres graones en Normalitat y uno en Lesió; en la puerta, bolsa y soporte pueden bloquear solo Lesió. Se conserva navegación exclusivamente por botones, regreso por llaves y acceso final a los juegos existentes. Comprobados en navegador: ambas figuras visibles, ausencia de pestañas, escalera 3/3 frente a 1/3, puerta abierta/bloqueada y resolución con ayuda; revisión visual de escritorio y móvil. Propuesta pendiente de valoración visual de Ana. Copia previa: /private/tmp/efecte-abans-comparacio-20261210-131255. Solo cambios locales; sin GitHub.

### 2026-12-10 — Carga, tiempos ilustrativos, puerta y entorno
Peticiones de Ana: eliminar el tercer recorrido, ampliar cargas, justificar diferencia en escaleras, reflejar dificultad de puerta con una o dos muletas y replantear el cuarto apartado.
- Recorrido derecho con solo dos líneas completas, negra y roja, y marcadores independientes. Eliminada base gris.
- Siete objetos: llaves (bolsillo), bolsa, mochila, compra, móvil en mano, vaso y caja de dos manos. Cálculo de ocupación y carga incompatible; consecuencias posteriores. Selector de una o dos muletas, conservado durante el recorrido.
- Escaleras con explicación breve y ampliación desplegable: continuidad de pasos frente a coordinación, equilibrio, movilidad y pausas. Referencia NHS Plymouth: https://www.plymouthhospitals.nhs.uk/display-pil/pil-using-stairs-with-crutches-4076/ . La fuente respalda avanzar despacio y por graones, no los tiempos. Se muestran 3 s frente a 12/18 s como tiempos FICTICIOS de los tres graones de esta simulación, explícitamente sin valor de media clínica ni predicción personal. No se hallaron tiempos universales comparables, por lo que no se inventan promedios reales.
- Puerta: Normalitat puede pasar con una acción cuando dispone de mano; Lesió requiere tres gestos con una muleta y cuatro con dos, incluso sin bolsas. Secuencia visible y apertura parcial. Carga añade reorganización o ayuda; dos manos de carga también dificultan Normalitat. Llaves siguen siendo necesarias y se puede regresar a buscarlas. Interacción simbólica, no pauta de uso de muletas.
- Propuesta para el apartado 04: «I si canviem l’entorn?», tres mejoras seleccionables (acceso sin graones, puerta automática, descanso), representación visual y consecuencias comparadas. Pendiente de valoración de Ana.
- Pruebas en navegador: siete cargas y exactamente dos trazados; falta de llaves y retorno; primera acción abre solo Normalitat; Lesió completa en tres/cuatro gestos según muletas; caja bloquea ambas, retirar carga permite continuar; escalera 3/3 frente a 1/3; selección de adaptación y ambos enlaces finales. Revisión visual escritorio/móvil. Copia previa: /private/tmp/efecte-abans-gestos-20261210-133433.
- Cambios en experiencia.html, experiencia.js, experiencia.css y registro. Exclusivamente locales, sin GitHub.


### 2026-12-10 — Terminología catalana
Según la corrección de Ana, sustituidos los textos visibles «muleta/muletes» por «crossa/crosses» en experiencia.html y experiencia.js, incluidos botones, etiquetas dinámicas, tiempos, puerta y referencia de escaleras. Conservada la clase interna para no alterar estilos. Verificada ausencia de los términos anteriores en textos activos. Cambio exclusivamente local.

### 2026-12-10 — Etiqueta de puerta, llaves obligatorias y «Amb crosses»
Movida «La porta» al lateral derecho de su número para evitar el trazado. «Claus de casa» seleccionadas de inicio y obligatorias, guardadas en el bolsillo, sin consumo de manos; no se pueden desmarcar. Etiqueta del tiempo de Lesió cambiada a «Amb crosses». Comprobados en navegador selección fija, dos manos libres en Normalitat, continuidad de preparación y separación de etiqueta respecto al nodo; revisión visual a 1150×781. Cambios locales, sin GitHub.

### 2026-12-10 — Claridad del botón de escaleras
El primer clic conserva avance conjunto. Después cambia a rojo y «Continuar amb crosses» mientras solo Lesió sigue bajando; al completar, vuelve a «Tornar a provar». Ajustados tamaño mínimo, alineación y contracción del bloque de graones para que «03» quede dentro del rectángulo. Verificado en navegador: secuencia 3/3 frente a 1/3 y 2/3, final/reinicio, clase roja y número contenido. Cambios locales, sin GitHub.

### 2026-12-10 — Minijuego de plataformas con la paleta guardada
Referencia de Ana: «Efecte Dominó_ Mateix Joc, Diferent Realitat.png»; implementada primera versión local jugable, pendiente de valoración estética.
- Nuevos joc.html, joc.css y joc.js. Dos modos y cuatro escenarios por modo. Dibujo geométrico propio, personaje orgánico inspirado en el esquema, superficies amarillas/grises, obstáculos y lesión en rojo, contornos negros y fondo crema. Fuentes locales Anton/Jost.
- Movimiento automático, salto con espacio/flecha arriba/W/toque/botón, margen de salto al borde y pulsación anticipada, colisiones por subpasos y tres puntos de control. Pausa manual, por pérdida de foco o pestaña oculta; reinicio y reintentos.
- Mismo mapa de 6.400 unidades; velocidad 250 frente a 190 y salto 520 frente a 430. Obstáculos superables en ambas condiciones, sin cambiar distancias para facilitar la comparación. Los cambios simbolizan condiciones distintas; no reproducen una recuperación real.
- Tiempo activo real del motor (incluidos intentos fallidos, excluidas pausas/esperas), intentos y progreso. Al terminar, tabla de las últimas partidas completadas en ambos modos. Persistencia local tolerante a falta de almacenamiento, sin servicios externos ni datos personales.
- Accesos de experiencia.html conectados a joc.html. en-proces.html conserva compatibilidad redirigiendo al nuevo juego con el modo solicitado. Home y regreso a experiencia disponibles.
- Validación de ambos niveles completos mediante entradas automatizadas sobre el mismo motor: 25,37 s Normalitat, 33,37 s Lesió en pruebas sin fallos, cuatro escenarios y resultados al 100 %. Son resultados técnicos de la prueba, no datos mostrados de antemano al usuario. Probados choque, acumulación de intentos/tiempo, pausa, salto por teclado y botón táctil, regreso al segundo punto de control, tabla comparativa y ausencia de desbordamiento. Revisión visual escritorio y móvil. Ajuste de altura para mantener controles cerca del juego.
- Portada y experiencia narrativa conservadas, salvo los dos enlaces al juego. Copia anterior de en-proces.html en /private/tmp/efecte-en-proces-abans-joc.html. Sin commits, subidas ni cambios en GitHub.

### 2026-12-10 — Juego sin scroll
Reorganizada la pantalla con altura de ventana: escenario flexible entre título, indicadores, controles, etapas y nota. Resultados sustituyen al juego al pulsar «Veure la comparació», en vez de añadirse debajo. Repetir restaura el juego. Ajustes para móvil y ventanas bajas; redimensionado del canvas protegido cuando está oculto. Verificados escenario, controles, etapas, inicio, resultados y sus botones dentro del viewport, sin scroll, en escritorio y móvil. Solo cambios locales en joc.css y joc.js; sin GitHub.

### 2026-12-10 — Escenarios propios y continuación hacia Lesió
Ana pide botón desde el resumen de Normalitat hacia Lesió, mayor variedad de obstáculos y entornos reconocibles.
- Destacado en rojo el enlace «Jugar amb lesió →» del resumen de Normalitat, destino joc.html?mode=lesio. El resumen de Lesió ofrece «Jugar amb normalitat».
- Ocho distribuciones propias de plataformas, huecos y obstáculos; distancia total conservada, velocidad y salto propios de cada modo. Añadidos conos, troncos, bloques, bolardos y rodillos, todos con rojo para identificar peligros. Colisiones ajustadas a bloques y rodillos.
- Escenarios redibujados: parque con árboles, bancos, fuente y césped; pista con canastas, carriles y red; paseo con bicicletas y barandilla; hospital con camas y suero; casa con mobiliario; rehabilitación con barras paralelas, espaldera y pelota; gimnasio con espejos, banco, bicicletas, mancuernas y máquina. Calle conserva edificios, ventanas y farolas. Paleta guardada sin colores nuevos.
- Comparación aclara que cambian también los trazados, por lo que tiempo e intentos no aíslan el efecto de una lesión. Nueva clave local de resultados v2 para no mezclar con partidas del mapa anterior.
- Validación: los cuatro escenarios de cada modo completados sin fallos con entradas de prueba, manteniendo el salto/velocidad reales del motor. Revisados enlace y texto de continuación, resumen dentro del viewport y ausencia de scroll. Revisión visual parque en escritorio y gimnasio en escritorio/móvil. Una primera secuencia de prueba anticipaba demasiado el salto de bloques en recuperación; ajustada la entrada de prueba y verificado que todos son superables, sin aumentar la capacidad de salto del juego.
- Archivos modificados joc.js, joc.html y joc.css. Copia previa: /private/tmp/efecte-abans-varietat-20261210-151447. Cambios exclusivamente locales, sin GitHub.

### 2026-12-10 — Comparación desbloqueada al completar ambos juegos
La comparación solo se ofrece cuando Normalitat y Lesió tienen partidas completadas al 100 % con resultados válidos. Tras el primero, «Veure el meu resum» muestra únicamente su fila y el acceso al otro nivel. Tras ambos, «Veure la comparació» muestra las dos. Verificados casos de un nivel completado, segundo incompleto y ambos completos. Cambio local en joc.js, sin GitHub.

### 2026-12-10 — Decorado neutro para distinguir el plano jugable
Según Ana, retirados rojo/amarillo de los decorados de los ocho escenarios. Fondo crema y elementos grises con contornos atenuados al 50 %; suelo, peligros, personaje y puntos de control conservan su color. Mantiene reconocimiento de escenarios, mecánicas y pantalla sin scroll. Verificada ausencia de referencias a acentos cromáticos en funciones de decorado y revisión visual del parque. Cambio local en joc.js, sin GitHub.


### 2026-12-10 — Continuación directa al segundo juego
Al terminar Normalitat, el botón de fin dice «Jugar amb lesió» y navega directamente al otro nivel, conservando el resultado guardado. La comparación permanece disponible tras terminar Lesió si ambos niveles están completados. Si se juega Lesió primero, se ofrece «Jugar amb normalitat» para completar la pareja. Eliminado el paso intermedio «Veure el meu resum». Cambio local en joc.js, sin GitHub.


### 2026-12-10 — Inicio desde la comparación
Sustituido el enlace al otro modo por «Inici» en la comparación completa; destino experiencia.html#comencem, tercera pantalla narrativa. Oculto el enlace de inicio de cabecera mientras se muestran resultados, conservado durante el juego. Cambio local en joc.js, joc.html y joc.css, sin GitHub.


### 2026-12-10 — Etiqueta uniforme del primer apartado
Retirada la pieza/barrita decorativa delante de «01 / PREPARAR-ME» para igualar la etiqueta a las de los demás apartados. Cambio local en experiencia.html, sin GitHub.

### 2026-12-10 — Cabecera y Home directo al retrato
Quitado «01 — Un dia qualsevol», centrado «Una acció · dues realitats» y añadido enlace «Home» a la derecha en experiencia.html. Enlaza a index.html#el-meu-proces. script.js reconoce ese destino y muestra directamente el título y el 3D, sin repetir la introducción; acceso normal sin hash conserva los dominós. Comprobados centrado y destino en navegador, pantalla bloqueada en el segundo panel y retrato preparado. Cambios locales, sin GitHub.


### 2026-12-10 — Fondo común para la comparación narrativa
Sustituido el fondo gris de la mitad Lesió por el mismo crema que Normalitat, conservando una línea fina de separación. La puerta de Lesió también adopta el crema para mantener continuidad. Rojo de pierna, etiquetas y recorrido conservado. Cambio local en experiencia.css, sin GitHub.

### 2026-12-10 — Apartado 04 sin scroll
Compactados título, espaciados, opciones y textos de «I si canviem l’entorn?» sin retirar contenido. Eliminado salto de línea forzado y altura mínima vacía de la respuesta. En móvil, el escenario superior cede espacio a las acciones solo en este apartado. Verificadas las tres respuestas en 1150×781 y 530×780: panel completo sin desbordamiento vertical. Cambios locales, sin GitHub.

### 2026-12-10 — Títulos uniformes y ajuste de los cinco apartados
Ana solicita reducir scroll en todos los puntos donde sea posible y unificar títulos. Los cinco encabezados comparten Anton regular, mayúsculas, negro #111111, tamaño y espaciado comunes; etiquetas de apartado negras. Compactados tarjetas, controles, tiempos, respuestas y márgenes; simplificados textos de carga sin perder consecuencias. Verificados los cinco paneles en 1150×781, incluidos carga, escaleras completas, puerta bloqueada/completa y las tres adaptaciones: todos caben sin scroll. En 530×780, 04 y 05 caben completos; 01–03 conservan scroll interno cuando lo requieren, priorizando legibilidad. Desplegar la explicación ampliada de escaleras también puede requerir scroll. Revisión visual del primer apartado. Cambios locales en experiencia.html, experiencia.js y experiencia.css, sin GitHub.

### 2026-12-10 — Legibilidad de controles y comparación
Ana detecta texto demasiado pequeño en 01/02 y en el panel derecho. Aumentadas tarjetas a 15 px, descripciones a 13 px, inventario a 13 px, respuestas a 16 px, etiquetas de tiempos a 15 px y nota explicativa a 14 px. Inventario pasa a tres columnas para dar espacio a los nombres. Panel derecho: descripciones de condición a 14 px, manos a 12 px, resultados y explicación a 16 px, nombres de recorrido a 14 px y metadatos a 11–12 px; tamaños móviles de lectura 13–14 px. Mayor espacio de cabeceras/resultados y escena móvil al 55 svh para no comprimir esas letras. Mantiene títulos uniformes y contenido accesible; 01/02 recuperan scroll interno en escritorio cuando lo necesitan y móvil prioriza lectura sobre encaje forzado. Verificación visual escritorio/móvil y comprobación de paneles sin ocultar el contenido. Cambio local en experiencia.css, sin GitHub.


### 2026-12-10 — Botón de continuación sin solapamiento
El enlace al apartado 02 se renombra «Continuar a les escales» y queda después de la respuesta de inventario. Impedida la contracción de los hijos de los paneles flex para que el contenido conserve su altura y no se monte con el botón cuando aparece scroll. Cambio local en experiencia.js y experiencia.css, sin GitHub.

### 2026-12-10 — Margen inferior del desplegable de escaleras
Añadido espacio inferior al panel 02 y separación tras la explicación desplegada, con espaciador final que conserva margen al llegar al final del scroll. Cambio local en experiencia.css, sin GitHub.


### 2026-12-10 — Continuación visible en el apartado 02
El botón «Continuar a la porta» queda siempre visible al final del apartado de escaleras, sin depender de completar tres pulsaciones en Lesió. Conserva destino #canvi y navegación por botones. Cambio local en experiencia.html y experiencia.js, sin GitHub.


### 2026-12-10 — Cambio de botón en la puerta
Primer clic común «Provar les dues portes». Cuando Normalitat ya ha pasado y Lesió continúa, el botón cambia a rojo y «Continuar amb crosses», o «Lesió: allibera les mans» si la carga bloquea el gesto. Al completar ambas vuelve a «Tornar a provar» en negro. Conservadas secuencia de gestos, carga y ayuda. Cambio local, sin GitHub.

### 2026-12-10 — Distinción entre interacción y navegación
Unificado el código visual en los cinco apartados: interacciones con superficie crema y borde negro; selecciones amarillas; continuidad exclusiva de Lesió conserva rojo. Continuar y accesos al juego usan negro, texto claro, flecha y sombra suave, con separación respecto a las acciones. Accesos a Normalitat/Lesió mantienen una marca lateral amarilla/roja. No cambian destinos ni mecánicas. Cambio local en experiencia.css, sin GitHub.

### 2026-12-10 — Prueba «El que no es veu»
Ana acepta probar la propuesta de sustituir el apartado 04. Retiradas las tres mejoras del entorno y añadido cierre visual: pulsar la figura (o botón equivalente, accesible con teclado) descubre tres frases alrededor del cuerpo, una a una, y su explicación a la izquierda. Se muestran ayuda, carga y pasos según las decisiones efectivamente realizadas; se evita atribuir ayuda, reorganización o acciones no hechas. Vista de una figura durante este apartado; los otros conservan comparación simultánea. Repetir reinicia las frases, y navegación a Empatitza se mantiene. Verificadas tres revelaciones, selección de mochila, avance de escaleras, caso con/sin ayuda, reinicio y destino de continuación en escritorio/móvil. Sin desbordamiento horizontal; revisión visual de ambas versiones. Copia anterior en /private/tmp/efecte-abans-invisible-20261210-172908. Propuesta pendiente de valoración visual de Ana. Cambios locales, sin GitHub.


### 2026-12-10 — Interacciones solo desde la izquierda
Retirado el botón superpuesto a la figura en 04 y su controlador; instrucciones actualizadas para usar el botón izquierdo. Puertas del panel derecho quedan como representación visual, sin clic ni foco; la acción se controla desde el botón izquierdo. Se conserva la navegación numerada. Cambio local, sin GitHub.

### 2026-12-10 — Reflexión centrada junto a la línea
Centrado verticalmente el texto #tema-text del apartado 04 respecto a su línea lateral, conservando alineación izquierda y espacio interior. Cambio local en experiencia.css, sin GitHub.


### 2026-12-10 — Segundo mensaje: planificación
Sustituido el segundo cambio invisible por «He hagut de planificar abans de sortir» en todos sus estados, con explicación centrada en preparar el trayecto, objetos y llaves. Primero y tercero conservados. Cambio local en experiencia.js, sin GitHub.

### 2026-12-10 — Notas separadas de las crosses
Recolocadas las frases en los márgenes de la figura, con anchos acotados para dejar libres los apoyos. Añadido fondo gris suave mezclado con crema y espacio interior, conservando el acento rojo superior. Revisión visual en escritorio: segunda nota por encima y al exterior de la crossa. Cambio local en experiencia.css, sin GitHub.


### 2026-12-10 — Nota breve del apartado 04
Retirado «Un recorregut simbòlic» de la nota seleccionada por Ana; queda «Cada recuperació és diferent». Cambio local en experiencia.html, sin GitHub.


### 2026-12-10 — Retirada de nota de tiempos
Eliminado el párrafo nota-temps seleccionado por Ana en el apartado 02. Se conservan las demás etiquetas existentes. Cambio local en experiencia.html, sin GitHub.


### 2026-12-10 — Retirada de frase derecha de tiempos
Eliminada la frase «Temps il·lustratius; no són mesures ni mitjanes clíniques» del detalle derecho del apartado 02, según petición de Ana. Cambio local en experiencia.js, sin GitHub.


### 2026-12-10 — Panel derecho sin pie y con menos huecos
Retirado el pie compartido «RECORREGUT SIMBÒLIC · AVANÇA NOMÉS AMB ELS BOTONS» de todos los apartados. Eliminada su fila reservada y reducidas alturas fijas de cabeceras/resultados; el cuerpo aprovecha el espacio restante. Detalle inferior de escaleras oculto al no contener ya texto. Ajustado margen exterior del panel y composición móvil. Cambio local en experiencia.html y experiencia.css, sin GitHub.

### 2026-12-11 — Tercera pantalla más intuitiva
Ana considera que hay demasiada información en la pantalla de experiencia. Simplificada sin modificar las mecánicas acordadas:
- Retirados visualmente recorrido derecho duplicado, cabecera de estado, pies, contadores y etiquetas que repetían resultados. Navegación permanece en los cinco números de la izquierda; figuras más grandes y un único resultado legible debajo de cada condición.
- Instrucciones de una frase y respuestas de acción más breves. Puerta deja de mostrar el listado de gestos completo; el estado actual se comunica en su respuesta. Se mantienen primer clic común, continuidad roja de Lesió, cargas, ayuda, llaves, selección de crosses y descubrimientos.
- Llaves obligatorias como franja informativa. Bolsa, mochila y compra visibles; móvil, vaso y caja agrupados bajo «Més objectes», sin eliminar opciones. Corrección del texto inicial para no dar por elegida una mochila.
- Separación entre interactuar (claro/rojo) y continuar (negro) conservada, igual que títulos y tamaños legibles. Desplazamiento interno disponible cuando hace falta.
- Pruebas de los cinco apartados y estados de carga, escaleras, puerta bloqueada/completa en escritorio/móvil. 02–05 caben en el escritorio revisado; 01 puede necesitar un pequeño desplazamiento según el mensaje. Revisión visual de la pantalla inicial simplificada. Copia previa: /private/tmp/efecte-abans-simplificar-20261211-100147. Cambios exclusivamente locales, sin GitHub.

### 2026-12-11 — Recuperación del panel derecho, graones y objetos sobre las figuras
Ana prefiere la comparación derecha anterior y la representación de escalones. Recuperados cabecera, recorrido negro/rojo, figuras y resultados anteriores, así como los tres graones, contador y tiempos de las escaleras. Conservada simplificación de instrucciones y navegación izquierda.
Objetos de inventario se dibujan sobre ambos retratos, con formas de píxeles amarillas/negras: mochila detrás del hombro con correa, bolsas en las manos, móvil/vaso, caja frontal y llaves en bolsillo. Selección y retirada sincronizadas con el canvas; funciona también con movimiento reducido. No modifica la portada. Verificadas selección de mochila/bolsa, retirada, continuidad de escaleras 3/3 frente a 1/3 y recorrido restaurado. Revisión visual del inventario sobre las dos figuras. Corregida durante la prueba una coincidencia entre selector de tarjetas y nuevo atributo del canvas. Cambios locales en experiencia.js, experiencia.css y retrat.js; sin GitHub.


### 2026-12-11 — Una sola opción de bolsa
Retirada «Bossa de compra» por redundancia con «Bossa a la mà», según Ana. Eliminada también del inventario y dibujo del retrato. Bolsa y mochila quedan en dos columnas; móvil, vaso y caja siguen en Més objectes. Cambio local, sin GitHub.


### 2026-12-11 — Todos los objetos visibles
Retirado el desplegable Més objectes. Bolsa, mochila, móvil, vaso y caja se muestran juntos en la misma cuadrícula; llaves obligatorias conservadas. Cambio local en experiencia.html y experiencia.css, sin GitHub.


### 2026-12-11 — Una crossa y seis objetos
Retirada la elección de dos crosses: Lesió utiliza una crossa fija y se indica con «Amb lesió: 1 crossa». Conservados y comprobados seis objetos visibles: llaves, bolsa, mochila, móvil, vaso y caja. Cambio local, sin GitHub.


### 2026-12-11 — Seis objetos elegibles además de las llaves
Corregido el recuento: Ana cuenta seis opciones seleccionables, sin las llaves obligatorias. Añadido «Paraigua», que ocupa una mano y aparece en el retrato. Quedan bolsa, mochila, móvil, vaso, caja y paraguas, además de las llaves en bolsillo. Cambio local en experiencia.html, experiencia.js y retrat.js, sin GitHub.

### 2026-12-11 — Etiqueta de una crossa más discreta
Reducido «Amb lesió: 1 crossa.» a 13 px y acortados sus márgenes y la separación con la respuesta de inventario. Cambio local en experiencia.css, sin GitHub.


### 2026-12-11 — Respuestas bajo el subtítulo
Movidos los recuadros con franja roja de los apartados 01–04 inmediatamente después de su subtítulo, manteniendo contenido dinámico y acciones. En 05 no existe ese recuadro. Cambio local en experiencia.html y experiencia.css, sin GitHub.


### 2026-12-11 — Llaves visibles delante del retrato
Aumentado el dibujo de las llaves y situado junto al bolsillo, con contorno negro y amarillo, dibujado en la capa frontal después del cuerpo y los demás objetos. Conserva manos libres. Cambio local en retrat.js, sin GitHub.


### 2026-12-11 — Llaves al lado de la figura
Tras la valoración de Ana, trasladadas las llaves al lateral izquierdo del retrato, separadas del cuerpo en lugar de superpuestas al bolsillo. Cambio local en retrat.js, sin GitHub.

### 2026-12-11 — Escala fija del panel derecho
Fijadas las filas reservadas para cabecera, figuras, recorrido y respuesta, así como las alturas de cabecera/resultado de cada figura. El detalle vacío no modifica ya el tamaño del cuerpo. Comprobados los cinco apartados: panel 577 px y altura visual de lienzo 181 px constantes en la ventana revisada. Adaptación móvil con las mismas reglas entre apartados. Cambio local en experiencia.css, sin GitHub.


### 2026-12-11 — Un único acceso al juego
En el apartado 05, sustituidos los dos accesos por un botón «Juga», que abre joc.html?mode=normalitat. Retirada la invitación repetida. Se mantiene la continuación hacia Lesió al terminar el primer juego. Cambio local, sin GitHub.


### 2026-12-11 — Fondos distintos entre juegos
Normalitat mantiene el fondo crema. Lesió pasa a fondo gris de apoyo, con suelo crema para no confundir ambos planos; decorados siguen neutros y peligros rojos. Capa de mensajes de Lesió adaptada al gris. Cambio local en joc.js y joc.css, sin GitHub.

### 2026-12-11 — Barra de escenarios integrada y retirada del texto inferior
Movida la barra de etapas a la parte superior del marco del juego, con letras de 16 px y altura de 52 px (adaptación móvil), escenario activo amarillo/rojo y completados negros. Retirados los ocho nombres pintados en el decorado y el indicador de escenario duplicado del HUD. El mensaje de inicio/pausa respeta el espacio de la barra. A petición posterior, eliminado todo el párrafo inferior nota-joc y su fila reservada. Revisión visual a 1388×781: barra integrada y controles visibles sin scroll. Cambios locales, sin GitHub.


### 2026-12-11 — Acceso directo a Lesió desde Normalitat
Añadido botón «Jugar amb lesió» junto a los controles del juego sin lesión, visible solo en Normalitat, destino joc.html?mode=lesio. Saltar directamente no registra una partida completada ni desbloquea la comparación. Cambio local, sin GitHub.

### 2026-12-11 — Recorrido en la parte superior derecha
Subido el recorrido negro/rojo al principio del panel derecho, junto a la zona de navegación izquierda. Cabecera y figuras quedan debajo; se conserva el espacio total reservado y la escala constante de las figuras entre apartados. Ajuste equivalente para móvil. Cambio local en experiencia.css, sin GitHub.


### 2026-12-11 — Recorrido con ancho de la navegación izquierda
Prueba solicitada: el recorrido derecho toma el ancho medido de la barra de pasos izquierda, actualizado al cargar fuentes y redimensionar. Conserva altura visual compacta y alineación al inicio del panel. Cambio local, sin GitHub.


### 2026-12-11 — Sin franja de comparación
Retirada visualmente la franja «01 / 05 · COMPARACIÓ EN DIRECTE» y eliminado su espacio reservado, conservando el recorrido superior y las figuras. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Graones unidos
Eliminada la separación entre los tres graones y ajustado su ancho para formar una escalera continua, sin duplicar el borde compartido. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Relleno de escaleras con una pulsación
Sustituido avance por clics por animación continua: relleno negro completa tres graones en 3 segundos y rojo en 12. Ambas franjas permanecen visibles en mitades de cada escalón, con número legible encima. Marcadores del recorrido siguen el progreso continuo; contador suma graones completados. Botón se desactiva mientras transcurre y permite repetir al terminar; textos adaptados. Verificados valores intermedios a 1,5 s, negro completo a 3 s y ambos completos a 12 s. Cambio local en experiencia.html, experiencia.js y experiencia.css, sin GitHub.

### 2026-12-11 — Números alineados en los graones
Alineados los tres números por la base compartida de los escalones, manteniendo el relleno animado. Cambio local en experiencia.css, sin GitHub.


### 2026-12-11 — Contadores de tiempo durante el relleno
Los tiempos de escaleras parten de cero y avanzan con el relleno, con una cifra decimal: Normalitat se detiene en 3 s y Lesió en 12 s. Resultados de la derecha sincronizados con los mismos contadores; repetir reinicia ambos. Cambio local en experiencia.html y experiencia.js, sin GitHub.


### 2026-12-11 — Dos opciones recuadradas en cabecera
Sustituido Home por «Interacció» (experiencia.html#comencem) y «Joc» (joc.html?mode=normalitat), ambas recuadradas. Interacció marcada como sección activa. Cabecera adaptada a móvil para conservar legibilidad. Cambio local en experiencia.html y experiencia.css, sin GitHub.


### 2026-12-11 — Recuento solo a la izquierda
Retirados los escalones/segundos repetidos bajo las figuras del apartado 02. Se conservan el contador y los tiempos animados de la izquierda y el espacio reservado de la derecha para mantener la escala constante. Cambio local en experiencia.js y experiencia.css, sin GitHub.


### 2026-12-11 — Navegación recuadrada dentro del juego
Cabecera del juego con Interacció (tercera pantalla), Joc amb lesió y Comparació. Comparación bloqueada hasta completar ambos modos; acceso directo a los resultados guardados sin crear ni sobrescribir una partida. Estado del enlace actualizado al completar un nivel. Cambio local en joc.html, joc.js y joc.css, sin GitHub.


### 2026-12-11 — Sección activa marcada
Las opciones recuadradas del juego marcan con fondo negro y texto claro la sección actual, incluida Comparació al mostrar resultados. Interacció mantiene su marca en la pantalla narrativa. Cambio local, sin GitHub.

### 2026-12-11 — Avance condicionado y flechas de navegación
Ana pide completar la interacción de los cuatro primeros puntos antes de avanzar. Condiciones: elegir al menos un objeto además de las llaves, completar el relleno de 12 s, abrir ambas puertas y descubrir los tres cambios. Números de ambas navegaciones y enlaces directos no permiten saltarse los requisitos. Volver a pasos anteriores sigue disponible.
Sustituidos visualmente los enlaces de continuar por una flecha derecha al extremo derecho del panel izquierdo, junto al centro de página. Etiqueta «Següent» al pasar cursor/foco. Flecha «Anterior» en el extremo izquierdo para 02–05. En 05 no hay flecha de avance; Juga se conserva. Flechas fuera del scroll del contenido, con estado desactivado cuando falta completar la acción. Copia previa /private/tmp/efecte-abans-fletxes-20261211-111214.
Pruebas de navegador: bloqueo inicial, no saltar al 05, desbloqueo por objeto, esperar al rojo aunque negro haya terminado, completar puertas, tres descubrimientos, llegada al 05 y retroceso. Todos pasan; revisión visual de posición de flechas. Cambios locales, sin GitHub.

### 2026-12-11 — Flechas circulares inversas
Botones de navegación circulares: Següent negro con flecha clara y Anterior crema con flecha negra y contorno. Conservados bloqueo, etiquetas y destinos. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Flechas pequeñas con expansión como referente
Revisado el vídeo de Ana: el círculo se expande horizontalmente y revela el texto dentro al pasar el cursor. Flechas reducidas de 46 a 38 px; expansión suave a píldora de 116 px con «Anterior»/«Següent». Mismo efecto mediante foco de teclado y sin transición con movimiento reducido; bloqueo y colores inversos conservados. Cambio local en experiencia.css, sin GitHub.


### 2026-12-11 — Móvil y crossa separados
Trasladado el móvil a la mano del lado contrario a la crossa. Crossa desplazada lateralmente del 69 % al 75 % del espacio de figura para separarla del cuerpo. Cambio local en retrat.js y experiencia.css, sin GitHub.


### 2026-12-11 — Paraguas reconocible
Redibujado el paraguas sobre el retrato con copa semicircular de píxeles, borde ondulado, varillas, eje y mango de gancho. Mantiene amarillo/negro y consecuencia de una mano. Cambio local en retrat.js, sin GitHub.

### 2026-12-11 — Silueta de crossa reconocible\nSustituida la línea simple del apoyo por una crossa de antebrazo con brazalete, empuñadura lateral, tubo y contera negra. Conserva rojo y separación respecto al cuerpo. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Objetos con contornos reconocibles como la crossa
Redibujados los siete elementos visibles del inventario (seis elegibles más llaves) con contornos continuos, curvas y detalles claros, manteniendo amarillo/negro: asas de bolsa, mochila con bolsillo y correa, teléfono con pantalla, vaso con tapa y banda, caja en perspectiva, paraguas con varillas y gancho, llaves con anilla. Posiciones combinadas de móvil/vaso y llaves separadas conservadas. Revisión visual con todos seleccionados sobre ambas figuras. El aviso de la prueba temporal correspondía a History API por usar base de otro archivo local, no al dibujo. Copia previa /private/tmp/retrat-abans-objectes-clars.js. Cambio local en retrat.js, sin GitHub.


### 2026-12-11 — Llaves en círculo superior
Retiradas las llaves del dibujo junto al cuerpo y colocadas en un círculo arriba a la derecha de cada uno de los dos retratos. Se conserva significado de llaves en bolsillo, sin ocupar mano. Cambio local en experiencia.html, experiencia.css y retrat.js, sin GitHub.


### 2026-12-11 — Nota breve sobre la mano ocupada
Sustituido «Amb lesió: 1 crossa» por la indicación solicitada por Ana, traducida al catalán. Tamaño de 12 px con regla específica para evitar que el estilo general de párrafos la agrande. Cambio local en experiencia.html y experiencia.css, sin GitHub.


### 2026-12-11 — Recorrido sin apariencia aplastada
Redibujado el trazado para una franja de 80 px en lugar de comprimir el original a 48 px. Escalones con más altura, línea fina de grosor constante y posiciones de nodos ajustadas, conservando tamaño pequeño y amarillo activo. Cambio local en experiencia.html y experiencia.css, sin GitHub.


### 2026-12-11 — Llave junto al texto superior
Retirada la fila informativa de llaves de la cuadrícula. Icono integrado entre la franja roja y el texto del recuadro de respuesta superior, conservado al actualizar la elección. Las llaves siguen obligatorias en bolsillo y los seis objetos siguen seleccionables. Cambio local, sin GitHub.

### 2026-12-11 — Avance tras completar la puerta
Corregido bloqueo del punto 03: dejar la carga de mano hacía que se considerase incompleto el punto 01 al quedar solo las llaves. Preparación conserva ahora su estado completado tras elegir un objeto, aunque luego se reorganice la carga. Verificado recorrido con bolsa, escaleras completas, dejar carga y abrir ambas puertas: «Tornar a provar», flecha habilitada y acceso al 04. Cambio local en experiencia.js, sin GitHub.

### 2026-12-11 — Puerta sin tapar crossa ni llaves
Redistribuido el punto 03: figura desplazada ligeramente a la izquierda sin cambiar escala; crossa entre cuerpo y puerta, puerta al extremo derecho y círculo de llaves al lateral izquierdo. Ajustes acotados a ese apartado. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Resultados bajo figuras más compactos\nReducida la fila reservada bajo los retratos de 76 a 48 px (40 en móvil), retiradas alturas y márgenes excesivos de los textos. Regla común entre apartados para mantener escala constante al navegar. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Recorrido completo hasta Canvis
Retirado el patrón stroke-dasharray heredado de la animación antigua que, junto al nuevo grosor constante, podía cortar el último tramo. Ambas líneas se dibujan completas hasta el nodo Canvis; marcadores de avance conservados. Cambio local en experiencia.css, sin GitHub.

### 2026-12-11 — Nueva distribución del apartado de escaleras
Aplicada la propuesta aceptada por Ana: tiempos juntos arriba, escalera más grande a todo el ancho, botón centrado debajo y desplegable de explicación al final. Ocultado el recuento 3/3 duplicado; conservados el recuadro rojo bajo el subtítulo y la animación de 3/12 segundos. Revisión visual a 1388×781. Copia previa de HTML en /private/tmp/experiencia-abans-ordre-escales.html. Cambios locales, sin GitHub.


### 2026-12-11 — Recorrido que se dibuja con el avance
Las líneas negra/roja parten sin dibujar y se revelan siguiendo el progreso de los puntos y sus interacciones. Longitudes reales del SVG evitan el corte previo; proporciones de avance recalculadas para el trazado actual. Marcadores y cuadrados conservados. Cambio local en experiencia.js y experiencia.css, sin GitHub.


### 2026-12-11 — Llamadas de interacción más explícitas
Instrucciones breves indican qué botón pulsar en 01–04. Acciones principales amarillas, con borde/sombra y pequeño cursor; continuidad de Lesió conserva rojo y navegación conserva flechas circulares. Objetos con borde definido y +/✓ más visibles. Mensaje de navegación visible explica qué falta y, al completar, indica pulsar la flecha. Juga mantiene su nombre. Cambio local en experiencia.html, experiencia.js y experiencia.css, sin GitHub.

### 2026-12-11 — Apartado 04 con cartas interactivas
A petición de Ana, sustituido botón único de descubrimiento por tres cartas giratorias independientes, abribles en cualquier orden y cerrables. Cada carta revela su cambio y actualiza la explicación; las frases siguen vinculadas a las acciones previas. Haber visto las tres desbloquea el avance, aunque se cierre una después. «Tornar a barrejar» reinicia y cambia el orden. Giro por clic/teclado, estados aria y respeto a movimiento reducido. Probados bloqueo inicial, dos/tres cartas, cerrar sin perder progreso, reiniciar y revelar en orden distinto; todos pasan. Revisión visual. Copia previa en /private/tmp/efecte-abans-cartes-* de esta sesión. Además, reforzada la regla vector-effect del trazado para que no vuelva a truncarse por una regla más específica. Cambios locales, sin GitHub.

### 2026-12-11 — Seis cartas
Ampliado 04 a seis cartas: los tres cambios previos más esfuerzo invisible, tiempo y autonomía. Contador, instrucciones y desbloqueo requieren las seis. Distribución en dos filas de tres; solo la carta activa muestra su nota en la figura para no acumular seis etiquetas. Verificadas seis cartas, bloqueo tras tres y desbloqueo tras seis. Cambio local, sin GitHub.


### 2026-12-11 — Puntos de dominó por carta
Cada carta muestra una ficha con puntos que suman su número: 0+1, 1+1, 1+2, 2+2, 2+3 y 3+3. Retiradas las notas sobre la figura derecha al descubrir cartas; explicación permanece a la izquierda. Cambio local, sin GitHub.


### 2026-12-11 — Dos casillas de avance en la puerta
Añadidas dos casillas a la izquierda del punto 03, Normalitat y Lesió, con pasos y barra de progreso sincronizados con la apertura. Normalitat 0/1 y Lesió 0/3, sin avanzar si hay bloqueo de carga. Cambio local, sin GitHub.

### 2026-12-12 — Pasos independientes bajo las barras de puerta
Movidas las indicaciones del punto 03 a textos propios debajo de cada barra de progreso. Normalitat y Lesió actualizan su paso por separado, con mensajes de carga/ayuda y finalización; retirado visualmente el mensaje compartido superior y su hueco. Verificados primer clic (Normalitat terminada y Lesió en coordinación), final de Lesió y desbloqueo de flecha. Cambio local, sin GitHub.


### 2026-12-12 — Condiciones en lugar de colores
Mensajes de escaleras nombran Normalitat y Lesió en vez de negro y rojo, incluidos inicio, animación y final. Cambio local en experiencia.js, sin GitHub.

### 2026-12-12 — Composición de escaleras estable\nReservadas alturas constantes para el mensaje y el botón del punto 02, ancho del botón fijo y dígitos tabulares con espacio reservado. Los cambios de texto durante relleno y al repetir no desplazan el resto de la composición. Cambio local en experiencia.css, sin GitHub.


### 2026-12-12 — Retirada del desplegable de ritmo
Eliminado el apartado «Per què canvia el ritme?» del punto 02, según petición de Ana. Cambio local en experiencia.html, sin GitHub.


### 2026-12-12 — Explicación del ritmo en el recuadro
Sustituida la repetición de tiempos del punto 02 por una explicación breve de coordinación, equilibrio y apoyo, formulada como posibilidad. Se conserva durante toda la interacción. Cambio local en experiencia.js, sin GitHub.

### 2026-12-12 — Composición de cartas estable
Fijada altura del recuadro explicativo del punto 04 y de las filas de cartas. Espacio de reinicio reservado desde el inicio, sin añadir altura al revelar la primera carta. Canal de scrollbar estable para que tampoco cambie el ancho al variar el contenido. Cambio local en experiencia.css, sin GitHub.

### 2026-12-12 — Seis cartas sin scroll en escritorio
Repartido el alto del apartado 04 entre título, explicación fija de 88 px, dos filas flexibles de cartas y controles. Eliminado exceso de altura fija; conservados textos y seis fichas. Revisión visual a 1388×781 y comprobación con cada carta abierta: contenido completo dentro del panel sin scroll. Cambio local en experiencia.css, sin GitHub.


### 2026-12-12 — Sin botón de barajar
Retirados «Tornar a barrejar», su controlador y su fila reservada del punto 04. Las cartas se siguen pudiendo girar individualmente y completar para avanzar. Cambio local, sin GitHub.

### 2026-12-12 — Intención del juego en la comparación
Retirados los dos párrafos señalados de la comparación. Añadida una reflexión en catalán sobre el esfuerzo cotidiano durante la recuperación, la empatía y el respeto por cada ritmo. «Torna a jugar» abre el nivel sin lesión. Se conserva el bloqueo de la comparación hasta completar ambos niveles. Cambios locales, sin GitHub.

### 2026-12-12 — Preparación de la actualización completa de GitHub
Ana autoriza subir todos los cambios de la web local tras recibir los PDF de la versión anterior y la comparativa en catalán. Preparada copia limpia de main para conservar el historial y publicar código, recursos y documentación del rediseño. Los PDF de documentación se mantienen como entregables externos al código de la web.

### 2026-12-12 — Limpieza y unificación de archivos
Ana solicita retirar todos los archivos innecesarios y unificar al máximo. Eliminados 23 archivos: fondos, imágenes y fuentes antiguas con sus licencias correspondientes, el dibujo de objetos no cargado y la página provisional en-proces.html sin enlaces activos. Los datos del modelo de píxeles quedan integrados en retrat.js, compartido por portada y experiencia. theme.css conserva únicamente Anton, Jost, la paleta y las bases comunes. Se mantienen las licencias activas y la documentación de investigación y entrega (incluidas las fichas y este registro). Proyecto reducido de 11,42 MB a unos 0,96 MB. Verificados todos los enlaces y recursos; recorrido completo de cinco puntos y carga de ambos juegos y comparación en escritorio y móvil. Estilos y geometría comparados antes/después, sin cambios de diseño; las variaciones transitorias corresponden a la animación de las puertas. Preparada actualización de GitHub autorizada por Ana.

### 2026-12-12 — Organización del repositorio y fichas de la web actual
- **Objetivo:** reducir los archivos sueltos en Code, unificar la documentación repetida y sustituir las fichas que describían la web de noviembre.
- **Trabajo realizado:** raíz limitada a las tres páginas HTML y README; estilos agrupados en css, controladores en js, documentación en docs y fuentes/licencias en assets. CONTEXT e INSTRUCTIONS se reúnen y actualizan en README, diferenciando investigación inicial, estado vigente y pendientes. SOUL se revisa sin cambiar propósito ni valores e incorpora el recorrido interactivo junto al juego. Las dos fichas antiguas se sustituyen por un único documento con diez fichas del loop de la versión actual.
- **Propuesta y observaciones:** Ana señala el exceso de documentos y que las fichas antiguas ya no representan la web. La fecha de SOUL no implica por sí sola que sus valores hayan cambiado; se actualiza únicamente la descripción del alcance de la experiencia.
- **Ajustes:** actualizadas rutas HTML/CSS y procedimiento de continuidad. Se conserva íntegro el historial anterior en este registro y en GitHub.
- **Validación:** comparación del recorrido completo en escritorio y móvil; comprobaciones de carga y referencias internas. Los resultados detallados de la revisión se recogen en las fichas; no se atribuyen pruebas con participantes que no se han realizado.
- **Pendientes:** pruebas con participantes, revisión manual de accesibilidad y comprobación en dispositivos físicos.

### 2026-12-12 — Composició mòbil revisada després del comentari d’Ana
Ana indica que no li agrada la versió mòbil. Es reconeix que les comprovacions anteriors de càrrega i geometria no havien validat bé la composició. Adaptació de portada, comparador i controls per a pantalles estretes: títol i figura apilats, subtítol llegible, crida «Descobreix el projecte», passos al capdamunt, comparació compacta, controls de 44 px, cartes en dues columnes, resultats desplaçables i vista horitzontal revisada. Es manté el disseny d’escriptori, la paleta i les mecàniques. Verificació amb emulació tàctil a 320/390/430 px i horitzontal de 844 px, flux complet, salt/pausa, bloqueig de comparació, captura dels estats i revisió d’escriptori. Actualitzats README i fitxes. Pendent valoració al telèfon d’Ana i dispositius físics.

### 2026-12-12 — Nova proposta de prioritats 1–3, només local
Ana estableix explícitament que els canvis no es publiquin. Implementats els 19 punts: geometria comuna, velocitats 250/125, salts 520/420, retard de 120 ms, pràctica plana de dos obstacles sense registre, barres de temps/intents, navegació de modes activa i Inici a index. Portada amb CTA, enllaç de figura accessible amb Tab, pausa, CSS consolidat, descripcions i favicon. Experiència amb cinc punts i noms coherents, etiquetes fora del traçat, contrast alt, text complet d’escales i navegació sense hashes. Porta amb progrés explícit, nota, resolució única, pas visible de figures i frase segons càrrega. Cartes amb marques numerades i crossa vinculada al llenç. Resum final generat amb les mans de la preparació, els segons, els intents de porta i les cartes.
Proves: motor complet amb geometria idèntica, sense fallar, 25,37/50,72 s; pràctica sense temps ni guardat, resposta retardada; recorregut complet en escriptori i 375 px, càrrega bloquejada/resolta, marques i resum; focus amb Tab, moviment reduït i pausa. Comparació de mostra respecta els intents encara que Lesió en tingui menys. Pendent valoració d’Ana. Cap commit, push ni publicació.

### 2026-12-12 — Retirada del CTA de portada, només local
Ana demana eliminar «Comença l’experiència» tant en escriptori com en mòbil. Retirats l’enllaç i els estils associats. Es conserva l’accés a través de la figura amb ratolí i teclat, i el control de pausa. Sense commit ni push.

### 2026-12-12 — Retrat sense aura ni botó de pausa, només local
Ana demana retirar l’aura vermella del hover i «Atura l’animació». Eliminats el filtre, el botó, els estils i el controlador de pausa manual. Es manté el microzoom, el focus amb teclat i el respecte a la preferència de moviment reduït. Sense commit ni push.

### 2026-12-12 — Salt immediat i ajustos visuals, només local
Ana demana eliminar el retard del salt, el text de 120 ms i el nom «Joc normal». S’aplica l’impuls immediat en els dos modes i es permet iniciar/repetir/reprendre amb Espai. Es manté Lesió a 125 px/s i salt de 420 px/s; geometria comuna intacta. Navegació «Joc sense lesió». Peu de Preparar-me en plural, crossa lateral darrere del cos, números de graons sense requadre, marques de cartes més grans i de mida independent del canvas; recorregut dret 12 px més avall. Proves de física completes, tecla Espai i revisió visual en escriptori i 375 px superades. README i fitxes actualitzats. Sense commit ni push.

### 2026-12-12 — Entrada del retrat des de la dreta, només local
Ana demana que la figura s’incorpori lliscant des de la dreta, sense aparèixer de cop. Corregida la visibilitat del contenidor i activat el dibuix des de l’inici del desplaçament, en lloc d’esperar al final. L’enllaç es manté inert fins que acaba d’entrar i es respecta moviment reduït. Sense commit ni push.


### 2026-12-12 · Marge del salt i ajustos de la comparació (local)

Salt amb lesió immediat de 480 px/s: més marge davant els obstacles, amb velocitat de 125 px/s i menys alçada i abast que sense lesió. Geometria compartida conservada. Mans lliures i claus amb la mateixa disposició als tres primers punts. Eliminada la nota sota les cartes i ampliat el marge superior del comptador. Canvis pendents d’aprovació, sense publicar a GitHub.


### 2026-12-12 · Navegació i alineació superior (local)
El logotip d’Interacció i dels jocs torna a index.html sense fragment, per reiniciar el dominó. Eliminada la fletxa del menú Joc. Claus amb cercle de 30 px en escriptori i 24 px en mòbil. El separador del recorregut dret pren l’alçada real dels passos de l’esquerra, sense mínim afegit. Sense publicació.


### 2026-12-12 · Claus i porta, textos locals
Afegida la necessitat de treure les claus i obrir la porta amb una mà lliure a l’explicació del recorregut. La seqüència de la porta explicita les claus i el pany. Eliminada la nota sobre pràctica i intents de la comparació final. Sense commit ni push.


### 2026-12-12 · Posició de les claus de l’esquerra (local)
Pujades 12 px les claus al costat de la figura de Normalitat, conservant mida i posició horitzontal. Sense publicar.


### 2026-12-12 · Text de les escales (local)
Retirada la menció a treure les claus i obrir la porta del text de les escales. Aquesta explicació es conserva al pas de la porta. Sense publicar.


### 2026-12-12 · Claus alineades (local)
Aplicat el mateix desplaçament vertical de −12 px a les claus de les dues figures, prenent com a referència l’esquerra. Sense publicar.


### 2026-12-12 · Botó de la porta sota el progrés (local)
Mogut el bloc d’acció de la porta sota els dos requadres de progrés, mantenint també les alternatives d’ajuda en aquesta posició. Sense publicar.


### 2026-12-12 · Apunts de les cartes (local)
Les marques numerades del punt Canvis incorporen un apunt breu i es distribueixen en dues bandes de la figura. S’oculten al punt Empatitza, també a la descripció accessible. Sense publicar.


### 2026-12-12 · Fons del requadre de Canvis (local)
Aplicat al text explicatiu de les cartes el mateix fons grisós dels punts 1 i 2, conservant la franja vermella i la mida del bloc. Sense publicar.


### 2026-12-12 · Publicació autoritzada de la versió revisada
Ana autoritza pujar totes les modificacions locals a GitHub. Inclou física i pràctica dels jocs, comparació gràfica, recorregut de cinc punts, porta, cartes amb apunts, navegació al dominó inicial, disposició de les claus i ajustos visuals en mòbil i escriptori. Documentació vigent actualitzada; entrades anteriors de treball local conservades com a historial. Comprovacions: càrrega sense errors, recorreguts complets sense fallades en 25,37 s i 50,72 s, pràctica sense cronòmetre, salt immediat i inici amb espai, marques amb apunts al punt 4 i ocultes al punt 5 en 1388 i 375 px.


### 2026-12-12 · Nou cicle de joc després de comparar
En veure la comparació es marca el cicle com a consultat. Si es torna a qualsevol joc, s’esborren els resultats dels dos modes i es torna a bloquejar la comparació. Recarregar la comparació conserva els resultats; passar del primer joc al segon abans de comparar també. Ajust autoritzat per publicar per Ana. Verificat en navegador: conserva els resultats abans de comparar i en recarregar la comparació; en tornar a jugar esborra els dos marcadors i bloqueja de nou la comparació.


### 2026-12-12 · Reorganització mòbil en revisió local
Ana demana més llegibilitat, figures més grans i evitar scroll prescindint d’informació secundària. Figures ampliades i etiquetes separades en els punts 1–3. Ocultades explicacions repetides i compactats els controls sense reduir les zones tàctils. Al punt 4, sis cartes en una sola pantalla, amb explicació dinàmica; al 5, resum sense repetir el 3D. A la comparació del joc, gràfics en lloc de duplicar taula i gràfics; textos del marcador més grans. Cinc passos comprovats sense scroll a 375 × 667, 375 × 812 i 390 × 844. Canvis restringits a mòbil, pendents de valoració; sense commit ni publicació.


### 2026-12-12 · Aire i explicació en mòbil
Més marge vertical a la navegació dels cinc punts. Figures amb zona superior reservada per evitar solapes amb les mans lliures. Al punt de la porta, figura desplaçada a una zona pròpia i porta lateral més estreta, conservant una alçada coherent amb el cos. Explicació breu de suport, equilibri i passa al punt Escales. Ajustos només locals, sense publicar.


### 2026-12-12 · Ritme de marges i navegació del joc
Unificats els espais mòbils: marge lateral de 12 px, separació de blocs de 8 px i espai intern de 4 px, amb variant compacta per a pantalles baixes. Navegació superior del joc amb totes les opcions de 52 px d’alçada en mòbil i alineació compartida en escriptori. Verificats els cinc punts sense scroll als tres formats de referència i igualtat d’alçada dels quatre enllaços. Canvis locals, sense publicar.


### 2026-12-12 · Espais heretats en mòbil
Eliminat l’espaiador buit del punt Escales que quedava entre el títol i l’explicació per l’ordre flex. Separació de 8 px entre blocs. Eliminat el marge addicional del subtítol de Canvis. Marc i fulla de la porta amb traç d’1 px i pom més fi en mòbil. Ajust local.


### 2026-12-12 · Retrat de portada més proper al text en mòbil
Títol, subtítol i retrat disposats en una mateixa columna amb 8 px de separació, en lloc de fixar el retrat al peu de la pantalla. Mida de la figura i entrada horitzontal conservades. Canvi local.


### 2026-12-12 · Textos dels objectes alineats
Noms i informació secundària dels sis objectes alineats a l’esquerra, incloses les etiquetes de diverses línies. Ajust local.


### 2026-12-12 · Publicació autoritzada dels ajustos mòbils
Ana autoritza pujar tots els canvis mòbils: reorganització sense scroll, espais coherents, retrat de portada més proper al text, figures i porta separades, explicació breu de les escales, cartes i resum simplificats, navegació del joc amb alçades iguals i objectes alineats a l’esquerra. Es conserven les entrades locals anteriors com a historial.


### 2026-12-12 · Ajustos a partir de captures del telèfon
El peu de navegació mòbil dels punts 1–3 segueix el contingut en lloc de quedar separat per una fila flexible buida. Les cartes fan servir icones SVG de gir, sense glifs que puguin representar-se com emoji. Entrada del retrat de portada des de baix en mòbil, lateral en escriptori. Punt del logotip del joc dibuixat com a quadrat vermell independent de la font. Marca d’Interacció amb la mateixa alçada que els botons de navegació. Canvis locals pendents de publicar.


### 2026-12-12 · Contingut adaptatiu amb fletxes al peu
Ana corregeix la interpretació anterior: les fletxes es mantenen al marge inferior. Restaurada la fila flexible de contingut i aprofitada l’alçada disponible amb objectes més grans, tipografia i separacions ampliades i explicacions addicionals d’escales i porta en pantalles altes. En pantalles baixes es manté la versió compacta. Verificats els cinc punts sense scroll als tres formats de referència. Només local.


### 2026-12-12 · Cabecera de escritorio unificada
Definida en theme.css una cabecera compartida por Interacció, ambos juegos y comparación: ancho completo y márgenes de 4vw, altura de 84 px, logo y enlaces de 44 px y misma tipografía de marca. El lema central se oculta en tamaños intermedios para evitar solapes. Solo escritorio; ajuste local pendiente de publicación.


### 2026-12-12 · Publicació d’escriptori i mòbil autoritzada
Ana autoritza publicar la versió vigent de totes dues vistes. Consolidats els ajustos: fletxes al peu i contingut adaptatiu, icones SVG de cartes, entrada vertical del retrat en mòbil, punt de marca vermell i cabeceres coherents. Eliminades 44 declaracions duplicades dels últims ajustos mòbils i les regles de disposició descartades que acostaven les fletxes al contingut. Documents vigents actualitzats; el registre anterior és històric, no una còpia activa del web.


### 2026-12-14 · Batec de portada (local)
Doble batec suau del retrat en repòs, substituït pel microzoom existent en passar-hi el cursor o donar focus de teclat. Moviment reduït respectat. Sense publicar.


### 2026-12-14 · Publicació autoritzada del batec de portada
Ana autoritza publicar el batec del retrat. Implementat a style.css, sense duplicar el controlador de la figura. Cicle de 3,2 s amb dos impulsos suaus (màxim 1,028); en hover sobre el cos o focus de l’enllaç, animació aturada i microzoom estable d’1,045. El gir es conserva; moviment reduït desactiva el batec. Verificats en navegador repòs, hover, sortida del cursor i moviment reduït. README i fitxes actualitzats.


### 2026-12-14 · Juga al peu d’Empatitza (local)
Unificat l’accés al joc en el peu de navegació del punt 5, al costat d’Anterior, també en escriptori. Botó negre arrodonit amb text i fletxa sempre visibles. Eliminat l’enllaç duplicat sota el resum. Sense publicar.


### 2026-12-14 · Publicació del botó Juga al peu
Ana autoritza publicar el botó Juga únic al peu del punt 5. Verificada l’alineació de centres amb Anterior en escriptori i l’absència de l’enllaç duplicat; també comprovat el recorregut mòbil. README i fitxes actualitzats.


### 2026-12-15 · Documents d’entrega a l’arrel
Ana demana que LOG.md, CONTEXT.md, SOUL.md i INSTRUCTIONS.md siguin visibles directament a GitHub. Moguts LOG i SOUL des de docs, recuperats CONTEXT i INSTRUCTIONS a partir del README i dels criteris vigents. README convertit en índex; actualitzats els enllaços de les fitxes i el procediment de continuïtat. Eliminades les còpies antigues de docs. Publicació autoritzada per aquesta petició.


## Arxiu d’iteracions traslladat de FICHES-LOOP.md

Aquests apunts són històrics. Les decisions posteriors prevalen quan una proposta es va retirar o modificar.

## Nova volta del loop — Adaptació mòbil, 12/12/2026

- **Observació d’Ana:** la versió mòbil no resulta satisfactòria, tot i les comprovacions prèvies de càrrega. La revisió mostra massa espai buit a la portada, subtítol diminut i un comparador que ocupa gairebé tota la pantalla abans dels controls.
- **Proposta:** composició pròpia per a mòbil, conservant fonts, paleta, contingut i mecàniques.
- **Ajustos:** portada vertical amb figura centrada i accés visible; passos al capdamunt; comparador compacte; zona d’accions amb desplaçament intern quan cal, sense saltar de punt; cartes en dues columnes; botons tàctils més còmodes i comparació final desplaçable. Les escales prioritzen botó, comptadors i graons en el mateix camp visual. També es revisa l’orientació horitzontal.
- **Prova:** emulació tàctil amb viewport de 320 × 667, 390 × 844, 430 × 932 i 844 × 390. Cap desbordament horitzontal de pàgina en les pantalles provades. Flux complet a 390 px: seleccionar motxilla, esperar l’emplenament de les escales, obrir les portes en tres passos i girar les sis cartes; desbloqueig correcte. Joc: inici, salt, pausa i bloqueig de comparació fins a disposar dels dos resultats. Resultats de mostra només al perfil de prova. Revisió visual de portada, escales, portes, cartes, joc i comparació; revisió d’escriptori a 1388 × 781.
- **Resultat:** contingut i controls llegibles en les composicions revisades; figures visibles també en horitzontal. Aquesta comprovació d’emulació no substitueix dispositius físics ni proves amb públic.
- **Següent iteració:** valoració d’Ana des del seu telèfon i proves amb participants abans de considerar validada l’experiència mòbil.

## Nova volta del loop — Prioritats de coherència, 12/12/2026 (només local)

- **Observació:** Ana detecta que els obstacles més fàcils de Lesió i l’aprenentatge del primer nivell contradiuen la formulació literal del repte. També demana resoldre descobriment d’accions, accessibilitat i solapaments.
- **Proposta aplicada:** una geometria compartida, Lesió a mitja velocitat amb salt més curt i retard de 120 ms; pràctica prèvia sense registre; gràfics amb dades reals, sense forçar els intents. CTA, pausa, focus i metadades; cinc passos coherents; porta amb progrés i nota, cartes amb marques i resum final dels quatre punts.
- **Prova física:** nivells complets sense fallades amb el motor real en una còpia temporal: 25,37 s i 50,72 s. Geometria comparada exactament; pràctica de dos obstacles plana, sense temps ni intents afegits als resultats. Entrada retardada entre 116,7 i 125 ms amb pas de 8,33 ms.
- **Prova d’interfície:** flux complet a 1388 × 900 i 375 × 812 amb càrrega que bloqueja la porta, resolució, 3 passos, 6 cartes i resum. Comprovats pausa/represa, moviment reduït i Tab fins a CTA, pausa i figura. Captures amb temps i intents d’exemple separats de les dades de l’usuari; també es comprova que un recompte de Lesió inferior es representa sense manipular-lo.
- **Resultat:** els 19 canvis queden implementats en local; la valoració visual d’Ana i les proves amb participants continuen pendents. No s’ha fet commit ni push. La versió publicada de GitHub es manté com estava.

## Nova volta del loop — Resposta immediata i claredat visual (només local)

- **Observacions:** Ana troba massa difícil el retard del salt i no vol l’expressió «Joc normal». Demana plural al peu de Preparar-me, crossa al lateral, graons sense requadre, marques més visibles i recorregut dret separat de la capçalera.
- **Ajustos:** salt immediat en tots dos modes amb la velocitat i el salt curt conservats; Espai inicia, repeteix o reprèn el joc. Primer mode «Joc sense lesió». Crossa lateral en la capa del darrere; marques DOM de 30 px (25 px en mòbil) que no s’encongeixen amb el dibuix. Recorregut desplaçat 12 px avall i números de graó sense requadre.
- **Proves:** partides completes amb el motor real després de retirar el retard: 25,37 s i 50,72 s, sense fallar. Tecla Espai comprovada per iniciar, saltar i reprendre en els dos modes; l’impuls vertical és immediat abans del pas de física. Comprovació visual a 1388 × 781 i 375 × 812: sis marques visibles amb mida mínima, números sense fons ni vora i nodes per sota de la capçalera.
- **Resultat:** canvis locals pendents de valoració. Cap publicació a GitHub.


### 2026-12-15 · Separació de les fitxes segons el retorn docent
Dividit FICHES-LOOP.md en dos documents: Portada i experiència (01–07) i Jocs i comparació (08–10). El registre d’iteracions es conserva aquí en lloc de carregar les fitxes amb un segon historial. CONTEXT.md i INSTRUCTIONS.md ja tenen funcions separades a l’arrel. Actualitzats els enllaços; reorganització documental autoritzada per publicar per Ana el 15/12/2026.


### 2026-12-15 · Carpeta Fitxes-Loop
Ana demana reanomenar la carpeta de fitxes com a Fitxes-Loop. Moguts els dos documents des de docs i actualitzats els enllaços vigents.


### 2026-12-15 · Pàgines a la carpeta html
Ana demana agrupar els HTML a html/. Mogudes les tres pàgines completes, ajustades les rutes de CSS, scripts i favicon i actualitzada la documentació. A l’arrel només queden redireccions mínimes per conservar l’entrada de GitHub Pages i els enllaços antics, mantenint consultes i fragments.


### 2026-12-15 · Desfeta la carpeta html
A petició d’Ana, revertida l’agrupació dels HTML: les tres pàgines completes tornen a l’arrel i s’elimina la carpeta html amb les redireccions anteriors. Restaurades les rutes dels recursos i la documentació.


### 2026-12-16 · Aura amb zero mans lliures (local)
Afegida una aura vermella al voltant de cada retrat de Preparar-me quan el recompte propi arriba a 0 mans lliures. Es calcula independentment en Normalitat i Lesió i es retira en recuperar disponibilitat o canviar de punt. Efecte sobre la silueta de píxels, sense parpelleig. Pendent de publicació.


### 2026-12-16 · Retirada de l’aura (local)
Ana descarta l’aura vermella amb zero mans lliures. Eliminats l’estat visual, els estils i la menció al context; figures restaurades sense aura. La prova no s’havia publicat a GitHub.


### 2026-12-16 · Cabecera sense lema (local)
Retirat «Una acció · dues realitats» de la cabecera d’Interacció a petició d’Ana. Logo i navegació conservats. Sense publicar.


### 2026-12-16 · Títol de Preparar-me (local)
Canviat «Sortir de casa.» per «Surts de casa. Què t’endús?», amb afirmació i pregunta com al punt Escales. Sense publicar.


### 2026-12-16 · Preparar-me sense scroll (local)
Ajustats el títol amb pregunta i els espais dels objectes en escriptori de poca alçada. En mòbil el títol es disposa en una sola línia quan hi cap. Es conserven els objectes, les explicacions i les fletxes al peu. Sense publicar.


### 2026-12-16 · Títols uniformes (local)
Unificats mida i interlineat dels cinc títols de l’experiència amb Escales com a referència: clamp(30px,3vw,40px) / 1,08 en escriptori i 28px / 1,04 en mòbil. Retirades les excepcions recents de Preparar-me i el canvi de mida segons l’alçada del contingut. Sense publicar.


### 2026-12-16 · Text d’instrucció d’Escales retirat (local)
Eliminada la frase «Prem Comparar els ritmes i observa com baixen totes dues» del punt 2, conservant l’explicació i el botó. Sense publicar.


### 2026-12-16 · Separació del títol d’Escales (local)
Reduït a 8 px el marge sota el títol del punt 2 i retirat el marge superior del recuadre explicatiu en escriptori. Sense publicar.


### 2026-12-16 · Resum sense recompte de cartes (local)
Retirada la fila Cartes descobertes de la taula d’Empatitza, conservant mans lliures, temps de les escales i intents de la porta. El recompte del punt Canvis i el desbloqueig es mantenen. Sense publicar.


### 2026-12-16 · Ordre del tancament d’Empatitza (local)
Moguda la taula del resum per damunt del text Empatitza jugant, mantenint Juga al peu. Sense publicar.


### 2026-12-16 · Taula sense subtítol (local)
Retirat el caption visible El teu recorregut, en dues condicions; taula amb nom accessible conservat. Sense publicar.


### 2026-12-16 · Invitació al joc al peu (local)
Mogut Empatitza jugant a l’extrem inferior dret de la columna, just damunt de Juga, visible només al punt 5. Retirat del bloc de la taula. Sense publicar.


### 2026-12-16 · Posició de la invitació al joc (local)
Elevat 12 px addicionals el text Empatitza jugant, alineat al marge dret del botó Juga. Sense publicar.


### 2026-12-16 · Invitació centrada sobre Juga (local)
Centrat Empatitza jugant respecte de l’amplada real del botó, mantenint la separació vertical de 20 px. Sense publicar.


### 2026-12-16 · Proposta de joc immersiu (local)
Arran del comentari docent, l’escenari ocupa tota l’àrea sota la cabecera. Títol i marcador superposats: temps, intents, progrés i pausa agrupats en un panell superior dret en escriptori; en mòbil, panell sota el títol. Controls a la part inferior de l’escenari. La comparació conserva la seva distribució. Comprovats marc a amplada completa, controls visibles i inici de partida a 1388×781, 1228×710, 390×844 i 375×667. Sense canvis de física. Només local, pendent de valoració.


### 2026-12-16 · Controls externs al marc del joc (local)
Ana precisa la proposta immersiva: títol i Pausa fora del marc, a la franja superior; instruccions de teclat, Saltar i Reiniciar fora del marc al peu. Només temps, intents i progrés queden superposats dins del joc a dalt a la dreta. Substituïdes les regles de la proposta anterior. Verificats límits i funcionament de pausa en dos formats d’escriptori i dos de mòbil. Sense publicar.


### 2026-12-16 · Títols de joc en majúscules (local)
Aplicat el tractament en majúscules als títols principals dels dos modes i de la pràctica, coherent amb Interacció. Sense publicar.


### 2026-12-16 · Escenari propi per a la pràctica (local)
Substituït el carrer de fons de la pràctica per una retícula neutra de zona d’entrenament, amb dues guies de salt discontínues numerades i marques grogues al terra. El primer nivell conserva la seva decoració. Sense canvis en geometria, física ni registre de temps. Sense publicar.


### 2026-12-16 · Nom de navegació: Recorregut (local)
Ana escull Recorregut per substituir Interacció a les cabeceres de l’experiència i dels jocs. Destins i marcatge actiu conservats. Sense publicar.


### 2026-12-16 · Bocadillos de navegació a la portada (local)
Afegits dos bocadillos al costat del retrat: Recorregut i Joc, amb accés directe a experiencia.html i al joc sense lesió. Es mostren en acabar l’entrada del retrat, amb focus de teclat i estats hover. Distribució adaptada a mòbil; el gir, el batec i el microzoom es conserven. Comprovats els límits dels dos accessos a 1388×781, 1228×710, 375×667 i 390×844. Sense publicar.


### 2026-12-16 · Bocadillos sense fletxes (local)
Retirades les fletxes interiors dels accessos Recorregut i Joc de la portada. Sense publicar.


### 2026-12-16 · Distància simètrica dels bocadillos (local)
Posició de Joc calculada a partir de la vora interior de Recorregut, prenent com a eix el centre del retrat. Distància de Recorregut conservada; reajust amb fonts i canvi de mida. Sense publicar.


### 2026-12-16 · Bocadillo Joc més separat (local)
Desplaçat Joc 20 px cap a la dreta, conservant Recorregut. Sense publicar.


### 2026-12-16 · Bocadillo Recorregut més proper (local)
Acostat Recorregut 12 px al retrat sense modificar la posició de Joc. Sense publicar.


### 2026-12-16 · Marges del joc alineats amb la cabecera (local)
Títol i contingut exterior inferior dels jocs amb el mateix marge lateral que la cabecera: 4vw en escriptori i 16px en mòbil. Sense publicar.

### 2026-12-16 · Pausa als controls inferiors
- Es mou el botó Pausa al costat de Saltar i Reiniciar, tant en escriptori com en mòbil. Es manté el mateix control de pausa del joc. Canvi local.

### 2026-12-16 · So de salt
- So breu i suau en cada salt real, als dos modes i a la pràctica, amb teclat o toc. Àudio generat localment sense fitxers externs; no sona en prémer mentre el personatge ja és a l’aire. Canvi local.

### 2026-12-16 · Àudio arcade del joc
- Salt amb to ascendent de videojoc clàssic, melodia original discreta i efecte greu diferent en fallar. La música només sona durant la partida i s’atura en pausa, en fallar, en acabar o en ocultar la pestanya. Sense recursos externs. Canvi local.

### 2026-12-16 · Marc del joc alineat amb la capçalera
- El marc del joc deixa el mateix marge lateral que la capçalera i els textos: 4vw en escriptori i 16px en mòbil. Es manté l’alçada disponible i els controls a fora. Canvi local.

### 2026-12-16 · Música diferenciada per mode
- Melodia àgil sense lesió i una altra més pausada durant la recuperació, amb notes i baixos diferents. A la pràctica només queda l’efecte de salt, sense música ni efecte de xoc. Canvi local.

### 2026-12-16 · Prova del retrat com a personatge
- El joc utilitza el mateix retrat 3D pixelat, en petit, amb cama vermella al mode lesió. Es conserva la física per poder valorar la prova visual. Melodia de lesió més dinàmica, amb més notes i ritme més àgil. Canvi local.

### 2026-12-16 · Retorn al personatge original del joc
- Es desfà la prova del retrat 3D petit i es recupera el personatge original, groc sense lesió i vermell amb lesió. Es mantenen la música i els efectes de so. Canvi local.

### 2026-12-16 · Benvinguda al recorregut
- Pantalla introductòria en català abans del primer accés al recorregut, tant des de portada com des del joc. Explica les accions i com avançar. En començar es recorda en aquest navegador i no es repeteix en tornar del joc. Diàleg accessible amb focus al recorregut en continuar. Canvi local.

### 2026-12-16 · Preparació de la publicació autoritzada
- Actualitzats README, CONTEXT, INSTRUCTIONS i les dues fitxes del loop; SOUL revisat, sense canvis de propòsit. Es manté el registre històric.
- Comprovació en navegador: sintaxi dels quatre controladors, benvinguda al primer accés i omissió posterior, inici i pausa dels dos modes correctes. L’escolta real de l’àudio i la revisió en telèfon físic continuen pendents.
- Publicació sol·licitada explícitament per Ana; sense còpies antigues ni recursos temporals al web.
