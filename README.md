# Tienda Legado

Tienda en línea interna (versión 1.4). Es un **sistema heredado**: empezó como una aplicación PHP, se reescribió en Node.js y desde entonces ha recibido parches de varios equipos. Funciona, pero tiene deuda técnica: código repetido, nombres mezclados en español e inglés y comentarios viejos.

Este repositorio es el proyecto de práctica de la capacitación sobre agentes de código. Lo van a usar en todas las clases: para explorarlo, hacerle preguntas, planificar cambios, escribir especificaciones, auditarlo y construir mejoras.

- **Backend:** API REST con Node.js y Express.
- **Datos:** sin base de datos. El catálogo se carga desde `data/products.json` al iniciar y los pedidos se guardan en memoria (se pierden al reiniciar el servidor).
- **Frontend:** HTML + JavaScript sin framework en `public/`, servido por el mismo servidor. Muestra el catálogo, el carrito (guardado en `localStorage` del navegador), el checkout y la lista de pedidos.

> **No hace falta saber programar para usar este proyecto.** Con abrir la tienda en el navegador y leer las reglas de negocio de este README ya pueden participar: revisar lo que propone el agente, diseñar casos de prueba o escribir criterios de aceptación.

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye npm); se recomienda 20 o superior, porque Node 18 ya no recibe actualizaciones. La integración continua usa Node 22. Para comprobarlo: `node --version`.
- git.

## Instalación y uso

```bash
git clone https://github.com/amedina3357/tienda-legado.git
cd tienda-legado
npm install        # instala las dependencias (solo la primera vez)
cp .env.example .env   # crea su .env local con valores de mentira (solo la primera vez)
npm test           # corre las pruebas automatizadas
npm start          # levanta el servidor en http://localhost:3000 (solo en tu máquina)
```

- Abran `http://localhost:3000` en el navegador para usar la tienda (si no carga, prueben `http://127.0.0.1:3000`).
- Para detener el servidor: `Ctrl+C` en la terminal.
- Para usar otro puerto: `PORT=4000 npm start`. Para ver cada petición en la consola: `DEBUG=1 npm start`.
- **El servidor escucha solo en tu propia máquina** (`127.0.0.1`): nadie más en la red de la empresa puede abrir tu tienda. Así debe quedar durante el curso. Si algún día necesitaras abrirla a la red, se cambia con la variable `HOST` (por ejemplo `HOST=0.0.0.0 npm start`), pero no lo hagas en la red de la empresa: el proyecto tiene fallos de seguridad a propósito para practicar.
- En Windows (PowerShell) el paso del `.env` es `Copy-Item .env.example .env`.
- El `.env` tiene solo valores falsos, la app no lo necesita para funcionar y nunca se sube al repositorio (está en `.gitignore`).
- Cada vez que se reinicia el servidor, el stock vuelve a los valores de `data/products.json` y la lista de pedidos queda vacía.

Al correr `npm test` deberían ver, al final, algo como:

```
# tests 12
# pass 12
# fail 0
```

## Estructura

```
app.js              configuración de Express (estáticos, rutas, errores)
server.js           punto de entrada: levanta el servidor
config.js           parámetros de negocio (descuento, envío, límites)
routes/             definición de rutas de la API
controllers/        reciben la petición, validan y responden
  products.js       catálogo y reposición de stock
  cart.js           cotización del carrito
  checkout.js       validación del checkout y creación del pedido
  orders.js         consulta, cancelación y envío de pedidos
services/           lógica de negocio
  pricing.js        subtotal, descuento, envío y total
  orders.js         ciclo de vida de los pedidos
  inventory.js      stock de productos
data/
  products.json     catálogo inicial
  store.js          "base de datos" en memoria
utils/              utilidades (redondeo, ids, logger)
public/             frontend (index.html, app.js, styles.css)
tests/              pruebas automatizadas (node:test)
docs/
  backlog.md        solicitudes pendientes del negocio
  specs/            especificaciones (plantilla.md y una por solicitud)
  proyecto-final.md plantilla de entrega del proyecto final
CLAUDE.md           instrucciones del proyecto para Claude Code
.claude/            configuración de Claude Code del equipo (ver abajo)
```

El camino de una petición es: `routes/` → `controllers/` → `services/` → `data/store.js`.

## Endpoints

