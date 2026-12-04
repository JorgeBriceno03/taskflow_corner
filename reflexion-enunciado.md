# Reflexión: la solución frente al enunciado

La solución cubre el problema. TaskFlow crea, completa, elimina y filtra tareas, las guarda en `localStorage`, muestra total, pendientes y completadas, y el layout cambia entre móvil y escritorio. Para los pasos 2, 3 y 4 es una entrega válida. Los huecos están en las plantillas HTML, en la accesibilidad y en el paso 5.

## Cómo encaja con el enunciado

**1. Entorno.** El repositorio, el README y el flujo de ramas están. Hay `main`, `dev_ia` y `version_css`, y el README explica instalación, tecnologías y estructura. El enunciado pedía un repositorio privado. `taskflow_corner` es público. Colaboradores y la configuración de Git no se ven en el código.

**2. HTML.** La estructura semántica está: `header`, `main`, `aside`, `form`, `label` y `nav`. El panel de progreso es el `aside`. Cada tarea tiene un `id` con `Date.now()`. No hay un `<template>` en el HTML. Las filas se construyen en JavaScript con `createElement`. El renderizado dinámico del paso 4 se cumple. La plantilla HTML del paso 2, no.

**3. CSS y responsive.** Flexbox, los cortes `sm` y `md`, y el hover y el focus del botón «Añadir tarea» están, ya en Tailwind. El paso intermedio de variables CSS no quedó: `input.css` solo importa Tailwind y los colores (`#222`, `#f0ffff`, `#f9f9f9`) van sueltos en las clases. En Tailwind eso se haría con `@theme`. El botón de añadir sí tiene transición. Los botones de filtrar y de cada tarea tienen estado `:active`, y no tienen `:hover` ni `:focus-visible`.

**4. Lógica.** Este paso está resuelto. El objeto es `{ id, nombre, completada }`. `loadTareas` pinta la lista, `guardarTareas` escribe en `localStorage`, los tres filtros funcionan y las estadísticas se recalculan en cada cambio. Usar `textContent` para el nombre es la decisión correcta: lo que escribe la persona no se interpreta como HTML.

**5. Despliegue, accesibilidad y extras.** El README final está. El teclado funciona en el formulario y en los botones porque son elementos nativos. `aria` está a medias: el botón de añadir y el `aside` tienen nombre, y los filtros declaran `aria-pressed`, pero ese valor no se actualiza al pulsar. El botón de borrar solo dice «X». No hay despliegue en Vercel en el repositorio, ni prioridades, ni arrastrar y soltar. La animación del botón de añadir es el único extra, y es pequeño.

## Lo que falla respecto a «funcionar correctamente»

El filtro hace su trabajo en los datos y no en la pantalla. Tras el primer clic no se distingue cuál está activo, porque `aria-pressed` se queda en el valor inicial y no hay estilo para el botón pulsado.

Completar una tarea añade la clase `tarea_completada` y ninguna regla la usa. Solo cambia el texto del botón.

El mensaje vacío siempre dice que no hay tareas, también cuando el filtro no devuelve filas y la lista sí tiene.

`JSON.parse` al arrancar no tiene `try/catch`. Si `localStorage` tiene un valor roto, el script se corta antes de pintar.

El `minlength="3"` se comprueba antes del `trim()`. Un texto como ` a ` pasa la validación del navegador y se guarda más corto.

Nada de eso impide usar la aplicación en el caso normal. Sí deja el enunciado a medias en filtro visible, estado completado y robustez al recargar.

## Qué me parece la forma de resolverlo

La forma encaja con el objetivo de aprendizaje. Un array como fuente de verdad, redibujar el `ul` entero y guardar después de cada cambio es el modelo adecuado para esta práctica. No hace falta React ni una API para cumplir el enunciado.

Dejaría los bucles `for` si el objetivo era practicarlos. El README dice eso. Pasarlos a `filter` y `find` sería más corto, no más correcto.

Lo que separaría, cuando toque el paso 5 en serio, es la regla de la tarea y el dibujo del DOM. Hoy las dos viven en `loadTareas`. Un `<template>` en el HTML cerraría el punto 2 y dejaría la fila escrita donde el enunciado la pedía.
