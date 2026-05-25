const express = require('express');
const router = express.Router();
const contratoController = require('../controller/ContratoController');
const { authenticateToken } = require('../infraestructura/authMiddleware');

router.post('/crear', authenticateToken, contratoController.crearContrato);

router.get('/mis-contratos', authenticateToken, contratoController.obtenerContratosTrabajador);

router.get('/mis-solicitudes', authenticateToken, contratoController.obtenerContratosUsuario);

router.get('/:id', authenticateToken, contratoController.obtenerContratoPorId);

router.put('/:id', authenticateToken, contratoController.actualizarEstadoContrato);


module.exports = router;