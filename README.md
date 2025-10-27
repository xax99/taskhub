# Task Hub App

## Instrucciones de Ejecución

Para Ejecutar el proyecto primero se deben crear dos archivos .env, uno en la carpeta **backend** con 2 variables:

- MONGO_URI : La URI de la base de datos
- PORT : El puerto escogido, por defecto 3001

Y un .env en la carpeta **scripts** con:

- BACKEND_API : La localización del backend.

Luego en la carpeta **backend** se debe abrir la terminal y ejecutar "node app.ts" para que quede funcionando el backend.

Paralelamente en la carpeta **frontend** se debe abrir la terminal y ejecutar "npm run dev" para que funcione el frontend

Finalmente si se quiere ejecutar el script de python, basta con crear un ambiente virtual, instalar las dependencias de "requirements.txt" y correr el código.

## Decisiones técnicas

- Sobre el backend las librerías fueron las requeridas por la prueba misma más dotenv para leer variables de ambiente y CORS para comunicar al backend con el frontend.

- El frontend ocupó typescript y CSS tradicional para tener mayor claridad al elegir los estilos.

- El script de python se mantuvo simple, solamente con la librería de request y dotenv.

- Se prefirió no utilizar librerías especiales como Axios para mantener la simplicidad.

- El backend podría haber utilizado una carpeta router para la api, pero al ser un proyecto de alcance tan compacto no se vió necesario.

## Limitaciones conocidas

- Falta por implementar un botón que permita borrar o marcar como completada cada tarea.

- Con mayor tiempo hubiese dedicado otro archivo a manejar las rutas de la api.

- También el frontend se podría mejorar para tener pestañas y cargar solo unas cuantas tareas para mantener el orden.

## Bonus: MCP

**Input (JSON Schema):**

```json
{
  "name": "create_task",
  "description": "Crea una nueva tarea en el sistema enviando título y fecha/hora de vencimiento.",
  "input_schema": {
    "type": "object",
    "properties": {
      "title": {
        "type": "string",
        "description": "Título de la tarea"
      },
      "due": {
        "type": "string",
        "format": "date-time",
        "description": "Fecha y hora de vencimiento en formato ISO 8601"
      }
    },
    "required": ["title"]
  },
  "example_call": {
    "tool": "create_task",
    "input": {
      "title": "Comprar zapatillas nuevas",
      "due": "2025-11-02T22:00:00Z"
    }
  },
  "exposure": {
    "via_mcp": "El agente MCP podría invocar este tool enviando un POST con el JSON anterior a **INSERTE SU URI AQUI**, el cual creará la tarea en la base de datos y devolverá la nueva tarea creada como respuesta."
  }
}
```
