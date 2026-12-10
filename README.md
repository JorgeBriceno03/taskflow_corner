# TaskFlow

TaskFlow es una aplicación web de gestión de tareas que permite organizar actividades diarias, establecer prioridades y visualizar el progreso de forma sencilla.

Está desarrollada con JavaScript puro y Tailwind CSS en el frontend, y Node.js con Express en el backend. Ambos componentes se comunican mediante una API REST utilizando peticiones HTTP asíncronas.

## Funcionalidades

- Crear, completar, desmarcar y eliminar tareas.
- Asignar prioridades: alta, media y baja.
- Filtrar tareas por estado y prioridad.
- Buscar tareas por nombre.
- Visualizar el número total de tareas, pendientes y completadas.
- Visualizar el porcentaje de tareas completadas mediante una barra de progreso.
- Cambiar entre modo día y modo noche.
- Comunicación con el backend mediante una API REST.
- Gestión de estados de carga y errores de conexión.
- Validación de datos en el frontend y el backend.
- Diseño responsive para ordenadores y dispositivos móviles.

## Tecnologías utilizadas

### Frontend

- HTML5.
- JavaScript (Vanilla JS).
- Tailwind CSS 4.
- Fetch API.
- ES Modules.
- Promesas y async/await.

### Backend

- Node.js.
- Express.js.
- CORS.
- Dotenv.
- Nodemon.
- CommonJS.
- API REST.

### Herramientas de desarrollo

- npm.
- Git y GitHub.
- Postman.
- Vercel.

## Arquitectura del proyecto

TaskFlow utiliza una arquitectura cliente-servidor, separando las responsabilidades del frontend y del backend.

```text
Frontend
    │
    ├── index.html
    ├── main.js
    └── client.js
          │
          │ HTTP / JSON
          ▼
Backend Express
    │
    ├── Routes
    ├── Controllers
    ├── Services
    └── Almacenamiento en memoria
```

### Frontend

- **index.html:** estructura e interfaz de usuario.
- **main.js:** gestión de eventos, manipulación del DOM, filtros y estadísticas.
- **client.js:** comunicación asíncrona con la API REST mediante Fetch API.
- **input.css:** configuración y estilos de entrada de Tailwind CSS.
- **output.css:** estilos generados por Tailwind CSS.

### Backend

- **Routes:** definición de los endpoints de la API.
- **Controllers:** recepción de peticiones HTTP, validación de datos y generación de respuestas.
- **Services:** lógica de negocio y gestión de tareas.
- **Config:** configuración de las variables de entorno.
- **Middleware:** gestión de CORS, procesamiento de JSON y manejo global de excepciones.

Esta separación facilita el mantenimiento, la escalabilidad y la reutilización del código.

## Instalación y ejecución

### Requisitos previos

Tener instaladas las siguientes herramientas:

- Node.js.
- npm.
- Git.

Se recomienda utilizar una versión LTS de Node.js.

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd fundamentos
```

### 2. Instalar las dependencias del frontend

Desde la raíz del proyecto:

```bash
npm install
```

### 3. Instalar las dependencias del backend

```bash
cd backend
npm install
```

### 4. Configurar las variables de entorno

Dentro de la carpeta `backend`, crear un archivo `.env` utilizando como referencia el archivo `.env.example`.

```bash
cp .env.example .env
```

El archivo `.env` debe contener la siguiente configuración:

```env
PORT=3000
```

El archivo `.env` no debe subirse al repositorio.

### 5. Iniciar el backend

Desde la carpeta `backend`, ejecutar:

```bash
npm run dev
```

Este comando utiliza Nodemon para reiniciar automáticamente el servidor cuando se modifica algún archivo del backend.

El servidor estará disponible en:

```text
http://localhost:3000
```

También es posible ejecutar el servidor sin Nodemon:

```bash
npm start
```

Para comprobar que el backend funciona correctamente, acceder a:

```text
http://localhost:3000/
```

Respuesta esperada:

```json
{
    "mensaje": "API TaskFlow funcionando"
}
```

### 6. Compilar Tailwind CSS

Abrir una segunda terminal desde la raíz del proyecto y ejecutar:

```bash
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

Este comando genera el archivo `output.css` y actualiza automáticamente los estilos cuando se realizan cambios.

### 7. Configurar la URL de la API

En el archivo `src/api/client.js`, comprobar que la URL apunta al backend local:

```javascript
const API_URL = "http://localhost:3000/api";
```

### 8. Iniciar el frontend

Abrir una tercera terminal desde la raíz del proyecto y ejecutar:

```bash
npx serve . -l 5500
```

Acceder a la aplicación desde el navegador:

```text
http://localhost:5500
```

También es posible utilizar la extensión Live Server de Visual Studio Code.

No se recomienda abrir directamente el archivo `index.html`, ya que la aplicación utiliza módulos JavaScript y debe ejecutarse mediante un servidor HTTP.

