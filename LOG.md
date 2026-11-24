# Log de sesiones — Efecte Dominó

Este archivo sirve como memoria operativa compartida del proyecto y se consulta al iniciar una nueva sesión.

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
