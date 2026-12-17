# tienda-legado

Tienda en línea heredada: API REST en Node.js + Express, sin base de datos (catálogo en `data/products.json`, pedidos en memoria) y frontend HTML + JS sin framework en `public/`.

## Comandos

- `npm test`: todas las pruebas (`node:test`, sin dependencias extra). Deben quedar en verde antes de dar algo por terminado.
- `npm start`: servidor en http://localhost:3000 (solo en la propia máquina).
- `npm run test:cobertura`: pruebas con tabla de cobertura.

## Cómo está hecho

- Camino de una petición: `routes/` → `controllers/` (validan y responden) → `services/` (reglas de negocio) → `data/store.js`.
- Las reglas de negocio están en el README, sección «Reglas de negocio», y sus valores en `config.js`. No escribas números de negocio sueltos en el código: van en `config.js`.
- Los montos se redondean con `round2` de `utils/helpers.js`.
- Los errores de la API responden `{ "error": "mensaje" }` con el código HTTP que corresponde (400, 404, 409).
- Los textos para el usuario van en español.

## Cómo trabajamos

- Antes de construir una solicitud del backlog (`docs/backlog.md`) hay una especificación en `docs/specs/` con criterios de aceptación medibles (plantilla: `docs/specs/plantilla.md`). Si algo no está en la especificación, pregunta: no lo inventes.
- Cada criterio de aceptación tiene al menos una prueba que lo comprueba, y la prueba nombra el criterio (por ejemplo `CA-03`).
- Un hook del proyecto corre `npm test` después de cada edición. El archivo `.env` no se lee ni se edita.
- No cambies pruebas que ya existían para que pasen: si una falla, explica por qué.
