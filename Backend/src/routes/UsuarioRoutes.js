const express = require('express');
const router = express.Router();
const usuarioController = require('../controller/usuarioController');

router.post('/crear', usuarioController.crearUsuario);
router.post('/login', usuarioController.loginUsuario);

module.exports = router;
