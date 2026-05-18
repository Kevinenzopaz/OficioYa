const express = require('express');
const router = express.Router();
const trabajadorController = require('../controller/trabajadorController');
const { authenticateToken } = require('../infraestructura/authMiddleware');
router.post('/crear', trabajadorController.crearTrabajador);
router.post('/login', trabajadorController.loginTrabajador);

router.post('/crear', trabajadorController.crearTrabajador);
router.post('/login', trabajadorController.loginTrabajador);
router.get('/me', authenticateToken, trabajadorController.getCurrentTrabajador);
router.put('/:id', authenticateToken, trabajadorController.actualizarTrabajador);
router.get('/getTrabajadores', authenticateToken, trabajadorController.obtenerTrabajadores);
router.get('/:id', authenticateToken, trabajadorController.obtenerTrabajador);

module.exports = router;