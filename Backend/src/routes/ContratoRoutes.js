const express = require('express');
const router = express.Router();
const contratoController = require('../controller/ContratoController');
const { authenticateToken } = require('../infraestructura/authMiddleware');

router.post('/crear', authenticateToken, contratoController.crearContrato);

router.get('/mis-contratos', authenticateToken, contratoController.obtenerContratosTrabajador);

router.get('/mis-solicitudes', authenticateToken, contratoController.obtenerContratosUsuario);

router.get('/:id', authenticateToken, contratoController.obtenerContratoPorId);

router.put('/:id', authenticateToken, contratoController.actualizarEstadoContrato);
router.get('/trabajador/:trabajadorId/revision', contratoController.getContratosEnRevision);

router.get('/trabajador/:trabajadorId/rechazados', contratoController.getContratosRechazados);

router.get('/trabajador/:trabajadorId/aceptados', contratoController.getContratosAceptados);

module.exports = router;