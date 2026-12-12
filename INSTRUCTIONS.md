# Instrucciones del proyecto

## Paleta principal

Paleta confirmada por Ana Gahete el 23-11-2026 a partir de cinco capturas de estilos de color de Figma. Todos los estilos están definidos con una opacidad del 100 %.

| Estilo | Código HEX | Uso |
| --- | --- | --- |
| Fondo | `#F3F0EA` | Fondo general de la interfaz. |
| Texto Principal | `#111111` | Texto principal de la interfaz. |
| Acento | `#D51E29` | Acentos visuales y elementos destacados. |
| Color Secundario | `#F4D900` | Color secundario de la interfaz. |
| Gris de Apoyo | `#D9D6D2` | Superficies y elementos de apoyo. |

## Aplicación de la paleta

- Respetar los códigos HEX y los nombres confirmados en las capturas.
- Usar estos cinco estilos como base cromática para las próximas decisiones de interfaz.
- Aplicación actual de los botones de portada: Play en Color Secundario, Jugar en Fondo y Jugar Lesionat/da en Acento. Bordes y sombras en Texto Principal. Estas asignaciones concretas se aplicaron durante el desarrollo. El botón empatització se retiró el 24-11-2026.
- Comprobar la legibilidad y el contraste de las combinaciones elegidas.

## Tipografías

Estilos confirmados por Ana Gahete el 23-11-2026 a partir de cinco capturas de estilos de texto de Figma. El espacio entre letras es del 0 % en todos los estilos.

| Estilo | Familia | Variante | Tamaño de referencia | Altura de línea | Espacio entre letras |
| --- | --- | --- | --- | --- | --- |
| H1 | Krona One | Regular | 72 px | Automático | 0 % |
| H2 | Inria Sans | Bold Italic | 40 px | Automático | 0 % |
| Cuerpo | Inria Sans | Regular | 20 px | 150 % | 0 % |
| Etiqueta | Inria Sans | Light | 16 px | Automático | 0 % |
| CAPS I PEUS DE PÀG | Lexend Zetta | Black | 20 px | Automático | 0 % |

### Aplicación de las tipografías

- Usar los estilos H1 y H2 para sus niveles de encabezado, Cuerpo para texto corriente y Etiqueta para etiquetas.
- Aplicar el estilo CAPS I PEUS DE PÀG a cabeceras y pies de página.
- Mantener las variantes especificadas, incluida la cursiva de H2.
- El interlineado de Cuerpo equivale a 30 px con el tamaño de referencia de 20 px.
- Conservar el interlineado automático de los demás estilos como referencia de Figma. Su equivalencia en CSS se comprobará al implementar las fuentes.
- Los tamaños documentados corresponden a las capturas. La adaptación a pantallas pequeñas se concretará al aplicarlos a la web.
- Los botones usan Inria Sans Regular a 20 px, con interlineado del 150 % y espacio entre letras del 0 %, como decisión de implementación del 23-11-2026. Los tamaños de títulos y de cabeceras y pies se adaptan a pantallas pequeñas.

## Criterios complementarios

Los criterios de trabajo se recogen a continuación. El propósito, los valores y el tono están definidos en `SOUL.md` y la propuesta actual en `CONTEXT.md`.

## Implementación visual

La paleta y las fuentes locales se centralizan en `theme.css`, compartido por `index.html` y `en-proces.html`. Los estilos de portada y del segundo scroll están en `style.css`. La ilustración de rehabilitación conserva sus propias tonalidades.

## Fidelidad conceptual

- Tomar como base las siete pantallas de investigación de Figma compartidas el 17-11-2026, documentadas en `CONTEXT.md`.
- Tratar el efecto dominó como una **metáfora de conexiones posibles**, nunca como demostración de una cadena causal.
- **No confundir correlación con causalidad.** Identificar patrones y acompañarlos con vivencias, límites y contexto.
- Mantener como cuatro ejes: mobilitat, descans, ús digital y rutines.
- Mantener los textos y denominaciones originales en catalán; conversar en español cuando corresponda.
- No inventar cifras personales, registros de salud o resultados de investigación. Cuando falten, usar marcadores explícitos o contenido simulado claramente identificado.

