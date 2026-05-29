const express = require('express');
const router = express.Router();
const ServiceController = require('../controller/ServicioController');
const { authenticateToken } = require('../infraestructura/authMiddleware');

router.post('/crear', authenticateToken, ServiceController.crearServicio);
router.get('/', authenticateToken, ServiceController.obtenerServicios);
router.get('/trabajador/:id', authenticateToken, ServiceController.obtenerServiciosPorTrabajador);
router.put('/:id/imagenes', authenticateToken, ServiceController.agregarImagenServicio);
router.delete('/:id/imagenes', authenticateToken, ServiceController.eliminarImagenServicio);

module.exports = router;