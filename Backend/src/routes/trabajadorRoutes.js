const express = require('express');
const router = express.Router();
const trabajadorController = require('../controller/trabajadorController');
const { authenticateToken } = require('../infraestructura/authMiddleware');
const upload = require('../middleware/multer');

router.post('/crear', trabajadorController.crearTrabajador);
router.post('/login', trabajadorController.loginTrabajador);

router.put('/:id/foto', upload.single('foto'), trabajadorController.setPhoto);
router.get('/me', authenticateToken, trabajadorController.getCurrentTrabajador);
router.put('/:id', authenticateToken, trabajadorController.actualizarTrabajador);
router.get('/getTrabajadores', authenticateToken, trabajadorController.obtenerTrabajadores);
router.get('/:id', authenticateToken, trabajadorController.obtenerTrabajador);

module.exports = router;