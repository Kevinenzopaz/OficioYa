const express = require('express');
const router = express.Router();
const usuarioController = require('../controller/UsuarioController');

router.post('/registrar', usuarioController.crearUsuario);

module.exports = router;
