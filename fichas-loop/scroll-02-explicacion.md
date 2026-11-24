# Ficha del loop · Scroll 2 · Explicación del proyecto

## Identificación

Proyecto Efecte Dominó, de Ana Gahete Aguilar. Scroll trabajado el 24 de noviembre de 2026. Ficha redactada el mismo día.

La pantalla corresponde a la sección `#sobre-el-projecte` de `index.html`. Se utiliza una estructura de objetivo, propuesta, prueba, observaciones, ajustes y resultado para documentar el proceso realizado.

## Objetivo

Explicar el origen personal del proyecto y el propósito de generar empatía hacia las dificultades de una recuperación. El apartado debe relacionar el minijuego con la movilidad, las rutinas, el descanso y la autonomía, y presentar las diferencias entre los dos niveles previstos.

## Propuesta inicial

Se diseñó una composición con el encabezado «Una lesió pot canviar molt més que el moviment.», texto explicativo y un panel amarillo. En escritorio, el texto y el panel forman dos columnas. En pantallas pequeñas se apilan en una columna.

El texto se redactó en catalán a partir del contexto y el propósito facilitados por Ana. El panel resume Abans de la lesió y Durant la recuperació y destaca el mensaje «El repte és el mateix. Les condicions, no.».

## Prueba y observaciones

- Se comprobó en navegador la vista de 522 px de ancho. El contenido se organizó en una columna y el ancho de la página coincidió con el de la ventana, sin desbordamiento horizontal en esa prueba.
- Se activó el botón «La pregunta que ho va iniciar» y se verificó que la pregunta aparecía y que `aria-expanded` cambiaba a `true`.
- Ana pidió una flecha en la parte superior para regresar a la portada. Después solicitó que acompañara el desplazamiento al bajar.
- En una captura del apartado, Ana señaló el texto de autoría y pidió sustituirlo por «Ana Gahete / Web».

## Ajustes realizados

Se conservó la pregunta de investigación como contenido desplegable para permitir ampliar la explicación. Se añadió la flecha superior con el mismo tratamiento circular que la de la portada y un enlace al primer scroll.

La flecha de regreso se configuró con posición sticky para que permanezca visible durante el desplazamiento por el apartado. También se sustituyó la firma por «Ana Gahete / Web».

Se aplicaron los colores y las tipografías del proyecto. El panel amarillo y su borde oscuro agrupan el mensaje central y la descripción de los niveles. La atribución utiliza Lexend Zetta y los textos de lectura utilizan Inria Sans.

## Resultado y aprendizaje

El segundo scroll presenta el origen del proyecto, la propuesta del juego y la reflexión que se quiere provocar. La navegación hacia la portada se incorporó a partir de las indicaciones de Ana.

La revisión permitió ajustar la navegación y la atribución. La redacción y la composición siguen abiertas a su valoración. Los niveles se explican como propuesta del proyecto, mientras sus accesos públicos muestran actualmente «en procés».

La evaluación recogida corresponde a la revisión de la autora y a comprobaciones técnicas de la interfaz. La comprensión del contenido por parte de otras personas queda pendiente de una prueba con participantes.

## Evidencias y siguiente vuelta

La implementación está en `index.html`, `style.css`, `script.js` y `theme.css`. El origen y el propósito se recogen en `CONTEXT.md` y `SOUL.md`. El historial se conserva en `log.md` y los comentarios de Ana están en el chat de trabajo.

La siguiente vuelta debe revisar si la extensión de los textos resulta adecuada, comprobar la flecha durante el desplazamiento en dispositivos reales y preguntar a participantes qué han entendido del proyecto después de leer el apartado.
