# Backlog: solicitudes pendientes

Pedidos de mejora que llegaron de distintas áreas y todavía no se trabajaron. Están escritos como llegaron: son ideas, **no especificaciones**. Antes de construir cualquiera, hay que convertirla en una especificación con criterios de aceptación medibles.

Cada solicitud indica el área que la pidió y su tamaño estimado (S: pequeño, M: mediano, L: grande).

## 1. Cupones de descuento · Comercial · M

> «Queremos lanzar campañas con códigos promocionales. El cliente escribe un código en el checkout y recibe un descuento. Algunos cupones son de porcentaje y otros de monto fijo. Tienen que poder vencer.»

Preguntas abiertas: ¿un cupón se puede combinar con el descuento por monto? ¿Hay un monto mínimo? ¿Qué pasa si el código no existe o ya venció?

## 2. «Mis pedidos» por correo · Atención al cliente · S

> «Hoy la pantalla de pedidos muestra los de todos. Necesitamos buscar los pedidos de un cliente por su correo.»

Preguntas abiertas: ¿la búsqueda distingue mayúsculas? ¿Qué se muestra si no hay pedidos?

## 3. Ordenar y filtrar el catálogo por precio · Marketing · S

> «Los clientes piden ordenar los productos de menor a mayor precio y filtrar por un rango (por ejemplo, de $10 a $30).»

Preguntas abiertas: ¿se hace en la API, en la interfaz o en ambas? ¿Qué pasa con un rango inválido (mínimo mayor que máximo)?

## 4. Aviso de stock bajo en la tienda · Bodega · S

> «Ya existe el endpoint de stock bajo, pero nadie lo ve. Queremos que el catálogo muestre "¡Últimas unidades!" cuando queden pocas.»

Preguntas abiertas: ¿cuántas unidades son «pocas»? ¿Se configura en `config.js`?

## 5. Envío express · Logística · M

> «Agregar una opción de envío express con costo propio, que el cliente elija en el checkout. El envío gratis no aplica al express.»

Preguntas abiertas: ¿cuánto cuesta? ¿Se guarda en el pedido? ¿Cómo se muestra en el resumen del carrito?

## 6. Resumen de ventas · Gerencia · M

> «Un endpoint con el resumen del día: cuántos pedidos hay por estado y el monto total vendido, sin contar los cancelados.»

Preguntas abiertas: ¿«del día» según qué zona horaria? ¿Los pedidos enviados y los pendientes suman igual?

## 7. Colores y estilos con nombre · Diseño · M

> «Cada pantalla repite los mismos colores escritos a mano en `public/styles.css`. Queremos definirlos una sola vez, con nombre (color principal, color de error, espaciados…), para poder cambiar la marca sin buscar y reemplazar.»

Preguntas abiertas: ¿qué valores se convierten en variables? ¿Cómo se comprueba que la interfaz se ve igual después del cambio?

## 8. Guardar los pedidos entre reinicios · Operaciones · L

> «Si se reinicia el servidor, se pierden los pedidos. Mientras llega la base de datos, que al menos se guarden en un archivo.»

Preguntas abiertas: ¿qué pasa si el archivo está dañado? ¿Las pruebas deben usar un archivo aparte?
