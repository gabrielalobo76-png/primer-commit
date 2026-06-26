
import express  from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
const port = 3000;

//esto es una lista o Array con 3 objetos con tres objetos dentro//
const productos = [
  { id: 1, nombre: 'Producto A', precio: 30.99 },
  { id: 2, nombre: 'Producto B', precio: 17.5 },
  { id: 3, nombre: 'Producto C', precio: 3.0 }
];
//esto es una ruta get que devuelve la lista de productos en formato JSON//
app.get('/api/productos', (req, res) => {
    //el servidor responde con un objeto JSON que contiene la lista de productos//
  res.json(productos);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body;
  // Validar que se proporcionen nombre y precio
  if (!nombre || precio == null) {
    return res.status(400).json({ error: 'nombre y precio son requeridos' });
  }
  // Crear un nuevo producto con un ID único//
  const nuevoProducto = { id: productos.length + 1, nombre, precio };
  productos.push(nuevoProducto);
  // Responder con el nuevo producto creado y un código de estado 201 (creado)//
  res.status(201).json(nuevoProducto);
});

app.listen(port, () => 
    console.log(`Servidor express escuchando en http://localhost:${port}`));
