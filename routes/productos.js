const express = require('express');
const router = express.Router();

// Ruta GET para obtener productos
router.get('/', (req, res) => {
  res.json([
    { id: 1, nombre: 'Producto de prueba', precio: 1000 },
    { id: 2, nombre: 'Otro producto', precio: 2000 }
  ]);
});

module.exports = router;
