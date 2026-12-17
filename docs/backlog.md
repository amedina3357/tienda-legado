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

## 9. Buscar productos por nombre en la tienda · Marketing · S

> «La API ya busca por nombre (`?q=`), pero en la pantalla no hay dónde escribir. Queremos un buscador en el catálogo.»

Preguntas abiertas: ¿busca mientras se escribe o al pulsar un botón? ¿Se combina con el filtro de categoría?

## 10. Unir líneas repetidas del mismo producto · Bodega · S

> «Si el carrito trae dos líneas del mismo producto, el sistema las controla por separado y a veces vende más de lo que hay.»

Preguntas abiertas: ¿se unen en una sola línea o se rechaza el pedido? ¿Aplica también a la cotización?

## 11. Máximo de unidades por producto · Comercial · S

> «Nadie compra 200 tazas. Queremos un máximo de unidades por producto en cada pedido, configurable.»

Preguntas abiertas: ¿cuál es el máximo? ¿Qué mensaje ve el cliente? ¿Aplica al carrito y al checkout?

## 12. Ver el detalle de un pedido en la pantalla · Atención al cliente · S

> «En "Mis pedidos" solo se ve el total. Necesitamos ver qué productos tiene cada pedido, con cantidades y precios.»

Preguntas abiertas: ¿se abre en la misma página o en otra? ¿Se muestran las fechas de envío o de cancelación?

## 13. Proteger la reposición de stock · Seguridad · M

> «Cualquiera puede reponer stock llamando al endpoint. Que solo funcione si se envía la clave de Bodega.»

Preguntas abiertas: ¿dónde se guarda la clave? ¿Qué responde si falta o es incorrecta? ¿Cómo se prueba sin escribir la clave en las pruebas?

## 14. Ocultar parte del correo en «Mis pedidos» · Legal · S

> «La lista de pedidos muestra el correo completo de cada cliente. Que se vea solo una parte, por ejemplo a***@ejemplo.com.»

Preguntas abiertas: ¿se oculta en la API o solo en la pantalla? ¿Quién necesita ver el correo completo?

## 15. Pedido mínimo · Comercial · S

> «No queremos pedidos de $3. Que el checkout exija un monto mínimo.»

Preguntas abiertas: ¿el mínimo se mide antes o después del descuento? ¿Incluye el envío? ¿Se avisa en el carrito antes de confirmar?

## 16. Mensajes de error claros en la tienda · Atención al cliente · S

> «Cuando algo falla, el cliente ve mensajes técnicos o nada. Queremos mensajes que se entiendan y que digan qué hacer.»

Preguntas abiertas: ¿qué errores son los más comunes? ¿Quién aprueba los textos?

## 17. Exportar pedidos para Contabilidad · Contabilidad · M

> «Necesitamos descargar los pedidos del mes en un archivo que se abra en Excel.»

Preguntas abiertas: ¿qué columnas? ¿Se incluyen los datos del cliente? ¿Quién puede descargarlo?

## 18. Cobertura de pruebas de la API · QA · M

> «Hay endpoints que no tienen ninguna prueba automatizada. Queremos saber cuáles son y cubrir los más importantes.»

Preguntas abiertas: ¿qué endpoints son críticos? ¿Qué casos límite no pueden faltar? ¿Cuál es la meta de cobertura?

## 19. Tienda usable con teclado y lector de pantalla · Diseño · S

> «Un cliente nos dijo que no puede comprar sin mouse. Revisar el carrito y el checkout para que funcionen con teclado y lector de pantalla.»

Preguntas abiertas: ¿qué nivel de accesibilidad pedimos? ¿Cómo se comprueba?

## 20. Documentación de la API · Integraciones · M

> «Otro equipo quiere conectarse a la tienda. Necesitamos documentar cada endpoint con ejemplos de petición y respuesta.»

Preguntas abiertas: ¿en qué formato (Markdown, OpenAPI)? ¿Cómo evitamos que la documentación quede desactualizada?

## 21. Nota de crédito por devolución · Contabilidad · M

> «Cuando un cliente devuelve productos de un pedido que ya se envió, hoy lo anotamos a mano en una hoja de cálculo. Queremos emitir la nota de crédito en el sistema: qué productos y cuántas unidades se devuelven, por cuánto dinero, y que quede registrada en el pedido.»

Preguntas abiertas: ¿solo para pedidos enviados? ¿Se puede devolver una parte del pedido? ¿Se devuelve el costo de envío? Si el pedido tuvo descuento, ¿cuánto se le acredita? ¿Las unidades vuelven al stock? ¿Puede haber varias notas para el mismo pedido?

---

**Para el proyecto final:** elige una solicitud (pueden repetirse entre personas). Las S se pueden terminar en una clase. Las 18 y 20 sirven aunque no programes (QA y PM): el entregable es un plan de pruebas o una documentación verificada contra el código. La plantilla de entrega está en [`proyecto-final.md`](proyecto-final.md).
