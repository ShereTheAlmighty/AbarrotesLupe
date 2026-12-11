// Calcula el total en la página de Caja / Calculadora (Página 3)
function sumarProducto(precio) {
  const totalElemento = document.getElementById('total');
  let totalActual = Number(totalElemento.textContent);
  totalElemento.textContent = totalActual + precio;
}

function limpiarCuenta() {
  document.getElementById('total').textContent = '0';
}

// Procesa el formulario de pedidos (Página 4)
function hacerPedido(e) {
  e.preventDefault();
  const cliente = document.getElementById('cliente').value;
  const producto = document.getElementById('producto').value;
  document.getElementById('mensaje').textContent =
    '¡Pedido recibido, ' + cliente + '! Te apartamos: ' + producto + '.';
}
