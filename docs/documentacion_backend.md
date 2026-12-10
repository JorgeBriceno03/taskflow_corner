# Documentación del backend — TaskFlow

## 1. Introducción

TaskFlow utiliza una arquitectura cliente-servidor con un frontend desarrollado en HTML, JavaScript y Tailwind CSS y un backend desarrollado en Node.js y Express. La comunicación se realiza mediante una API REST, peticiones HTTP y datos en formato JSON.

En este documento se analizan cuatro herramientas relacionadas con el consumo, las pruebas, la monitorización y la documentación de APIs: Axios, Postman, Sentry y Swagger.

## 2. Axios

### ¿Qué es?

Axios es una biblioteca de JavaScript basada en promesas que permite realizar peticiones HTTP tanto desde el navegador como desde Node.js.

### ¿Para qué sirve?

- Consumir APIs REST mediante GET, POST, PATCH y DELETE.
- Enviar y recibir datos JSON.
- Configurar cabeceras, tiempos de espera e interceptores.
- Gestionar errores HTTP de forma centralizada.

### Diferencias entre Axios y Fetch API

| Característica | Fetch API | Axios |
|---|---|---|
| Instalación | Integrada en el navegador | Requiere incorporar la biblioteca |
| Respuesta JSON | Se utiliza `response.json()` | Disponible normalmente en `response.data` |
| Errores HTTP 4xx y 5xx | Se comprueba `response.ok` | Rechaza la promesa por defecto |
| Interceptores | No incorporados | Incorporados |
| Async/await | Compatible | Compatible |

### Aplicación en TaskFlow

Actualmente TaskFlow utiliza Fetch API en `src/api/client.js`, evitando añadir dependencias externas al frontend. Axios sería una alternativa para centralizar la configuración de las peticiones y simplificar la gestión de errores.

Ejemplo equivalente utilizando Axios en un entorno con resolución de módulos npm:

```javascript
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api"
});

export const obtenerTareasAPI = async () => {
    const response = await api.get("");
    return response.data;
};

export const crearTareaAPI = async (data) => {
    const response = await api.post("", data);
    return response.data;
};
```

Para instalar Axios se puede utilizar `npm install axios`. En el frontend actual, que utiliza módulos nativos del navegador sin empaquetador, sería necesario configurar además una forma de resolver la importación, por ejemplo mediante un empaquetador o un mapa de importaciones apropiado.

**Estado en TaskFlow:** herramienta investigada, no implementada. Se utiliza Fetch API.

## 3. Postman

### ¿Qué es?

Postman es una herramienta que permite enviar peticiones HTTP a una API y examinar sus respuestas sin necesidad de utilizar una interfaz gráfica propia de la aplicación.

### ¿Para qué sirve?

- Comprobar endpoints y códigos de estado HTTP.
- Enviar cuerpos JSON y configurar cabeceras.
- Organizar peticiones en colecciones.
- Crear pruebas automáticas mediante JavaScript.
- Detectar errores de validación y comprobar el comportamiento del servidor.

### Aplicación en TaskFlow

Postman se utiliza durante la fase C para comprobar la API de Express de manera independiente al frontend.

URL local: `http://localhost:3000`

| Método | Endpoint | Resultado esperado |
|---|---|---|
| GET | `/` | 200: servidor funcionando |
| GET | `/api` | 200: listado de tareas |
| POST | `/api` | 201: tarea creada |
| PATCH | `/api/:id` | 200: estado actualizado |
| DELETE | `/api/:id` | 204: tarea eliminada |

Ejemplo de creación de una tarea mediante POST `/api`, seleccionando Body → raw → JSON:

```json
{
    "nombre": "Estudiar Express",
    "prioridad": "alta"
}
```

### Pruebas negativas

| Prueba | Resultado esperado |
|---|---|
| Crear una tarea sin nombre | 400 Bad Request |
| Enviar una prioridad no válida | 400 Bad Request |
| Enviar un identificador inválido | 400 Bad Request |
| Eliminar una tarea inexistente | 404 Not Found |
| Provocar una excepción inesperada en el servicio | 500 Internal Server Error |

Ejemplo de prueba automática en Scripts → Post-response para una tarea inexistente:

```javascript
pm.test("La tarea no existe", () => {
    pm.response.to.have.status(404);
    pm.expect(pm.response.json().mensaje)
        .to.eql("Tarea no encontrada");
});
```

**Estado en TaskFlow:** utilizado para probar el backend. Los códigos de la tabla son resultados esperados; no constituyen un registro de ejecución de las pruebas.

## 4. Sentry

