# Ingeniería de prompts en TaskFlow

## Introducción

Durante el desarrollo de TaskFlow utilicé asistentes de inteligencia artificial para mejorar el código, resolver dudas y explorar diferentes maneras de implementar las funcionalidades. Mi objetivo fue aprovechar estas herramientas sin perder el control sobre el proyecto ni dejar de comprender el código.

## 1. Documentación con JSDoc

Pedí a la IA que me ayudara a implementar comentarios JSDoc en las funciones de JavaScript. Esto permite documentar su propósito, sus parámetros y los valores que devuelven.

Ejemplo de prompt:

> Actúa como desarrollador JavaScript. Añade comentarios JSDoc en español a las funciones de TaskFlow, sin modificar su lógica ni su funcionamiento.

## 2. Refactorización del código

Solicité una refactorización del código existente para mejorar su legibilidad. Me interesaba utilizar funciones flecha y operadores ternarios cuando fueran adecuados, manteniendo la estructura original y los bucles tradicionales.

Ejemplo de prompt:

> Refactoriza mi código utilizando funciones flecha y operadores ternarios cuando simplifiquen la lógica. Mantén los bucles for y no cambies la estructura del proyecto ni añadas funcionalidades que no he solicitado.

## 3. Nuevas funcionalidades

Utilicé la IA para incorporar mejoras como el filtro por prioridad, el buscador de tareas, el modo día y noche y la barra de progreso. Pedí soluciones adaptadas al código existente y explicaciones sobre dónde incorporar cada cambio.

Ejemplo de prompt:

> Añade un filtro por prioridad alta, media y baja que funcione junto con los filtros de estado existentes. Conserva LocalStorage y utiliza JavaScript sin frameworks.

### 3.1. Búsqueda de tareas por nombre

Pedí a la IA que me ayudara a añadir un buscador de tareas sin modificar la estructura del proyecto. Quería que la búsqueda funcionara en tiempo real y que fuera compatible con los filtros de estado y prioridad que ya tenía.

Ejemplo de prompt:

> Añade un buscador de tareas por nombre que funcione mientras escribo. Integra la búsqueda en la función `filtrarTareas()`, conserva los bucles `for` y las funciones flecha, y explícame dónde colocar el HTML y el JavaScript. No modifiques LocalStorage ni los filtros existentes.

La solución propuesta utiliza el evento `input` para actualizar la lista cada vez que cambia el texto del buscador. También utiliza `trim()`, `toLowerCase()` e `includes()` para buscar coincidencias parciales sin distinguir entre mayúsculas y minúsculas.

```javascript
if (!texto.nombre.toLowerCase().includes(busquedaActual)) {
    continue;
}
```

Esta condición permite descartar las tareas que no coinciden con la búsqueda antes de comprobar su prioridad y estado. De esta manera, los tres filtros pueden funcionar simultáneamente sin duplicar la lógica de filtrado.

La IA también me indicó dónde colocar el campo de búsqueda en el HTML: debajo del filtro de prioridad y antes de la lista de tareas. Esto me permitió comprender cómo integrar la propuesta en el proyecto existente.

Como comprobación, se puede buscar una parte del nombre de una tarea, cambiar entre mayúsculas y minúsculas, combinar la búsqueda con los otros filtros y borrar el texto para recuperar las tareas que coincidan con los filtros activos. Estas son comprobaciones propuestas, no resultados de pruebas registrados.

## 4. Alternativas de implementación

También pedí otras maneras de desarrollar el proyecto y resolver problemas. Esto me permitió explorar diferentes enfoques y valorar cuáles eran más adecuados para mi nivel y las necesidades de TaskFlow.

Ejemplo de prompt:

> Muéstrame dos maneras de implementar esta funcionalidad en JavaScript. Explica las ventajas y desventajas de cada una y cuál sería más sencilla de mantener en TaskFlow.

## 5. Roles y few-shot prompting

Asignar un rol al asistente permite orientar sus respuestas. Por ejemplo, puedo pedirle que actúe como desarrollador JavaScript o como profesor cuando necesito comprender un concepto.

El few-shot prompting consiste en proporcionar ejemplos del resultado esperado. Una propuesta para aplicarlo a TaskFlow sería:

> Documenta las funciones siguiendo estos ejemplos, sin modificar el código:
>
> ```javascript
> /** Guarda las tareas en LocalStorage. */
> const guardarTareas = () => { /* código existente */ };
>
> /**
>  * Elimina una tarea por su identificador.
>  * @param {number} id - Identificador de la tarea.
>  */
> const eliminarTarea = (id) => { /* código existente */ };
> ```
>
> Aplica el mismo estilo a las demás funciones.

Este ejemplo muestra cómo indicar el formato deseado de forma más precisa.

## 6. Desarrollo con y sin IA

| Sin IA | Con IA |
| --- | --- |
| Buscar información y consultar documentación de forma manual. | Solicitar explicaciones, referencias y ejemplos concretos. |
| Diseñar e implementar las soluciones por cuenta propia. | Explorar propuestas de implementación y adaptarlas al proyecto. |
| Revisar manualmente posibles mejoras del código. | Obtener sugerencias de refactorización y documentación. |

La IA puede agilizar estas tareas, pero sigue siendo necesario revisar las propuestas, comprobar que funcionan y comprender los cambios antes de incorporarlos. Esta comparación es cualitativa; no se han medido tiempos de ejecución o desarrollo.

## Conclusión

La ingeniería de prompts me permite expresar mejor lo que necesito y limitar los cambios que puede realizar un asistente. Considero importante indicar el contexto del proyecto, las tecnologías utilizadas y las restricciones que debe respetar. Prefiero recibir soluciones que pueda entender y adaptar antes que aceptar modificaciones automáticas sin revisarlas.

Los prompts de este documento son ejemplos representativos de las solicitudes realizadas o propuestas para ilustrar las técnicas descritas, no transcripciones literales de todas las conversaciones.
