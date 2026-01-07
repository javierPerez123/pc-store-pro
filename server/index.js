// LLamamos a las dependencias necesarias
const express = require('express');
const cors = require('cors');

// Creamos una instancia de la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para manejar CORS y lea en JSON
app.use(cors());
app.use(express.json());

// CREAMOS: Nuestra lista de productos (arreglo de prueba)
let productos = [
    { id: 1, name: 'Producto 1', price: 550, stock: 10 },
    { id: 2, name: 'Producto 2', price: 1200, stock: 5 },
    { id: 3, name: 'Producto 3', price: 80, stock: 20 },
];

// Creamos una ruta de ejemplo(cuando se accede responde con un mensaje)
app.get('/api/productos', (req, res) => {
    res.json(productos); //Envia la lista de productos como respuesta en formato JSON
});

// Elegimos el puerto y ponemos a escuchar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});