### ¿Qué es?

Sentry es una plataforma de monitorización de aplicaciones que permite registrar excepciones, investigar errores y analizar problemas de rendimiento en entornos de desarrollo y producción.

### ¿Para qué sirve?

- Capturar excepciones y trazas de ejecución.
- Agrupar errores similares y conocer su frecuencia.
- Identificar la versión y el entorno donde ocurre un problema.
- Configurar alertas y analizar el rendimiento de las aplicaciones.

### Aplicación en TaskFlow

Actualmente el middleware global del backend registra errores inesperados mediante `console.error(err)` y devuelve un mensaje genérico con código HTTP 500. Esta estrategia evita exponer detalles internos al cliente, pero no ofrece por sí sola un historial centralizado de errores.

Sentry permitiría registrar esos errores de forma centralizada, especialmente cuando el backend se despliega en Vercel. Por ejemplo, si el servicio lanza una excepción inesperada, se podría enviar a Sentry la traza para investigarla sin mostrarla al usuario.

Para integrarlo sería necesario crear un proyecto en Sentry, instalar el SDK de Node.js (`npm install @sentry/node`), inicializarlo según la documentación de Express y configurar el DSN mediante variables de entorno. Se debería evitar enviar datos personales o información sensible innecesaria y no registrar como fallos internos los errores de validación esperados.

**Estado en TaskFlow:** herramienta investigada, no implementada. Actualmente se utiliza el middleware global y `console.error()`.

## 5. Swagger y OpenAPI

### ¿Qué son?

OpenAPI es una especificación estándar que permite describir APIs HTTP mediante documentos JSON o YAML. Swagger es un conjunto de herramientas que utiliza esta especificación para diseñar, visualizar y documentar APIs.

Swagger UI genera una interfaz interactiva desde la que se pueden consultar los endpoints y realizar peticiones de prueba.

### ¿Para qué sirven?

- Documentar rutas, métodos HTTP y parámetros.
- Describir los cuerpos de las peticiones y respuestas.
- Especificar códigos de estado y modelos de datos.
- Facilitar la integración entre frontend y backend.
- Probar endpoints desde una interfaz web.

### Aplicación en TaskFlow

Swagger permitiría documentar los endpoints de TaskFlow y proporcionar una interfaz interactiva, por ejemplo en `/api-docs`.

Ejemplo de especificación OpenAPI para consultar las tareas:

```yaml
openapi: 3.0.3
info:
  title: TaskFlow API
  version: 1.0.0
servers:
  - url: http://localhost:3000
paths:
  /api:
    get:
      summary: Obtener todas las tareas
      responses:
        '200':
          description: Listado de tareas
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: integer
                    nombre:
                      type: string
                    prioridad:
                      type: string
                      enum: [alta, media, baja]
                    completada:
                      type: boolean
        '500':
          description: Error interno del servidor
```

Para incorporarlo a Express se podrían utilizar las bibliotecas `swagger-ui-express` y `swagger-jsdoc`, o servir una especificación OpenAPI escrita manualmente. El ejemplo anterior es parcial y no documenta todos los endpoints.

**Estado en TaskFlow:** herramienta investigada, no implementada. Los endpoints se documentan actualmente en el README.

## 6. Comparativa de herramientas

| Herramienta | Finalidad | Uso en TaskFlow |
|---|---|---|
| Axios | Consumir APIs HTTP | Alternativa a Fetch API |
| Postman | Probar APIs | Pruebas del backend |
| Sentry | Monitorizar errores | Posible mejora futura |
| Swagger / OpenAPI | Documentar APIs | Posible mejora futura |

## 7. Conclusión

Estas herramientas cubren diferentes necesidades del ciclo de desarrollo de una API REST. Axios facilita la comunicación HTTP, Postman permite verificar el comportamiento de los endpoints, Sentry ayuda a detectar errores en producción y Swagger facilita la documentación y el consumo de la API.

En TaskFlow se ha optado por Fetch API para la comunicación asíncrona y Postman para las pruebas del backend. La incorporación de Sentry y Swagger podría mejorar la observabilidad y la documentación del proyecto sin modificar su lógica de negocio.

## 8. Referencias para ampliar información

- Axios: https://axios-http.com/docs/intro
- Fetch API: https://developer.mozilla.org/es/docs/Web/API/Fetch_API
- Postman: https://learning.postman.com/
- Sentry para Express: https://docs.sentry.io/platforms/javascript/guides/express/
- Swagger: https://swagger.io/tools/swagger-ui/
- OpenAPI: https://spec.openapis.org/oas/v3.0.3