Todos los endpoints viven bajo `/api` y responden JSON. Los errores tienen la forma `{ "error": "mensaje" }`.

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado del servicio y versión. |
| GET | `/api/products` | Lista el catálogo. Filtros opcionales: `?category=hogar`, `?q=taza`. |
| GET | `/api/products/low-stock` | Productos con stock bajo. Opcional: `?threshold=5`. |
| GET | `/api/products/:id` | Detalle de un producto. 404 si no existe. |
| POST | `/api/products/:id/restock` | Repone stock. Body: `{ "amount": 10 }` (entero positivo). |
| POST | `/api/cart/quote` | Cotiza un carrito sin guardar nada. Body: `{ "items": [{ "productId": 1, "quantity": 2 }] }`. |
| POST | `/api/checkout` | Crea un pedido. Body: ver abajo. Responde 201 con el pedido. |
| GET | `/api/orders` | Lista los pedidos. Opcional: `?status=pendiente`. |
| GET | `/api/orders/:id` | Detalle de un pedido (por ejemplo `PED-001001`). |
| POST | `/api/orders/:id/cancel` | Cancela un pedido pendiente. |
| POST | `/api/orders/:id/ship` | Marca un pedido pendiente como enviado. |

## Cómo probar la API con curl

`curl` es un programa de terminal para hacer peticiones HTTP (viene instalado en Mac, Linux y Windows 10 o superior). Con el servidor corriendo (`npm start`), abran **otra** terminal y prueben:

```bash
# ¿Está vivo el servicio?
curl http://localhost:3000/api/health

# Catálogo completo, y filtrado por categoría
curl http://localhost:3000/api/products
curl "http://localhost:3000/api/products?category=hogar"

# Detalle de un producto
curl http://localhost:3000/api/products/2

# Cotizar un carrito (no guarda nada)
curl -X POST http://localhost:3000/api/cart/quote \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productId":1,"quantity":2}]}'

# Crear un pedido
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
        "customer": { "name": "Ana Pérez", "email": "ana@example.com" },
        "items": [ { "productId": 2, "quantity": 2 }, { "productId": 7, "quantity": 1 } ]
      }'

# Ver los pedidos y uno en particular
curl http://localhost:3000/api/orders
curl http://localhost:3000/api/orders/PED-001001

# Enviar o cancelar un pedido pendiente
curl -X POST http://localhost:3000/api/orders/PED-001001/ship
curl -X POST http://localhost:3000/api/orders/PED-001001/cancel
```

Respuesta del checkout (resumida):

```json
{
  "id": "PED-001001",
  "customer": { "name": "Ana Pérez", "email": "ana@example.com" },
  "items": [ { "productId": 2, "name": "Taza de cerámica artesanal", "unitPrice": 25, "quantity": 2, "lineTotal": 50 }, "..." ],
  "subtotal": 54,
  "discount": 0,
  "shipping": 0,
  "total": 54,
  "status": "pendiente"
}
```

Para ver también el código de estado HTTP (200, 201, 400, 404, 409…), agreguen `-i`: `curl -i http://localhost:3000/api/products/99`.

En Windows con PowerShell, si las comillas dan problemas, usen `curl.exe` en lugar de `curl`, o prueben desde Git Bash.

## Reglas de negocio

Definidas por el área Comercial. Los valores están en `config.js`.

### Precios y descuento

- El **subtotal** es la suma de precio unitario × cantidad de cada línea.
- **10 % de descuento en pedidos mayores a $100.** Se evalúa sobre el subtotal (antes del envío).
- **Envío:** $7.50 si el subtotal es menor a $50; desde $50 el envío es gratis.
- **Total** = subtotal − descuento + envío.
- Todos los montos se redondean a 2 decimales.

### Stock

- No se puede crear un pedido si algún producto no tiene stock suficiente (responde 409).
- Al crear un pedido, se descuenta del stock la cantidad pedida de cada producto.
- Al **cancelar** un pedido, las unidades vuelven a estar disponibles en el stock.
- La reposición (`restock`) solo acepta enteros positivos.

### Pedidos

- Estados: `pendiente` → `enviado`, o `pendiente` → `cancelado`.
- Solo se pueden cancelar o enviar pedidos en estado `pendiente` (si no, responde 409).
- Un pedido enviado no se puede cancelar: se gestiona como devolución fuera del sistema.

### Validaciones del checkout

- `customer.name` es obligatorio y `customer.email` debe ser un correo válido.
- El carrito no puede estar vacío y admite como máximo 20 productos distintos.
- Cada línea debe tener un `productId` existente y una `quantity` **entera mayor a cero**.
- Por compatibilidad con el frontend antiguo, se acepta el campo `cant` en lugar de `quantity`.
- Si una validación falla, responde 400 con el mensaje de error.