### Resumen de ejecución

| Terminal | Directorio | Comando |
|---|---|---|
| 1 | backend | `npm run dev` |
| 2 | Raíz del proyecto | `npx @tailwindcss/cli -i ./input.css -o ./output.css --watch` |
| 3 | Raíz del proyecto | `npx serve . -l 5500` |

Para detener cualquiera de los procesos, pulsar `Ctrl + C` en su terminal correspondiente.

## Scripts de npm

### Backend

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias del backend. |
| `npm run dev` | Inicia el servidor en modo desarrollo con Nodemon. |
| `npm start` | Inicia el servidor utilizando Node.js. |

### Frontend

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias del frontend. |
| `npx serve . -l 5500` | Inicia un servidor HTTP para ejecutar la aplicación. |
| `npx @tailwindcss/cli -i ./input.css -o ./output.css --watch` | Compila los estilos en modo desarrollo. |

## API REST

La API permite gestionar las tareas mediante los siguientes endpoints.

URL base en desarrollo:

```text
http://localhost:3000/api
```

### Endpoints

| Método | Endpoint | Descripción | Respuesta |
|---|---|---|---|
| GET | `/` | Comprobar el estado del servidor. | 200 |
| GET | `/api` | Obtener todas las tareas. | 200 |
| POST | `/api` | Crear una nueva tarea. | 201 |
| PATCH | `/api/:id` | Cambiar el estado de una tarea. | 200 |
| DELETE | `/api/:id` | Eliminar una tarea. | 204 |

### Modelo de datos

Cada tarea contiene la siguiente estructura:

```json
{
    "id": 1,
    "nombre": "Aprender Express",
    "prioridad": "alta",
    "completada": false
}
```

| Propiedad | Tipo | Descripción |
|---|---|---|
| id | Number | Identificador único generado por el backend. |
| nombre | String | Nombre de la tarea. |
| prioridad | String | Alta, media o baja, almacenada en minúsculas. |
| completada | Boolean | Estado de la tarea. |

### Obtener todas las tareas

```http
GET /api
```

Respuesta:

```json
[
    {
        "id": 1,
        "nombre": "Aprender Express",
        "prioridad": "alta",
        "completada": false
    }
]
```

### Crear una tarea

```http
POST /api
Content-Type: application/json
```

Cuerpo de la petición:

```json
{
    "nombre": "Aprender Express",
    "prioridad": "alta"
}
```

Respuesta HTTP 201:

```json
{
    "id": 1,
    "nombre": "Aprender Express",
    "prioridad": "alta",
    "completada": false
}
```

El identificador y el estado inicial de la tarea son generados automáticamente por el backend.

### Completar o desmarcar una tarea

```http
PATCH /api/1
```

Respuesta HTTP 200:

```json
{
    "id": 1,
    "nombre": "Aprender Express",
    "prioridad": "alta",
    "completada": true
}
```

### Eliminar una tarea

```http
DELETE /api/1
```

Respuesta HTTP 204 No Content.

## Gestión de errores

El backend dispone de un middleware global encargado de capturar y gestionar las excepciones producidas durante la ejecución de la aplicación.

Los controladores utilizan `async/await` y bloques `try/catch` para gestionar las operaciones asíncronas y trasladar las excepciones mediante `next(error)`.

### Códigos de estado HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación realizada correctamente. |
| 201 | Created | Tarea creada correctamente. |
| 204 | No Content | Tarea eliminada correctamente. |
| 400 | Bad Request | Datos enviados incorrectos. |
| 404 | Not Found | Tarea no encontrada. |
| 500 | Internal Server Error | Error inesperado del servidor. |

Ejemplo de respuesta cuando una tarea no existe:

```json
{
    "mensaje": "Tarea no encontrada"
}
```

Ejemplo de respuesta ante un error interno:

```json
{
    "mensaje": "Error interno del servidor"
}
```

Los detalles técnicos de las excepciones internas se registran en la consola del servidor y no se exponen al cliente.

## Comunicación asíncrona

La comunicación entre el frontend y el backend se realiza mediante Fetch API, utilizando promesas y `async/await`.

El archivo `client.js` centraliza las peticiones HTTP, evitando mezclar la lógica de comunicación con la manipulación del DOM.

Las principales funciones son:

- `obtenerTareasAPI()`
- `crearTareaAPI()`
- `completarTareaAPI()`
- `eliminarTareaAPI()`

El frontend gestiona los siguientes estados:

- **Carga:** indica que existe una petición en curso.
- **Éxito:** actualiza la lista de tareas y las estadísticas.
- **Error:** muestra un mensaje cuando una operación no puede completarse.

Los filtros y las búsquedas se realizan sobre las tareas cargadas en memoria en el frontend, evitando peticiones HTTP innecesarias.

