const http = require('http');
const fs = require('fs');
const path = require('path');

const productos = [
  { id: 1, nombre: 'Laptop', precio: 2500 },
  { id: 2, nombre: 'Mouse', precio: 50 },
  { id: 3, nombre: 'Teclado', precio: 120 },
  { id: 4, nombre: 'Monitor', precio: 800 },
  { id: 5, nombre: 'Impresora', precio: 600 },
  { id: 6, nombre: 'Tablet', precio: 900 },
  { id: 7, nombre: 'Smartphone', precio: 1500 },
  { id: 8, nombre: 'Auriculares', precio: 200 },
  { id: 9, nombre: 'Cámara', precio: 1800 },
  { id: 10, nombre: 'Consola', precio: 2200 },
  { id: 11, nombre: 'Router', precio: 300 },
  { id: 12, nombre: 'SSD', precio: 400 },
  { id: 13, nombre: 'HDD', precio: 250 },
  { id: 14, nombre: 'Memoria RAM', precio: 150 },
  { id: 15, nombre: 'Fuente de poder', precio: 200 },
  { id: 16, nombre: 'Placa madre', precio: 600 },
  { id: 17, nombre: 'Tarjeta gráfica', precio: 1200 },
  { id: 18, nombre: 'Webcam', precio: 350 },
  { id: 19, nombre: 'Micrófono', precio: 180 },
  { id: 20, nombre: 'Proyector', precio: 900 },
  { id: 21, nombre: 'Smartwatch', precio: 700 },
  { id: 22, nombre: 'Kindle', precio: 500 },
  { id: 23, nombre: 'Altavoz Bluetooth', precio: 250 },
  { id: 24, nombre: 'Drone', precio: 1500 },
  { id: 25, nombre: 'Smart TV', precio: 3000 }
];

const clientes = [
  { id: 1, nombre: 'Ana', apellido: 'Pérez', email: 'ana@correo.com' },
  { id: 2, nombre: 'Luis', apellido: 'Gómez', email: 'luis@correo.com' },
  { id: 3, nombre: 'María', apellido: 'Rodríguez', email: 'maria@correo.com' },
  { id: 4, nombre: 'Carlos', apellido: 'López', email: 'carlos@correo.com' },
  { id: 5, nombre: 'Sofía', apellido: 'Martínez', email: 'sofia@correo.com' },
  { id: 6, nombre: 'Pedro', apellido: 'Ramírez', email: 'pedro@correo.com' },
  { id: 7, nombre: 'Lucía', apellido: 'Fernández', email: 'lucia@correo.com' },
  { id: 8, nombre: 'Jorge', apellido: 'Torres', email: 'jorge@correo.com' },
  { id: 9, nombre: 'Valentina', apellido: 'Castro', email: 'valentina@correo.com' },
  { id: 10, nombre: 'Andrés', apellido: 'Morales', email: 'andres@correo.com' },
  { id: 11, nombre: 'Camila', apellido: 'Ruiz', email: 'camila@correo.com' },
  { id: 12, nombre: 'Felipe', apellido: 'Vargas', email: 'felipe@correo.com' },
  { id: 13, nombre: 'Isabella', apellido: 'Mendoza', email: 'isabella@correo.com' },
  { id: 14, nombre: 'Mateo', apellido: 'Silva', email: 'mateo@correo.com' },
  { id: 15, nombre: 'Gabriela', apellido: 'Rojas', email: 'gabriela@correo.com' },
  { id: 16, nombre: 'Daniel', apellido: 'Navarro', email: 'daniel@correo.com' },
  { id: 17, nombre: 'Laura', apellido: 'Jiménez', email: 'laura@correo.com' },
  { id: 18, nombre: 'Sebastián', apellido: 'Cárdenas', email: 'sebastian@correo.com' },
  { id: 19, nombre: 'Paula', apellido: 'Guerrero', email: 'paula@correo.com' },
  { id: 20, nombre: 'Diego', apellido: 'Salazar', email: 'diego@correo.com' },
  { id: 21, nombre: 'Natalia', apellido: 'Ortega', email: 'natalia@correo.com' },
  { id: 22, nombre: 'Juan', apellido: 'Suárez', email: 'juan@correo.com' },
  { id: 23, nombre: 'Manuela', apellido: 'Patiño', email: 'manuela@correo.com' },
  { id: 24, nombre: 'Esteban', apellido: 'Reyes', email: 'esteban@correo.com' },
  { id: 25, nombre: 'Juliana', apellido: 'Mejía', email: 'juliana@correo.com' }
];

const servidor = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = reqUrl.pathname;
  const searchParams = reqUrl.searchParams;

  if (pathname === '/' || pathname === '/index.html') {
    fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error al cargar la página');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
      }
    });

  } else if (pathname === '/style.css') {
    fs.readFile(path.join(__dirname, 'style.css'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error al cargar CSS');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(data);
      }
    });

  } else if (pathname === '/app.js') {
    fs.readFile(path.join(__dirname, 'app.js'), (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error al cargar JavaScript');
      } else {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(data);
      }
    });

  } else if (pathname === '/productos') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(productos));

  } else if (pathname === '/producto') {
    const id = parseInt(searchParams.get('id'));
    const producto = productos.find(p => p.id === id);
    if (producto) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(producto));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Producto no encontrado');
    }

  } else if (pathname === '/clientes') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(clientes));

  } else if (pathname === '/cliente') {
    const id = parseInt(searchParams.get('id'));
    const cliente = clientes.find(c => c.id === id);
    if (cliente) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(cliente));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Cliente no encontrado');
    }

  } else if (pathname === '/buscar-producto') {
    const nombre = searchParams.get('nombre') ? searchParams.get('nombre').toLowerCase() : '';
    const resultados = productos.filter(p => p.nombre.toLowerCase().includes(nombre));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resultados));

  } else if (pathname === '/buscar-cliente') {
    const nombre = searchParams.get('nombre') ? searchParams.get('nombre').toLowerCase() : '';
    const resultados = clientes.filter(c => 
      c.nombre.toLowerCase().includes(nombre) || 
      c.apellido.toLowerCase().includes(nombre)
    );
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resultados));

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Ruta no encontrada');
  }
});

servidor.listen(4000, () => {
  console.log('Servidor corriendo en puerto 4000');
  console.log('Abre tu navegador en: http://localhost:4000');
});