## Pruebas

Las pruebas están en `tests/` y usan el corredor nativo de Node.js (`node:test`), sin dependencias extra:

- `tests/pricing.test.js`: cálculo de subtotal, descuento, envío y total.
- `tests/orders.test.js`: creación y cancelación de pedidos, estados y stock.
- `tests/api.test.js`: pruebas de integración de los endpoints (levantan el servidor en un puerto libre).

```bash
npm test                              # todas las pruebas
node --test tests/pricing.test.js     # un solo archivo
npm run test:cobertura                # pruebas + tabla de cobertura (qué líneas ejecutan las pruebas)
```

`test:cobertura` usa la cobertura experimental del propio Node.js (sin dependencias extra). Puede mostrar una advertencia de «experimental»: es normal. Requiere Node 18.17 o superior (con versiones anteriores de Node 18 el comando falla); probado con Node 22.

### Integración continua

Cada `push` y cada pull request corren `npm test` automáticamente en GitHub Actions (`.github/workflows/pruebas.yml`). El resultado aparece como un check verde o rojo junto al commit.

## Configuración de Claude Code del equipo (`.claude/`)

Desde la clase 4 el proyecto trae la configuración que se construyó en la clase 3, para que todos partan del mismo punto:

| Archivo | Qué hace |
|---|---|
| `CLAUDE.md` | Comandos, cómo está hecho el proyecto y cómo trabajamos (especificación antes de construir). |
| `.claude/settings.json` | Dos hooks y una regla `deny` para que Claude no lea ni edite `.env`. |
| `.claude/hooks/correr-pruebas.js` | Hook `PostToolUse`: corre las pruebas después de cada edición y le muestra a Claude las que fallan. |
| `.claude/hooks/proteger-env.js` | Hook `PreToolUse`: bloquea que Claude edite `.env`. |
| `.claude/skills/casos-de-prueba/SKILL.md` | Skill `/casos-de-prueba <funcionalidad>`: tabla de casos de prueba a partir de las reglas del README. |
| `.claude/agents/revisor.md` | Subagente `revisor`, de solo lectura, que revisa código contra las reglas de negocio. |

- **La primera vez que abran Claude en el proyecto** acepten el diálogo de confianza (la opción marcada es «No, exit»: bajen con ↓ hasta «Yes, I trust this folder»). Sin eso, los hooks no corren.
- Para verlos: `/hooks` (hooks), `/skills` o escribir `/` (skills) y `/agents` (subagentes).
- Lo personal va en `.claude/settings.local.json` y `CLAUDE.local.md`, que no se suben (están en `.gitignore`).

## Volver al estado inicial

Si quieren descartar los cambios que hicieron (ustedes o el agente) y empezar de nuevo:

```bash
git status          # ver qué cambió
git restore .       # descarta cambios en archivos existentes
git clean -fd       # borra archivos y carpetas nuevos que no estén en git
```

`git clean -fd` borra de verdad: revisen antes con `git clean -nd`, que solo muestra lo que borraría.

## Actualizar tu copia antes de una clase

Si el instructor avisa que hay una versión nueva, **no hagas `git pull` sobre tu trabajo**: puede chocar con lo que cambiaste en clases anteriores (tu `CLAUDE.md`, una solicitud del backlog, estilos). Crea una rama nueva a partir de la versión publicada. Tu rama `main`, con tus cambios, queda intacta.

```bash
git fetch origin
git switch -c clase-4 origin/main   # usa el número de la clase
npm install
npm test
```

- Los archivos que no están en git (por ejemplo, tu `CLAUDE.md` si no le hiciste commit) pasan a la rama nueva sin cambios.
- Si `git switch` se niega porque tienes cambios sin guardar en archivos que también cambiaron en la versión nueva, guárdalos primero en una rama propia y vuelve a intentarlo:

  ```bash
  git switch -c mi-trabajo-clase-anterior
  git add -A
  git commit -m "Mi trabajo de la clase anterior"
  git switch -c clase-4 origin/main
  ```

  (Alternativa rápida: `git stash` antes de cambiar de rama y `git stash pop` cuando quieras recuperarlos.)
- Para volver a tu trabajo anterior: `git switch main` (o el nombre de la rama donde lo guardaste).

## Pendientes conocidos

- Migrar los datos a una base de datos real.
- Agregar autenticación al endpoint de reposición de stock.
- Las solicitudes nuevas del negocio están en [`docs/backlog.md`](docs/backlog.md).