## Accesibilidad y código

- Priorizar legibilidad, buen contraste, navegación con teclado, HTML semántico y diseño adaptable a móvil.
- Preferir CSS organizado y JavaScript sencillo cuando sea suficiente.
- Comprobar interacciones y cambios antes de considerarlos terminados.
- Evitar servicios, dependencias o autenticación sin necesidad justificada.
- No guardar secretos, contraseñas, tokens ni datos privados en el repositorio público.

## Colaboración y continuidad

- Al iniciar el trabajo, leer `SOUL.md`, `CONTEXT.md`, `INSTRUCTIONS.md` y `LOG.md`.
- Separar observaciones verificadas, propuestas y decisiones confirmadas.
- Registrar cambios, decisiones y pendientes en `LOG.md` al cierre de sesiones con acceso a GitHub.
- No sustituir las definiciones de la investigación por interpretaciones propias sin acordarlo.

## Narrativa y experiencia

- Priorizar la propuesta actual de minijuego, los dos niveles y la comparación de resultados definidos en `CONTEXT.md`.
- Favorecer experiencias visuales claras y una lectura accesible de los resultados.
- Comparar los recorridos con el contexto necesario y explicar el sentido simbólico de las mecánicas.
- Tomar ideas de los referentes documentados y desarrollar una identidad propia.
- Seguir el procedimiento de continuidad de `.agents/skills/continuidad-elisava/SKILL.md` al retomar o cerrar una sesión.


### 2026-12-09 — Nueva dirección tipográfica
Ana solicita cambiar las tipografías a un estilo Arial Black. La web activa usa ahora Arial Black con peso 900 y respaldo Arial sans-serif en título, frase y controles. Sustituye la elección anterior de Krona One e Inria Sans para estas pantallas. La animación de piezas obtiene la fuente del estilo calculado, por lo que también forma las letras con la nueva tipografía. Cambios locales, sin GitHub.


### 2026-12-09 — Viento rápido, segunda pantalla cerrada y título condensado
Viento adelantado a 600 ms, impacto a 1.050 ms y propagación de caída cada 45 ms. Los fragmentos bajan durante el desplazamiento y forman el título. Al completar la bajada, la introducción sale del flujo de la página: no se puede volver subiendo; recargar restaura la primera pantalla. Ajustadas las coordenadas del lienzo para mantener la continuidad visual al retirar el primer scroll. Figura situada a la izquierda. Título en Anton mayúscula, una alternativa libre de aspecto alto, grueso y condensado próxima a la referencia Druk, almacenada con su licencia OFL en assets; frase y controles conservan Arial Black. Se mantiene #F3F0EA. Verificados viento temprano, piezas en tránsito, bloqueo físico por altura de página, figura izquierda, fuente cargada y ajuste móvil sin solapamiento visible ni desbordamiento. Cambios exclusivamente locales, sin GitHub.

### 2026-12-12 — Sistema visual vigente
La interfaz actual usa Anton para títulos y marca, y Jost para textos y controles; Jost 200 para el subtítulo de portada. Estas elecciones sustituyen los estilos tipográficos iniciales en las pantallas rediseñadas. Se conserva la paleta de cinco colores. Las páginas activas son index.html, experiencia.html y joc.html; en-proces.html mantiene compatibilidad mediante redirección. Ana autoriza publicar esta versión local en GitHub.

### 2026-12-12 — Recursos activos tras la limpieza
La página provisional en-proces.html se elimina al no tener enlaces internos activos. retrat.js contiene tanto el modelo como su dibujo y se comparte entre index.html y experiencia.html. Los únicos recursos de assets son Anton, Jost y sus licencias. Evitar volver a añadir archivos de versiones antiguas que no utilice la web actual.
