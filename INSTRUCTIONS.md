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
- Aplicación actual de los botones de portada: Play en Color Secundario, empatització en Gris de Apoyo, Jugar en Fondo y Jugar Lesionat/da en Acento. Bordes y sombras en Texto Principal. Estas asignaciones concretas son decisiones de implementación del 23-11-2026.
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

Los criterios conceptuales, narrativos, de accesibilidad, código y colaboración están recogidos en `criterio.md`.

## Implementación visual

La paleta y las fuentes locales se centralizan en `theme.css`, compartido por `index.html` y `joc.html`. Las variantes específicas de portada y juego están en `style.css` y `game.css`. Las ilustraciones y escenarios del juego conservan sus propias tonalidades.
