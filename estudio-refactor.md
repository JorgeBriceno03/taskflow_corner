# Estudio de refactor de TaskFlow

Rama `dev_ia`, commit `202149d`. Solo lectura: `index.html`, `main.js`, `input.css`, `package.json` y `README`. Ningún archivo del repositorio se ha modificado para este estudio.

| | |
|---|---|
| Cambios que sí merecen la pena | 6 |
| Dejar como están | 3 |
| Líneas en `main.js` | 234 |
| Archivo con toda la lógica | 1 |

**Criterio.** El proyecto es una app de aprendizaje en JavaScript puro. La recomendación es separar datos y pantalla, y corregir estados que hoy no se ven. No hace falta un framework.

## Qué cambiar primero

| Tema | Dónde | Por qué | Otra forma |
|---|---|---|---|
| Filtro activo invisible | `main.js`, bucle de `data-filter` | El clic cambia `filtroActual`, pero `aria-pressed` se queda en el valor inicial y no hay estilo para el botón pulsado. | Sincronizar `aria-pressed` en el mismo clic, o usar un grupo de radios. |
| Tarea completada sin estilo | `main.js` añade `tarea_completada` | La clase se pone en el `li` y ninguna regla de Tailwind la usa. Completar solo cambia el texto del botón. | Estilo por aria o por clase en `input.css`. El texto del botón puede quedarse. |
| Mensaje vacío único | `index.html` `#msg_vacio` | Si hay tareas y el filtro no devuelve ninguna, el texto sigue diciendo que no tienes ninguna tarea. | Tres textos según el filtro, o un solo párrafo que se rellena en `loadTareas`. |
| `localStorage` sin defensa | `JSON.parse` al arrancar | Un valor corrupto tumba todo el script antes de pintar la lista. | `try/catch` y lista vacía. Más adelante, objeto con `version` e `items`. |
| Lógica y DOM juntos | `main.js` entero | Añadir, filtrar, borrar, guardar y pintar pasan por las mismas funciones. Editar o una API obligarían a reescribir `loadTareas`. | Funciones puras de tareas y un único render. Módulos solo cuando crezca. |
| Clases largas en el HTML | `ul#lista` e `input.css` | El aspecto de cada fila vive en un selector enorme. Un cambio visual hay que buscarlo en el HTML. | Tokens en `@theme` y pocas clases de componente. Dejar utilidades sueltas en el layout. |

## Detalle y alternativas

### Estado y render

Hoy cada cambio hace `innerHTML = ""` y vuelve a crear todos los `li`. Eso es un buen modelo: la lista en memoria es la única fuente de verdad.

Extraer la creación de la fila. Mantener el redibujado completo. La delegación de eventos en el `ul` es la alternativa cuando haya edición, fechas o muchas filas: un solo listener y `data-id`.

### Bucles y arrays

Los `for` de filtrar, completar y borrar son correctos y encajan con el objetivo del README de practicar arrays.

La otra forma es `filter`, `find` y `map`, y completar con `completada = !completada`. Más corto y menos riesgo con `splice`. No es un defecto dejar los `for`.

### Validación del nombre

El input exige `minlength` 3 y luego el submit recorta espacios. Un valor como « a » pasa la validación del navegador y se guarda más corto. Conviene recortar antes de aceptar, o volver a comprobar la longitud ya recortada.

### Botón de borrar

El botón solo dice «X». En lector de pantalla no se entiende qué borra. Un `aria-label` «Eliminar tarea» mantiene el aspecto y nombra la acción. La otra forma es el texto «Eliminar», más claro y más ancho en móvil.

### Herramientas del proyecto

`package.json` se llama `fundamentos`, Tailwind está en `dependencies` y el comando de compilación solo está en el README. Un script `dev` y otro `build` dejan el mismo flujo y se pueden ejecutar con `npm run`. `output.css` puede seguir en Git: así `index.html` abre sin compilar. Ignorarlo exigiría un build en cada clon.

## Qué no cambiaría

| Pieza | Motivo |
|---|---|
| Redibujar la lista entera | Con decenas de tareas es barato y evita que el DOM y el array se desincronicen. |
| `textContent` para el nombre | El texto de la tarea no se interpreta como HTML. `innerHTML` abriría un riesgo innecesario. |
| React, Vue o un backend | El README ya reserva la API para más adelante. Ahora añadiría capas sin cambiar lo que la app sabe hacer. |

Fuente: lectura de `taskflow_corner` en la rama `dev_ia`. 4 dic 2026.
