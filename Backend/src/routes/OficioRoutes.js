const express = require('express');
const router = express.Router();
const {
    obtenerOficios,
    obtenerOficioPorId,
    crearOficio,
    actualizarOficio,
    eliminarOficio
} = require('../controller/OficioController');
const { authenticateToken } = require('../infraestructura/authMiddleware');

// GET todos los oficios 
router.get('/', obtenerOficios);

// GET un oficio por ID (Protegido)
router.get('/:id', authenticateToken, obtenerOficioPorId);

// POST crear nuevo oficio (Protegido)
router.post('/', authenticateToken, crearOficio);

// PUT actualizar oficio por ID (Protegido)
router.put('/:id', authenticateToken, actualizarOficio);

// DELETE eliminar oficio por ID (Protegido)
router.delete('/:id', authenticateToken, eliminarOficio);

// Ruta legacy mantenida por compatibilidad (Protegido)
router.get('/getOficios', authenticateToken, obtenerOficios);

module.exports = router;