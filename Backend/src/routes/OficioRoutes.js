const express = require('express');
const router = express.Router();
const {
    obtenerOficios,
    obtenerOficioPorId,
    crearOficio,
    actualizarOficio,
    eliminarOficio
} = require('../controller/OficioController');

// GET todos los oficios
router.get('/', obtenerOficios);

// GET un oficio por ID
router.get('/:id', obtenerOficioPorId);

// POST crear nuevo oficio
router.post('/', crearOficio);

// PUT actualizar oficio por ID
router.put('/:id', actualizarOficio);

// DELETE eliminar oficio por ID
router.delete('/:id', eliminarOficio);

// Ruta legacy mantenida por compatibilidad
router.get('/getOficios', obtenerOficios);

module.exports = router;