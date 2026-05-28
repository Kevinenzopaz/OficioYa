const express = require('express');
const router = express.Router();
const usuarioController = require('../controller/UsuarioController');
const upload = require('../middleware/multer')
router.post('/crear', usuarioController.crearUsuario);
router.post('/login', usuarioController.loginUsuario);
router.put(
    '/usuarios/:id/foto',
    upload.single('foto'),
    usuarioController.setPhoto
);

router.get(
    '/obtenerUsuario/:id',
    usuarioController.obtenerUsuario
);
module.exports = router;