## Almacenamiento de datos

En la primera versión del proyecto, las tareas se almacenaban mediante LocalStorage.

En la versión actual, LocalStorage ha sido sustituido por una API REST que centraliza la gestión de tareas en el backend.

Las tareas se almacenan temporalmente en un array en memoria del servidor.

Esto implica que:

- Las tareas se mantienen al recargar el navegador mientras el servidor conserva su estado.
- El backend es el responsable de generar los identificadores.
- Los clientes que consultan la misma instancia del servidor pueden acceder a las mismas tareas.
- Los datos se pierden al reiniciar el servidor.
- No existe persistencia permanente mediante una base de datos.

En entornos serverless como Vercel, tampoco se garantiza que el estado en memoria se conserve entre peticiones.

## Pruebas de la API

La API puede probarse mediante Postman para verificar el funcionamiento de los endpoints y las validaciones del backend.

Las principales pruebas incluyen:

- Obtener todas las tareas.
- Crear una tarea con datos válidos.
- Crear una tarea sin nombre.
- Crear una tarea con una prioridad incorrecta.
- Completar y desmarcar tareas.
- Eliminar una tarea existente.
- Eliminar una tarea inexistente.
- Enviar identificadores incorrectos.
- Comprobar la gestión de errores internos.

También se pueden comprobar las peticiones HTTP desde la pestaña Network de las herramientas de desarrollador del navegador.

## Compilación para producción

Para generar una versión optimizada de los estilos de Tailwind CSS:

```bash
npx @tailwindcss/cli -i ./input.css -o ./output.css --minify
```

## Despliegue en Vercel

El backend está preparado para desplegarse en Vercel.

### Configuración del proyecto

| Configuración | Valor |
|---|---|
| Framework | Express |
| Root Directory | `backend` |
| Variable de entorno | `PORT=3000` |

Una vez desplegado el backend, se debe modificar la constante `API_URL` del archivo `src/api/client.js` para utilizar el dominio asignado por Vercel.

```javascript
const API_URL = "https://<DOMINIO_DEL_BACKEND>.vercel.app/api";
```

De esta manera, el frontend puede comunicarse con el backend remoto sin necesidad de ejecutar el servidor localmente.

## Estructura del proyecto

```text
fundamentos/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   └── controller.js
│   │   ├── routes/
│   │   │   └── routes.js
│   │   ├── services/
│   │   │   └── service.js
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
├── docs/
├── src/
│   └── api/
│       └── client.js
├── index.html
├── main.js
├── input.css
├── output.css
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

Las carpetas `node_modules/` se generan automáticamente al instalar las dependencias y no deben subirse al repositorio.

## Fases de desarrollo

### Fase A — Infraestructura del backend

- Configuración de Node.js y Express.
- Instalación de dependencias.
- Configuración de variables de entorno.
- Configuración de Nodemon.
- Configuración de CORS.

### Fase B — Arquitectura y lógica de negocio

- Separación de rutas, controladores y servicios.
- Creación de endpoints REST.
- Implementación de operaciones CRUD parciales.
- Validación de datos.
- Implementación de funciones asíncronas.

### Fase C — Robustez y pruebas

- Implementación del middleware global de errores.
- Gestión de excepciones.
- Uso de códigos de estado HTTP.
- Pruebas de integración mediante Postman.

### Fase D — Integración frontend y backend

- Eliminación de LocalStorage como almacenamiento de tareas.
- Implementación de un cliente HTTP mediante Fetch API.
- Comunicación asíncrona mediante async/await.
- Gestión de estados de carga, éxito y error.
- Integración de la API con la interfaz de usuario.

## Objetivos del proyecto

- Practicar la manipulación del DOM y la gestión de eventos.
- Comprender el funcionamiento de una arquitectura cliente-servidor.
- Desarrollar una API REST utilizando Node.js y Express.
- Aplicar una arquitectura por capas.
- Trabajar con promesas y programación asíncrona.
- Implementar validaciones y gestión global de excepciones.
- Realizar pruebas de integración mediante Postman.
- Aplicar diseño responsive mediante Tailwind CSS.
- Familiarizarse con npm y el control de versiones con Git.
- Aprender a desplegar aplicaciones web en entornos de producción.

## Posibles mejoras futuras

- Integración con una base de datos PostgreSQL o MongoDB.
- Registro y autenticación de usuarios.
- Autorización mediante JWT.
- Edición de tareas existentes.
- Fechas límite y recordatorios.
- Categorías de tareas.
- Paginación y filtrado desde el backend.
- Documentación de la API mediante Swagger y OpenAPI.
- Monitorización de errores mediante Sentry.
- Pruebas unitarias y de integración automatizadas.
- Integración y despliegue continuo (CI/CD).

---

Proyecto desarrollado con fines de aprendizaje y práctica de desarrollo web Full Stack.
