# TaskFlow

TaskFlow es una aplicación web de gestión de tareas que permite organizar actividades diarias y visualizar el progreso de forma sencilla. Está desarrollada con JavaScript puro y Tailwind CSS.

## Funcionalidades

- Añadir, completar y eliminar tareas.
- Filtrar tareas: todas, pendientes y completadas.
- Visualizar el número total de tareas, pendientes y completadas.
- Guardar las tareas localmente mediante LocalStorage.
- Diseño responsive para ordenadores y dispositivos móviles.

## Tecnologías utilizadas

- HTML5
- JavaScript (Vanilla JS)
- Tailwind CSS 4
- LocalStorage
- Node.js y npm para la compilación de estilos
- Git y GitHub

## Instalación y ejecución

### Requisitos

Tener Node.js y npm instalados.

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd <CARPETA_DEL_REPOSITORIO>
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Compilar Tailwind CSS

```bash
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

El compilador generará `output.css` y actualizará los estilos automáticamente cuando se modifiquen las clases de Tailwind.

### 4. Abrir la aplicación

Abre `index.html` en el navegador o utiliza Live Server. No es necesario configurar un servidor backend.

Para detener el compilador, pulsa `Ctrl + C` en la terminal.

## Compilación para producción

```bash
npx @tailwindcss/cli -i ./input.css -o ./output.css --minify
```

## Estructura del proyecto

```text
TaskFlow/
├── index.html        # Estructura de la aplicación
├── main.js           # Lógica y gestión de tareas
├── input.css         # Entrada de Tailwind CSS
├── output.css        # Estilos generados automáticamente
├── package.json      # Configuración y dependencias
├── package-lock.json # Versiones exactas de dependencias
├── .gitignore        # Archivos excluidos de Git
└── README.md         # Documentación del proyecto
```

La carpeta `node_modules/` se genera al instalar las dependencias y no debe subirse al repositorio.

## Almacenamiento de datos

Las tareas se almacenan en LocalStorage, lo que permite conservarlas al recargar la página. Los datos permanecen en el navegador y no se sincronizan entre dispositivos.

## Objetivos del proyecto

- Practicar la manipulación del DOM y la gestión de eventos.
- Trabajar con arrays, objetos y almacenamiento local en JavaScript.
- Aplicar diseño responsive mediante Tailwind CSS.
- Familiarizarse con npm y el control de versiones con Git.

## Posibles mejoras futuras

- Edición de tareas existentes.
- Fechas límite y niveles de prioridad.
- Categorías de tareas.
- Integración con una API REST y una base de datos.

---

Proyecto desarrollado con fines de aprendizaje y práctica de desarrollo web.
