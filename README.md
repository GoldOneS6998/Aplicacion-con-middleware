![Middleware · Flujo de una petición HTTP](./docs/portada.svg)

# Middleware por ruta en Express

Una API mínima para observar el orden de ejecución de dos funciones de middleware. Abre una ruta y compara la respuesta del navegador con la salida de la terminal.

```mermaid
flowchart LR
    A["GET /ruta1 o /ruta2"] --> B["FechaHora"] -->|next| C["saludo"] -->|next| D["Respuesta 200"]
    E["GET /ruta3"] --> D
```

## Ejecución local

Con Node.js 22 o posterior y npm, ejecuta estos comandos desde la raíz del proyecto.

```sh
npm ci
npm test
npm start
```

| Ruta | Registro en la terminal |
| --- | --- |
| [Inicio](http://localhost:3000/) | Mensaje de entrada |
| [Ruta 1](http://localhost:3000/ruta1) y [ruta 2](http://localhost:3000/ruta2) | Fecha y hora, seguidas del nombre de la ruta |
| [Ruta 3](http://localhost:3000/ruta3) | Ningún mensaje |

[Las rutas](./rutas.js) encadenan `FechaHora` y `saludo` mediante `next()`. La [prueba HTTP](./test/rutas.test.js) levanta un servidor en un puerto libre, comprueba el orden de los registros y verifica la respuesta 404 de una ruta desconocida.

Para reiniciar al editar, usa `npm run dev`. El puerto se configura con `PORT`.
