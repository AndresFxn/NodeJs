async function cargarProductos() {
  const respuesta = await fetch('http://localhost:4000/productos');
  const productos = await respuesta.json();

  const contenedor = document.getElementById('productos');
  contenedor.innerHTML = '<ul>' + productos.map(p => 
    `<li><strong>${p.nombre}</strong> - ID: ${p.id} - Precio: $${p.precio}</li>`
  ).join('') + '</ul>';
}

async function cargarClientes() {
  const respuesta = await fetch('http://localhost:4000/clientes');
  const clientes = await respuesta.json();

  const contenedor = document.getElementById('clientes');
  contenedor.innerHTML = '<ul>' + clientes.map(c => 
    `<li><strong>${c.nombre} ${c.apellido}</strong> - ID: ${c.id} - Email: ${c.email}</li>`
  ).join('') + '</ul>';
}

async function buscarProducto() {
  const id = document.getElementById('productoId').value;
  if (!id) {
    document.getElementById('producto').innerHTML = '⚠️ Por favor ingrese un ID';
    return;
  }

  const respuesta = await fetch(`http://localhost:4000/producto?id=${id}`);
  if (respuesta.ok) {
    const producto = await respuesta.json();
    document.getElementById('producto').innerHTML = 
      `✅ <strong>${producto.nombre}</strong> - ID: ${producto.id} - Precio: $${producto.precio}`;
  } else {
    document.getElementById('producto').innerHTML = '❌ Producto no encontrado';
  }
}

async function buscarProductoPorNombre() {
  const nombre = document.getElementById('buscarProductoNombre').value;
  if (!nombre) {
    document.getElementById('producto').innerHTML = '⚠️ Por favor ingrese un nombre';
    return;
  }

  const respuesta = await fetch(`http://localhost:4000/buscar-producto?nombre=${encodeURIComponent(nombre)}`);
  const productos = await respuesta.json();

  if (productos.length > 0) {
    document.getElementById('producto').innerHTML = 
      `✅ Encontrados ${productos.length} producto(s):<br>` +
      productos.map(p => `<strong>${p.nombre}</strong> - ID: ${p.id} - Precio: $${p.precio}`).join('<br>');
  } else {
    document.getElementById('producto').innerHTML = '❌ No se encontraron productos';
  }
}

async function buscarCliente() {
  const id = document.getElementById('clienteId').value;
  if (!id) {
    document.getElementById('cliente').innerHTML = '⚠️ Por favor ingrese un ID';
    return;
  }

  const respuesta = await fetch(`http://localhost:4000/cliente?id=${id}`);
  if (respuesta.ok) {
    const cliente = await respuesta.json();
    document.getElementById('cliente').innerHTML = 
      `✅ <strong>${cliente.nombre} ${cliente.apellido}</strong> - ID: ${cliente.id} - Email: ${cliente.email}`;
  } else {
    document.getElementById('cliente').innerHTML = '❌ Cliente no encontrado';
  }
}

async function buscarClientePorNombre() {
  const nombre = document.getElementById('buscarClienteNombre').value;
  if (!nombre) {
    document.getElementById('cliente').innerHTML = '⚠️ Por favor ingrese un nombre';
    return;
  }

  const respuesta = await fetch(`http://localhost:4000/buscar-cliente?nombre=${encodeURIComponent(nombre)}`);
  const clientes = await respuesta.json();

  if (clientes.length > 0) {
    document.getElementById('cliente').innerHTML = 
      `✅ Encontrados ${clientes.length} cliente(s):<br>` +
      clientes.map(c => `<strong>${c.nombre} ${c.apellido}</strong> - ID: ${c.id} - Email: ${c.email}`).join('<br>');
  } else {
    document.getElementById('cliente').innerHTML = '❌ No se encontraron clientes';
  }
}

function generarEmailAleatorio() {
  const emails = [
    'contacto@tiendavirtual.com',
    'ventas@tiendavirtual.com',
    'soporte@tiendavirtual.com',
    'info@tiendavirtual.com',
    'ayuda@tiendavirtual.com',
    'servicio@tiendavirtual.com'
  ];
  const emailAleatorio = emails[Math.floor(Math.random() * emails.length)];
  document.getElementById('emailContacto').textContent = emailAleatorio;
}

cargarProductos();
cargarClientes();
generarEmailAleatorio();
