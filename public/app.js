// Frontend de la tienda. JS "a mano", sin framework (se iba a migrar a Angular, nunca se hizo).
// El carrito vive en localStorage; los totales los calcula el servidor (/api/cart/quote).

var carrito = JSON.parse(localStorage.getItem('carrito') || '[]'); // [{productId, quantity}]
var productosCache = {};

function money(n) {
  // misma lógica que utils/helpers.js del servidor (copiada)
  return '$' + (Math.round((Number(n) + Number.EPSILON) * 100) / 100).toFixed(2);
}

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function cargarProductos() {
  var cat = document.getElementById('filtro-categoria').value;
  var url = '/api/products' + (cat ? '?category=' + encodeURIComponent(cat) : '');
  fetch(url)
    .then(function (r) { return r.json(); })
    .then(function (lista) {
      var cont = document.getElementById('lista-productos');
      cont.innerHTML = '';
      lista.forEach(function (p) {
        productosCache[p.id] = p;
        var div = document.createElement('div');
        div.className = 'producto';
        div.innerHTML =
          '<h4>' + p.name + '</h4>' +
          '<div class="precio">' + money(p.price) + '</div>' +
          (p.stock > 0
            ? '<div>Stock: ' + p.stock + '</div><button data-id="' + p.id + '">Agregar</button>'
            : '<div class="agotado">Agotado</div>');
        cont.appendChild(div);
      });
      cont.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { agregarAlCarrito(parseInt(b.dataset.id, 10)); });
      });
      renderCarrito();
    });
}

function agregarAlCarrito(id) {
  var linea = carrito.find(function (l) { return l.productId === id; });
  if (linea) {
    linea.quantity++;
  } else {
    carrito.push({ productId: id, quantity: 1 });
  }
  guardarCarrito();
  renderCarrito();
}

function cambiarCantidad(id, delta) {
  var linea = carrito.find(function (l) { return l.productId === id; });
  if (!linea) return;
  linea.quantity += delta;
  if (linea.quantity <= 0) {
    carrito = carrito.filter(function (l) { return l.productId !== id; });
  }
  guardarCarrito();
  renderCarrito();
}

function renderCarrito() {
  var tbody = document.querySelector('#tabla-carrito tbody');
  tbody.innerHTML = '';
  document.getElementById('carrito-vacio').style.display = carrito.length ? 'none' : 'block';

  if (!carrito.length) {
    pintarResumen({ subtotal: 0, discount: 0, shipping: 0, total: 0 });
    return;
  }

  fetch('/api/cart/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: carrito })
  })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data.error) { mostrarMensaje(data.error, true); return; }
      data.items.forEach(function (l) {
        var tr = document.createElement('tr');
        tr.innerHTML =
          '<td>' + l.name + '</td>' +
          '<td><button class="menos">-</button> ' + l.quantity + ' <button class="mas">+</button></td>' +
          '<td>' + money(l.lineTotal) + '</td>' +
          '<td><button class="quitar">x</button></td>';
        tr.querySelector('.menos').onclick = function () { cambiarCantidad(l.productId, -1); };
        tr.querySelector('.mas').onclick = function () { cambiarCantidad(l.productId, 1); };
        tr.querySelector('.quitar').onclick = function () { cambiarCantidad(l.productId, -l.quantity); };
        tbody.appendChild(tr);
      });
      pintarResumen(data);
    });
}

function pintarResumen(t) {
  document.getElementById('r-subtotal').textContent = money(t.subtotal);
  document.getElementById('r-descuento').textContent = '-' + money(t.discount);
  document.getElementById('r-envio').textContent = money(t.shipping);
  document.getElementById('r-total').textContent = money(t.total);
}

function mostrarMensaje(txt, esError) {
  var m = document.getElementById('mensaje');
  m.textContent = txt;
  m.className = esError ? 'error' : 'ok';
}

function enviarCheckout(ev) {
  ev.preventDefault();
  var body = {
    customer: {
      name: document.getElementById('c-nombre').value,
      email: document.getElementById('c-email').value
    },
    items: carrito
  };
  fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
    .then(function (r) { return r.json().then(function (d) { return { status: r.status, data: d }; }); })
    .then(function (res) {
      if (res.status !== 201) {
        mostrarMensaje(res.data.error || 'Error en el checkout', true);
        return;
      }
      mostrarMensaje('Pedido ' + res.data.id + ' creado. Total: ' + money(res.data.total), false);
      carrito = [];
      guardarCarrito();
      cargarProductos();
    });
}

function cargarPedidos() {
  fetch('/api/orders')
    .then(function (r) { return r.json(); })
    .then(function (lista) {
      var cont = document.getElementById('lista-pedidos');
      cont.innerHTML = lista.length ? '' : '<p>No hay pedidos todavía.</p>';
      lista.forEach(function (o) {
        var div = document.createElement('div');
        div.className = 'pedido';
        div.innerHTML =
          '<strong>' + o.id + '</strong> &middot; ' + o.customer.name +
          ' &middot; <span class="estado-' + o.status + '">' + o.status + '</span>' +
          '<div>Total: ' + money(o.total) + ' (' + o.items.length + ' productos)</div>' +
          (o.status === 'pendiente' ? '<button>Cancelar pedido</button>' : '');
        var btn = div.querySelector('button');
        if (btn) {
          btn.onclick = function () {
            if (!confirm('¿Cancelar el pedido ' + o.id + '?')) return;
            fetch('/api/orders/' + o.id + '/cancel', { method: 'POST' }).then(cargarPedidos);
          };
        }
        cont.appendChild(div);
      });
    });
}

function mostrar(seccion) {
  document.getElementById('catalogo').style.display = seccion === 'catalogo' ? '' : 'none';
  document.getElementById('pedidos').style.display = seccion === 'pedidos' ? '' : 'none';
  if (seccion === 'pedidos') cargarPedidos();
  else cargarProductos();
}

document.getElementById('filtro-categoria').addEventListener('change', cargarProductos);
document.getElementById('form-checkout').addEventListener('submit', enviarCheckout);
document.getElementById('nav-catalogo').onclick = function (e) { e.preventDefault(); mostrar('catalogo'); };
document.getElementById('nav-pedidos').onclick = function (e) { e.preventDefault(); mostrar('pedidos'); };

cargarProductos();
